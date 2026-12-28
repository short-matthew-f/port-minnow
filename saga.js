// The world book is the meeting point for the expansion. Missions use the
// existing battle resolver, but never advance an unrelated road or tide bell.
'use strict';
const Saga=(()=>{
 const x=()=>S.x;
 const others=()=>({
  ...(typeof Careers!=='undefined'?{C:Careers}:{}),
  ...(typeof Homestead!=='undefined'?{F:Homestead}:{}),
  ...(typeof Horizons!=='undefined'?{H:Horizons}:{})
 });
 const modules=()=>({X:Saga,...others()});
 const level=i=>x()?.lv[i]||0;
 const restored=z=>!!x()?.done[z];
 const record=id=>x().records[id]??={win:0,far:0};
 const integer=(n,m=1e10)=>Number.isSafeInteger(n)&&n>=0&&n<=m;
 function init(){
  S.x??={lv:Array(8).fill(0),done:Array(9).fill(0),records:{},visits:0,active:0,away:0,walking:0};
  Borough.init();Landmarks.init();
  for(const m of Object.values(others()))m.migrate()
 }
 function validate(){
  const s=x(),ok=v=>{if(!v)throw Error('Invalid world journal')};
  const vec=(a,n,m)=>Array.isArray(a)&&a.length===n&&a.every(i=>integer(i,m));
  ok(vec(s.lv,8,12)&&vec(s.done,9,1)&&integer(s.visits)&&['active','away','walking'].every(k=>Number.isFinite(s[k])&&s[k]>=0&&s[k]<=1e11));
  ok(s.records&&Object.keys(s.records).length<6500);
  for(const [id,r] of Object.entries(s.records))ok(integer(+id,99999)&&integer(r.win)&&integer(r.far,10));
  for(const q of S.a.plans)if(q.horizon!=null)ok(q.route===4&&q.chart===-1&&q.road===-1&&integer(q.horizon,6199));
  for(const p of [...S.a.list,...S.a.history,...S.a.plans]){
   if(!p)continue;
   if(p.horizon!=null)ok(integer(p.horizon,99999));
   const m=p.mission;
   if(p.units)ok((p.horizon!=null)===!!m);
   if(m)ok(p.r===4&&p.chart===-1&&p.road===-1&&integer(p.w,10)&&p.w>=11-m.waves);
   if(m)ok(integer(p.horizon,99999)&&integer(m.zone,8)&&integer(m.role,11)&&integer(m.power+40,140)&&
    [3,5,10].includes(m.waves)&&typeof m.name==='string'&&typeof m.tip==='string'&&typeof m.boss==='string'&&/^H:[a-z0-9:]+$/i.test(m.back));
   if(p.boon)ok(['hp','mp','def','atk'].every(k=>integer(p.boon[k],5000)))
  }
  Borough.validate(ok,vec);Landmarks.validate(ok,vec);
  for(const m of Object.values(others()))m.validate()
 }
 const rank=m=>Math.round(m.power<0?4+(40+m.power)*.65:30+m.power*1.3);
 function foe(p,f,j){
  const m=p.mission,n=rank(m),z=m.zone,end=p.w===10&&!j,guard=p.w===10&&j>0,mid=p.w===5;
  const t=Roads.land(z*4),colors=t[4].split(' '),k=(p.w+j+z)%3;
  f.name=end?m.boss:t[1].split('|')[k]+(mid?' chief':'');
  f.key=end?['moth','snake','owl','beetle','helm','ray','ram','hare','dragon'][z]:['wing','crab','slime'][k];
  f.role=end?m.role:(m.role+k+1)%12;
  f.hue='#'+colors[end?3:k%2];f.shade='#'+colors[2];
  f.dmg=Math.round(4+n*.6+.26*Math.max(0,m.power)+(end?3:0));
  f.arm=Math.floor(n/13)+(f.role===1?2:0);
  f.hp=f.max=Math.round((60+n*13+Math.max(0,m.power)*5)*(end?1:mid?.44:.135));
  if(guard){
   f.key='wing';f.role=0;f.clock=j+1;f.arm=0;
   f.name=p.horizon===100?'Silk moth':t[1].split('|')[j];
   f.hp=f.max=Math.ceil(f.max*.42);f.dmg=Math.ceil(f.dmg*.45)
  }
  if(f.role===9)f.steady=true
 }
 function reward(p){
  const n=rank(p.mission),scale=p.w===10?3:p.w===5?1.5:1;
  return {gold:Math.round((6+n*1.5)*scale),xp:Math.round((5+n*.75+n*n*.08)*scale)}
 }
 const brief=m=>'<p class="gold">'+m.waves+' waves · Suggested Lv '+rank(m)+'</p><p>'+m.boss+' · '+m.tip+'</p>'+b('go:'+m.back,'Back to quest',1,'mini');
 function bonus(){
  const values={hp:0,mp:0,atk:0,def:0};
  for(const mod of [Borough,Landmarks,...Object.values(others())]){
   const extra=mod.boost?.();
   if(extra)for(const k in values)values[k]+=extra[k]||0
  }
  return values
 }
 function embark(p){
  p.boon=bonus();
  if(others().F)p.familiar=Homestead.companion();
  Landmarks.pack(p)
 }
 function finish(p){
  if(p.done==='Victory'){
   if(p.mission){P.gain('explore',p.mission.waves*2);G.rep(3)}
   x().visits++;
   Borough.win(p);Landmarks.win(p)
  }
  for(const m of Object.values(others()))m.finish?.(p)
 }
 function tick(dt){
  if(!S.flags.started)return;
  const s=x();
  if(S.a.list.some(p=>p&&!p.done&&!p.pause&&p.mode===2))s.walking+=dt;
  else s.active+=dt;
  Borough.tick(dt);
  for(const m of Object.values(others()))m.tick?.(dt)
 }
 function offline(t){
  if(x().started||x().borough.teams.length)x().away+=t;
  Borough.tick(t);
  for(const m of Object.values(others()))m.offline?.(t)
 }
 function plan(i){
  const stats=Object.entries(bonus()).filter(([,n])=>n).map(([k,n])=>'+'+n+' '+k.toUpperCase()).join(' · ');
  const bag=Landmarks.plan(i);
  return stats||bag?'<div class="card">'+(stats?'<b class="gold">Home · '+stats+'</b>':'')+bag+'</div>':''
 }
 function send(id){
  const m=others().H?.battle(id);if(!m)return toast('Open this expedition on your chart first.');
  const current=S.a.list.find(p=>p&&!p.done&&p.horizon===id);
  if(current)return go('A:fight:'+current.i);
  const i=A.availableParty();
  if(i==null)return toast('Wait for a party to return.','go:A:heroes','Heroes');
  G.cancel(i);
  Object.assign(S.a.plans[i],{horizon:id,route:4,chart:-1,rank:0,road:-1,grade:0,escort:false,checkpoint:false,goal:0,stop:0,encore:false});
  go('A:plan:'+i)
 }
 const beyond=()=>S.g.ending&&S.g.finaleSeen?others().H?.next():null;
 const door=()=>S.flags.outing?b('go:X:home','World',1,'place x-door'):'';
 const entry=(to,title,text,icon)=>b('go:'+to,'<span class="grow"><b>'+title+'</b><small>'+text+'</small></span><i class="chevron onward"></i>',icon,'x-line wide');
 const clock=v=>Math.floor(v/3600)+'h '+Math.floor(v%3600/60)+'m';
 function book(){
  const {C,F,H}=others(),s=x(),n=s.done.filter(Boolean).length;
  const [title,text,to,verb,icon]=World.nextGoal();
  const sky=F?F.sky()+' · ':'';
  const story=H?H.arc():1;
  const active=Landmarks.pick();
  return panel('World journal',
   Borough.skyline(sky+'Day '+S.day+' · '+(story===6?'After the letters':'Act '+['','I','II','III','IV','V'][story]),story===1?'The tide bells':['','', 'The Thousand Isles','The Sleeping Kingdom','The Hollow World','The Sea of Stars','Homeward'][story])+
   '<div class="card"><div class="row"><b class="grow">'+title+'</b>'+b(to,verb,icon,'primary')+'</div><small class="muted">'+text+'</small></div>'+
   (active>=0?Landmarks.areaLink(active):'')+
   '<div class="x-list">'+
   (H&&A.cleared(4)?entry('H:home','Beyond Starfall','Four crossings · twenty-four chapters',1):'')+
   entry('X:stories','Around the Sound',n+' of 9 communities restored',11)+
   (H?entry('H:well','The Ancient Well',S.flags.bell?S.horizons.floor===100?'All 100 floors cleared':'Floor '+(S.horizons.floor+1)+' of 100 · progress saved':'Opens with the first tide bell',22):'')+
   entry('X:town','Townscape',s.lv.reduce((a,v)=>a+v,0)+' / 96 improvements · '+Borough.news(),12)+
   (F?entry('F:home','Homestead',F.news(),23):'')+
   (C?entry('C:home','Career paths','Specialize a hero · set relics & runes',2):'')+
   (H&&!A.cleared(4)?entry('H:home','Beyond Starfall','Preview the four later acts',1):'')+
   '</div><h3>Ship’s log</h3><p class="muted">'+s.visits+' victories since opening the journal. '+clock(s.active)+' in play and menus · '+clock(s.walking)+' with Auto running · '+clock(s.away)+' away.</p>',1)
 }
 function view(){
  if(!G.away)x().started=true;
  const [,k,z]=page.split(':');
  if(['town','site','crew','furnish'].includes(k))return Borough.view(k,+z);
  if(k==='home')return book();
  return Landmarks.view(k,+z)
 }
 function mounted(){
  for(const el of document.querySelectorAll('canvas[data-land]'))Roads.draw(el);
  Borough.draw()
 }
 function act(cmd){
  const [,k,i,j,t]=cmd.split(':');
  if(k==='send')return send(+i);
  if(!S.flags.outing)return;
  if(!Borough.act(k,+i,+j,+t))Landmarks.act(k,+i,+j,+t);
  save();render()
 }
 return {modules,init,validate,level,restored,record,foe,reward,embark,finish,plan,brief,view,mounted,act,tick,offline,beyond,door,
  lead:Landmarks.lead,areaLink:Landmarks.areaLink,inn:Landmarks.inn,decorate:Landmarks.decorate}
})();
