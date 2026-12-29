'use strict';
const Chronicle=(()=>{
 const g=G.state;
 const nav=(dest,text,n=-1,cls='')=>b('go:'+dest,text,n,cls);
 const link=(dest,text,n=-1,cls='')=>nav('G:'+dest,text,n,cls);
 const btn=(cmd,text,n=-1,cls='',disabled=false)=>b('G:'+cmd,text,n,cls,disabled);
 const card=html=>'<div class="card">'+html+'</div>';
 const grid=html=>'<div class="grid">'+html+'</div>';
 const row=html=>'<div class="row">'+html+'</div>';
 const small=html=>'<small class="muted">'+html+'</small>';
 const grow=html=>'<div class="grow">'+html+'</div>';
 const price=c=>Object.entries(c).map(([k,n])=>n+(k==='gold'?'g':' '+k)).join(' · ');
 const time=n=>Math.floor(Math.ceil(n)/60)+'m '+(Math.ceil(n)%60+'').padStart(2,0)+'s';
 const token=(id,cls='')=>'<canvas width="18" height="18" class="g-token '+cls+'" data-token="'+id+'"></canvas>';
 const poster=(i,kind='')=>'<canvas aria-hidden="true" class="g-scene" width="200" height="78" data-sky="'+i+'" data-kind="'+kind+'"></canvas>';
 const place=(i,kind,tag,name)=>'<div class="g-cover">'+poster(i,kind)+'<div><small>'+tag+'</small><h2>'+name+'</h2></div></div>';
 const talk=(id,who,text)=>'<div class="g-talk">'+row(face(id,44)+grow('<b class="gold">'+who+'</b><p>“'+text+'”</p>'))+'</div>';
 const wait=(kind,i,t)=>'<div class="g-progress" data-task="'+kind+'" data-slot="'+i+'">'+bar(t.time-t.left,t.time)+'<small>'+time(t.left)+'</small></div>';
 function timers(){
  if(!page.startsWith('G:'))return;
  const clock=$('#g-clock');if(clock)clock.textContent=time(90-S.clock%90);
  for(const el of document.querySelectorAll('[data-task]')){
   const list=g()[el.dataset.task],task=Array.isArray(list)?list[+el.dataset.slot]:list;
   if(!task)continue;
   el.querySelector('small').textContent=time(task.left);
   el.querySelector('i').style.width=100*(1-task.left/task.time)+'%'
  }
 }
 function morningBody(){
  const m=g().morning;
  if(!m)return '<p>Send a crew out, start a workshop order or schedule a training session. Your next report will appear here.</p>';
  const changes=['gold','wood','ore','levels','lunch','fish','potions','shells'].map((k,i)=>m[k]?'<span>'+ico([19,18,17,4,24,9,15,3][i])+' +'+num(m[k])+'<br>'+k+'</span>':'').join('');
  return place(0,'','WHILE YOU WERE AWAY',m.seconds>=3600?Math.floor(m.seconds/3600)+'h '+Math.floor(m.seconds/60%60)+'m':time(m.seconds))+
  (changes?'<div class="g-summary">'+changes+'</div>':'')+
  (m.events.length?m.events.map(e=>card('<strong class="gold">'+esc(e.title)+'</strong><p>'+esc(e.text)+'</p>'+(e.link?nav(e.link,'Inspect',-1,'wide mini'):''))).join(''):'<p>Your crews are still at work.</p>')+
  '<p class="muted">Only scheduled work advances. Time, weather and active minigames wait for you.</p>'
 }
 function welcome(){
  if(!g()?.morning?.pending||modal.open)return;
  g().morning.pending=false;
  const next=Places.decisions()[0],m=g().morning;
  pop('Welcome home','<h3>'+ (next?esc(next.title):'Everyone is accounted for.')+'</h3>'+
   '<p>'+['gold','wood','ore','levels','lunch','fish','potions','shells'].filter(k=>m[k]).map(k=>'+'+num(m[k])+' '+k).join(' · ')+'</p>'+
   (next?b('B:road:'+next.to.at(-1),'Visit '+A.crews[+next.to.at(-1)],1,'primary wide'):'')+
   grid(nav('G:morning','Full account',11)+b('close','Continue')));
  Scenes.draw();flush()
 }
 function invest(){
  return panel('Town improvements',place(6,'workshop','RANK '+(G.rank()+1),G.titles[G.rank()])+
   '<p>Expand one district at a time. Track one savings goal at camp. You can still spend your gold freely.</p>'+
   '<p class="gold">'+price({gold:S.gold,wood:S.wood,ore:S.ore})+'</p>'+
   G.projects.map((project,i)=>[...project,i]).sort((a,b)=>Number(b[3]===G.target())-Number(a[3]===G.target())||b[3]-a[3]).map(([title,note,icon,i])=>{
    const cost=G.budget(i),n=g().projects[i];
    return card(row(ico(icon,32)+grow('<b>'+title+'</b>')+'<b class="gold">'+n+' / 4</b>')+
    bar(n,4,'#ffc675')+'<p>'+note+'</p>'+(cost?btn('saving:'+i,G.target()===i?'✓ Tracking · Stop':'Track at camp',11,'wide mini '+(G.target()===i?'on':''))+
    btn('invest:'+i,G.rank()<=n?'Reach rank '+(n+2):'Build · '+price(cost),12,'wide',(!G.afford(cost)||G.rank()<=n)&&(G.rank()<=n?'Earn more guild reputation for the next rank.':shortfall(cost))):small('Fully restored')))
   }).join(''),12)
 }
 function temper(){
  const ready=G.known('drowned')&&S.built.includes('smith');
  return panel('Tempering',place(2,'workshop','THE OLD STEPS','The sunken forge')+
   talk(14,'Old harbor smith','I can work the king’s brass into the straps. That way you can change swords and keep the strength.')+
   (ready?'<p>Each rank adds 1 attack and 2 max HP, even after changing equipment. A hero can have three ranks.</p>'+
    '<p class="gold">'+price({gold:S.gold,ore:S.ore,shells:S.shells})+'</p>'+
    S.heroes.filter(h=>!h.retired).map(h=>{
     const cost=G.forgeCost(h);
     return card(row(face(h.face,39)+grow('<b>'+h.name+' · '+(h.away||h.job)+'</b>')+'<b class="gold">'+(h.temper||0)+' / 3</b>')+
      (cost?btn('temper:'+h.id,price(cost),6,'wide',(!!h.away||!G.afford(cost))&&(unavailable(h)||shortfall(cost))):small('Masterwork')))
    }).join(''):link('bell:2','Restore the smithy and the Drowned bell',6,'wide')),6)
 }
 function orders(){
  return panel('Tide challenges',place(1,'bells','GUILD CHALLENGES',Object.keys(g().honors).length+' of 5 complete')+
   '<p>Depart under the matching tide to take on a charter automatically. Each first win also earns 12 reputation and a grant for 30 class mastery.</p>'+
   G.orders.map(([name,k,,r,note,,story],i)=>{
    const won=g().honors[i],active=G.tide().includes(k),area=A.routes[r];
    return card(row(token([20,8,6,22,3][i])+grow('<b>'+name+'</b><br>'+small(area+' · '+G.bells[i][1]+' bell')))+
     (won?'<p class="gold">Day '+won.day+' · '+won.crew.map(id=>G.heroes(id).name).join(', ')+'</p><p>'+story+'</p>':'<p>'+note+'</p><p class="gold">'+(i+1)*250+' gold</p>'+
      (active?nav('A:route:'+r,area,2,'wide primary'):link(G.known(k)?'bells':'bell:'+i,G.known(k)?i===0?'Check for high water':'Choose a tide':'Find the bell',10,'wide'))))
   }).join('')+
   '<h3>Training grants · '+g().tickets+'</h3>'+(g().tickets?'<div class="stack">'+S.heroes.filter(h=>!h.retired).map(h=>btn('ticket:'+h.id,face(h.face)+grow(h.name+' · '+h.job+' · '+A.jobXP(h)+'/150')+' +30',-1,'',(!!h.away||A.jobXP(h)>=150)&&(unavailable(h)||'Job mastered. Switch jobs before spending a grant.'))).join('')+'</div>':'')+
   '',11)
 }
 // Long-term progress in one list. Each line goes to the room it measures.
 function home(){
  const level=G.rank(),goal=G.thresholds[level+1],s=g(),made=P.keys.reduce((n,k)=>n+P.rank(k),0),tales=S.heroes.filter(h=>G.tale(h).done).length;
  const goals=[
   ['G:bells','Tide bells',10,s.bells.length,5],['G:orders','Tide challenges',11,Object.keys(s.honors).length,5],
   ['G:shelf','Trinkets',23,Object.keys(s.shelf).length,28],['G:tales','Letters',11,tales,S.heroes.length],
   ['G:invest','Town upgrades',12,s.projects.reduce((a,b)=>a+b,0),16],
   ...(S.flags.outing?[['P:home','Trade ranks',7,made,P.keys.length*P.cap]]:[]),
   ['G:sea','Island partners',1,G.links(),6],
   ...(Atlas.ready()?[['A:atlas','Atlas roads',1,Atlas.progress().cleared,108]]:[])
  ];
  return panel('Guild charter',place(6,'bells','RANK '+(level+1)+'   /   '+G.titles.length,G.titles[level])+
   card(row(grow('<b>'+s.rep+(goal?' / '+goal:'')+' reputation</b>')+ico(4))+bar(s.rep,goal||s.rep,'#ffcf6d')+
   '<p class="muted">'+(goal?'Next rank · '+['second training place','second workbench','veteran supply stipend','third training place','third workbench'][level]+'.':'All guild facilities available.')+' Expeditions, crossings, letters, bells and trinkets all earn reputation.</p>'+
   (s.rep>=105?btn('stipend',s.stipend===S.day?'Day '+S.day+' stipend collected':'Collect daily supplies · 2 lunches, 2 potions',24,'wide good',s.stipend===S.day&&'Already collected. Come back next game day.'):''))+
   Places.nextBar()+
   (s.finaleSeen?link('ending','Reread Pip’s letter',11,'wide'):'')+
   '<h3>Progress</h3><div class="g-goals">'+goals.filter(([to])=>G.visible(to)).map(([to,name,icon,have,all])=>
    nav(to,'<span class="grow"><span class="row"><b class="grow">'+name+'</b><small>'+have+' / '+all+'</small></span>'+bar(have,all,'#ffcf6d')+'</span>',icon,'wide')).join('')+'</div>'+World.milestones(),13)
 }
 const hazards=['Chill raises skill costs.','Extra foes join small packs.','Heavy hits steal MP.','A bolt strikes every third round.','Pounces make enemies stronger.'];
 function bells(){
  const s=g(),max=G.known('sky')?2:1;
  const notes=G.tide().map(k=>G.bells.find(x=>x[0]===k)[1]);
  return panel('Tide bells',place(6,'bells',s.bells.length+' OF 5 RECOVERED',notes.join(' + ')||'Quiet water')+
   card('<b>Ring '+(max===2?'up to two bells':'one bell')+'</b><p>Each active danger adds 15% expedition gold and XP. Your crew keeps the conditions it set out in. Ringing another bell replaces the oldest.</p>'+
    (s.ring.length?btn('quiet','Silence all',-1,'wide'):'')+
    (s.ring.includes('ferry')?'<p class="gold">Ferry · '+(G.high()?'high':'low')+' water for <span id="g-clock">'+time(90-S.clock%90)+'</span>. Low water is calm.</p>':''))+
   link('orders','Tide challenges · '+Object.keys(s.honors).length+' / 5',11,'wide')+G.bells.map(([key,name,area,desc],i)=>{
    const yes=G.known(key),selected=s.ring.includes(key);
    return card(row(token([20,8,6,22,3][i],yes?'':'g-grey')+grow('<b>'+name+' bell</b><br>'+small(area))+(yes?btn('ring:'+i,selected?'Silence':'Ring',-1,selected?'on':'good'):link('bell:'+i,'Find')))+
     '<p>'+desc+'</p>'+(yes?'<p class="gold">'+hazards[i]+'</p>'+link('bell:'+i,'Read the story',13,'wide mini'):''))
   }).join('')+(max===1?'<p class="muted">Restore the Sky bell to combine tides.</p>':''),10)
 }
 function bell(i){
  const [k,name,area,desc,story,dest]=G.bells[i],yes=G.known(k);
  const final=[S.flags.hill?'Other crossings':'Choose a crossing','Visit the mill','Enter the forge','Trade islands · Six partner ports','Return to the keeper'];
  const letter=i===3&&yes&&g().ending;
  const next=letter&&g().finaleSeen&&Horizons.next();
  const storyLink=next?b(next.to,'Continue · '+next.title,1,'wide primary')+link('ending','Reread Pip’s letter',11,'wide'):letter?link('ending','Read Pip’s letter',11,'wide primary'):'';
  return panel(name+' bell',place([6,0,2,5,1][i],'bells',yes?'RESTORED':area,name+' bell')+talk([0,3,11,7,10][i],area,yes?story:desc)+
   (yes?storyLink+'<p>'+desc+'</p>'+link('bells','Choose a tide',10,letter?'wide':'wide primary')+nav(['cross','G:workshop','G:workshop','G:sea','W:pier'][i],final[i],1,'wide'):nav(dest,'Search · '+area,1,'wide primary')),10)
 }
 function shelf(){
  const s=g().shelf,n=Object.keys(s).length;
  return panel('Trinket shelf',row(grow('<h3>'+n+' / 28 keepsakes</h3>')+ico(23,32))+bar(n,28,'#ffc767')+
  '<p>Permanent bonuses for both parties. Tap any space to see its story or goal.</p>'+
  '<div class="g-stats">'+Object.entries(G.labels).map(([k,name])=>'<div>'+name+' <b>+'+Math.round(100*(G.bonus(k)-1))+'%</b></div>').join('')+'</div>'+
  G.groups.map(([label,linkTo,icon],j)=>{
   const list=G.treasures.filter(t=>t.group===j);
   return '<div class="g-cabinet">'+row(grow('<strong>'+label+' · '+list.filter(t=>s[t.key]).length+'/'+list.length+'</strong>')+nav(linkTo,'Visit',icon,'mini clear'))+
   '<div class="g-slots">'+list.map(t=>b('go:G:item:'+t.id,token(t.id),-1,s[t.key]?'g-owned':'g-empty',false,t.name+' · '+(s[t.key]?'earned':t.goal))).join('')+'</div></div>'
  }).join(''),23)
 }
 function item(i){
  const t=G.treasures[i],won=g().shelf[t.key],[title,dest,icon]=G.groups[t.group];
  return panel(title+' · '+(i+1)+' / 28','<div class="g-prize">'+token(t.id,won?'':'g-grey')+'<h2>'+t.name+'</h2><b class="gold">+'+t.points+'% '+G.labels[t.stat]+'</b></div>'+
   card('<h3>'+t.goal+'</h3><p>'+(won?(won.day?'Earned on day '+won.day:'From your original guild records')+' · '+esc(won.record)+'<br>Always active.':'Empty space · earn this once to keep it forever.')+'</p>')+
   grid(nav(dest,title,icon,'primary')+link('shelf','Shelf',23)),23)
 }
 function workshop(){
  const s=g(),busy=s.works;
  if(!S.built.includes('smith'))return panel('Workshop','<p>Restore the smithy after your first outing.</p>'+nav('build','Town works',12,'primary wide'),6);
  const contents=busy.map((t,i)=>card('<b>'+G.recipe(t.i).name+'</b>'+wait('works',i,t))).join('');
  const make=i=>{
   const r=G.recipe(i),locked=r.bell&&!G.known(r.bell),gear=r.item==='gear',a=G.artifacts[r.n];
   if(gear&&s.gear.includes(r.n)){
    const holder=S.heroes.find(h=>G.gear(h)===r.n);
    return card(row(token(i)+grow('<b>'+r.name+'</b><br>'+small(holder?'Held by '+holder.name:'Spare'))+link('equip:'+r.n,'Assign',7))+'<p>'+a.effect+'</p>')
   }
   if(gear&&!G.blueprintKnown(r.n))return card('<b>'+r.name+'</b><p class="muted">Find the design at '+G.islands[r.n].name+' or the night auction.</p>');
   const underway=gear&&busy.some(t=>t.i===i);
   return card(row((gear?token(i):ico({ore:17,wood:18,lunch:24,potions:15,shells:3}[r.item],32))+grow('<b>'+r.name+'</b><br>'+small(gear?a.effect:'Makes '+r.n+' '+r.item)))+
    (locked?'<p>Restore the '+r.bell+' bell.</p>':'<p class="gold">'+price(r.cost)+'</p>'+btn('craft:'+i,underway?'In progress':'Start · '+time(r.time),12,'wide',(underway||!G.afford(r.cost)||busy.length>=G.benches())&&(underway?'This project is already on the bench.':busy.length>=G.benches()?'Wait for a workbench to open.':shortfall(r.cost)))))
  };
  return panel('Workshop',place(0,'workshop','BENCHES   '+busy.length+' / '+G.benches(),G.known('drowned')?'The sunken forge':'Harbor smithy')+
   contents+'<p>'+num(S.gold)+'g · '+num(S.wood)+' wood · '+num(S.ore)+' ore · '+num(S.shells)+' shells</p>'+
   '<p class="muted">Orders finish while you are away. Materials are reserved up front.'+(G.hasRole(3)?' Shipwright · 25% faster.':'')+'</p>'+
   G.recipes.map((_,i)=>make(i)).join('')+'<h3>Relics · '+s.gear.length+' / 6</h3><p>Each hero can carry one. Transfer freely between expeditions.</p>'+
   G.artifacts.map(a=>make(10+a.id)).join(''),6)
 }
 function equip(n){
  const owner=S.heroes.find(h=>G.gear(h)===n);
  return panel(G.artifacts[n].name,card(row(token(10+n)+grow(G.artifacts[n].effect)))+'<p>Unequip to pass this on. Equipping a different relic sends the old one back to the forge.</p>'+
   '<div class="stack">'+S.heroes.filter(h=>!h.retired).map(h=>btn('equip:'+h.id+':'+n,face(h.face)+grow(h.name+' · '+(h.away||G.artifacts[G.gear(h)]?.name||h.job))+(h===owner?'Remove':'Equip'),-1,h===owner?'on':'',(!!h.away||!!owner&&owner!==h)&&(unavailable(h)||'Unequip from '+owner.name+' first.'))).join('')+'</div>',7)
 }
 function training(){
  if(!S.built.includes('yard'))return panel('Practice sessions','<p>Restore the practice yard first.</p>'+nav('build','Town works',12,'wide primary'),7);
  const school=g().study;
  return panel('Practice · '+school.length+' / '+G.berths()+' places','<p>Reserve a hero to study their current class. Training continues while away.'+(G.hasRole(0)?' Your mentor adds 4 mastery.':'')+'</p>'+
   school.map((t,i)=>card('<b>'+G.heroes(t.id).name+' · +'+t.xp+' mastery</b>'+wait('study',i,t))).join('')+
   '<p class="gold">'+num(S.gold)+' gold · '+num(S.shells)+' shells</p>'+
   S.heroes.filter(h=>!h.retired&&!school.some(t=>t.id===h.id)).map(h=>card(row(face(h.face)+grow('<b>'+h.name+' · '+h.job+'</b><br>'+small(A.jobXP(h)+' / 150 mastery')))+
   (h.away?'<p>'+h.away+'</p>':A.jobXP(h)>=150?'<p>Mastered</p>':grid([0,1].map(long=>btn('train:'+h.id+':'+long,'<span>+'+((long?16:6)+(G.hasRole(0)?4:0)+2*g().projects[0])+' · '+(long?'8m':'1m 40s')+'<br>'+small(price(G.studyCost(long)))+'</span>',-1,'mini',(school.length>=G.berths()||!G.afford(G.studyCost(long)))&&(school.length>=G.berths()?'Wait for a training place to open.':shortfall(G.studyCost(long))))).join(''))))).join(''),7)
 }
 function sea(){
  if(!G.known('sky'))return panel('The Uncharted Sea',poster(5,'ending')+talk(7,'Old Wick','There used to be six more lights out there. Let’s see if they remember us.')+'<p>Defeat the dragon at Starfall Peak. Restore the Sky bell to sail beyond the old map.</p>'+nav('map','Minnow Sound',1,'primary wide'),1);
  const s=g(),picked=G.island();
  return panel('Trade islands',place(5,'ending','TRADE NETWORK   '+G.links()+' / 6',picked?picked.name:'Minnow Sound')+
  (s.finaleSeen?nav('H:home','Return to the main story',1,'wide'):link('ending','Read Pip’s letter',11,'wide'))+
  (s.freight?card('<b>Trade fleet · '+s.freight.ids.length+' ports</b>'+wait('freight',0,s.freight)):G.links()?btn('freight','Collect cargo from '+G.links()+' ports · 5m',18,'primary wide'):'')+
  (picked?btn('anchor','Return pier and watch to Minnow Sound',0,'wide'):'')+
  '<p>Chart each island by winning its expedition. Restore a settlement for a permanent trade partner. The fleet can collect one shipment from each partner per trip.</p>'+
  G.islands.map(a=>{
   const i=a.id,p=s.ports[i];
   return '<div class="g-isle">'+poster(i)+b('go:G:port:'+i,grow('<b>'+a.name+'</b><br>'+small(p.home?'Trade partner':p.wins?'Charted · help the settlement':G.open(i)?'New waters · '+a.trait:'Clear '+G.islands[i-1].name))+'<span class="gold">'+[p.wins,p.home,p.fish,p.watch].map(x=>x?'◆':'◇').join(' ')+'</span>',-1,'wide',!G.open(i)&&'Clear '+G.islands[i-1].name+' first.')+'</div>'
  }).join('')+
  (G.links()===6?talk(10,'The last light','When I was little, the sea ended here. I can see all the way home now.'):'')+
  '',1)
 }
 const islandHints=['Bring a sweeping attack.','Pierce armor or bring a Mage.','Guard heavy hits to save MP.','Interrupt pounces before rage builds.','Chill makes your skills cost more.','Guard every third round.'];
 function port(i){
  if(!G.open(i))return sea();
  const s=g(),p=s.ports[i],a=G.islands[i],here=G.island()?.id===i;
  return panel(a.name,place(i,'','ISLAND   0'+(i+1)+'   /   06',a.name)+
   card('<h3>'+a.enemy+' · '+a.trait+'</h3><p>'+islandHints[i]+' First clear · '+G.artifacts[i].name+' blueprint.</p>'+
    grid((Hearth.two()?[0,1]:[0]).map(j=>btn('sail:'+i+':'+j,'Send '+A.crews[j],2,j===A.availableParty()&&(p.home||!p.wins||!G.afford(a.needs))?'primary':'',A.status(j).busy&&'Wait for the crew to return or recall them from Run info.')).join('')))+
   card('<h3>'+a.title+'</h3>'+talk(5+i%8,'Harbormaster',p.home?a.after:a.before)+
    '<p>Trade cargo · '+G.cargo(i).reverse().join(' ')+'</p>'+
    (p.home?link('sea','Fleet · trade partner',1,'wide good'):p.wins?(shortfall(a.needs)?'<p class="gold">'+shortfall(a.needs)+'</p>':'')+btn('settle:'+i,'Supply '+price(a.needs),12,G.afford(a.needs)?'wide primary':'wide good',!G.afford(a.needs)&&shortfall(a.needs)):'<p class="gold">Win an expedition to deliver supplies.</p>'))+
   card('<h3>Local waters</h3><p>'+(p.fish?'◆':'◇')+' '+a.fish+' · dive beyond 150 m from the deep pier and charge the blue beacon. Keep the catch.</p><p>'+(p.watch?'◆':'◇')+' Defend this island on any watch map.</p><p class="muted">Each first success earns 25 shells and 6 reputation.</p>'+
    (here?grid(nav('W:pier','Fish',9)+nav('W:defense','Defend',10))+btn('anchor','Return to Minnow Sound',0,'wide'):btn('anchor:'+i,'Move the pier and watch here',1,'wide good'))+
    '<p class="muted">Travel affects new casts and defenses. Expedition parties choose their own destination.</p>')+
   '',1)
 }
 function tales(){
  return panel('Letters from the guild','<p>Take each hero on a journey they care about. Read their letter to earn 55 gold, 4 ore and 5 reputation.</p>'+(typeof Roads!=='undefined'?Roads.mailbag():'')+
   S.heroes.map(h=>({h,t:G.tale(h)})).sort((a,b)=>Number(b.t.met&&!b.t.done)-Number(a.t.met&&!a.t.done)).map(({h,t})=>
    card(row(face(h.face,41)+grow('<b class="gold">'+h.name+'</b><br>'+t.title))+
     '<p>“'+(t.done?t.ending:t.line)+'”</p>'+
     (t.done?small('◆ Filed in the guild hall'):h.retired&&!t.met?small('Retired · an unfinished letter'):t.met?btn('resolve:'+h.id,'Open the letter',11,'primary wide'):nav(A.open(t.r)?'A:route:'+t.r:'map','Clear '+A.routes[t.r],2,'wide')))).join(''),11)
 }
 function crew(){
  const list=S.heroes.filter(h=>h.retired);
  return panel('Generations',place(0,'workshop','GENERATION   '+g().generation,'Those who stayed')+
  talk(0,'Founder','They all ask me what I missed most about adventuring. I tell them it was the walk back.')+
  '<p>After Starfall Peak, level 10 veterans can retire permanently and teach a successor one skill and 25 class mastery. Their relic returns to the guild. One equipped piece becomes a permanent heirloom. Choose it under Equipment. Keep at least three active heroes.</p>'+
  nav('D:houses','Teaching families',7,'wide')+
  G.roles.map(([title,line],i)=>card('<b class="'+(G.hasRole(i)?'gold':'')+'">'+title+'</b> · '+line+
   list.filter(h=>h.away===title).map(h=>row(face(h.face)+grow('<b>'+h.name+' · Day '+h.retired.day+'</b><br>'+small('Taught '+G.skillNames[h.retired.skill]+' to '+G.heroes(h.retired.student).name)))).join(''))).join('')+
  '<p class="muted">Each post gives its benefit once. A retired veteran stays in the guild records.</p>'+
  S.heroes.filter(h=>!h.retired).map(h=>card(row(face(h.face)+grow('<b>'+h.name+' · Lv '+h.lv+'</b><br>'+small((h.away||h.job)+' · Gen '+(h.gen||1)))+btn('mentor:'+h.id,'Retire',-1,'',!G.canRetire(h)&&(unavailable(h)||(!G.known('sky')?'Clear Starfall Peak.':h.lv<10?'Reach level 10 to retire.':'Keep three other active heroes.')))))).join('')+
  '',13)
 }
 function mentor(h){
  if(!G.canRetire(h))return;
  const students=S.heroes.filter(x=>x!==h&&!x.away);
  if(!students.length)return toast('Wait until another active hero is free.');
  const choose=(id,name,opts)=>'<label class="stack">'+name+'<select id="g-'+id+'">'+opts.map(([n,t])=>'<option value="'+n+'">'+t+'</option>').join('')+'</select></label>';
  pop(h.name+' · hand down a skill','<div class="stack">'+
   choose('student','Successor',students.map(x=>[x.id,x.name+' · '+x.job+' · Lv '+x.lv]))+
   choose('role','Town post',G.roles.map(([name],i)=>[i,name+(G.hasRole(i)?' · filled':'')]))+
   choose('skill','Skill to teach',h.learned.map(k=>[k,G.skillNames[k]]))+
   '<p>Passes on the skill if new and adds 25 current class mastery. Retiring is permanent.'+(!G.tale(h).done&&!G.tale(h).met?' Their personal quest will stay unfinished.':'')+'</p>'+
   btn('confirm:'+h.id,'Review retirement',13,'primary')+'</div>')
 }
 function confirm(h){
  const id=+$('#g-student').value,role=+$('#g-role').value,skill=+$('#g-skill').value,student=G.heroes(id);
  pop('A new generation',row(face(h.face,48)+grow(h.name+' → '+student.name)+face(student.face,48))+
   '<p>'+h.name+' will permanently leave the expedition roster and serve as '+G.roles[role][0]+'. '+student.name+' will '+(student.learned.includes(skill)?'practice the familiar skill ':'learn ')+G.skillNames[skill]+' and gain up to 25 class mastery. One equipped item passes down as a locked heirloom. Other equipped pieces become available to the guild.</p>'+
   grid(b('close','Keep adventuring')+btn('retire:'+[h.id,id,role,skill].join(':'),'Retire '+h.name,-1,'bad')))
 }
 function ending(){
  const last=g().ending;if(!last)return bells();g().finaleSeen=true;
  const names=last.team.map(id=>G.heroes(id)?.name).filter(Boolean),pip=last.team.includes(0);
  return panel('The fourth dragon',place(5,'ending','DAY '+last.day+'   ·   STARFALL PEAK','Light on the water')+
   (names.length?'<p class="gold">'+names.join(' · ')+' · '+last.turns+' turns · '+last.blocks+' perfect blocks</p>':'')+
   card('<p>Before it fell, the dragon called out the name of your sword.</p><p>You glance up at the mantel. There it is, under a good three years of dust.</p>')+
   (last.memory?card('<b class="gold">The rule that saved a life</b><p>'+esc(last.memory)+'</p>'):'')+
   talk(1,'Pip',pip?'It was just like the first slime. It took a breath, and I could see what came next.':'I heard how they won. Do you remember that little slime?')+
   talk(0,'You','I remember how heavy that shield was for you.')+
   '<p>A small pair of boots appears on the stairs. The newest recruit has a question.</p>'+
   talk(10,'A new apprentice','Did you really kill a dragon with that sword?')+
   talk(1,'Pip','No. Here. Take the shield.')+
   '<p class="gold">Outside, six distant lamps answer the lighthouse.</p>'+
   b('go:H:home',Horizons.arc()===2?'Act II · The Thousand Isles':'Beyond Starfall · Continue',1,'wide primary')+grid(link('sea','Partner ports',1)+link('crew','Legacy',13)),4)
 }
 function act(cmd){
  const [,k,a,d,e,f]=cmd.split(':'),i=+a,j=+d;
  switch(k){
   case 'saving':
    if(!G.projects[i]||!G.budget(i)||!G.visible('G:invest'))return;
    if(G.target()===i)delete g().saving;
    else g().saving=i;
    toast(G.target()===i?'Camp will show your savings goal.':'Savings goal removed.');break;
   case 'invest':G.invest(i);break;
   case 'temper':G.temper(i);break;
   case 'ticket':{
    const h=G.heroes(i);
    if(h&&!h.away&&g().tickets>0&&A.jobXP(h)<150){A.master(h,30);g().tickets--;sound('win')}
    break
   }
   case 'ring':G.ring(G.bells[i][0]);sound('coin');break;
   case 'quiet':g().ring=[];break;
   case 'stipend':if(g().rep>=105&&g().stipend!==S.day){g().stipend=S.day;S.lunch+=2;S.potions+=2;sound('coin')}break;
   case 'train':G.train(i,j);break;
   case 'craft':G.craft(i);break;
   case 'equip':G.equip(i,j);break;
   case 'freight':G.freight();break;
   case 'anchor':g().island=G.open(i)?i:null;break;
   case 'settle':G.settle(i);break;
   case 'sail':{
    if(!G.open(i)||A.status(j).busy)return;
    g().picks[j]=i;delete S.a.plans[j].horizon;S.a.plans[j].road=-1;S.a.plans[j].grade=0;S.a.plans[j].route=5;S.a.plans[j].chart=-1;S.a.plans[j].checkpoint=false;go('A:plan:'+j);return
   }
   case 'cancel':G.cancel(i);break;
   case 'resolve':G.resolve(i);sound('win');break;
   case 'mentor':return mentor(G.heroes(i));
   case 'confirm':return confirm(G.heroes(i));
   case 'retire':if(G.retire(i,j,+e,+f))sound('win');closePop();break;
   default:return
  }
  render()
 }
 function view(){
  const [,k,i]=page.split(':');
  if(!G.visible(page))return home();
  if(k in G.entries())g().visited[k]=true;
  return ({home,bells,bell,invest,temper,orders,shelf,item,training,workshop,equip,sea,port,tales,crew,ending,morning:()=>panel('Welcome home',morningBody(),5)})[k]?.(+i)??home()
 }
 return {view,mounted:Scenes.draw,timers,welcome,act}
})();
