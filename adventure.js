// Port Minnow • Co-operative battles. A single turn resolver serves manual,
// guided and unattended expeditions. The saved party is also its own snapshot.
const A = (()=>{
const arts={
 bell:['   ###   ','  #ywy#  ',' #ypwpp# ',' #ypwpp# ',' #yppph# ','#yppppph#','#########','   #h#   ','    #    '],
 slime:[
  '       ###  ',
  '      #ywy# ',
  '     #wyoy# ',
  '    ##oyy#  ',
  '   #pwwpp## ',
  '  #pwwppppp#',
  ' #pppppppppp#',
  '#php##ppp##ph#',
  '#php##ppp##ph#',
  '#hpssp###pssh#',
  ' #hhppprpphh# ',
  '  ##hhhhhh##  ',
  '    ######    '],
 crab:[
  '  #        #  ',
  ' #p#  ##  #p# ',
  '#wp# #pw# #pp#',
  '#pp##pwhp##pp#',
  ' #hh#pwhp#hh# ',
  '  #pp###ppp#  ',
  ' #pppppppppp# ',
  '#hp#wwppww#ph#',
  '#hph##pp##hph#',
  ' #hpoyyyyo ph#',
  '  ##pooopp##  ',
  ' #ph######hp# ',
  ' ## #p#  #p###'],
 wing:[
  '  ##        ##  ',
  ' #ph#      #ph# ',
  '#php# #### #php#',
  '#whhp#pppp#phhw#',
  '#wp#ppwwpppp#pw#',
  '#p##h#yypp#h##p#',
  ' # #hh###phh# # ',
  '   #hhwwwwhh#   ',
  '    ##hhhh##    ',
  '      ####      '],
 ram:[
  '   ##     ##  ',
  ' ##pp## ##pp##',
  '#pphhpp#pwhhpp#',
  '#ph##hwww##hhp#',
  '#php#wwwww#php#',
  ' ##wwwwwwwww## ',
  '  #wooooooow#  ',
  ' #ww##ooo##ww# ',
  ' #whoo###oohw# ',
  '  #whoyyyo hw# ',
  '   ##hhhhh##   ',
  '   #p#   #p#   ',
  '   ###   ###   '],
 dragon:[
  '    #        #  ',
  '  ##p##    ##p# ',
  ' #ppyy#####yp#  ',
  ' #hpyppppppp#   ',
  ' #hhp##wpppwp#  ',
  '  ###oy#ww##ph# ',
  '   #hpyy##yyph# ',
  '  #ppppppppph## ',
  ' #pp#pp#pphppp# ',
  ' #hhhhhhhhpp#p# ',
  '  #ww#ww##hhpp# ',
  ' ##pprrr##yhph# ',
  '#hh######yohph# ',
  ' #####ppyoohh#  ',
  '    #phh#hhph#  ',
  '    ####  ###   '],
 hero:[
  '      ##  #',
  '   #####p#p##',
  '    #pppypyp##',
  '   #pypyypppp#',
  '  #hpppp#pphp#',
  '   #hp#sps#s#',
  '    #hsso#ss#    #',
  ' ##  #oss#ss#   #w#',
  '#pr##pr#ooo#   #wb#',
  ' #rrr##rrr#   #wb#',
  '  ###yy#pb####wb#',
  '   #yoby#bpso#y#',
  '   #yboy#hh##p#',
  '    #yy#bbb###',
  '    #hh##bh#',
  '   #ph# #hp#',
  '   #### ####']
};
const artCache={};
function sprite(key,primary,shade,accent='#e53c39'){
 const id=key+primary+shade+accent;
 if(artCache[id])return artCache[id];
 const palette={'#':'#200f1e',p:primary,h:shade,r:accent,w:'#fff8eb',o:'#c6743d',y:'#ffd872',b:'#719bcb',s:'#ffcca4'};
 let paths={};
 arts[key].forEach((line,y)=>[...line].forEach((k,x)=>{if(k!==' ')paths[k]=(paths[k]||'')+'M'+x+' '+y+'h1v1h-1Z'}));
 const w=Math.max(...arts[key].map(s=>s.length));
 return artCache[id]='<svg aria-hidden="true" shape-rendering="crispEdges" viewBox="0 0 '+w+' '+arts[key].length+'">'+
 Object.keys(paths).map(k=>'<path fill="'+palette[k]+'" d="'+paths[k]+'"/>').join('')+'</svg>';
}
const shortcuts=['Sandbar','Rope bridge','Bramble gate','Flood tunnel','Ice ladder','Riptide'];
const detours=['Cliffs','Goat trail','Moss road','Gallery','Serpent stairs','Shell shelf'];
const routes=['Gull Beach','Old Pass','Briar Wood','Sunken Keep','Starfall Peak','Endless Reef'];
const short=['Beach','Pass','Briar','Keep','Peak','Reef'],boss=['Bell Jelly','Boulder Ram','Briar Drake','Sunken King','Sky Dragon','Siren Queen'];
const ranks=['Apprentice','Knight','Medic','Ranger','Cook','Mage'];
const skills=['Attack','Guard','Arc','Cure','Bash','Volley','Supper','Flare','Item'];
const costs=[0,0,4,5,3,5,6,5,0],icons=[22,7,21,15,12,20,24,21,15],jobs=[2,4,3,5,6,7];
const info=['Strike one foe','Block until next round','Sweep every enemy','Heal one hero','Strike and stun a foe','Fast opening sweep & interrupt','Feed the whole team','Blast one foe through armor','Drink a potion'];
const pre=['HP below 30%','Pounce targets me','2+ foes & MP above 6','Heavy hit targets me','Ally below 45%','First round','Boss present','Ambush','Always'];
const tar=['Weakest','Strongest','Incoming'],modes=['Manual','Suggest','Auto'];
const weapons=[
 ['Tin sword',0,'Starter blade'],
 ['Harbor saber',1,'+1 damage'],
 ['Buckler',0,'Counter after a block'],
 ['Reef mail',0,'−2 damage taken'],
 ['Tower shield',0,'Guard covers everyone'],
 ['Moon rod',1,'+1 damage, spells cost 1 less'],
 ['Breaker',3,'+3 damage, pierce armor'],
 ['Dawn mail',0,'−3 damage, +4 HP'],
 ['Tide mirror',0,'Counter & restore 1 MP on block']
];
const prices=[0,26,26,30,55,70,140,140,160];
const slots=['blade','blade','shield','mail','shield','blade','blade','mail','shield'];
const clones=x=>JSON.parse(JSON.stringify(x));
const kids=['Orris','Rin','Theo','Kiki','Yara','Hector','Fen','Cress','Tam','Rosie','Lin','Rosa','Taro','Rune','Milo','Penny','Bram','Cora','Alf','Sage','Pike','Sol','Ludo','Momo','Wren','Blue','Iris','Lark','Arlo','Robin','Dale','Etta','Kai','Nico','Ember','Uma','Hugo','May','Demi','Gus','Oz','Sid'];
const get=id=>S.heroes.find(h=>h.id===+id);
function create(id){
 const j=id===0?0:id===1?1:id===2?3:id===3?4:1+Math.floor(Math.random()*5);
 const borrow=id===0?3:0;
 return {id,name:['Pip','Nell','Tansy'][id]||kids[id-3],face:id<3?id+1:id===3?10:4+Math.floor(Math.random()*12),lv:1,xp:0,job:ranks[j],learned:[jobs[j],...(borrow?[borrow]:[])],borrow,
 spd:id===3?10:id===0?5:id===1?3:4+Math.floor(Math.random()*6),away:'',blade:0,shield:0,mail:0,bag:[],
 rules:id===0?[[0,3,0],[2,2,0],[8,0,0]]:[[1,1,0],[3,1,0],[j===2||j===4?4:j===3?5:j===1?6:2,jobs[j],0],[8,0,0]]}
}
function init(){
 S.heroes.push(create(0));
 S.a={list:[null,null],plans:[0,1].map(i=>({ids:i?[]:[0],route:0,mode:0,checkpoint:false,stop:0,boss:true,potions:0})),stats:routes.map(()=>({far:0,win:0})),hire:create(3),lesson:false,history:[],preset:null};
}
function cleared(i){return !!S.a.stats[i]?.win}
function open(i){return i===0||i===1&&S.flags.bell||i===2&&S.flags.hill||i>2&&cleared(i-1)}
const native=h=>jobs[ranks.indexOf(h.job)];
const skillset=h=>[0,1,native(h),...(h.borrow?[h.borrow]:[])];
const need=h=>18+4*h.lv;
const power=h=>4+weapons[h.blade][1]+Math.floor(h.lv/5)+(h.job==='Ranger'?1:0);
const armor=h=>(h.mail===3?2:h.mail===7?3:0)+(h.job==='Knight'?1:0);
const hp=h=>22+Math.floor(h.lv*1.6)+(h.mail===7?4:0)+(h.job==='Knight'?6:0);
const mp=h=>10+Math.floor(h.lv*.6)+(h.job==='Mage'||h.job==='Medic'?5:0);
const cost=(h,k)=>Math.max(0,costs[k]-(h.blade===5?1:0));
function addXP(h,n){
 if(h.lv>=99)return;
 h.xp+=n;
 while(h.lv<99&&h.xp>=need(h)){h.xp-=need(h);h.lv++}
 if(h.lv===99)h.xp=0
}
function status(i){
 const p=S.a.list[i],plan=S.a.plans[i],busy=p&&!p.done;
 const h=get((busy?p.units[0].id:plan.ids[0]))||S.heroes[0];
 return {face:!busy&&!plan.ids.length?0:h.face,label:busy?short[p.r]:p?.unread?'Report':i?'Gulls':'Port',hp:busy?sum(p.units,'hp'):hp(h),max:busy?sum(p.units,'max'):hp(h),wave:p?.w||0,total:10,busy:!!busy,waiting:!!(busy?p.pause:p?.unread),manual:!!(busy&&p.mode!==2)}
}
function locate(h){
 let i=S.a.list.findIndex(p=>p&&!p.done&&p.units.some(u=>u.id===h.id));
 return i>=0?'A:fight:'+i:h.away==='Defense'?'W:defense':h.away?'T:jobs':'A:hero:'+h.id
}
function sum(a,k){return a.reduce((n,x)=>n+x[k],0)}
function active(p){return p.units[p.a]}
function standing(p){return p.units.filter(u=>u.hp>0)}
function add(p,line){
 p.log.unshift(line);
 if(p.log.length>120)p.log.pop()
}
function spawn(p){
 const {r,w}=p,stats=S.a.stats[r],v=r+(r===5?Math.floor(p.depth/3):0);
 const cliff=p.path==='cliff',mid=w===5,fin=w===10,elite=mid||fin;
 const forms=['slime','ram','wing','crab','dragon','slime'];
 let keys=fin?[forms[r]]:["crab"];
 if(!elite)keys=[['slime'],['slime'],['slime','slime'],['crab','slime'],[],['wing','wing'],cliff?['wing','crab']:['slime','slime','slime'],cliff?['slime','wing']:['slime','slime','slime'],['crab','wing','slime']][w-1];
 p.target=null;
 p.foes=keys.map((key,j)=>{
  const name=fin?boss[r]:mid?['Hermit Crab','Road Warden','Thorn Claw','Gatekeeper','Star Husk','Cloud Claw'][r]:
  ({slime:['Slime','Pebble','Dewdrop','Foam','Meteor','Pearl'],wing:['Gull','Finch','Hornet','Ray','Kite','Harpy'],crab:['Crab','Claw','Weevil','Guard','Husk','Lobster']})[key][r];
  let max=(r===5?p.depth%3*(fin?12:2):0)+(fin?42:mid?21:w<=2?8:w===3?5:key==='crab'?9:key==='wing'?7:8)+(fin?18:mid?10:2)*v+Math.round((fin?5.7:mid?1.8:.36)*v*v);
  return {key,name,hp:max,max,arm:key==='crab'&&w!==5?1:0,dmg:(elite?5:w===1?2:w<=3?3:key==='crab'?5:w===8&&!cliff?5:4)+v+Math.floor(v*0.9),
   clock:w===2||fin?1:j,heavy:false}
 });
 p.round=1;
 stats.far=Math.max(stats.far,w);
 p.tide=0;
 if(fin)p.reel=[];
 intent(p);
 add(p,'Wave '+w+' · '+p.foes.map(f=>f.name).join(' + '));
 if(fin&&S.a.plans[p.i].boss&&!stats.win&&p.mode===2){p.pause='boss';report('First sighting',boss[p.r]+' is waiting.','A:fight:'+p.i)}
}
function intent(p){
 p.a=p.units.findIndex(u=>u.hp>0);
 const team=standing(p);
 p.units.forEach(u=>u.guard=false);
 p.foes.forEach((f,j)=>{
  f.heavy=f.clock%(p.w===10&&p.r===1?2:4)===1;f.stun=false;
  f.target=team[(p.round+j-1)%team.length].id
 })
}
function first(h){return {id:h.id,max:hp(h),hp:hp(h),mp:mp(h),mana:mp(h),lv:h.lv}}
function launch(i,initial=false){
 const plan=S.a.plans[i],r=plan.route,team=plan.ids.map(get);
 if(!team.length||team.some(h=>!h||h.away)||status(i).busy||!open(r))return false;
 const stats=S.a.stats[r];
 S.a.serial=(S.a.serial||0)+1;
 const p=S.a.list[i]={serial:S.a.serial,i,r,w:plan.checkpoint&&stats.camp?6:1,depth:r===5?stats.win:0,units:team.map(first),mode:initial?0:plan.mode,log:[],gold:0,shells:0,pots:0,hits:0,damage:0,pounces:0,lost:0,blocks:0,saved:0,xp:0,turns:0,elapsed:0,pauses:0};
 for(const h of team){h.away=routes[r];if(S.lunch>0){S.lunch--;const u=p.units.find(x=>x.id===h.id);u.lunch=6;u.hp=u.max+=6;add(p,h.name+' ate a lunch (+6 HP).')}}
 if(p.w===6){p.pause='camp';p.a=0}else spawn(p);
 return true
}
function start(){return launch(0,true)}
function learnPounce(h){
 h.rules=h.rules.filter(r=>r[0]!==1).slice(0,6);
 h.rules.unshift([1,1,0]);S.a.lesson=true
}
function finish(p,reason,win=false){
 const rec=S.a.stats[p.r];
 p.units.forEach(u=>{u.end=get(u.id).lv;get(u.id).away=''})
 p.done=reason;p.pause='';p.unread=page!=='A:fight:'+p.i;
 p.loot=[];
 if(!S.flags.outing&&p.units.some(u=>u.id===0)){
  S.flags.outing=true;
  if(S.gold<26){p.loot.push('The guild covers the difference for a first weapon.');S.gold=26}
  S.heroes.push(create(1));if(!S.a.plans[1].ids.length)S.a.plans[1].ids=[1];p.loot.push('Nell joins the guild! Restore the smithy and yard for free at Build.');
 }
 if(win){
  rec.win++;rec.best=Math.min(rec.best??Infinity,p.damage);
  S.ore+=4;S.wood+=6;p.loot.push('Found 4 ore and 6 timber.');
  if(p.r===0&&!S.flags.bell){
   S.flags.bell=true;p.loot.push('The bell rings. At last, the ferry floats! A deeper bell answers beneath the pier. A child silently pays out line.')
  }else if(p.r===1&&!S.crossings.includes('pass')){
   cross('pass');p.loot.push('The ram follows you home. The mountain shortcut to Hillpost opens.')
  }else p.loot.push(['The ferryman polishes the bell.','The pass is safe again.','A thorn splits open, revealing the Sunken Keep.','The old king gives you his chart to Starfall Peak.','A comet lands offshore. The Endless Reef rises.','Reef depth '+(rec.win+1)+' awaits.'][p.r])
 }
 const fact=p.pounces?p.pounces+(p.pounces===1?' pounce cost ':' pounces cost ')+p.lost+' HP.':p.hits+(p.hits===1?' hit cost ':' hits cost ')+p.damage+' HP.';
 p.fact=fact+' Blocked '+p.blocks+(p.blocks===1?' heavy hit.':' heavy hits.')+' Guards saved '+p.saved+' HP in all.';
 add(p,reason);S.a.history.unshift(clones(p));S.a.history.length=Math.min(S.a.history.length,12);
 report(routes[p.r]+' · '+reason,p.fact+' +'+p.gold+' gold · +'+p.xp+' XP','A:logbook:'+p.serial);
 if(!p.unread)sound(win?'win':'bad')
}
function clearWave(p){
 const loot=6+p.r+(p.w%5===0?9:0),xp=5+p.r+(p.w%5===0?8:0);
 S.gold+=loot;p.gold+=loot;p.shells+=p.foes.length;S.shells+=p.foes.length;
 S.ore+=p.w%2;S.wood++;
 p.xp+=xp;
 for(const u of p.units){let h=get(u.id);addXP(h,xp);u.mp=Math.min(u.mana,u.mp+1)}
 if(p.r===0&&p.w===8&&p.path==='cliff'&&!get(2)){
  S.heroes.push(create(2));S.flags.scout=true;add(p,'Tansy reaches the pier safely.');
  report('Scout rescued','Tansy can teach ambush tactics.','A:hero:2')
 }
 if(p.w===10)return finish(p,'Victory',true);
 let camp=p.w===5;
 if(camp)S.a.stats[p.r].camp=true;
 const plan=S.a.plans[p.i];
 if(camp&&plan.stop===1)return finish(p,'Returned at camp');
 if(plan.stop===2&&p.shells>=10)return finish(p,'10 shells gathered');
 if(plan.stop===4&&p.shells>=15)return finish(p,'15 shells gathered');
 if(p.w===6&&p.path==='sand')p.w++;
 p.w++;
 if(camp){
  p.pause='camp';p.a=p.units.findIndex(u=>u.hp>0);
  report('Camp reached',routes[p.r]+' · Choose a path.','A:fight:'+p.i)
 }else spawn(p)
}
const live=p=>p.foes.filter(f=>f.hp>0);
const danger=(p,u)=>live(p).some(f=>!f.stun&&f.target===u.id&&f.heavy);
const potion=p=>S.a.plans[p.i].potions>p.pots&&S.potions>0;
function reason(h,u,k,p){
 if(k===8)return potion(p)?'':'Potion limit reached';
 if(!skillset(h).includes(k))return 'Skill missing';
 if(k===5&&p.round>1)return 'Opener only';
 if(u.mp<cost(h,k))return 'Needs '+cost(h,k)+' MP';
 return ''
}
function decide(h,p,u){
 const con=[u.hp<.3*u.max,live(p).some(f=>f.target===h.id&&f.key==='slime'&&f.heavy&&!f.stun),live(p).length>=2&&u.mp>6,danger(p,u),
 standing(p).some(a=>a.hp<a.max*.45),p.round===1,p.w%5===0,p.round===1&&p.w>=6&&p.w<=9,true];
 let notes=[];
 for(let i=0;i<h.rules.length;i++){
  const [c,k,t]=h.rules[i];
  if(!con[c])continue;
  const why=reason(h,u,k,p);
  if(why){notes.push('#'+(i+1)+' '+skills[k]+' skipped · '+why);continue}
  return {k,t,notes,index:i}
 }
 return {k:0,t:0,notes,index:-1}
}
const strike=f=>f.heavy?f.dmg+5:f.dmg;
const blow=(p,f,h)=>Math.max(1,strike(f)-armor(h))+(p.r===0&&p.w===10&&f.heavy?Math.min(4,p.tide||0):0);
const threats=['Arc the bell on a pounce to stun.','The ram charges every other round.','Unguarded pounces heal the drake.','The king steals 3 MP on a pounce.','The dragon grows stronger after every pounce.','The queen leeches 2 MP and 10 HP on a pounce.'];
function foeTurn(p){
 let lesson=false;
 for(const f of live(p)){
  if(f.stun){add(p,f.name+' is stunned.');continue}
  const u=p.units.find(a=>a.id===f.target&&a.hp)||standing(p)[0];
  if(!u)break;
  const h=get(u.id);
  const dmg=blow(p,f,h);
  if(p.w===10&&f.heavy){
   if(p.r===0)p.tide++;
   if(p.r===4)f.dmg++;
   if(!u.guard){
    if(p.r===2||p.r===5)f.hp=Math.min(f.max,f.hp+10);
    if(p.r===3||p.r===5)u.mp=Math.max(0,u.mp-(p.r===3?3:2));
   }
  }
  if(u.guard){
   p.saved+=dmg;if(f.heavy)p.blocks++;
   const shield=h.shield,ret=shield===2||shield===8?power(h):0;
   if(shield===8)u.mp=Math.min(u.mana,u.mp+1);
   f.hp=Math.max(0,f.hp-ret);
   add(p,h.name+' blocked '+dmg+' from '+f.name+(ret?' · riposte '+ret:'')+'.');
   if(f.key==='slime'&&f.heavy&&!S.a.lesson&&!p.offered&&h.id===0&&p.mode!==2)lesson=true
  }else{
   u.hp=Math.max(0,u.hp-dmg);p.damage+=dmg;p.hits++;
   if(f.heavy){p.pounces++;p.lost+=dmg}
   add(p,f.name+(f.heavy?' pounced on ':' hit ')+h.name+' for '+dmg+'.');
   if(!u.hp){
    if(!standing(p).length)return finish(p,'Party fell');
    if(S.a.plans[p.i].stop===3)return finish(p,'An ally fell')
   }
  }
 }
 if(!live(p).length)return clearWave(p);
 p.foes.forEach(f=>f.clock++);p.round++;intent(p);
 if(lesson){p.pause='learn';p.offered=true}
}
function turn(p,k,t=0,auto=false,recipient=null){
 if(!p||p.done||p.pause)return;
 const u=active(p),h=get(u.id);
 if(auto){
  const a=decide(h,p,u);k=a.k;t=a.t;
  a.notes.forEach(n=>add(p,n))
 }
 const why=reason(h,u,k,p);
 if(why){if(!auto)toast(why);return}
 if(!auto&&p.mode===2)p.mode=0;
 if(++p.turns>350)return finish(p,'Turn limit reached');
 p.elapsed=0;
 h.drill={foes:clones(p.foes),units:clones(p.units),a:p.a,w:p.w,round:p.round,i:p.i,pots:p.pots,used:k,r:p.r,tide:p.tide};
 let effect='';
 const xs=live(p),d=power(h);
 u.mp-=cost(h,k);
 if(k===1){
  if(h.shield===4)standing(p).forEach(a=>a.guard=true);
  else u.guard=true;
  effect=h.shield===4?' · party covered':''
 }else if([3,6,8].includes(k)){
  const targets=k===6?standing(p):recipient!==null?[p.units.find(v=>v.id===recipient)]:k===8||t===1?[u]:[standing(p).sort((a,b)=>a.hp/a.max-b.hp/b.max)[0]];
  if(k===8){S.potions--;p.pots++}
  const n=(k===8?16:k===6?7:11)+Math.floor(h.lv/3);
  for(const v of targets)v.hp=Math.min(v.max,v.hp+n);
  effect=' · +'+n+' HP'
 }else{
  const target=t===2?xs.find(f=>f.target===h.id&&f.heavy)||xs[0]:xs.sort((a,b)=>(t===1?-1:1)*(a.hp-b.hp))[0];
  const selected=p.foes[p.target];
  for(const f of k===2||k===5?xs:[!auto&&selected?.hp?selected:target]){
   let n=Math.max(1,d+[0,0,1,0,-1,-1,0,6][k]-(k===7||h.blade===6?0:f.arm));
   if(k===4||k===5&&h.spd>=6||p.r===0&&p.w===10&&f.heavy&&k===2){
    f.stun=true;effect=' · stunned'
   }
   f.hp=Math.max(0,f.hp-n);effect+=' −'+n
  }
 }
 add(p,h.name+' · '+skills[k]+effect);
 p.target=null;
 if(p.reel&&p.reel.length<150)p.reel.push({
   label:p.log[0],enemy:p.foes[0].hp,allies:p.units.map(v=>v.hp),incoming:p.foes[0].target,blocked:p.foes[0].stun||p.units.find(v=>v.id===p.foes[0].target)?.guard
 });
 if(!live(p).length)return clearWave(p);
 const next=p.units.findIndex((v,j)=>v.hp&&j>p.a);
 if(next>=0)p.a=next;else foeTurn(p)
}
function tick(dt){
 for(const p of S.a.list){
  if(!p||p.done||p.pause||p.mode!==2)continue;
  if(modal.open&&page==='A:fight:'+p.i)continue;
  if((p.elapsed+=dt)<1.55)continue;
  turn(p,null,0,true);
  if(page==='A:fight:'+p.i)render();
  chrome();save()
 }
}
const link=(id,t,k=-1,cls='',d=false)=>b('go:A:'+id,t,k,cls,d);
const btn=(id,t,k=-1,cls='',d=false,title='')=>b('A:'+id,t,k,cls,d,title);
const card=t=>'<div class="card">'+t+'</div>';
const row=t=>'<div class="row">'+t+'</div>';
const sub=t=>'<small class="muted">'+t+'</small>';
const grid=t=>'<div class="grid">'+t+'</div>';
const stack=t=>'<div class="stack">'+t+'</div>';
const title=t=>'<h3 class="gold">'+t+'</h3>';
const pick=(name,val,list)=>'<select aria-label="'+name+'" data-a="'+name+'">'+list.map((t,i)=>t?'<option value="'+i+'" '+(+val===i?'selected':'')+'>'+t+'</option>':'').join('')+'</select>';
function unit(h,label='',size=42){
 return face(h.face,size)+'<span class="grow"><b>'+h.name+'</b> · Lv '+h.lv+' '+h.job+'<br>'+sub(label||h.away||'Home')+'</span>'
}
function roster(list,action=h=>'go:A:hero:'+h.id){
 return stack(list.map(h=>b(action(h),unit(h),-1,'a-unit')).join('')||sub('Nobody here yet.'))
}
function hirePrice(){return 18+Math.floor(S.a.hire.id*1.8)}
function guild(){
 const a=S.a,h=a.hire;
 return panel('Guild hall',stack([
  ...(h?[card(title('Help wanted')+row(unit(h,'Speed '+h.spd+' · '+skills[native(h)]))+'<p>'+info[native(h)]+(h.job==='Ranger'?' · Interrupt at speed 6+':'')+'</p>'+
   row(btn('hire','Hire · '+hirePrice(),19,'primary grow',S.gold<hirePrice())+btn('seek','Next')) )]:[title('Guild roster · '+S.heroes.length+'/45'),sub('Every applicant has joined. Story recruits have reserved places.')]),
  link('heroes','Heroes · '+S.heroes.length,2),
  grid([0,1].map(i=>link('fight:'+i,i?'Gulls':'Port',1)).join('')),
  b('go:T:jobs','Job board',11),link('yard','Training yard',13),link('history','Expedition logs',3)
 ].join('')),2)
}
function heroes(){
 let filter=S.a.filter||0;
 let list=S.heroes.filter(h=>!filter||filter===1&&!h.away||filter===2&&h.away||h.job===ranks[filter-3]);
 return panel('Heroes · '+S.heroes.length,
  card(row(pick('roster',filter,['All','Home','Away',...ranks])+link('guild','Recruit',2,'grow')+link('history','Log',13)))+roster(list),2)
}
function hero(h){
 if(!h)return guild();
 const label=h.lv===99?'Mastered':h.xp+' / '+need(h)+' XP';
 const fight=S.a.list.find(p=>p&&!p.done&&p.units.some(u=>u.id===h.id));
 const u=fight?.units.find(u=>u.id===h.id);
 return panel(h.name,card(row(unit(h,(h.away||'Home')+' · '+label,56))+bar(h.xp,need(h))+
 '<p>'+[u?u.hp+'/'+u.max:hp(h),'HP ·',u?u.mp+'/'+u.mana:mp(h),'MP ·',power(h),'ATK ·',armor(h),'DEF ·',h.spd,'SPD'].join(' ')+'</p>'+
 (h.away?b('go:'+locate(h),'Find at '+h.away,1,'wide'):'')+
 row(link('rules:'+h.id,'Tactics',13,'grow')+link('forge:'+h.id,'Gear',6,'grow')))+
 card(title('Equipment')+['blade','shield','mail'].map(k=>'<p>'+k+' · '+(h[k]||k==='blade'?weapons[h[k]][0]:k==='shield'?'Wood shield':'—')+'</p>').join(''))+
 card(title('Borrow a skill')+'<p>'+skills[native(h)]+' · '+info[native(h)]+'</p>'+
 grid(h.learned.filter(k=>k!==native(h)).map(k=>btn('borrow:'+h.id+':'+k,skills[k],icons[k],h.borrow===k?'on':'',!!h.away)).join('')||sub('Train another job first.')))+
 title('Job training')+sub('Learn a job for 18 gold. Switch freely at home. Keep one borrowed skill.')+
 (S.built.includes('yard')?stack(ranks.map((job,j)=>btn('job:'+h.id+':'+j,'<span><b>'+job+' · '+skills[jobs[j]]+'</b><br>'+sub(info[jobs[j]])+'</span>',icons[jobs[j]],h.job===job?'on':'',!!h.away||!h.learned.includes(jobs[j])&&S.gold<18)).join('')):build('yard')),4)
}
function build(k){
 return card('<p>'+(S.flags.outing?'Restore the '+(k==='yard'?'training yard':'smithy')+' in town.':'Complete your first outing to restore this building.')+'</p>'+b('go:build','Build',12,'wide'))
}
function forge(h){
 if(!S.built.includes('smith'))return panel('Smithy',build('smith'),6);
 if(!h)return panel('Smithy',card('Choose a hero. A saber can end a fight one hit sooner. A buckler turns a block into a counterattack.')+roster(S.heroes,h=>'go:A:forge:'+h.id),6);
 return panel('Smithy · '+h.name,card(row(unit(h)))+weapons.map(([name,dmg,desc],j)=>{
  const equipped=h[slots[j]]===j,own=h.bag.includes(j)||!j;
  if(j>=6&&!S.flags.hill||j===5&&!S.flags.bell)return '';
  return card(row(ico(slots[j]==='blade'?22:7)+'<div class="grow"><b>'+name+'</b><br>'+sub(desc)+'</div>'+btn('buy:'+h.id+':'+j,equipped?'Worn':own?'Equip':prices[j]+' G',-1,equipped?'on':own?'good':'',equipped||!!h.away||!own&&S.gold<prices[j])))
 }).join('')+sub('New plans after the bell and Hillpost. Gear binds to its owner.')+link('hero:'+h.id,h.name,2,'wide'),6)
}
const stopRules=['Until victory or defeat','At next camp','After 10 shells','If anyone falls','After 15 shells'];
function route(r){
 const st=S.a.stats[r],name=routes[r];
 let description=['Bring back the ferryman’s bell. A scout is stranded on the cliff path.','Lead the ram off the narrow pass to open the Hillpost shortcut.','A dragon’s shadow stretches over the old mill.','At low tide an underwater king opens the castle gates.','Meet the dragon that remembers your sword.','Every victory raises the water and the danger.'][r];
 return panel(name,card(title(boss[r])+'<p>'+description+'</p>'+sub('Best wave '+st.far+' · Wins '+st.win+(st.win?' · Best loss '+st.best+' HP':'')+(st.camp?' · Camp open':'')))+
 (open(r)?stack((r>=2?b("go:village:"+r,"Visit settlement",0):"")+[0,1].map(i=>status(i).busy?link('fight:'+i,'See '+status(i).label,1):btn('route:'+i+':'+r,(i?'Gulls':'Port')+' · Set up',2,'primary')).join('')):card('Clear '+(r===2?'a crossing to Hillpost':routes[r-1])+' first.')),1)
}
function planView(i){
 if(status(i).busy)return panel('Party on expedition',link('fight:'+i,'See '+status(i).label,2,'wide primary'),1);
 const plan=S.a.plans[i],r=plan.route,team=plan.ids.map(get).filter(Boolean);
 const warnings=team.filter(h=>h.rules.some(([,k])=>k!==8&&!skillset(h).includes(k)));
 return panel((i?'Gulls':'Port')+' party',card(title(routes[r])+row(team.map(h=>face(h.face,30)).join('')+sub(team.map(h=>h.name).join(' · ')||'Select a hero below'))+
 row(pick('route',r,routes.map((t,j)=>open(j)?t:''))+btn('camp:'+i,plan.checkpoint?'Camp 6':'Wave 1',1,'grow',!S.a.stats[r].camp))+
 '<p>'+sub('Pack up to '+Math.min(team.length,S.lunch)+' lunches · +6 HP each')+'</p>'+
 btn('launch:'+i,'Depart',2,'wide primary',!team.length||team.some(h=>h.away)||!open(r)))+
 card(row('<b class="grow">Orders</b>'+pick('mode',plan.mode,modes))+
 '<p>'+row('Return '+pick('stop',plan.stop,stopRules))+'</p>'+row('Potion limit '+pick('potions',plan.potions,['None','One','Two','Three']))+
 btn('boss:'+i,plan.boss?'New boss · Wait for me':'New boss · Fight & log',11,'wide'))+
 (warnings.length?card('<p>Missing skills skip their rule. Replace them in tactics or train a job.</p>'+warnings.map(h=>link('rules:'+h.id,h.name,13)).join('')):'')+
 title('Lineup · '+team.length+' / 3')+sub('Tap to join or leave. The first hero leads.')+
 stack([...team,...S.heroes.filter(h=>!team.includes(h))].map(h=>btn('member:'+i+':'+h.id,unit(h),-1,'a-unit '+(team.includes(h)?'on':''),!team.includes(h)&&(team.length===3||!!h.away))).join(''))+
 link('guild','Recruit',2,'wide'),2)
}
function logs(p){
 return p.log.map((l,i)=>'<p class="'+(!i?'gold':'muted')+'">'+l+'</p>').join('')
}
function result(p,archived=false){
 const i=p.i;
 return panel(routes[p.r]+' · '+p.done,card(title('Wave '+p.w+' / 10')+'<p>'+p.fact+'</p>'+
 '<p>+'+p.gold+' gold · +'+p.shells+' shells · +'+p.xp+' XP each</p>'+sub(p.units.map(u=>get(u.id).name+' Lv '+u.end+(u.end>u.lv?' ↑':'')).join(' · '))+
 '<p>'+p.pots+' potions used. Rested at the inn.</p>'+p.loot.map(t=>'<p class="gold">'+t+'</p>').join(''))+
 (p.reel?.length?btn('replay:'+p.serial+':0','Replay · '+boss[p.r],13,'wide good'):'')+
 (!archived?card(grid(link('plan:'+i,'Set out',2,'primary')+b('home','Town',0)+
 (S.built.includes('smith')?link('smith','Smithy',6):b('go:build','Restore',12))+link('heroes','Heroes',2))):'')+
 (archived?btn('route:'+i+':'+p.r,'Plan another run',2,'wide primary',status(i).busy):'')+title('Turn log · newest first')+logs(p),11)
}
function entry(n){return S.a.history.find(p=>p.serial===n)||S.a.list.find(p=>p?.serial===n&&p.done)}
function reel(p,n){
 if(!p?.reel?.length){closePop();toast('Replay expired.');return}
 const frame=p.reel[n],f=p.foes[0];
 pop(boss[p.r]+' · '+(n+1)+' / '+p.reel.length,card(
   title(frame.label)+row('<b class="grow">'+boss[p.r]+'</b>'+frame.enemy+' HP')+bar(frame.enemy,f.max,'#ff967b')+
   '<p>'+sub((frame.blocked?'Blocked':'Aiming at')+' · '+get(frame.incoming).name)+'</p>'+
   p.units.map((u,i)=>row(face(get(u.id).face,28)+'<div class="grow">'+bar(frame.allies[i],u.max)+'</div>'+frame.allies[i]+' HP')).join(''))+
   grid(btn('replay:'+p.serial+':'+(n-1),'Previous',-1,'',n===0)+btn('replay:'+p.serial+':'+(n+1),'Next',-1,'primary',n===p.reel.length-1))+
   '<p>'+sub(n===p.reel.length-1?p.done:'Health after each ally’s command, before the enemy responds.')+'</p>')
}
function fight(i){
 const p=S.a.list[i];
 if(!p)return planView(i);
 if(p.done){p.unread=false;return result(p)}
 const u=active(p),h=get(u.id);
 if(p.pause==='camp')return panel(routes[p.r]+' · Camp',card(title('The trail divides')+
  '<p>Full supplies restored. Return to this camp on later outings.</p>'+
  row(p.units.map(v=>face(get(v.id).face)).join('')))+
  stack(btn('path:'+i+':0',shortcuts[p.r]+' · Skip wave 7',22,'primary')+sub('Shorter, but three foes ambush you on wave 8.')+
  btn('path:'+i+':1',detours[p.r]+' · All waves',1)+sub(p.r===0&&!get(2)?'Rescue Tansy on wave 8 and unlock ambush tactics.':'Longer route with a smaller wave 8.')+
  btn('home:'+i,'Return to town',0)),1);
 if(p.pause==='boss')return panel('A new foe',card(title(boss[p.r])+sub(threats[p.r])+'<p>Your party is waiting outside the boss room.</p>')+stack(btn('bossfight:'+i+':0','Take command',2,'primary')+btn('bossfight:'+i+':2','Fight and save log',13)+btn('home:'+i,'Return to town',0)),2);
 if(p.pause==='learn')return panel('Shield lesson','<div class="a-teach"></div>'+card(row(unit(get(0),'Pounce blocked'))+'<p>“Aha! Every time it puffs up?”</p>'+title('If a pounce targets me → Guard')+'<p>Teach this rule to Pip. You can let him fight while you fish.</p>')+stack(btn('teach:'+i+':2','Teach & run Auto',13,'primary')+btn('teach:'+i+':1','Teach & suggest moves',13)+btn('teach:'+i+':0','Keep manual control',2)),7);
 const hint=decide(h,p,u);
 let fo=live(p),bossWave=p.w===10;
 const actors=p.units.map(v=>'<span class="a-person '+(v.hp?'':'a-down')+'">'+sprite('hero',v.id===0?'#be5933':v.id===1?'#ffca40':'#568360','#63314d',v.id===1?'#185ad3':'#e33332')+(v.guard?ico(7,21):'')+'</span>').join('');
 const mob=fo.map(f=>'<button aria-label="Target '+f.name+' with '+f.hp+' HP" data-do="A:target:'+p.i+':'+p.foes.indexOf(f)+'" class="a-mob '+(p.target===p.foes.indexOf(f)?'a-selected ':'')+(p.w%5?'':'a-elite')+'">'+sprite(f.key,({slime:['#46efca','#ffc365','#92ee58','#74dfff','#ffa7bc','#de98ff'][p.r],crab:['#ff6136','#cc5193','#a581f4','#24406a','#d4589b','#f34453'][p.r],wing:'#bca9ff',ram:'#d9a461',dragon:p.r===2?'#45c753':'#ff7048'})[f.key],f.key==='slime'?['#239caa','#a65537','#28904a','#1774ab','#bc4a7b','#b647cc'][p.r]:'#85506b')+(bossWave&&!p.r?'<span class="a-bell">'+sprite('bell','#ffca38','#d57719')+'</span>':'')+'</button>').join('');
 let tip=p.target!=null?'Target · '+p.foes[p.target].name+' ('+p.foes[p.target].hp+' HP)':bossWave?(p.r===0?'Tide '+p.tide+' · ':'')+threats[p.r]:p.r===0&&p.w===1&&!p.turns&&!S.flags.outing?'Try Attack twice. Your shield will come in handy soon.':p.w===2&&!S.a.lesson&&danger(p,u)?'It’s puffing up! Guard to block the pounce.':p.w===3&&p.round===1&&!S.flags.outing?'Arc hits both slimes. Cure heals a wounded ally.':p.round===1&&fo.length>1?'Tap a foe to target it or attack the weakest.':p.log[0];
 let intent=fo.map(f=>'<span class="'+(f.heavy?'a-heavy':'')+'">'+(f.stun?'Stunned':(f.heavy?'Pounce ':'Hit ')+blow(p,f,get(f.target))+' → '+get(f.target).name)+'</span>').join('');
 const hpbar=fo.map(f=>'<div class="grow"><div class="row"><small class="grow">'+f.name+'</small><b>'+f.hp+'</b></div>'+bar(f.hp,f.max,'#fe927a')+'</div>').join('');
 const commands=skillset(h).map(k=>btn('turn:'+i+':'+k,skills[k]+(cost(h,k)?' '+cost(h,k):''),icons[k],'vertical '+(hint.k===k&&p.mode===1?'on':''),!!reason(h,u,k,p),skills[k]+' · '+info[k]+(cost(h,k)?' · '+cost(h,k)+' MP':''))).join('');
 const party=p.units.map(v=>b('go:A:hero:'+v.id,face(get(v.id).face,33),-1,'mini '+(u===v?'on':'')+(v.hp?'':' a-fallen'),false,get(v.id).name+' · '+v.hp+' HP')).join('');
 const tools=btn('auto:'+i,'Auto '+(p.mode===2?'✓':'○'),-1,p.mode===2?'good':'')+link('rules:'+h.id,'Tactics',13)+btn('log:'+i,'Map',1);
 return '<section class="panel a-fight">'+head(routes[p.r]+' · '+p.w+' / 10',2)+'<div class="a-battle"><div class="a-scene a-biome'+p.r+'">'+(p.r?'<canvas id="a-region" width="180" height="130" data-region="'+p.r+'"></canvas>':'<div class="a-art"></div>')+'<div class="a-intent">'+intent+'</div><div class="a-party">'+actors+'</div><div class="a-bad">'+mob+'</div></div><div class="a-console">'+
  row(hpbar)+row(party+'<div class="grow"><small>'+h.name+' · '+u.hp+' HP · '+u.mp+' MP</small>'+bar(u.hp,u.max)+'<div style="height:3px"></div>'+bar(u.mp,u.mana,'#50c7ff')+'</div>')+
  '<div class="a-note">'+tip+'</div><div class="a-moves">'+commands+'</div><div class="a-control">'+tools+'</div></div></div></section>'
}
function yard(){
 if(!S.built.includes('yard'))return panel('Training yard',build('yard'),13);
 return panel('Training yard',card(row(unit(get(0),'“Brace as soon as the slime puffs up.”'))+'<p>Choose a hero to teach. Try their last turn again or change the order of their rules.</p>')+roster(S.heroes,h=>'go:A:rules:'+h.id),13)
}
function advice(h){
 const p=h.drill;
 if(!p)return sub('Fight a turn first to preview changes here.');
 const u=active(p),a=decide(h,p,u),strikeTotal=live(p).filter(f=>!f.stun&&f.target===h.id).reduce((v,f)=>v+blow(p,f,h),0);
 return title('Last turn · '+u.hp+' HP · '+u.mp+' MP')+'<p>'+live(p).map(f=>f.name+(f.heavy?' pounce':' hit')).join(' + ')+' · '+strikeTotal+' incoming</p><p>Played '+skills[p.used]+' → now '+skills[a.k]+' ('+(a.index===-1?'fallback':'rule '+(a.index+1))+').</p>'+
 (a.k===1?sub('Blocks all '+strikeTotal+' incoming damage.'):'')+a.notes.map(n=>'<p>'+n+'</p>').join('')
}
function rules(h){
 const enabled=S.built.includes('yard');
 const rows=h.rules.map(([c,k,t],i)=>{
  const skip=!skillset(h).includes(k)&&k!==8;
  return '<div class="a-rule card" data-rule="'+i+'">'+row('<b class="a-grip" aria-label="Drag rule">⠿ '+(i+1)+'</b>'+
  btn('edit:'+h.id+':'+i,pre[c]+'<br>→ '+skills[k]+(k===3?t===1?' · self':' · hurt ally':[2,5,6,1,8].includes(k)?'':' · '+tar[t])+(skip?'<br>Missing skill':''),-1,'grow mini '+(skip?'bad':''),!enabled)+
  (enabled?btn('up:'+h.id+':'+i,'↑',-1,'mini',!i,'Move up')+btn('cut:'+h.id+':'+i,'×',-1,'mini',false,'Remove rule'):''))+'</div>'
 }).join('');
 return panel(h.name+' · Tactics',card('Auto follows the first legal rule. If all skip, attack the weakest. Drag the dots to reorder.')+rows+
 (enabled?grid(btn('edit:'+h.id+':'+h.rules.length,'Add rule',13,'primary',h.rules.length>=7)+
 (h.id===0?btn('teachAll:'+h.id,'Teach party',2):btn('copy:'+h.id,'Copy Pip',2))+
 btn('preset:'+h.id,'Save program',11)+btn('paste:'+h.id,'Load program',11,'',!S.a.preset)):build('yard'))+card(advice(h))+
 link('hero:'+h.id,'Jobs & skills',2,'wide'),13)
}
function edit(h,j,k2){
 let [c,k,t]=h.rules[j]||[8,0,0];
 k=k2??k;
 const cond=pre.map((v,n)=>n===7&&!S.flags.scout?'':v);
 pop('Rule '+(j+1)+' · '+h.name,stack('When'+pick('condition',c,cond)+'Do'+pick('skill',k,skills.map((v,n)=>v+(n===8?'':!skillset(h).includes(n)?' · missing':cost(h,n)?' · '+cost(h,n)+' MP':'')))+
 'Target<div id="a-target">'+pick('target',t,targets(k))+'</div><p id="a-skill">'+info[k]+'</p>'+btn('set:'+h.id+':'+j,'Save rule',13,'primary')))
 modal.querySelector('[data-a="skill"]').onchange=e=>{
  const v=+e.target.value;
  $('#a-target').innerHTML=pick('target',0,targets(v));
  $('#a-skill').textContent=info[v]
 }

}
function targets(k){
 return k===3?['Lowest HP %','Self']:k===1||k===8?['Self']:k===6?['Whole party']:k===2||k===5?['All enemies']:tar
}
function navLog(p){
 pop(routes[p.r]+' · '+p.w+' / 10',card(title(p.w<6?'Start → Midboss → Camp':'Camp → '+(p.path==='sand'?shortcuts[p.r]:detours[p.r])+' → Boss')+
 sub('+'+p.gold+' G · '+p.shells+' shells · '+p.pots+' potions used')+
 p.units.map(v=>'<p>'+get(v.id).name+' · '+v.hp+' / '+v.max+' HP · '+v.mp+' MP</p>').join(''))+
 grid(btn('turn:'+p.i+':8','Potion',15,'',!potion(p))+btn('home:'+p.i,'Recall',0,'bad'))+title('Recent turns')+logs(p))
}
function viewPage(){
 const [,key,n]=page.split(':'),i=+(n||0);
 switch(key){
  case 'fight':return fight(i);
  case 'heroes':return heroes();
  case 'hero':return hero(get(i));
  case 'guild':return guild();
  case 'yard':return yard();
  case 'smith':return forge();
  case 'forge':return forge(get(i));
  case 'rules':return rules(get(i));
  case 'route':return route(i);
  case 'plan':return planView(i);
  case 'logbook':return entry(i)?result(entry(i),true):panel('Archived','Expedition expired. '+link('history','Show recent outings',11),11);
  case 'history':return panel('Recent outings',stack(S.a.history.map((p,i)=>link('logbook:'+p.serial,routes[p.r]+' · '+p.done+' · '+p.w+'/10',11)).join('')||'No outings yet.'),11);
  case 'old':return S.a.history[i]?result(S.a.history[i],true):guild();
  default:return guild()
 }
}
function confirmLaunch(i){
 const plan=S.a.plans[i];
 if(!launch(i)){toast('Choose a free team first.');render();return}
 go('A:fight:'+i)
}
function act(cmd){
 const [,action,num,extra,target]=cmd.split(':'),i=+num,j=+extra;
 const a=S.a,h=get(i),p=a.list[i],plan=a.plans[i];
 switch(action){
 case 'replay':reel(entry(i),j);return;
 case 'target':
  if(!p||p.done||p.pause||!p.foes[j]?.hp)break;
  p.target=p.target===j?null:j;p.mode=0;break;
 case 'log':navLog(p);return;
 case 'turn':
  if(!p||p.done||p.pause)break;
  if(target===undefined&&j===3&&standing(p).length>1){
   pop('Cure',stack(standing(p).map(u=>btn('turn:'+i+':3:'+u.id,get(u.id).name+' · '+u.hp+'/'+u.max+' HP',15)).join('')));return
  }
  closePop();turn(p,j,0,false,target===undefined?null:+target);if(!p.done)sound('hit');break;
 case 'auto':p.mode=p.mode===2?0:2;p.elapsed=0;plan.mode=p.mode;break;
 case 'home':
  if(!p||p.done)break;
  pop('Recall the party?','<p>Keep all gold, XP and supplies earned. The run ends here.</p>'+btn('recall:'+i,'Return now',0,'primary wide'));return;
 case 'recall':
  if(p&&!p.done)finish(p,'Recalled');closePop();break;
 case 'path':
  if(!p||p.pause!=='camp')break;
  p.path=j?'cliff':'sand';p.pause='';p.units=p.units.map(v=>{let u=first(get(v.id));u.lv=v.lv;u.hp=u.max+=v.lunch||0;return u});spawn(p);break;
 case 'bossfight':p.pause='';p.mode=j;break;
 case 'teach':
  if(!p||p.pause!=='learn')break;
  if(j){learnPounce(get(0));report('Pip learned Guard','Pounce targets me → Guard.','A:rules:0')}
  plan.mode=p.mode=j;p.pause='';p.elapsed=0;break;
 case 'member':
  if(status(i).busy||!get(j))break;
  if(plan.ids.includes(j))plan.ids=plan.ids.filter(id=>id!==j);
  else if(plan.ids.length<3&&!get(j).away)plan.ids.push(j);
  break;
 case 'camp':plan.checkpoint=!plan.checkpoint;break;
 case 'boss':plan.boss=!plan.boss;break;
 case 'route':if(!status(i).busy&&open(j)){plan.route=j;plan.checkpoint=false;go('A:plan:'+i)}return;
 case 'launch':confirmLaunch(i);return;
 case 'hire':{
  if(!a.hire)break;const price=hirePrice();
  if(!a.hire||S.gold<price||S.heroes.length>=45)break;
  S.gold-=price;S.heroes.push(a.hire);toast(a.hire.name+' joins the guild!');
  a.hire=a.hire.id<44?create(a.hire.id+1):null;sound('coin');break
 }
 case 'seek':{
  if(!a.hire)break;
  const id=a.hire.id,j=1+(ranks.indexOf(a.hire.job)%5);
  a.hire=create(id);a.hire.job=ranks[j];a.hire.learned=[jobs[j]];
  a.hire.rules=[[1,1,0],[3,1,0],[j===2||j===4?4:j===3?5:j===1?6:2,jobs[j],0],[8,0,0]]
 }
  break;
 case 'borrow':if(!h.away&&h.learned.includes(j))h.borrow=j;break;
 case 'job':
  if(h.away||!S.built.includes('yard')||h.job===ranks[j])break;
  if(!h.learned.includes(jobs[j])){
   if(S.gold<18)break;
   S.gold-=18;h.learned.push(jobs[j])
  }
  if(!h.borrow||h.borrow===jobs[j])h.borrow=native(h);
  h.job=ranks[j];break;
 case 'buy':
  if(h.away||!S.built.includes('smith')||j>=6&&!S.flags.hill||j===5&&!S.flags.bell)break;
  if(j&&!h.bag.includes(j)){
   if(S.gold<prices[j])break;
   h.bag.push(j);S.gold-=prices[j];sound('coin')
  }
  h[slots[j]]=j;break;
 case 'copy':h.rules=clones(get(0).rules);toast('Pip passed on the program.');break;
 case 'teachAll':{
  const team=a.plans.find(q=>q.ids.includes(i)&&q.ids.length>1);
  const peers=team?.ids.map(get).filter(v=>v&&v!==h);
  if(!peers?.length){toast('Add a teammate in a party lineup first.');return}
  pop('Teach the party','<p>Replace the rules of '+peers.map(v=>v.name).join(', ')+' with '+h.name+'’s program? Missing skills are skipped.</p>'+btn('teachYes:'+i,'Teach',13,'primary'));return
 }
 case 'teachYes':{
  const team=a.plans.find(q=>q.ids.includes(i)&&q.ids.length>1);
  team.ids.map(get).filter(v=>v&&v!==h).forEach(v=>v.rules=clones(h.rules));closePop();toast('Program copied.');break
 }
 case 'preset':a.preset=clones(h.rules);toast('Program saved.');break;
 case 'paste':if(a.preset)h.rules=clones(a.preset);break;
 case 'edit':edit(h,j);return;
 case 'set':
  if(!S.built.includes('yard'))break;
  h.rules[j]=['condition','skill','target'].map(name=>+modal.querySelector('[data-a="'+name+'"]').value);
  closePop();break;
 case 'up':if(j>0)h.rules.splice(j-1,0,h.rules.splice(j,1)[0]);break;
 case 'cut':h.rules.splice(j,1);break
 }
 render()
}
// Repaint the five inland and offshore skies from a stable seed so the
// scenery behind a fight does not jump while the player takes a turn.
function panorama(el,r){
 const ctx=el.getContext('2d');
 const [sky,haze,far,near,high,mid,low]=[
  [],['#5ba6d7','#fbe9af','#778ba1','#485978','#ffe798','#d89654','#633c43'],
  ['#529caa','#d2ffcb','#658862','#267257','#b9ed79','#72ac4a','#2d5946'],
  ['#102d65','#16c2cc','#276194','#143f67','#a7dfcd','#65acbe','#225276'],
  ['#362560','#fd9f94','#7f598a','#453366','#fce4ff','#c8bdeb','#72549a'],
  ['#111635','#315894','#31366e','#242a57','#feb88a','#c57980','#713d67']
 ][r];
 let seed=r*73;
 const R=k=>(k*((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296))|0;
 const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x|0,y|0,w|0,h|0)};
 const oval=(x,y,w,h,c)=>{for(let q=-h;q<=h;q++){const a=w*Math.sqrt(1-q*q/h/h);rect(x-a,y+q,1+2*a,1,c)}};
 rect(0,0,180,130,sky);
 for(let y=0;y<92;y++){ctx.globalAlpha=y/92;rect(0,y,180,1,haze)}
 ctx.globalAlpha=1;
 for(let j=0;j<76;j++)rect(R(180),R(51),r>=3?1:6+R(17),1,'#ffffff72');
 oval(106,31,13,13,r===5?'#ffffd2':'#fff1b6');
 for(let layer=0;layer<2;layer++){
  for(let j=-1;j<12;j++){
   const x=j*18,y=25+layer*21+R(20)-Math.abs(x-90)*.24;
   for(let k=0;k<95-y;k++){
    const z=k*(.5+R(8)/90);
    rect(x-z,y+k,z*2+1,1,layer?near:far);
    rect(x-z,y+k,z+1,1,r===4&&k<10?high:'#ffffff26')
   }
  }
  if(r===1||r===2||r===4){
   for(let j=0;j<52;j++){
    const x=R(180),h=15+R(r===2?48:15),y=87-h;
    rect(x,y,2,h,low);
    for(let k=0;k<h-5;k++){
     const a=Math.sin(k)*1.1+k*.26;
     rect(x-a,y+k,1+2*a,1,r===2?'#204f47':near);
     rect(x-a,y+k,a,1,r===4?'#dabcdf':r===1?'#486060':'#368e52')
    }
   }
  }
 }
 if(r===2){
  for(let i=0;i<36;i++){
   const x=R(180),h=R(12);
   oval(x,h,12,11,'#124747');oval(x,h-3,12,10,'#34933d');oval(x,h-9,12,10,'#77c548')
  }
 }
 if(r===3||r===5){
  rect(0,71,180,24,'#1f779c');
  for(let j=0;j<150;j++)rect(R(180),71+R(24),2+R(14),1,j%2?'#85c3d7':'#0e406d');
  for(let i=0;i<11;i++){
   const x=i*18,y=34+R(20);
   if(r===3){
    rect(x,y,12,86-y,near);rect(x,y,5,86-y,'#2c5f85');rect(x-2,y,16,4,high);
    for(let n=y+8;n<84;n+=9)rect(x,n,12,1,low);
    rect(x+4,y+7,4,5,'#ffe891')
   }else{
    for(let k=0;k<7;k++){
     let a=x,b=96;
     for(let j=0;j<7;j++){
      rect(a,b,4,4,k%2?'#d66080':'#6ddcc7');a+=R(6)-3;b-=R(5)
     }
    }
   }
  }
 }
 rect(0,92,180,38,low);rect(0,93,180,33,mid);rect(0,94,180,25,high);
 for(let i=0;i<300;i++){
  let x=R(180),y=94+R(33);
  rect(x,y,1+R(6),1,y>120?low:'#5b455831')
 }
 for(let j=0;j<58;j++){
  const x=R(180),y=j%2?91:126;
  if(r===1||r===3||r===4){
   rect(x,y,3+R(5),3,low);rect(x+1,y-1,3,3,mid)
  }else{
   rect(x,y-2,2,6,low);rect(x+1,y-1,2,3,r===2?'#2f942d':'#69e5ad');rect(x,y-3,2,2,j%4?'#fff591':'#ff6293')
  }
 }
}
function mounted(){
 const scene=$('#a-region');
 if(scene)panorama(scene,+scene.dataset.region);
 const root=$('#view'),[,key,id]=page.split(':');
 for(const select of root.querySelectorAll('[data-a]')){
  select.onchange=()=>{
   let name=select.dataset.a;
   if(name==='roster')S.a.filter=+select.value;
   else if(key==='plan'||key==='fight'){
    const plan=S.a.plans[id];
    if(name==='route')plan.checkpoint=false;
    plan[name]=+select.value
   }
   save();render()
  }
 }
 if(key==='rules'&&S.built.includes('yard')){
  root.querySelectorAll('.a-grip').forEach(grip=>{
   let from=-1,to=-1;
   grip.onpointerdown=e=>{from=+grip.closest('[data-rule]').dataset.rule;grip.setPointerCapture(e.pointerId)};
   grip.onpointermove=e=>{
    if(from<0)return;
    let row=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-rule]');
    if(row){
     to=+row.dataset.rule;
     root.querySelectorAll('[data-rule]').forEach(v=>v.classList.toggle('a-over',v===row))
    }
   };
   grip.onpointerup=grip.onpointercancel=e=>{
    const rules=get(id).rules;
    if(e.type==='pointerup'&&from!==-1&&to!==-1&&to!==from){rules.splice(to,0,rules.splice(from,1)[0]);save()}
    render()
   }
  })
 }
}
return {init,start,status,locate,routes,open,cleared,view:viewPage,mounted,tick,act}
})();
