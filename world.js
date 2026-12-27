'use strict';
const World=(()=>{
 const has=k=>S.built.includes(k);
 const sites={
  guild:['Guild hall',2,'A:guild',0,0,0,'Hire recruits and form two parties.'],
  smith:['Smithy',6,'A:smith',0,0,0,'Choose sharper blades or a shield for timed counters. Commission relics at the workshop.'],
  yard:['Practice yard',7,'A:yard',0,0,0,'Copy, edit and try out combat programs.'],
  pier:['Deep pier',9,'W:pier',42,10,2,'Reach the reef, dive for the bell and chart a channel.'],
  market:['Market hall',8,'T:shop',48,8,3,'Set up shop with a clerk and a cold store.'],
  tower:['Watchtower',10,'W:defense',46,8,4,'Open the harbor defense campaign and escort engineers.'],
  smoker:['Smokehouse',24,'T:shop',60,12,5,'Pack fish in crates. Place it at the dock or inn for a local bonus.'],
  track:['Garden track',23,'T:race',96,22,9,'Bring the racing league to your garden.'],
 };
 const lots=[[30,16,'High steps'],[15,35,'Foundry'],[52,26,'Square'],[76,63,'Dock'],[78,36,'Bazaar'],[84,15,'Point'],[18,59,'Inn'],[48,83,'Garden'],[46,50,'Fountain']];
 const normal=['guild','smith','yard','pier','market','tower','smoker','track'];
 const special=['T:jobs','inn','map'];
 function lot(k){return S.plots.findIndex(l=>l?.key===k)}
 function isFree(k){return ['pier','market','tower'].includes(k)&&!S.flags.grant}
 function available(k){return k==='smith'?S.flags.outing:k==='yard'?has('smith'):has('yard')&&(k!=='track'||S.flags.race)}
 const season=()=>['Spring','Summer','Autumn','Winter'][Math.floor((S.day-1)/5)%4];
 const hour=()=>Math.floor(S.clock/15+7)%24;
 const dark=()=>hour()>=19||hour()<6;
 const hourName=()=>hour().toString().padStart(2,'0')+':'+(Math.floor(S.clock%15)*4).toString().padStart(2,'0');
 const date=()=>season()+' '+((S.day-1)%5+1)+' · '+hourName()+' · '+S.weather;
 const wait=(t,r)=>'<div class="card"><div class="row">'+face(0,46)+'<div class="grow"><b class="gold">'+t+'</b><div>'+r+'</div></div></div></div>';
 const link=(dest,text,icon=-1,cls='')=>b('go:'+dest,text,icon,cls);
 function intro(){
  return '<section class="openingBox"><div class="titleArt"><small>THE TIDE IS LATE</small><h1>Port Minnow</h1></div><div class="speech"><div class="row">'+face(1,48)+'<div><b class="gold">Pip · your first recruit</b><p>“Did you really kill a dragon with that sword?”</p></div></div><div class="row">'+face(0,48)+'<div class="grow"><b class="gold">You · retired hero</b><p>“Three. Take the shield.”</p></div></div><p>The ferry bell is missing. Help Pip search Gull Beach.</p>'+b('start','Head to the shore',7,'primary wide')+'</div></section>'
 }
 function pin(x,y,n,dest,title,cls='',info=''){
  return '<div class="anch" style="left:'+x+'%;top:'+y+'%;--y:'+y/100+'">'+b(dest,'<i class="tile">'+ico(n,27)+'</i>'+label(title)+info,-1,'clear pin '+cls,false,title)+'</div>'
 }
 function ribbon(title,cmd,name='Town works',icon=12){
  return '<div class="ribbon">'+b('labels','Aa',-1,'pinText'+(S.labels?' on':''),false,'Show labels')+
  b('go:almanac',title,-1,'place',false,'Almanac')+b(cmd,'',icon,'pinText',false,name)+'</div>'
 }
 function navBadges(){
  let list=[];
  if(S.flags.outing&&!has('yard'))list.push(link('build',has('smith')?'Open yard':'Restore smithy',12,'mini primary'));
  else if(has('yard')&&!S.flags.grant)list.push(link('build','Town grant',12,'mini primary'));
  else if(S.flags.bell&&!S.flags.hill)list.push(link('cross','Hillpost',1,'mini primary'));
  else if(S.flags.hill&&!S.flags.letter)list.push(link('hill','Your mail',11,'mini'));
  else if(G.known('sky')&&!S.g.finaleSeen)list.push(link('G:ending','Letter',11,'mini primary'));
  else if(S.festival>0)list.push(link('almanac','Parade',4,'mini'));
  const links='<div class="g-links">'+(S.flags.outing?b('go:A:atlas','<span>Atlas</span>',1,'',false,'World Atlas'):'')+b('go:G:home','<span>Charter</span>',13,'',false,'Guild charter')+
   (S.g.bells.length?b('go:G:bells','<span>Bells</span>',10,'',false,'Tide bells'):'')+'</div>';
  return links+'<div class="prompt">'+list.join('')+'</div>'
 }
 function town(pick){
  const lotsOpen=!!pick;
  let pins='';
  if(lotsOpen){
   pins=lots.map(([x,y,name],i)=>{
    const here=S.plots[i]?.key;
    return pin(x,y,here?sites[here][1]:12,'lot:'+pick+':'+i,name,here?'':'room')
   }).join('')
  }else{
   const preset=['guild','smith',null,'pier','market','tower',null,null,null];
   lots.forEach(([x,y],i)=>{
    const here=S.plots[i],k=here?.key||preset[i];if(!k||(!here&&has(k)))return;
    const [name,icon,url]=sites[k];
    pins+=pin(x,y,icon,'go:'+(k==='smith'&&!has(k)?'build':url),name,here&&k!=='guild'?'made':'',here&&here.dir?'<i class="front">'+['','→','↓','←'][here.dir]+'</i>':'')
   });
   if(!S.plots[2])pins+=pin(53,26,11,'go:T:jobs','Jobs');
   else pins+=pin(29,46,11,'go:T:jobs','Jobs');
   pins+=pin(S.plots[6]?33:17,S.plots[6]?68:59,5,'go:inn','Inn')+pin(S.plots[7]?66:48,S.plots[7]?81:80,1,'go:map','Map');
  }
  return '<section id="harbor" class="'+(dark()?'night':'')+'">'+(!lotsOpen&&S.g.bells.length?'<canvas id="g-town" width="200" height="320" aria-hidden="true"></canvas>':'')+'<div class="tint"></div><div class="spray"></div>'+
  (dark()?[[13,41],[72,42],[27,16],[86,13],[16,62],[58,34]].map(([x,y])=>'<i class="lantern" style="left:'+x+'%;top:'+y+'%"></i>').join(''):'')+
  (!lotsOpen?(S.flags.bell?'<div class="bellFlag">♪</div>':'')+
  (S.crossings.includes('pass')?'<div class="ram">🐏</div>':'')+
  (S.flags.outing&&!S.plots[8]?pin(46,50,12,'go:D:home','East quay','made'):''):'')+
  pins+(lotsOpen?'<div class="placeHelp">'+b('back','×',-1,'clear x',false,'Cancel')+'<div class="grow">'+sites[pick][0]+' · tap a plot to place or swap</div></div>':ribbon('Port Minnow','go:build')+navBadges())+'</section>'
 }
 function costText(k){
  const d=sites[k];return !d[3]?'Free restoration':isFree(k)?'Free · first grant':d[3]+'g · '+d[4]+' wood · '+d[5]+' ore'
 }
 function afford(k){const [, , ,g,w,o]=sites[k];return isFree(k)||S.gold>=g&&S.wood>=w&&S.ore>=o}
 function build(){
  let title=!S.flags.outing?'Return from Gull Beach to unlock the smithy.':!has('smith')?'The old forge is ready for repairs.':!has('yard')?'Put up dummies to start training.':!S.flags.grant?'The first pier, market or tower is free. Try each at a neighbor’s stall.':'Tap Move to swap plots. Turn a frontage for free.';
  const keys=normal.filter(k=>k!=='track'||S.flags.race);
  const cards=keys.sort((a,b)=>(has(a)?2:available(a)?0:1)-(has(b)?2:available(b)?0:1)).map(k=>{
   const [name,n,p,g,w,o,desc]=sites[k],idx=lot(k);
   return '<div class="card"><div class="row">'+ico(n,33)+'<div class="grow"><b>'+name+'</b><div class="muted">'+(has(k)?lots[idx][2]+' · faces '+['north','east','south','west'][S.plots[idx].dir]:available(k)?costText(k):'Requires '+(k==='smith'?'first outing':k==='yard'?'smithy':'yard'))+'</div></div></div><p>'+desc+'</p>'+
   (has(k)?'<div class="row">'+link(p,'Visit',-1,'grow good')+link('place:'+k,'Move',-1,'grow')+b('rotate:'+k,'Turn',-1,'grow')+'</div>':
    '<div class="row">'+(['pier','market','tower'].includes(k)?link(p,'Try it'):'')+b('construct:'+k,g?'Pick plot':'Restore',12,'primary grow',!available(k)||!afford(k))+'</div>')+'</div>'
  }).join('');
  return panel('Town works',wait('Builder’s note',title)+(has('smith')?'<div class="grid">'+link('G:workshop','Workshop',6)+link('G:training','Practice',7)+'</div>':'')+(S.flags.outing?link('D:build','Build the east quay',12,'wide'):'')+cards+link('bag','Get materials',3,'wide'),12)
 }
 function place(k,i){
  if(!lots[i]||!sites[k])return;
  const old=lot(k),swap=S.plots[i];
  if(old<0){
   if(!available(k)||!afford(k))return;
   if(swap){const empty=lots.findIndex((l,j)=>!S.plots[j]);if(empty<0)return;S.plots[empty]=swap}
   if(isFree(k))S.flags.grant=true;
   else {S.gold-=sites[k][3];S.wood-=sites[k][4];S.ore-=sites[k][5]}
   S.plots[i]={key:k,dir:0};S.built.push(k);
   report(sites[k][0]+' opened',sites[k][6],sites[k][2]);sound('win')
  }else [S.plots[i],S.plots[old]]=[S.plots[old],swap];
  S.smokeLocation=({3:'dock',6:'inn'})[lot('smoker')]||'';
  toast(sites[k][0]+' · '+lots[i][2]);
  if(k==='smith'||k==='yard')render();else go('town');
  if(old<0){Juice.cue('wood');Juice.burst('wood',document.querySelector('[data-do="go:'+sites[k][2]+'"]'))}
 }
 function nextGoal(){
  if(!S.flags.outing)return ['The tide is late','A slime stole the ferryman’s bell. Guard the pounce. Every outing keeps its XP and gold.','A:fight:0'];
  if(!has('yard'))return ['Teach the next turn','Restore the smithy, then the yard. Help Pip teach Nell to guard on her own.','build'];
  if(!S.flags.bell)return ['Beneath the jelly','Rest at the dunes. Try the cliffs if you want to rescue a scout. Bring back the bell.','A:route:0'];
  if(!S.flags.hill)return ['Four ways across','The ferry floats, but the bridge is out. Open any one crossing.','cross'];
  for(let i=2;i<=4;i++)if(!A.cleared(i))return [A.routes[i],['Find the hedge where a ranger heard the brass echo.','Follow the bell rope down into the flooded keep.','Answer the bell above the clouds.'][i-2],'A:route:'+i];
  if(!S.g.finaleSeen)return ['The fourth dragon','A letter from Pip arrived at the lighthouse.','G:ending'];
  if(G.links()<6)return ['Six lights','Help the settlements across the Uncharted Sea.','G:sea'];
  const progress=Atlas.progress();
  if(progress.cleared<108)return ['The school atlas','The next page leads to '+progress.name+'. You have found '+progress.stars+' seals.','A:atlas'];
  return ['A hundred mornings','Every light in the Sound is burning. Chart the Endless Reef, or raise your next generation.','A:route:5']
 }
 function help(){
  const [title,text,p]=nextGoal();
  return panel('Founder’s desk',wait(title,text)+link(p,'Continue quest',2,'wide primary')+'<div class="grid">'+link('G:home','Charter',13)+link('G:bells','Tide bells',10)+'</div>'+(S.flags.outing?(Atlas.ready()?'<h3>The school atlas</h3><p>Follow a second story across twelve regions. Earn a seal for each new route and difficulty. Spend gold and supplies to build the east quay.</p>':'<h3>Around town</h3>')+District.banner():'')+'<h3>Running a guild</h3>'+
   ['Tap a building to visit. Hold an icon for its name or use Aa in town. Tap an empty plaza to move your founder.',
    'The two portraits above your tabs open parties. Tap again to return. A glowing frame means a decision or a report is waiting.',
    'Guard a pounce and let Pip remember it. In Tactics, the first legal rule wins. Auto takes turns anywhere while you play.',
    'A hero can only serve in one place. The founder can always fish. Town guards can defend without heroes.',
    'Revisit a hard turn in the practice yard. Reorder a tactic, then replay the same moment without risking loot.',
    'At 30 job mastery choose a specialty. At 75 its passive can travel to another job. Train to 150 for its full power.',
    'Auto and scheduled work continue when you leave. Crews wait at decisions, camps set to Ask me and new bosses. No new tasks start.'].map(t=>'<p class="card">'+t+'</p>').join('')+
   '<div class="grid">'+link('reports','Reports',11)+link('settings','Settings',14)+'</div>',13)
 }
 function more(){
  return panel('Shortcuts',(S.flags.outing?District.banner():'')+'<div class="grid">'+link('G:home','Guild charter',13)+link('G:shelf','Trinkets · '+Object.keys(S.g.shelf).length+'/28',23)+
  link('G:bells','Tide bells',10)+link('G:sea','Uncharted Sea',1)+'</div><h3>Activities</h3><div class="shortcuts">'+shortcuts.filter(s=>!['G:home','G:bells','G:shelf','G:sea','A:atlas','P:home','K:home','D:home'].includes(s[0])&&canPin(s[0])).map(([dest,title,n])=>b('go:'+dest,label(title),n,'vertical',false,title)).join('')+'</div><h3>Pinned activities</h3><div class="grid">'+S.favorites.map((k,i)=>{const s=shortcuts.find(x=>x[0]===k&&canPin(k))||shortcuts[i];return b('pin:'+i,'Change '+s[1],s[2])}).join('')+'</div><h3>Guild notes</h3><div class="grid">'+link('help','Quest',13)+link('settings','Settings',14)+link('reports',S.unread+' unread',11)+link('almanac','Today',4)+'</div>'+resumeLinks(),4)
 }
 function resumeLinks(){
  return [...new Set(paused())].map(p=>link(p,'Resume '+(p.split(':')[1]||'activity'),4,'wide good')).join('')
 }
 function reports(){
  S.unread=0;
  const decisions=[0,1].map(i=>A.status(i).waiting?b('party:'+i,'Party '+(i+1)+' · '+A.status(i).label,2,'wide primary'):'').join('');
  return panel('Guild log',decisions+resumeLinks()+(S.g.morning?link('G:morning','While you were away',5,'wide'):'')+(S.log.length?S.log.map(o=>{
   // The whole entry opens what it describes. Entries with nowhere to go stay flat.
   const body='<span class="row"><b class="grow gold">'+esc(o.title)+'</b><small>Day '+o.day+'</small>'+(o.link?'<i class="chevron onward"></i>':'')+'</span><span class="entryText">'+esc(o.text)+'</span>';
   return o.link?link(o.link,body,-1,'card entry'):'<div class="card">'+body+'</div>'
  }).join(''):'<p>Your next discovery or delivery will appear here.</p>'),11)
 }
 function settings(){
  return panel('Settings','<div class="stack">'+[['labels','Icon labels'],['large','Larger controls'],['music','Music'],['sound','Sound effects'],['fast','Fast Auto · 2×'],['shake','Camera shake'],['reduce','Reduce motion'],['freeze','Pause all work when away']].map(([k,t])=>b('toggle:'+k,t+' · '+(S[k]?'On':'Off'),-1,S[k]?'on':'')).join('')+
   '<h3>When a party is on Auto</h3><div class="row">'+['last','town','combat'].map(t=>b('startAt:'+t,t==='last'?'Last view':t==='town'?'Town':'Combat',-1,'grow '+(t===S.start?'on':''))).join('')+'</div><p class="muted">Unfinished turns, casts, waves and sales take priority. Auto pauses at decisions, new bosses and camps set to Ask me. Offline work uses reserved materials only. Town weather waits for you.</p>'+
   '<h3>Save on this device</h3><div class="grid">'+b('export','Export',13)+b('import','Import',11)+'</div><p>Save a file before switching browsers or adding to your Home Screen.</p><p class="muted">Port Minnow · '+(document.documentElement.dataset.release?.slice(0,7)||'local')+'</p><p class="muted" id="screenInfo"></p></div>',14)
 }
 // Read on the phone itself. Safari and Home Screen mode report different sizes.
 function screenInfo(){
  const el=$('#screenInfo');if(!el)return;
  const pad=getComputedStyle(document.body),box=root.getBoundingClientRect(),px=v=>Math.round(parseFloat(v)||0);
  const mode=navigator.standalone||matchMedia('(display-mode: standalone)').matches?'Home Screen':'Browser';
  el.textContent='Screen · '+mode+' · window '+innerWidth+'×'+innerHeight+' · display '+screen.width+'×'+screen.height+' @'+devicePixelRatio+' · game '+px(box.width)+'×'+px(box.height)+' at '+px(box.top)+' · insets '+['Top','Right','Bottom','Left'].map(k=>px(pad['padding'+k])).join('/')
 }
 function bag(){
  const goods=[['gold','Gold',19,'T:shop'],['wood','Timber',18,'T:jobs'],['ore','Ore',17,'A:route:0'],['fish','Fish',9,'T:shop'],['rare','Rarities',23,'T:shop'],['lunch','Lunches',24,'inn'],['shells','Shells',3,'T:jobs'],['potions','Potions',15,'inn']];
  return panel('Guild stores','<div class="grid">'+goods.map(([k,t,n,p])=>link(p,'<span class="grow">'+t+'<br>'+num(S[k])+'</span>',n)).join('')+'</div><h3>Dock supplies</h3><div class="stack">'+[['wood','6 logs',12,18],['ore','4 ore',16,17],['potions','1 potion',8,15]].map(([k,t,g,n])=>b('buy:'+k,t+' · '+g+'g',n,'',S.gold<g)).join('')+'</div><h3>Safe storage</h3><p class="muted">Recipes, equipment and unique specimens stay with their owners. Your stored food keeps. Watch for spoilage on the market tray.</p><div class="grid">'+(S.flags.outing?link('K:home','Equipment',22)+link('P:home','Professions',7):'')+link('A:smith','Smithy gear',6)+link('W:guide','Aquarium',9)+link('inn','Cook',24)+link('T:shop','Market',8)+link('G:workshop','Workshop',6)+link('G:shelf','Trinkets',23)+'</div>',3)
 }
 function inn(){
  const rate=S.smokeLocation==='inn'?2:3;
  return panel('The Brass Kettle','<div class="card row">'+face(12,58)+'<div>'+(S.flags.bell?'“That’s the last of the low tide soup. Shall I pack you something for the road?”':'“Where’s that bell? We’ve had low tide soup three nights running.”')+'</div></div><h3>Guild supper</h3><p>Every returning party recovers in full, free of charge. Each packed lunch gives one departing hero 6 extra HP.</p><p class="gold">'+S.fish+' fish · '+S.lunch+' lunches</p><div class="grid">'+b('cook:1',rate+' fish → 1 meal',24,'',S.fish<rate)+b('cook:all','Cook all',24,'',S.fish<rate)+'</div><h3>Tonight’s gossip</h3><p>'+(S.flags.hill?'“Ever seen a mailbag with air holes?”':'“A perfect rescue at the market unlocks a different kind of shopping.”')+'</p>'+link(S.flags.hill?'hill':'W:defense',S.flags.hill?'Hillpost':'Fish market',S.flags.hill?1:10,'wide'),5)
 }
 const points=[
  [21,70,'Port Minnow',0,'town'],[32,87,'Gull Beach',2,0],[52,57,'Crossing',11,'cross'],
  [28,43,'Old Pass',2,1],[68,39,'Hillpost',0,'hill'],[84,22,'Briar Wood',20,2],
  [54,15,'Sunken Keep',10,3],[17,20,'Starfall Peak',4,4],[80,77,'Endless Reef',23,5]
 ];
 function map(){
  return '<section class="worldMap"><canvas id="coast" width="160" height="224"></canvas>'+points.map(([x,y,t,n,p],i)=>{
   let open=typeof p==='number'?A.open(p):p==='hill'?S.flags.hill:true;
   return pin(x,y,n,'dest:'+i,t,open?'':'locked',!open?'<i class="front">×</i>':typeof p==='number'&&A.cleared(p)?'<i class="front">✓</i>':'')
  }).join('')+(Atlas.ready()?pin(16,90,1,'go:A:atlas','Atlas','made'):'')+(G.known('sky')?pin(52,82,1,'go:G:sea','Uncharted Sea','made'):'')+ribbon('Minnow Sound','go:help','Quest',13)+'</section>'
 }
 function paint(){
  const g=$('#coast').getContext('2d');let seed=42;const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  function r(x,y,w,h,c){g.fillStyle=c;g.fillRect(x|0,y|0,w|0,h|0)}
  const islands=[[39,163,44,41],[45,63,47,55],[95,78,37,36],[131,59,34,46],[134,171,22,14],[91,32,21,18],[116,192,12,6],[65,122,9,6],[151,132,18,8]];
  const level=(x,y)=>Math.max(...islands.map(([u,v,w,h])=>1-Math.hypot((x-u)/w,(y-v)/h)))+.06*Math.sin(.27*x+.21*y)+.057*Math.cos(.48*x-.33*y)+.035*Math.sin(x*.4+y*.68);
  for(let y=0;y<224;y++)for(let x=0;x<160;x++){
   const z=level(x,y),edge=level(x,y-4),a=rand();
   r(x,y,1,1,z>.14?a<.05?'#d1df69':z>.44?'#7cb85b':'#a8cf5b':z>.06?'#ffe290':z>.01?'#e6ab60':edge>.01?'#895746':z>-.04?'#d9ffed':z>-.16?'#44dacc':z>-.24?'#17b6bf':(x+Math.sin(y*.2)*13)%53<21?'#197caa':'#1782b4')
  }
  for(let i=0;i<730;i++){const x=rand()*160,y=rand()*224;if(level(x,y)<-.13)r(x,y,rand()*5,1,rand()<.2?'#aff4eb':'#57ccdb77')}
  for(let y=5;y<220;y+=5)for(let x=3;x<160;x+=4){
   let X=x+rand()*5,Y=y+rand()*5;
   if(level(X,Y)<.24||rand()>.45)continue;
   if(X<54&&Y<99||Y>138&&X<25){
    for(let a=0;a<9;a++){
     r(X-a*.6,Y+a,a+2,1,'#604659');r(X-a*.6+1,Y+a,a*.58+1,1,a<3?'#fffaed':'#bb7856')
    }
   }else{
    r(X,Y+5,2,3,'#703e30');r(X-2,Y+2,6,4,'#155747');r(X-1,Y,4,5,'#248243');r(X,Y,2,3,'#90cf44')
   }
  }
  for(const [i,j] of [[0,1],[0,2],[2,3],[2,4],[4,5],[5,6],[6,7],[7,8]]){
   let [x,y]=points[i],[u,v]=points[j];x*=1.6;u*=1.6;y*=2.24;v*=2.24;
   for(let k=0;k<1;k+=4/Math.hypot(x-u,y-v)){
    r(x+k*(u-x),y+k*(v-y),2,2,i===2&&j===4&&!S.flags.hill?'#be4238':'#fff5c1')
   }
  }
  if(S.flags.hill)for(let i=0;i<10;i++)r(84+i*2,125-i*3,7,2,S.flags.arrival==='trade'?'#ad6d37':S.flags.arrival==='fishing'?'#35e0ee':'#fdd25e')
 }
 const ways=[['pass','Clear the pass','Beat the stubborn ram on the old road.','A:route:1',2],['trade','Restore the bridge','Supply 32 logs and 90 gold.','T:bridge',18],['fishing','Mark the channel','Use the sounder on the three rocks from 52 to 92 m.','W:pier',9],['defense','Guard the pontoons','Build a watchtower. Save the engineers at the crossing.','W:defense',10]];
 function crossing(){
  return panel('Four ways across',wait(S.flags.hill?'Roads to Hillpost':'The bridge washed out',S.flags.hill?'One crossing was enough. Other routes still have rewards.':S.flags.bell?'Choose any one route. They all lead to Hillpost.':'Find the stolen bell on Gull Beach to launch the ferry.')+
  (S.flags.hill?link('hill','Visit Hillpost',0,'wide good'):!S.flags.bell?link('A:route:0','Gull Beach',2,'primary wide'):'')+
   ways.map(([k,t,d,p,n])=>'<div class="card row">'+ico(n,34)+'<div class="grow"><b>'+t+'</b><div class="muted">'+d+'</div></div>'+b('go:'+p,S.crossings.includes(k)?'✓ Visit':'Go',-1,'',!S.flags.bell)+'</div>').join(''),1)
 }
 function hill(){
  if(!S.flags.hill)return crossing();
  const lines={pass:'Our post has been arriving early ever since that ram left the pass.',trade:'You came with the first cart! We saved you a basket of peaches.',fishing:'We watched your channel lights all night. What glows under that water?',defense:'We heard the tide gate all the way up here. Thank you, captain.'};
  return panel('Hillpost',Villages.body(1,'<div class="card"><div class="row">'+face(12,52)+'<div class="grow"><b class="gold">Postmistress Mallow</b><p>'+lines[S.flags.arrival]+'</p></div></div><p>“A letter for you. It got here yesterday.” A mailbag shifts under the desk.</p>'+b('post',S.flags.race?'Visit the league':'How did it beat me here?',11,'wide primary')+'</div>')+
   '<div class="grid">'+link('A:route:2','Briar Wood',20)+link('T:shop','Trading stall',8)+link('T:jobs','Courier work',11)+link('cross','Crossings',1)+'</div>',0)
 }
 function almanac(){
  return panel('Almanac','<h3>Day '+S.day+' · '+date()+'</h3><p class="muted">A day takes six minutes here. Seasons turn every five days. The town clock waits while you are away. Scheduled work can still finish.</p>'+
   link('G:bells','Tide bells · '+(G.tide().join(' + ')||'quiet water'),10,'wide')+
   '<div class="card"><b>Lantern parade · '+S.festival+' invitations</b><p>Earn a parcel of timber and ore for lighting the promenade. Invitations never expire.</p>'+b('fest','Light the lamps',4,'wide',S.festival<1)+'</div><h3>Weather journal</h3><p>'+S.weathers.join(' · ')+'</p>'+
   link('W:pier','Fish a recorded sky',9,'wide')+'<h3>Hometown milestones</h3>'+[
   [S.flags.bell,'Ring the ferry bell'],[S.flags.scout,'Rescue the scout'],[S.flags.auction,'Save three fishmongers'],[S.flags.hill,'Reach Hillpost'],[S.crossings.length===4,'Open every crossing'],[S.heroes.length>=30,'Recruit thirty guild members'],[A.cleared(4),'Reach the stars']].map(([v,t])=>'<p class="'+(v?'gold':'muted')+'">'+(v?'◆':'◇')+' '+t+'</p>').join(''),4)
 }
 let lastVillage='',vTimer=0;
 function villageStamp(){return [page,S.flags.bracket,S.fish,S.rare,S.wood,S.gold,S.shells,S.ore,S.lunch,S.potions,S.a.stats.map(s=>s.win)].join()}
 function tick(dt){
  if((page==='hill'||page.startsWith('village:'))&&(vTimer+=dt)>.6){
   vTimer=0;if(!modal.open&&lastVillage!==villageStamp())render()
  }
  const old=hour(),sky=S.weather;S.clock+=dt;
  if(S.clock>=360){
   S.day++;S.clock-=360;
   if(S.day%3===0){S.festival++;report('Parade invitation','Light the promenade whenever you like.','almanac')}
  }
  S.weather=['Clear','Clear','Rain','Storm','Clear','Rain'][(Math.floor(S.clock/60)+S.day-1)%6];
  if(!S.weathers.includes(S.weather)){
   S.weathers.push(S.weather);report(S.weather+' logged','Return to this weather at the pier.','W:pier')
  }
  if(old!==hour()||sky!==S.weather){
   if(page==='town'||page==='almanac'||(page==='G:bells'||page==='G:orders')&&G.state().ring.includes('ferry')&&!modal.open)render()
  }
 }
 function view(){
  if(page.startsWith('village:'))return Villages.view(+page.split(':')[1]);
  if(page.startsWith('place:'))return town(page.slice(6));
  return ({intro,town,help,build,more,reports,settings,bag,inn,map,hill,cross:crossing,almanac})[page]?.()||town()
 }
 function mounted(){
  if(page==='map')paint();
  if(page==='settings')screenInfo();
  if($('#village')){Villages.draw(page==='hill'?1:+page.split(':')[1]);lastVillage=villageStamp()}
  const el=$('#harbor');if(!el)return;
  if($('#g-town'))Scenes.draw();
  if(S.weather!=='Clear'||G.tide().includes('sky'))el.classList.add('rain');
  if(page==='town')el.onclick=e=>{
   if(e.target.closest('button'))return;
   const a=el.getBoundingClientRect(),x=(e.clientX-a.x)/a.width*100,y=(e.clientY-a.y)/a.height*100;
   S.walk={x:Math.min(y>68?56:80,Math.max(12,x)),y:Math.min(79,Math.max(22,y))};
   save()
  }
 }
 function act(cmd){
  const [a,k,n]=cmd.split(':');
  if(a==='start'){
   S.flags.started=true;S.plots[0]={key:'guild',dir:0};A.start();trail=['town'];page='A:fight:0';render();return
  }
  if(a==='pin'){
   pop('Choose a favorite','<div class="grid">'+shortcuts.map(([p,t,n],i)=>!canPin(p)?'':b('favorite:'+k+':'+i,t,n)).join('')+'</div>');return
  }
  if(a==='favorite'){
   const val=shortcuts[n][0];if(S.favorites[1-k]===val)S.favorites[1-k]=S.favorites[k];S.favorites[k]=val;closePop()
  }
  if(a==='toggle')S[k]=!S[k];
  if(a==='labels')S.labels=!S.labels;
  if(a==='startAt')S.start=k;
  if(a==='construct'){
   if(k==='smith'||k==='yard')place(k,normal.indexOf(k));
   else go('place:'+k);
   return
  }
  if(a==='lot'){place(k,+n);return}
  if(a==='rotate'){const l=S.plots[lot(k)];l.dir=(l.dir+1)%4}
  if(a==='dest'){
   const [,,t,,p]=points[k];
   if(typeof p==='number'&&!A.open(p)){
    const dest=p===1?'A:route:0':p===2?'cross':'A:route:'+(p-1);
    pop(t,'<p>Reach '+(p===2?'Hillpost':'the end of '+A.routes[p-1])+' first.</p>'+link(dest,'Show me',1,'primary wide'))
   }else if(typeof p==='number'&&p>=2)pop(t,'<div class="stack">'+link('A:route:'+p,'Expedition',2,'primary')+link('village:'+p,Villages.names[p],0)+'</div>');else go(typeof p==='number'?'A:route:'+p:p);
   return
  }
  if(a==='gift'||a==='exchange'){Villages.act(a,+k);return}
  if(a==='post'){S.flags.letter=true;go('T:race');return}
  if(a==='buy'){
   const [q,g]={wood:[6,12],ore:[4,16],potions:[1,8]}[k];if(S.gold>=g){S.gold-=g;S[k]+=q;sound('coin')}
  }
  if(a==='cook'){
   const rate=S.smokeLocation==='inn'?2:3,q=Math.min(k==='all'?Infinity:1,Math.floor(S.fish/rate));
   S.fish-=q*rate;S.lunch+=q;P.gain('cook',5*q);sound('win')
  }
  if(a==='fest'&&S.festival>0){
   S.festival--;S.wood+=12;S.ore+=5;go('town');$('#harbor').classList.add('parade');sound('win');toast('Lantern parade · 12 timber and 5 ore');return
  }
  if(a==='export'||a==='import'){backup(a);return}
  render()
 }
 return {view,mounted,act,tick}
})();
