// Port Minnow east quay. Additional town levels have their own footprint.
// The original nine lots, item codes, port order and trophy IDs never move.
const District=(()=>{
 const buildings=[
  ['Guild annex',2,'+1% expedition XP and two more outings per dispatch.','The old counter had two pigeonholes. The new one has a pigeon.', '#d85d48'],
  ['Enchanters’ academy',23,'One more shard from every expedition victory.','A blackboard full of runes has started correcting its own spelling.', '#996de0'],
  ['Shipyard',1,'+15% freight and two extra timber per expedition victory.','The shipwright sets a toy boat afloat before the real launch.', '#308fb3'],
  ['Museum',13,'One extra shell on victory. Put the missing pages on display.','A very small child is explaining an exhibit to its inventor.', '#dc9440'],
  ['Row houses',5,'+1 apprentice bunk and longer stays, up to 24 hours.','Every bedroom looks out on a different adventure.', '#df6252'],
  ['Grand league',4,'+8% racing XP and one free packed meal per victory.','There is a grandstand and a tiny grandstand for visiting snails.', '#549456'],
  ['Research hall',7,'+5% profession XP across all eight trades.','The library now lends out telescopes as well as books.', '#4682ac']
 ];
 const pages=[
  ['The midnight batch','Who buys every loaf before sunrise?','A chain of sleepy gulls carries them to the night shift.'],
  ['Return to sender','The oldest runner has one last delivery.','She posts her shoes home and walks the rest barefoot.'],
  ['The winter apple','Keep the saplings warm until their first crop.','Break an apple in half and you have two tiny stained glass windows.'],
  ['The festival knot','Find out who keeps cutting the red string.','A kite has been trying to get down for a week. Someone gives it feet.'],
  ['One last spark','Guide a canary into the cold mine.','It sings through a brass tube. A thousand lamps wink back.'],
  ['First edition','Recover the letters missing from the street signs.','There are six spare letters. The printer spells FRIEND.'],
  ['High water','Help the rain find its way back into the sky.','The citizens stand on their ceilings with their umbrellas open.'],
  ['The quiet note','Find a place where the compass goes still.','Under the school piano is a badly folded note from your first teacher.'],
  ['Snow day','Carry a message to the children across the ice.','Lessons are cancelled. The headmaster has built a sled.'],
  ['Five more minutes','Return the stolen hands of the little clock.','You stay until your younger self has fallen asleep.'],
  ['The paper guard','Fold a door into the empty palace.','The queen cuts a crown for every child. No more bowing.'],
  ['A light left on','Escort the school atlas back to its first reader.','The map is on the school wall now. There is a blank space for you.']
 ];
 const tests=[
  ['Escort the travelers from wave one.',p=>p.escort],
  ['Use a Link attack and bring everyone home.',p=>p.links&&!p.fallen],
  ['Take the short path with no potions.',p=>p.path==='sand'&&!p.pots],
  ['Bring a pair of heroes and take the long path.',p=>p.units.length===2&&p.path==='cliff'],
  ['Use two different job skills or spells.',p=>p.casts?.length>=2],
  ['Win without losing a hero or using a potion.',p=>!p.fallen&&!p.pots]
 ];
 const state=()=>S.d,lv=i=>state()?.levels?.[i]||0;
 const nav=(p,t,n=-1,c='')=>b('go:'+p,t,n,c);
 const card=t=>'<div class="card">'+t+'</div>',grid=t=>'<div class="grid">'+t+'</div>',muted=t=>'<small class="muted">'+t+'</small>';
 const npc=h=>face(h.face,38)+'<span class="grow">'+esc(h.name)+' · '+h.job+'<br>'+muted('Lv '+h.lv+' · Gen '+(h.gen||1))+'</span>';
 const veterans=()=>S.heroes.filter(h=>h.retired);
 const learned=()=>Object.values(state().books).filter(n=>n>=3).length;
 function migrate(){
  S.d??={};S.shake??=true;S.reduce??=false;S.fast??=false;
  const s=state();s.levels??=Array(7).fill(0);s.orders??=[null,null];s.lessons??=[];s.books??={};
  s.dispatch??=[0,0];s.logs??=['',''];s.graduates??={};s.patrons??={};
  for(const h of veterans())s.patrons[h.id]??=h.retired.student
 }
 function validate(){
  const s=state(),ok=x=>{if(!x)throw Error('Incompatible quay save')},valid=(n,max)=>Number.isInteger(n)&&n>=0&&n<=max;
  ok(s.levels.length===7&&s.levels.every(n=>valid(n,5)));
  ok(Array.isArray(s.lessons)&&s.lessons.length<=1+lv(4)&&new Set(s.lessons.map(t=>t.id)).size===s.lessons.length);
  for(const t of s.lessons)ok(G.heroes(t.id)?.away==='Apprentice'&&t.left>0&&t.left<=t.time&&t.time<=86400&&valid(t.focus,2)&&valid(t.xp,150000)&&valid(t.trade,600)&&valid(t.mastery,150));
  ok(Object.entries(s.books).every(([k,n])=>valid(+k,11)&&valid(n,3)));
  ok(Object.entries(s.patrons).every(([k,n])=>G.heroes(+k)?.retired&&G.heroes(n)));
  ok(Object.entries(s.graduates).every(([k,n])=>G.heroes(+k)&&valid(n,3)));
  ok(Array.isArray(s.orders)&&s.orders.length===2&&s.orders.every(o=>!o||valid(o.left,13)&&valid(o.goal,2)&&valid(o.serial,1e9))&&s.dispatch.length===2&&s.logs.length===2&&s.logs.every(k=>typeof k==='string'))
 }
 function banner(){
  const a=Atlas.progress();
  return '<div class="d-links">'+nav('A:atlas','<span class="grow">School atlas · '+a.cleared+'/'+a.total+'<br>'+muted('Next · '+a.name)+'</span>',1,'wide')+
   '<div class="d-picks">'+nav('K:home','Equipment',22,'vertical')+nav('P:home','Professions',7,'vertical')+nav('D:home','East quay',12,'vertical')+'</div></div>'
 }
 const total=()=>state().levels.reduce((n,v)=>n+v,0);
 const skyline=()=>'<div class="d-sky"><canvas id="quay" width="200" height="83" aria-label="East quay buildings"></canvas><b>East quay · '+total()+'/35</b></div>';
 function home(){
  const s=state(),a=Atlas.progress();
  return panel('Beyond the ferry',skyline()+
   grid(nav('D:build','Build',12,'primary')+nav('D:study','Apprentices · '+s.lessons.length,7))+
   '<h3>Guild work</h3>'+card(grid([0,1].map((i)=>nav('D:orders:'+i,A.crews[i]+(s.orders[i]?' · '+s.orders[i].left:' orders'),11)).join(''))+
   '<p>'+muted('Dispatch a trained party while you play. Reserve a bunk for longer lessons while you’re away.')+'</p>')+
   (!Atlas.ready()?'':card('<h3 class="gold">The missing pages</h3>'+bar(learned(),12)+
    '<p>'+(a.cleared>=9?'Revisit cleared chapters with a different party or a harder crossing.':'Finish Breadwind Bay in the school atlas to find the first page.')+'</p>'+
    grid(nav('A:atlas','Atlas · '+a.stars+'/432',1)+nav('D:pages','Pages · '+learned()+'/12',13))))+
   (G.known('sky')?nav('D:houses','Teaching families · Gen '+S.g.generation,2,'wide'):'')+
   '<h3>Local services</h3>'+grid(nav('K:home','Equipment',22)+nav('P:home','Professions',7)+nav('build','Town works',12)+nav('G:invest','Improve town',12)),12)
 }
 function price(i){
  const n=lv(i),factor=[1,3,9,24,60][n];
  return {gold:factor*(85+i*12),wood:Math.ceil((9+(i%3)*3)*factor**.78),ore:Math.ceil((6+(i%4)*2)*factor**.78)}
 }
 const needed=i=>[0,5,25,75,160][lv(i)];
 function works(){
  const seals=Atlas.progress().stars;
  return panel('Build the east quay',skyline()+'<p class="gold">'+(Atlas.ready()?seals+' seals · ':'')+num(S.gold)+'g · '+num(S.wood)+' timber · '+num(S.ore)+' ore</p>'+
   '<p>'+muted(Atlas.ready()?'Earn a seal for the first victory at each route and difficulty. You keep them when building. Each level adds its benefit again.':'The first level of each building needs only gold and supplies.')+'</p>'+
   buildings.map(([name,icon,line,story,color],i)=>{
    const max=lv(i)===5,cost=price(i);
    return '<div class="card d-house" style="--roof:'+color+'">'+
     '<div class="row">'+ico(icon,27)+'<b class="grow">'+name+'</b><span class="gold">'+lv(i)+'/5</span></div><p>'+line+'</p>'+
     (lv(i)?'<p>'+muted(story)+'</p>':'')+
     (max?'<b class="gold">Complete</b>':seals<needed(i)?Atlas.ready()?nav('A:atlas','Earn '+(needed(i)-seals)+' more seals',1,'wide'):'<p>'+muted('The next level needs '+needed(i)+' seals from the school atlas, past Starfall Peak.')+'</p>':
      b('D:build:'+i+(lv(i)?':'+lv(i):':0'),(lv(i)?'Improve':'Build')+' · '+num(cost.gold)+'g · '+cost.wood+' wood · '+cost.ore+' ore',12,'wide',!G.afford(cost)))+'</div>'
   }).join(''),12)
 }
 function build(i,n){
  if(!buildings[i]||lv(i)>=5||lv(i)!==n||Atlas.progress().stars<needed(i))return;
  const cost=price(i);if(!G.afford(cost))return;
  for(const k in cost)S[k]-=cost[k];
  state().levels[i]++;
  report(buildings[i][0]+' · Lv '+lv(i),buildings[i][3],'D:build');
  render();Juice.cue('wood');Juice.burst('wood',document.querySelectorAll?.('.d-house')?.[i]);toast(buildings[i][0]+' · Lv '+lv(i))
 }
 function nextTest(r){
  const j=state().books[r]||0;if(j>=3)return;
  const id=r*9+([2,5,8][j]),rank=[0,1,2][j],test=tests[(r+j*2)%tests.length];
  return {id,j,test,rank}
 }
 function record(p){
  if(!S.d)return;
  Haul?.trip(p);
  if(lv(2))S.wood+=2*lv(2);
  if(lv(3))S.shells+=lv(3);
  if(lv(5))S.lunch+=lv(5);
  if(lv(2)||lv(3)||lv(5))p.loot.push('East quay · +'+lv(2)*2+' wood · +'+lv(3)+' shells · +'+lv(5)+' meals.');
  if(!Atlas.valid(p.chart))return;
  const r=Atlas.trails[p.chart].region,q=nextTest(r);
  if(!q||p.skipped||!Atlas.won(r*9+8)||p.chart!==q.id||p.rank<q.rank||!q.test[1](p))return;
  const gold=(r+1)*(q.j+1)*90;
  state().books[r]=q.j+1;S.gold+=gold;S.kit.shards+=8+4*q.j;
  const text=pages[r][0]+' · '+(q.j+1)+'/3 · +'+gold+'g and '+(8+4*q.j)+' shards.'+(q.j===2?' '+pages[r][2]+' Permanent +1% expedition gold.':'');
  p.loot.push(text);report('Missing page · '+Atlas.chapters[r].name,text,'D:pages')
 }
 function journal(){
  if(!Atlas.ready())return Atlas.sealed();
  return panel('The missing pages','<p>Finish a chapter to find a torn page. Recover its three pieces in order. Start at wave one on the named difficulty or higher. Each page adds 1% expedition gold permanently.</p>'+
   pages.map(([name,quest,ending],r)=>{
    const q=nextTest(r);
    if(!Atlas.won(r*9+8))return nav('A:atlas:'+r,'Finish '+Atlas.chapters[r].name,1,'wide');
    const ready=q&&Atlas.open(q.id,q.rank),unlocked=q&&[2,1,0].find(j=>Atlas.open(q.id,j));
    return card('<h3 class="gold">'+(q?q.j+'/3':'★')+' · '+name+'</h3><p>'+(q?quest:ending)+'</p>'+
     (q?'<b>'+Atlas.trails[q.id].name+' · '+Atlas.names[q.rank]+'</b><p>'+q.test[0]+'</p>'+
     nav('A:trail:'+q.id+':'+(ready?q.rank:unlocked),ready?'Prepare a party':'Unlock '+Atlas.names[q.rank],2,'wide'):''))
   }).join(''),13)
 }
 // Paid sessions are one finite task, never a chain of new actions on resume.
 const hours=()=>[8,10,12,16,20,24][lv(4)];
 const program=focus=>['Fieldwork','Job practice','Research'][focus];
 function terms(h,minutes,focus){
  const teacher=veterans().find(x=>state().patrons[x.id]===h.id);
  const rate=Math.sqrt(minutes/15)*(teacher?1.5:1);
  const mastery=Math.min(150-A.jobXP(h),Math.ceil(rate*(focus===1?14:4)));
  const xp=Math.ceil((25+Math.min(100,h.lv)**1.7)*rate*(focus===0?2:.5));
  const trade=Math.ceil(rate*(focus===2?24:4));
  return {gold:20+Math.ceil(minutes/6),xp,mastery,trade,teacher:teacher?.name}
 }
 function school(){
  const s=state(),n=1+lv(4);
  return panel('Apprenticeships',card('<h3>'+s.lessons.length+'/'+n+' bunks · up to '+hours()+' hours</h3>'+
   '<p>Reserve a lesson with gold. Time passes while away unless paused in Settings. Assign a veteran teacher for 50% more training. Each hero’s first three graduations add 1% guild XP apiece, up to 12% total.</p>'+
   (G.known('sky')?nav('D:houses','Teaching families',13,'wide'):'')+
   s.lessons.map(t=>'<div class="row d-line">'+npc(G.heroes(t.id))+'<div>'+program(t.focus)+'<br><span data-lesson="'+t.id+'">'+timer(t)+'</span></div>'+b('D:ask:'+t.id,'Recall',-1,'mini')+'</div>').join(''))+
   S.heroes.filter(h=>!h.retired&&!h.away).map(h=>b('go:D:course:'+h.id,npc(h)+muted((s.graduates[h.id]||0)+'/3'),-1,'d-line wide',s.lessons.length>=n)).join(''),7)
 }
 function course(h){
  return panel(h.name+' · Lessons',card('<div class="row">'+npc(h)+'</div><p>Pick one prepaid stay. Recall early for partial credit and no refund. Training takes this hero off the road.</p>')+
   [0,1,2].map(f=>card('<h3>'+program(f)+'</h3>'+[15,120,hours()*60].map(m=>{
    const t=terms(h,m,f);
    return b('D:study:'+h.id+':'+m+':'+f,'<span class="grow">'+(m<60?m+' min':m/60+' hr')+' · '+t.gold+'g'+(t.teacher?' · '+t.teacher:'')+'<br>'+muted('+'+(h.lv===200?0:t.xp)+' XP · +'+t.mastery+' mastery · +'+t.trade+' exploration XP')+'</span>',7,'wide d-line',!!h.away||S.gold<t.gold||state().lessons.length>=1+lv(4))
   }).join(''))).join(''),7)
 }
 function enroll(id,m,focus){
  const h=G.heroes(id),s=state();
  if(!h||h.away||h.retired||![15,120,hours()*60].includes(m)||!program(focus)||s.lessons.length>=1+lv(4))return;
  const termsNow=terms(h,m,focus);if(S.gold<termsNow.gold)return;
  S.gold-=termsNow.gold;h.away='Apprentice';
  s.lessons.push({id,time:m*60,left:m*60,focus,...termsNow});go('D:study')
 }
 function grant(t,frac){
  const h=G.heroes(t.id),s=state();
  h.away='';const xp=h.lv===200?0:Math.floor(frac*t.xp),trade=Math.floor(frac*t.trade);
  A.addXP(h,xp);const mastery=A.master(h,Math.floor(frac*t.mastery));
  if(trade)P.gain('explore',trade);
  if(frac===1)s.graduates[h.id]=Math.min(3,(s.graduates[h.id]||0)+1);
  report(h.name+(frac===1?' graduated':' returned early'),program(t.focus)+' · +'+xp+' XP · +'+mastery+' mastery · +'+trade+' exploration XP.','A:hero:'+h.id)
 }
 function advance(dt){
  const s=state();if(!s.lessons.length)return false;
  const n=s.lessons.length;
  s.lessons=s.lessons.filter(t=>{t.left-=dt;if(t.left>0)return true;grant(t,1);return false});
  return s.lessons.length!==n
 }
 const timer=t=>Math.floor(t.left/3600)+'h '+Math.floor(t.left/60%60)+'m '+Math.ceil(t.left%60)+'s';
 function houses(){
  const list=veterans();
  return panel('Teaching families',card('<h3 class="gold">Generation '+S.g.generation+'</h3><p>Retired heroes teach a successor, keep a town post and pass on one piece of equipment. Each additional generation gives +2% expedition XP, up to 20%. A veteran also tutors one apprentice. Set a new pupil between lessons.</p>'+
   nav('G:crew','Arrange a retirement',2,'wide'))+list.map(h=>{
    const pupil=G.heroes(state().patrons[h.id]??h.retired.student);
    return card('<div class="row">'+npc(h)+muted(h.away)+'</div><p>Successor · '+G.heroes(h.retired.student).name+' · '+G.skillNames[h.retired.skill]+'</p>'+
     b('D:pupil:'+h.id,'Tutoring · '+pupil.name,7,'wide'))
   }).join(''),13)
 }
 const bonus=k=>!S.d?0:k==='xp'?lv(0)+Math.min(12,Object.values(state().graduates).reduce((v,n)=>v+n,0))+Math.min(20,2*(S.g.generation-1)):k==='gold'?learned():0;
 // A dispatch is a visible-play convenience. Only a player tap can start it.
 // It has no stored launch authority after suspension, refresh or import.
 const goals=['Finish the set','Collect 20 ore','Find Legendary gear'];
 const limit=()=>3+2*lv(0);
 function hallmark(i){
  const p=S.a.plans[i];
  return [p.ids.join(','),p.route,p.chart,p.rank,p.escort,p.mode,p.stop,p.campOrder,p.checkpoint,p.goal,p.potions].join(':')
 }
 function ready(i){
  const p=S.a.list[i],q=S.a.plans[i];
  if(!p||p.done!=='Victory'||p.voyage||G.voyage(i))return 'Finish a route with this party first.';
  if(q.ids.join()!==p.units.map(u=>u.id).join()||(q.chart>=0?q.chart!==p.chart||q.rank!==p.rank:p.chart>=0||q.route!==p.r))return 'Win on this route with this lineup first.';
  if(q.ids.some(id=>G.heroes(id).away))return 'Wait for everyone to return.';
  if(q.mode!==2||!q.campOrder||q.potions!==0||q.stop!==0)return 'Set Auto, a camp path, no potions and return at victory or defeat.';
  return ''
 }
 function orders(i){
  const o=state().orders[i],q=S.a.plans[i],note=ready(i),name=Atlas.trails[q.chart]?.name||A.routes[q.route];
  return panel(A.crews[i]+' · Dispatch',card('<h3 class="gold">'+esc(name)+'</h3>'+
    '<p>Repeat a cleared route while the game is open. Stop on a loss, an order change or leaving the app. Only the current trip can finish while away.</p>'+
    (o?'<b>'+goals[o.goal]+' · '+o.left+' trips left</b><p>Food budget remaining · '+o.food+'</p>'+b('D:stop:'+i,'Stop after this trip',-1,'wide bad'):
     '<p>'+muted(state().logs[i]||'Launch a full set or stop early at a goal.')+'</p>'+
      (note?'<p>'+note+'</p>'+nav('A:plan:'+i,'Review party plan',2,'wide'):
      '<p>Up to '+limit()+' trips · no potions. Each trip packs up to one meal per hero. Stop if another trip would exceed a total of '+(limit()*q.ids.length)+' lunches.</p>'+
       '<div class="stack">'+goals.map((g,j)=>b('D:dispatch:'+i+':'+j,g,2,j===0?'primary':'')).join('')+'</div>')))+
   (o?b('party:'+i,'Follow party',2,'wide primary'):'')+nav('D:home','East quay',12,'wide'),11)
 }
 let live=[null,null];
 function stop(i,reason='Order cancelled'){
  const s=S?.d;if(!s?.orders[i])return;
  const o=s.orders[i];s.logs[i]=reason+' · '+o.wins+' repeat wins.';
  s.orders[i]=live[i]=null;report('Dispatch · '+A.crews[i],s.logs[i],'D:orders:'+i)
 }
 function suspend(){for(const i of [0,1])stop(i,'Dispatch ended on leaving the app')}
 function run(i,o){
  if(G.away||document.hidden||o!==live[i]||!o.left||o.hash!==hallmark(i)||ready(i))return false;
  const meals=Math.min(S.lunch,S.a.plans[i].ids.length);
  if(meals>o.food||!A.repeat(i))return false;
  o.food-=meals;o.serial=S.a.list[i].serial;o.left--;o.wait=0;return true
 }
 function dispatch(i,goal){
  if(![0,1].includes(i)||!goals[goal]||ready(i)||S.d.orders[i]||G.away||document.hidden)return;
  const o=live[i]={hash:hallmark(i),goal,left:limit(),food:limit()*S.a.plans[i].ids.length,ore:S.ore,wins:0};
  if(!run(i,o)){live[i]=null;return}
  S.d.orders[i]=o;render();save()
 }
 function update(i,o,dt){
  if(G.away||document.hidden||o!==live[i])return stop(i,'Dispatch ended on leaving the app');
  const p=S.a.list[i];
  if(p?.serial!==o.serial||o.hash!==hallmark(i)||p.mode!==2||p.pause)return stop(i,'Orders changed');
  if(!p.done||modal.open)return;
  if(p.done!=='Victory')return stop(i,p.done);
  if((o.wait+=dt)<2)return;
  o.wins++;
  if(o.goal===1&&S.ore-o.ore>=20||o.goal===2&&Kit.find(p.findId)?.tier>=4)return stop(i,'Goal reached');
  if(!o.left)return stop(i,'Set complete');
  if(!run(i,o))stop(i,'Party unavailable')
 }
 function tick(dt){
  const s=state();let change=s.lessons.length&&advance(dt);
  for(const i of [0,1])if(s.orders[i]){
   const old=s.orders[i].serial;
   update(i,s.orders[i],dt);
   if(old!==s.orders[i]?.serial){change=true;if(!modal.open&&page==='A:fight:'+i)render()}
  }
  if(change){save();if(page.startsWith('D:')&&!modal.open)render()}
  if(page==='D:study')for(const t of s.lessons){
   const el=$('[data-lesson="'+t.id+'"]');if(el&&el.textContent!==timer(t))el.textContent=timer(t)
  }
 }
 function act(cmd){
  const [,task,j,k,l]=cmd.split(':'),i=+j;
  if(!S.flags.outing)return;
  switch(task){
   case 'build':return build(i,+k);
   case 'study':return enroll(i,+k,+l);
   case 'ask':return pop('Recall '+G.heroes(i).name+'?','<p>Keep progress so far. No refund or graduation bonus.</p>'+b('D:recall:'+i,'Recall now',7,'wide'));
   case 'recall':{
    const t=state().lessons.find(t=>t.id===i);if(!t)return;
    grant(t,1-t.left/t.time);state().lessons=state().lessons.filter(a=>a!==t);closePop();break
   }
   case 'pupil':return pop('Choose a pupil','<p>Each veteran can tutor one active hero. Only one tutor bonus applies per pupil. Changes apply to the next lesson.</p>'+S.heroes.filter(h=>!h.away).map(h=>b('D:assign:'+i+':'+h.id,npc(h),-1,'wide d-line')).join(''));
   case 'assign':if(G.heroes(i)?.retired&&G.heroes(+k)&&!G.heroes(+k).away)state().patrons[i]=+k;closePop();break;
   case 'dispatch':return dispatch(i,+k);
   case 'stop':stop(i);break
  }
  render()
 }
 function view(){
  const [,dest,id]=page.split(':');
  if(dest==='course'&&G.heroes(+id))return course(G.heroes(+id));
  if(dest==='orders'&&S.a.plans[id])return orders(+id);
  return ({study:school,home,build:works,pages:journal,houses})[dest]?.()||home()
 }
 function mounted(){
  const el=$('#quay');if(!el)return;
  const g=el.getContext('2d');
  const r=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},ink='#26304e',light='#fff1c6',sea='#2c709b';
  for(const [i,c] of ['#4fa6cc','#68c7dc','#9ae0e1','#e8ebbc','#f5bf88'].entries())r(0,i*10,200,10,c);
  for(let j=0;j<6;j++){
   const x=5+j*39,y=14+(j*137)%19;r(x,y,19,3,light);r(x+3,y-2,12,2,light);r(x+7,y-4,5,2,light)
  }
  r(159,7,15,15,'#ffdf80');r(161,9,11,11,light);
  for(let i=0;i<200;i++){
   const top=40+Math.round(4*Math.sin(i*.16)+3*Math.cos(i*.07));
   r(i,top,1,30,'#709e91');r(i,top+6,1,20,'#366479')
  }
  r(0,58,200,25,sea);r(0,59,200,3,'#6ac9ca');
  for(let j=0;j<66;j++)r(j*47%198,63+j*j%20,j%4+1,1,j%2?'#68cdce':'#409ac2');
  r(0,56,200,5,ink);r(0,56,200,2,'#db9255');
  for(let i=0;i<7;i++){
   const n=lv(i),x=6+i*28,y=47-n*5,color=buildings[i][4];
   r(x-2,59,3,7,ink);r(x+20,59,3,7,ink);
   if(!n){
    for(let j=0;j<2;j++){r(x+j*17,44,2,12,'#704f48');r(x-2,47+j*5,23,2,'#cd905e')}
    r(x+6,49,6,7,ink);r(x+7,50,4,5,'#edb36b');continue
   }
   r(x,y,19,56-y,ink);r(x+1,y,17,55-y,'#f8ce86');r(x+1,y,4,55-y,'#bd7654');
   if(n>=3){r(x+12,y-16,1,12,ink);r(x+13,y-16,7,4,color);r(x+14,y-15,3,1,light)}
   for(let k=0;k<8;k++)r(x-2+k,y-k,23-2*k,2,ink);
   for(let k=0;k<7;k++){r(x+k-1,y-k,21-2*k,1,color);r(x+k-1,y-k,2,1,'#fff1b399')}
   r(x+7,y-4,5,4,ink);r(x+8,y-3,3,3,light);
   for(let j=0;j<n;j++)for(let k=0;k<3;k++){r(x+3+5*k,y+3+5*j,3,4,ink);r(x+4+5*k,y+4+5*j,1,2,'#ffd151')}
   r(x+8,50,5,6,ink);r(x+9,51,3,5,'#93534a');
   // Silhouettes stay legible even on the compact quay postcard.
   if(i===0){
    r(x-1,y-6,6,62-y,ink);r(x,y-4,4,56-y+3,'#bc7651');
    for(let j=0;j<3;j++)r(x-1+j*2,y-8,1,3,ink);
    r(x+1,y-3,2,4,light)
   }else if(i===1){
    for(let j=0;j<9;j++){let m=Math.min(j,8-j);r(x+6-m,y-15+j,m*2+1,1,ink);if(m)r(x+7-m,y-15+j,m*2-1,1,j<5?'#82fff5':'#a478fa')}
    r(x+5,y-13,2,3,light)
   }else if(i===2){
    r(x+4,y+3,12,53-y,ink);r(x+8,40,1,14,light);
    for(let j=0;j<8;j++)r(x+10,41+j,1+j,1,'#ffefd0');
    r(x+2,51,17,3,'#c46435');r(x+4,54,13,1,light)
   }else if(i===3){
    for(let j=0;j<8;j++){const a=Math.round(Math.sqrt(64-j*j));r(x+9-a,y-j,a*2+1,1,ink);r(x+10-a,y-j,a*2-1,1,color)}
    for(let j=0;j<4;j++)r(x+1+j*5,y+2,2,54-y,light);
    r(x+8,y-11,3,3,'#fff382')
   }else if(i===4){
    r(x+2,y-8,4,7,ink);r(x+3,y-7,2,6,'#ffb869');r(x,y+7,19,2,color);
    r(x+2,y-12,3,2,light);r(x-1,y-14,4,2,light)
   }else if(i===5){
    r(x-1,y-8,21,10,ink);r(x,y-7,19,7,color);
    for(let j=0;j<4;j++){r(x+2+4*j,y-5,3,5,'#28666b');r(x+3+4*j,y-6,1,2,light)}
    r(x-1,y+1,21,2,'#ffe6a7');r(x+6,46,8,10,ink);r(x+8,45,4,2,ink)
   }else{
    for(let j=0;j<6;j++){r(x+6+j*2,y-8-j,5,5,ink);r(x+7+j*2,y-7-j,3,3,'#c5e1fc')}
    r(x+18,y-14,2,6,'#fff388')
   }
  }
  r(142,69,29,3,ink);r(145,72,23,2,ink);r(155,53,1,17,ink);
  for(let i=0;i<13;i++)r(157,55+i,1+(i*.8|0),1,light);
  r(146,70,21,1,'#ef9a50')
 }
 return {migrate,validate,bonus,banner,view,act,mounted,record,tick,offline:advance,suspend,stop}
})();
