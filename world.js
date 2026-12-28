'use strict';
const World=(()=>{
 const has=k=>S.built.includes(k);
 const sites={
  guild:['Heroes',2,'A:heroes',0,0,0,'Hire recruits and form two parties.'],
  smith:['Smithy',6,'A:smith',0,0,0,'Choose sharper blades or a shield for timed counters. Commission relics at the workshop.'],
  yard:['Practice yard',7,'A:yard',0,0,0,'Copy, edit and try out combat programs.'],
  pier:['Deep pier',9,'W:pier',42,10,2,'Reach the reef, dive for the bell and chart a channel.'],
  market:['Market hall',8,'T:shop',48,8,3,'Set up shop with a clerk and a cold store.'],
  tower:['Watchtower',10,'W:defense',46,8,4,'Open the harbor defense campaign and escort engineers.'],
  smoker:['Smokehouse',24,'T:split',60,12,5,'Pack fish in crates. Place it at the dock or inn for a local bonus.'],
  track:['Garden track',23,'T:race',96,22,9,'Bring the racing league to your garden.'],
 };
 const lots=[[30,16,'High steps'],[14,34,'Foundry'],[52,26,'Square'],[78,63,'Dock'],[78,36,'Bazaar'],[84,15,'Point'],[14,61,'Inn'],[54,81,'Garden'],[51,48,'Fountain']];
 const normal=['guild','smith','yard','pier','market','tower','smoker','track'];
 // The plot that suits each building pulses while you choose. Any plot works.
 const usual={pier:3,market:4,tower:5,smoker:6,track:7};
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
  return '<div class="anch" style="left:'+x+'%;top:'+y+'%;--y:'+y/100+';--tier:'+Math.floor(y/30)+'">'+b(dest,'<i class="tile">'+ico(n,27)+'</i>'+label(title)+info,-1,'clear pin '+cls,false,title)+'</div>'
 }
 const mark=on=>on?Places.dot:'';
 function ribbon(title,cmd,name='Town works',icon=12){
  return '<div class="ribbon">'+b('labels','Aa',-1,'pinText'+(S.labels?' on':''),false,'Show labels')+
  b('go:almanac',title+(Places.siteNew('almanac')?Places.dot:''),-1,'place',false,'Almanac')+Saga.door()+b(cmd,Places.siteNew('works')?Places.dot:'',icon,'pinText',false,name)+'</div>'
 }
 function town(pick){
  const lotsOpen=!!pick;
  let pins='';
  if(lotsOpen){
   pins=lots.map(([x,y,name],i)=>{
    const here=S.plots[i]?.key;
    return pin(x,y,here?sites[here][1]:12,'lot:'+pick+':'+i,name,here?'':'room'+(i===usual[pick]?' goal':''))
   }).join('')
  }else{
   const preset=['guild','smith',null,'pier','market','tower',null,null,null];
   lots.forEach(([x,y],i)=>{
    const here=S.plots[i],k=here?.key||preset[i];if(!k||(!here&&has(k)))return;
    const [name,icon,url]=sites[k];
    pins+=pin(x,y,icon,'go:'+(k==='smith'&&!has(k)?'build':url),name,here&&k!=='guild'?'made':'',(here&&here.dir?'<i class="front">'+['','→','↓','←'][here.dir]+'</i>':'')+mark(k==='guild'?Places.tabNew('A:heroes'):k==='smoker'?false:Places.siteNew(k)))
   });
   const jobs=mark(Places.siteNew('jobs'));
   pins+=S.plots[2]?pin(31,44,11,'go:T:jobs','Jobs','',jobs):pin(53,26,11,'go:T:jobs','Jobs','',jobs);
   pins+=pin(S.plots[6]?35:17,S.plots[6]?70:61,5,'go:inn','Inn','',mark(Places.siteNew('inn')));
  }
  return '<section id="harbor" class="'+(dark()?'night':'')+'">'+(!lotsOpen&&S.g.bells.length?'<canvas id="g-town" width="200" height="320" aria-hidden="true"></canvas>':'')+'<div class="tint"></div><div class="spray"></div>'+(!lotsOpen?HarborLife.html():'')+
  (dark()?[[13,41],[72,42],[27,16],[86,13],[16,62],[58,34]].map(([x,y])=>'<i class="lantern" style="left:'+x+'%;top:'+y+'%"></i>').join(''):'')+
  (!lotsOpen?(S.flags.bell?'<div class="bellFlag">♪</div>':'')+
  (S.crossings.includes('pass')?'<div class="ram">🐏</div>':'')+
  (S.flags.outing&&!S.plots[8]?pin(51,48,12,'go:D:build','East quay','made'):''):'')+
  pins+(lotsOpen?'<div class="placeHelp">'+b('back','×',-1,'clear x',false,'Cancel')+'<div class="grow">'+sites[pick][0]+' · tap a plot to place or swap</div></div>':ribbon('Port Minnow','go:build')+Landmarks.welcome())+'</section>'
 }
 function costText(k){
  const d=sites[k];return !d[3]?'Free restoration':isFree(k)?'Free · first grant':d[3]+'g · '+d[4]+' wood · '+d[5]+' ore'
 }
 function afford(k){const [, , ,g,w,o]=sites[k];return isFree(k)||S.gold>=g&&S.wood>=w&&S.ore>=o}
 function build(){
  let title=!S.flags.outing?'Return from Gull Beach to unlock the smithy.':!has('smith')?'The old forge is ready for repairs.':!has('yard')?'Put up dummies to start training.':!S.flags.grant?'The first pier, market or tower is free. Try each at a neighbor’s stall.':'Tap Move to swap plots. Turn a frontage for free.';
  const keys=normal.filter(k=>k!=='track'||S.flags.race);
  // What you can put up comes first, as cards. Standing buildings are one line
  // each, since visiting them is what the town is for.
  const todo=keys.filter(k=>!has(k)).sort((a,b)=>available(b)-available(a)),up=keys.filter(has);
  const cards=todo.map((k,i)=>{
   const [name,n,p,g,,,desc]=sites[k];
   return '<div class="card"><div class="row">'+ico(n,33)+'<div class="grow"><b>'+name+'</b><div class="muted">'+(available(k)?costText(k):'Requires '+(k==='smith'?'first outing':k==='yard'?'smithy':'yard'))+'</div></div></div><p>'+desc+'</p>'+
    '<div class="row">'+(['pier','market','tower'].includes(k)?link(p,'Try it'):'')+b('construct:'+k,g?'Pick plot':'Restore',12,'grow'+(i?'':' primary'),(!available(k)||!afford(k))&&(!available(k)?k==='smith'?'Finish your first outing.':k==='yard'?'Restore the smithy first.':'Build the practice yard first.':shortfall({gold:sites[k][3],wood:sites[k][4],ore:sites[k][5]})))+'</div></div>'
  }).join('');
  return panel('Town works',wait('Builder’s note',title)+cards+(up.length?'<h3>Standing</h3>'+up.map(k=>'<div class="card row w-lot">'+ico(sites[k][1],28)+'<div class="grow"><b>'+sites[k][0]+'</b><br><small class="muted">'+lots[lot(k)][2]+' · faces '+['north','east','south','west'][S.plots[lot(k)].dir]+'</small></div>'+link('place:'+k,'Move')+b('rotate:'+k,'Turn')+'</div>').join(''):''),12)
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
 // Keep the destination independent from the immediate task (for example,
 // fishing while an Auto party walks, or filling a seat before departure).
 function nextGoal(){
  const say=(title,text,to,verb='Go',icon=1,route,story=title)=>Object.assign([title,text,to,verb,icon],{route,story});
  const march=(r,title,text)=>{
   const next=Saga.lead(r);
   if(next)return say(next.title,next.text,next.to,next.verb,next.icon,r,next.story);
   const n=Roads.next(r);
   if(n>=0){title=Roads.name(n);text=Roads.land(n)[0]+' · '+Roads.tip({road:n})}
   const i=A.availableParty(),story=r===0?'Find the ferry bell':title;
   const underway=S.a.list.find(p=>p&&!p.done&&!(p.chart>=0)&&!p.voyage&&p.r===r&&!p.mission);
   if(underway){
    const a=A.attention(underway.i),current=Roads.on(underway)?Roads.name(underway.road):story;
    if(a)return say(a.title,a.text,a.to,a.verb,a.icon,r,current);
    return say(current,A.crews[underway.i]+' on Auto · Wave '+underway.w+'. Fish while they travel.','go:W:pier','Fish',9,r,current)
   }
   if(i==null){
    const trip=S.a.list.find(p=>p&&!p.done);
    if(trip)return say('Check '+A.crews[trip.i],'Your heroes are out. Review the run or recall them.','party:'+trip.i,'View',2,r,story);
    const h=S.heroes.find(h=>!h.retired);
    return h?say('Heroes away','Check '+h.name+'’s assignment or wait for a return.','go:'+A.locate(h),'View',2,r,story):say('Recruit a hero','Your guild needs an active hero.','go:A:heroes','Meet',2,r,story)
   }
   const lost=A.lostLast(r),plan=S.a.plans[i];
   const help=(lost||!S.flags.bell||!plan.ids.length||plan.ids.some(id=>G.heroes(id)?.away))&&A.remedy(i,lost);
   if(help){
    const dest=help.to==='A:enlist:'+i&&(plan.route!==r||plan.chart>=0||G.voyage(i))?help.to+':'+r:help.to;
    return say(help.title,help.text,dest,help.verb,help.icon,r,story)
   }
   if(n>=1&&Roads.branch?.(n-1))return say('Choose a road','Win either crossing to reach the keeper. Come back for the other anytime.','go:A:roads:'+Roads.zone(n),'Choose',1,r,Roads.land(n)[0]);
   if(n>=0)return say(title,text,'go:A:roads:'+Roads.zone(n),'Plan',2,r,story);
   return say(title,text,'A:route:'+i+':'+r,'Set out',2,r,story)
  };
  if(!S.flags.outing)return say('The tide is late','A slime stole the ferry bell. Guard when it puffs up.','go:A:fight:0','Go',2,0,'Find the ferry bell');
  if(!has('smith'))return say('Restore the smithy','Free. New blades and shields for the road.','go:build','Build',12);
  if(!has('yard'))return say('Open the practice yard','Free. Teach Nell to guard on her own.','go:build','Build',12,undefined,'Open the yard');
  if(!S.flags.grant&&!S.flags.bell)return say('A gift from the town','Your first pier, market or watchtower is free.','go:build','Choose',12,undefined,'Pick a free building');
  const fix=A.followup();
  if(fix?.to)return say(fix.title,fix.text,fix.to,fix.verb,fix.icon,fix.route,fix.story);
  if(!S.flags.bell)return march(0,'Gull Beach','Beat the slime king and bring back the ferry bell.');
  if(!S.flags.hill)return say('Reach Hillpost','Open any one of four crossings.','go:cross','Choose',1);
  if(!S.flags.letter)return say('A letter at Hillpost','It got there before you did.','go:hill','Read',11);
  for(let r=2;r<=4;r++)if(!A.cleared(r))return march(r,A.routes[r],['A ranger heard the brass echo in the hedge.','Follow the bell rope into the flooded keep.','Answer the bell above the clouds.'][r-2]);
  if(!S.g.finaleSeen)return say('The fourth dragon','A letter from Pip is at the lighthouse.','go:G:ending','Read',11);
  const beyond=Saga.beyond();
  if(beyond)return say(beyond.title,beyond.text,beyond.to,beyond.verb,beyond.icon);
  if(G.links()<6){
   const open=G.islands.filter(a=>G.open(a.id)&&!S.g.ports[a.id].home);
   const a=open.find(a=>S.g.ports[a.id].wins&&G.afford(a.needs))||open[0];
   if(!a)return say('Six lights','Bring the islands back, one harbor at a time.','go:G:sea','Sail',1);
   const trip=S.a.list.find(p=>p&&!p.done&&p.voyage?.id===a.id);
   const missing=shortfall(a.needs);
   if(S.g.ports[a.id].wins&&missing){
    const k=Object.keys(a.needs).find(k=>S[k]<a.needs[k]);
    const needFish=k==='fish'||k==='lunch'&&S.fish<(S.smokeLocation==='inn'?2:3);
    const [dest,verb]=needFish?['W:pier','Fish']:k==='lunch'?['inn','Cook']:k==='shells'?['map','Explore']:S.gold>=(k==='wood'?12:16)?['bag','Buy']:['T:jobs','Jobs'];
    return say('Supply '+a.name,missing,'go:'+dest,verb,12,undefined,a.name)
   }
   if(trip)return say(a.name,A.crews[trip.i]+' · Wave '+trip.w,'party:'+trip.i,'View',2);
   return say(a.name,S.g.ports[a.id].wins?'Supplies ready. Restore the settlement.':'Chart the island to open trade.','go:G:port:'+a.id,S.g.ports[a.id].wins?'Supply':'Sail',1)
  }
  const progress=Atlas.progress();
  if(progress.cleared<108){
   const trip=S.a.list.find(p=>p&&!p.done&&p.chart===progress.next);
   return trip?say(progress.name,A.crews[trip.i]+' · Wave '+trip.w,'party:'+trip.i,'View',2):say(progress.name,'The next road in the school atlas.','go:A:trail:'+progress.next,'Set out',1)
  }
  return march(5,'The Endless Reef','Every light is burning. See how deep it goes.')
 }
 function help(){
  return panel('Founder’s desk',Places.nextBar()+'<h3>Running a guild</h3>'+
   ['The five tabs: Town is where you do things, Map is where you go, Heroes is who goes, Bag is what you carry, Guild is what you are building toward.',
    'Tap your goal at the top to see decisions, news and the next step. Tap a dim button to see what it needs.',
    'Tap a building to go inside. Its rooms run across the top. A gold dot means something there is new or ready.',
    'The two portraits above your tabs open parties. Tap again to return. A glowing frame means a decision or a report is waiting.',
    'Guard a pounce and let Pip remember it. In Tactics, the first legal rule wins. Auto takes turns anywhere while you play.',
    'After Hillpost, open the bell roads on the map. Choose either middle road to reach the keeper. Return for the other anytime. Earn thread with optional favors and use it to weave stronger banners in your party plan.',
    'New crews allow two potions. Orders let you choose up to three per trip. Auto keeps its supplies when you are away.',
    'A hero can only serve in one place. The founder can always fish. Town guards can defend without heroes.',
    'Revisit a hard turn in the practice yard. Reorder a tactic, then replay the same moment without risking loot.',
    'Heroes › Classes holds specialties, signature moves and advanced training. At 30 class mastery choose a specialty. At 75 its passive can travel to another class. Train to 150 for its full power.',
    'Auto and scheduled work continue when you leave. Crews wait at decisions, camps set to Ask me and new bosses. No new tasks start.'].map(t=>'<p class="card">'+t+'</p>').join('')+
   link('settings','Settings',14,'wide'),13)
 }
 function resumeLinks(){
  return [...new Set(paused())].map(p=>link(p,'Resume '+(p.split(':')[1]||'activity'),4,'wide good')).join('')
 }
 function reports(){
  S.unread=0;for(const o of S.log)if(o.pin)o.seen=true;
  const decisions=Places.decisions().map((task,i)=>b(task.to,task.title,task.icon,i?'wide':'wide primary')).join('');
  return panel('Guild log',decisions+resumeLinks()+Saga.history()+'<div class="grid">'+(S.g.morning?link('G:morning','While you were away',5):'')+link('A:history','Expeditions',2)+'</div>'+(S.log.length?S.log.map(o=>{
   // The whole entry opens what it describes. Entries with nowhere to go stay flat.
   const body='<span class="row"><b class="grow gold">'+esc(o.title)+'</b><small>Day '+o.day+'</small>'+(o.link?'<i class="chevron onward"></i>':'')+'</span><span class="entryText">'+esc(o.text)+'</span>';
   return o.link?b(o.pin?'news:'+o.id:'go:'+o.link,(o.pin?'<small class="gold">Open</small>':'')+body,-1,'card entry'):'<div class="card">'+body+'</div>'
  }).join(''):'<p>Your next discovery or delivery will appear here.</p>'),11)
 }
 function settings(){
  return panel('Settings','<div class="stack">'+[['labels','Icon labels'],['large','Larger controls'],['music','Music'],['sound','Sound effects'],['fast','Fast Auto · 2×'],['shake','Camera shake'],['reduce','Reduce motion'],['freeze','Pause all work when away']].map(([k,t])=>b('toggle:'+k,t+' · '+(S[k]?'On':'Off'),-1,S[k]?'on':'')).join('')+
   '<h3>When a party is on Auto</h3><div class="row">'+['last','town','combat'].map(t=>b('startAt:'+t,t==='last'?'Last view':t==='town'?'Town':'Combat',-1,'grow '+(t===S.start?'on':''))).join('')+'</div><p class="muted">Unfinished turns, casts, waves and sales take priority. Auto pauses at decisions, new bosses and camps set to Ask me. Offline work uses reserved materials only. Town weather waits for you.</p>'+
   '<h3>Shortcut buttons</h3><div class="grid">'+S.favorites.map((k,i)=>{const s=shortcuts.find(x=>x[0]===k&&canPin(k))||shortcuts[i];return b('pin:'+i,'Change '+s[1],s[2])}).join('')+'</div>'+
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
  const goods=[['gold','Gold',19,'T:shop'],['wood','Wood',18,'T:jobs'],['ore','Ore',17,'A:route:0'],['fish','Fish',9,'T:shop'],['rare','Rarities',23,'T:shop'],['lunch','Lunches',24,'inn'],['shells','Shells',3,'T:jobs'],['potions','Potions',15,'inn']];
  return panel('Guild stores','<div class="grid">'+goods.map(([k,t,n,p])=>k==='potions'?b('stock','<span class="grow">Potions<br>'+num(S[k])+' · Stock up</span>',15):link(p,'<span class="grow">'+t+'<br>'+num(S[k])+'</span>',n)).join('')+'</div><p class="muted">Spend shells on training, tempering and workshop orders. Trinkets on the guild shelf help both parties automatically.</p><h3>Dock supplies</h3><div class="stack">'+[['wood','6 wood',12,18],['ore','4 ore',16,17],['potions','1 potion',8,15],['potions:10','10 potions',80,15]].map(([k,t,g,n])=>b('buy:'+k,t+' · '+g+'g',n,'',S.gold<g&&shortfall({gold:g}))).join('')+'</div><p class="muted">Your stored food keeps. Watch for spoilage on the market tray.</p>',3)
 }
 function inn(){
  const rate=S.smokeLocation==='inn'?2:3;
  return panel('The Brass Kettle',Saga.inn()+'<div class="card row">'+face(12,58)+'<div>'+(S.flags.bell?'“That’s the last of the low tide soup. Shall I pack you something for the road?”':'“Where’s that bell? We’ve had low tide soup three nights running.”')+'</div></div><h3>Guild supper</h3><p>Every returning party recovers in full, free of charge. Each packed lunch gives one departing hero 6 extra HP.</p><p class="gold">'+S.fish+' fish · '+S.lunch+' lunches</p><div class="grid">'+b('cook:1',rate+' fish → 1 meal',24,'',S.fish<rate&&'Need '+rate+' ordinary fish per meal.')+b('cook:all','Cook all',24,'primary',S.fish<rate&&'Need '+rate+' ordinary fish per meal.')+'</div><h3>Tonight’s gossip</h3><p>'+(S.flags.hill?'“Ever seen a mailbag with air holes?”':'“A perfect rescue at the market unlocks a different kind of shopping.”')+'</p>',5)
 }
 const points=[
  [21,70,'Port Minnow',0,'town'],[32,87,'Gull Beach',2,0],[52,57,'Crossing',11,'cross'],
  [28,43,'Old Pass',2,1],[68,39,'Hillpost',0,'hill'],[84,22,'Briar Wood',20,2],
  [54,15,'Sunken Keep',10,3],[17,20,'Starfall Peak',4,4],[80,77,'Endless Reef',23,5]
 ];
 function map(){
  const aim=nextGoal(),goal=aim.route??({'go:cross':'cross','go:hill':'hill'})[aim[2]];
  return '<div class="mapPane">'+Places.strip()+'<section class="worldMap"><canvas id="coast" width="160" height="224"></canvas>'+points.map(([x,y,t,n,p],i)=>{
   let open=typeof p==='number'?A.open(p):p==='hill'?S.flags.hill:true;
   return pin(x,y,n,'dest:'+i,t,(open?'':'locked')+(goal===p?' goal':''),!open?'<i class="front">×</i>':typeof p==='number'&&A.cleared(p)?'<i class="front">✓</i>':'')
  }).join('')+(Places.strip()?'':ribbon('Minnow Sound','go:help','Quest',13))+'</section></div>'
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
 const ways=[['pass','Clear the pass','Beat the stubborn ram on the old road.','A:route:1',2],['trade','Restore the bridge','Supply 32 wood and 90 gold.','T:bridge',18],['fishing','Mark the channel','Use the sounder on the three rocks from 52 to 92 m.','W:pier',9],['defense','Guard the pontoons','Build a watchtower. Save the engineers at the crossing.','W:defense',10]];
 function crossing(){
  const rows=ways.map(([key,name,detail,page,icon])=>{
   const done=S.crossings.includes(key);
   let hint='',label=done?'✓ Visit':'Go',dest=page;
   if(S.flags.bell&&!done){
    if(key==='trade')hint=shortfall({wood:32,gold:90})||'Supplies ready';
    if(key==='fishing'){
     if(!has('pier')){hint='Build the deep pier first';label='Build';dest='build'}
     else if(!S.w.up[3]){
      hint='Sounder · '+W.sounderPrice+' gold';label='Tackle';dest='W:tackle'
     }else hint=W.channelHint()
    }
    if(key==='defense'&&!has('tower')){hint='Build the watchtower first';label='Build';dest='build'}
   }
   return '<div class="card row">'+ico(icon,34)+'<div class="grow"><b>'+name+'</b><div class="muted">'+detail+'</div>'+
    (hint?'<small class="gold">'+hint+'</small>':'')+'</div>'+b('go:'+dest,label,-1,'',!S.flags.bell&&'Recover the ferry bell on Gull Beach first.')+'</div>'
  });
  return panel('Four ways across',wait(S.flags.hill?'Roads to Hillpost':'The bridge washed out',S.flags.hill?'One crossing was enough. Other routes still have rewards.':S.flags.bell?'Choose any one route to Hillpost. To ride the ferry, mark a safe channel through the rocks.':'Find the stolen bell on Gull Beach to launch the ferry.')+
  (S.flags.hill?link('hill','Visit Hillpost',0,'wide good'):!S.flags.bell?link('A:route:0','Gull Beach',2,'primary wide'):'')+rows.join(''),1)
 }
 function hill(){
  if(!S.flags.hill)return crossing();
  const lines={pass:'Our post has been arriving early ever since that ram left the pass.',trade:'You came with the first cart! We saved you a basket of peaches.',fishing:'We watched your channel lights all night. What glows under that water?',defense:'We heard the tide gate all the way up here. Thank you, captain.'};
  return panel('Hillpost',Villages.body(1,'<div class="card"><div class="row">'+face(12,52)+'<div class="grow"><b class="gold">Postmistress Mallow</b><p>'+lines[S.flags.arrival]+'</p></div></div><p>“A letter for you. It got here yesterday.” A mailbag shifts under the desk.</p>'+b('post',S.flags.race?'Visit the league':'How did it beat me here?',11,'wide primary')+'</div>')+
   link('cross','Crossings',1,'wide'),0)
 }
 function almanac(){
  return panel('Almanac','<h3>Day '+S.day+' · '+date()+'</h3><p class="muted">A day takes six minutes here. Seasons turn every five days. The town clock waits while you are away. Scheduled work can still finish.</p>'+HarborLife.news()+
   '<div class="card"><b>Lantern parade · '+S.festival+' invitations</b><p>Earn a parcel of wood and ore for lighting the promenade. Invitations never expire.</p>'+b('fest','Light the lamps',4,'wide',S.festival<1&&'A parade invitation arrives every third game day.')+'</div><h3>Weather journal</h3><p>'+S.weathers.join(' · ')+'</p>'+
   '',4)
 }
 // Shown on the guild charter.
 function milestones(){
  return '<h3>Hometown milestones</h3>'+[
   [S.flags.bell,'Ring the ferry bell'],[S.flags.scout,'Rescue the scout'],[S.flags.auction,'Save three fishmongers'],[S.flags.hill,'Reach Hillpost'],[S.crossings.length===4,'Open every crossing'],[S.heroes.length>=30,'Recruit thirty guild members'],[A.cleared(4),'Reach the stars']].map(([v,t])=>'<p class="'+(v?'gold':'muted')+'">'+(v?'◆':'◇')+' '+t+'</p>').join('')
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
  return ({intro,town,help,build,reports,settings,bag,inn,map,hill,cross:crossing,almanac})[page]?.()||town()
 }
 function mounted(){
  if(page==='map')paint();
  if(page==='town')HarborLife.mount();
  if(page==='settings')screenInfo();
  if($('#village')){Villages.draw(page==='hill'?1:+page.split(':')[1]);lastVillage=villageStamp()}
  const el=$('#harbor');if(!el)return;
  if($('#g-town'))Scenes.draw();
  Saga.decorate();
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
   }else go(typeof p==='number'?'A:route:'+p:p);
   return
  }
  if(a==='gift'||a==='exchange'){Villages.act(a,+k);return}
  if(a==='post'){S.flags.letter=true;go('T:race');return}
  if(a==='stock'){
   pop('Potions · '+S.potions+' in bag','<p>Enable potions in party orders. On Auto, heroes drink at low health unless guarding or following their own potion rules.</p>'+
    [1,10].map(q=>b('buy:potions:'+q,'Buy '+q+' · '+8*q+' gold',15,'wide',S.gold<8*q&&shortfall({gold:8*q}))).join(''));return
  }
  if(a==='buy'){
   if(k==='potions')closePop();
   const [q,g]={wood:[6,12],ore:[4,16],potions:n==='10'?[10,80]:[1,8]}[k];if(S.gold>=g){S.gold-=g;S[k]+=q;sound('coin')}
  }
  if(a==='cook'){
   const rate=S.smokeLocation==='inn'?2:3,q=Math.min(k==='all'?Infinity:1,Math.floor(S.fish/rate));
   S.fish-=q*rate;S.lunch+=q;P.gain('cook',5*q);sound('win')
  }
  if(a==='fest'&&S.festival>0){
   S.festival--;S.wood+=12;S.ore+=5;go('town');$('#harbor').classList.add('parade');sound('win');toast('Lantern parade · 12 wood and 5 ore');return
  }
  if(a==='export'||a==='import'){backup(a);return}
  render()
 }
 // Things in town that are new or ready. See places.js for how marks clear.
 function ready(){
  const rate=S.smokeLocation==='inn'?2:3;
  return {build:normal.filter(k=>!has(k)&&available(k)&&afford(k)).map(k=>'$'+k),inn:!S.lunch&&S.fish>=rate?['cook']:[],
   map:[S.flags.bell&&!S.flags.hill?'cross':'',S.flags.hill&&!S.flags.letter?'mail':''].filter(Boolean),almanac:S.festival>0?['fest'+S.festival]:[]}
 }
 return {view,mounted,act,tick,nextGoal,milestones,ready}
})();
