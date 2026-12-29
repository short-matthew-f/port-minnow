'use strict';
// Where everything lives. Each page belongs to one room, each room to one place
// and each place to one tab. Menus used to link to each other freely, so the
// same page sat in five of them and no page said where you were.
const Places=(()=>{
 const known=p=>()=>G.visible(p);
 const outing=()=>S.flags.outing;
 // [page, tab name, other pages that belong to this room, when it appears]
 const places=[
  {tab:'map',name:'Minnow Sound',icon:1,rooms:[
   ['map','Sound',['B:worlds','A:route','A:roads','cross','hill','village','T:bridge']],
   ['X:stories','Stories',['X:area','X:cellar','X:bag'],outing],
   ['G:bells','Tides',['G:bell','G:orders'],known('G:bells')],
   ['H:well','Well',['H:deep'],()=>!!S.flags.bell],
   ['H:home','Beyond',['H'],()=>A.cleared(4)],
   ['G:sea','Islands',['G:port','G:ending'],known('G:sea')],
   ['A:atlas','Atlas',['A:trail','D:pages'],()=>Atlas.ready()]]},
  {tab:'A:heroes',name:'Heroes',icon:2,rooms:[
   ['A:heroes','Roster',['A:hero','A:rules','A:mastery','A:talents','A:calling','A:lessons','K:hero','K:slot','A:plan','A:fight','A:details','D:orders']],
   ['C:home','Classes',['C'],()=>outing()&&typeof Careers!=='undefined'],
   ['G:crew','Legacy',['D:houses'],known('G:crew')]]},
  {tab:'bag',name:'Bag',icon:3,rooms:[
   ['bag','Supplies',[]],
   ['K:bag','Equipment',['K:item','K:bench','K:choose','K:salvage'],outing],
   ['K:hunt','Find gear',[],outing]]},
  {tab:'G:home',name:'Guild',icon:13,rooms:[
   ['G:home','Charter',['G:morning','B:book','B:work','B:guild']],
   ['reports','Log',['A:history','A:logbook','A:old']],
   ['P:home','Trades',['P:album','P:tree','P:recipes','P:quests'],outing],
   ['G:shelf','Trinkets',['G:item'],known('G:shelf')],
   ['G:tales','Letters',[],known('G:tales')]]},
  {tab:'town',name:'Smithy',icon:6,site:'smith',rooms:[
   ['A:smith','Gear',['A:forge']],
   ['G:workshop','Workshop',['G:equip'],known('G:workshop')],
   ['G:temper','Temper',[],()=>G.known('drowned')&&S.built.includes('smith')]]},
  {tab:'town',name:'Practice yard',icon:7,site:'yard',rooms:[
   ['A:yard','Drills',['A:drill']],
   ['G:training','Practice',[],known('G:training')],
   ['D:study','Apprentices',['D:course'],outing]]},
  {tab:'town',name:'Pier',icon:9,site:'pier',rooms:[
   ['W:pier','Fish',[]],['W:tackle','Tackle',[]],['W:folio:0','Field guide',['W:folio']],['W:guide','Aquarium',[]]]},
  {tab:'town',name:'Market',icon:8,site:'market',rooms:[
   ['T:shop','Sell',['T:split']],['T:stall','Stall',[]],['T:clerk','Clerk',[]],['T:demand','Buyers',[]],
   ['T:auction','Auction',[],()=>S.flags.auction]]},
  {tab:'town',name:'Harbor watch',icon:10,site:'tower',rooms:[
   ['W:defense','Defend',[]],['W:academy','Research',[]]]},
  {tab:'town',name:'Garden league',icon:4,site:'track',rooms:[
   ['T:race','Races',[]],['T:stable','Stable',[],()=>S.flags.race],['T:nursery','Nursery',[],()=>S.flags.race],['T:family','Family',[],()=>S.flags.race]]},
  {tab:'town',name:'Town works',icon:12,site:'works',rooms:[
   ['build','Build',['place']],['D:build','Quay',[],outing],
   ['X:town','Town',['X:site','X:crew','X:furnish'],outing],
   ['F:home','Farm',['F'],()=>outing()&&typeof Homestead!=='undefined'],['G:invest','Upgrades',[],known('G:invest')]]},
  {tab:'town',name:'Job board',icon:11,site:'jobs',rooms:[['T:jobs','Jobs',['T:draft']]]},
  {tab:'town',name:'The Brass Kettle',icon:5,site:'inn',rooms:[['inn','Inn',['L:loft']]]},
  {tab:'town',name:'Almanac',icon:4,site:'almanac',rooms:[['almanac','Calendar',[]]]}
 ];
 // Pages that were only menus of other menus. Old saves and log entries still
 // name them, so they lead to whichever room took over.
 const moved={'X:home':'map',more:'G:home','A:guild':'A:heroes','K:home':'K:bag','D:home':'D:build'};
 const alias=p=>typeof p!=='string'?'town':moved[p]||(p.startsWith('A:bonds:')?p.replace('bonds','hero'):p);
 const within=(p,root)=>p===root||p.startsWith(root+':');
 const heroRooms=[['A:rules','Rules'],['K:hero','Gear'],['A:hero','Training']];
 function heroAt(p=page){
  const [m,k,id]=p.split(':'),h=['A:hero','A:rules','K:hero','A:mastery','A:talents','A:calling','C:hero','C:study','C:kin','C:gear'].includes(m+':'+k)&&G.heroes(+id);
  return h&&!h.retired?h:null
 }
 function find(p=page){
  for(const place of places)for(const room of place.rooms)if(p===room[0]||within(p,room[0])||room[2].some(r=>within(p,r)))return {place,room};
  return null
 }
 const open=room=>!room[3]||room[3]();
 const tab=()=>page==='town'?'town':find()?.place.tab;

 // What has changed since you last looked. A room lists short tokens for things
 // that are ready. A mark shows only for tokens you have not seen, and opening
 // the room clears it. "$" tokens are about price, and count once ever, or a
 // purse hovering around 50 gold would light the same shop all day.
 function signals(){
  const out={};
  for(const mod of [A,W,T,G,P,Kit,District,World])for(const [p,list] of Object.entries(mod.ready?.()||{}))(out[p]??=[]).push(...list);
  return out
 }
 let fresh={};
 function survey(){
  if(!S?.flags.started)return fresh={};
  const now=signals();
  if(!S.nav){
   // First run on this save. Everything already here is old news.
   S.nav={seen:now};return fresh={}
  }
  const seen=S.nav.seen,here=find()?.room[0];fresh={};
  for(const p of new Set([...Object.keys(now),...Object.keys(seen)])){
   const list=now[p]||[];
   if(p===here&&!modal.open)seen[p]=[...new Set([...(seen[p]||[]).filter(t=>t[0]==='$'),...list])];
   else if(seen[p])seen[p]=seen[p].filter(t=>t[0]==='$'||list.includes(t));
   if(!seen[p]?.length)delete seen[p];
   if(list.some(t=>!seen[p]?.includes(t)))fresh[p]=true
  }
  return fresh
 }
 const dot='<i class="dot"></i>';
 const roomNew=room=>!!fresh[room[0]]&&open(room);
 const siteNew=key=>!!places.find(p=>p.site===key)?.rooms.some(roomNew);
 const tabNew=t=>places.some(p=>p.tab===t&&p.rooms.some(roomNew));

 // Local controls only. The world chart and captain’s book are destinations.
 function strip(){
  if(Hearth.invitation())return '';
  const h=heroAt(),at=find();
  if(h)return '<nav class="rooms">'+heroRooms.map(([p,t])=>{
   const active=within(page,'A:rules')?'A:rules':within(page,'C:gear')||within(page,'K:hero')?'K:hero':'A:hero';
   return b('tab:'+p+':'+h.id,t,-1,p===active?'on':'')
  }).join('')+'</nav>';
  if(!at||page.startsWith('F:')||Hearth.hands()||page!==at.room[0]&&!['W:folio','K:bag','K:hunt'].some(root=>within(page,root)))return '';
  const {site}=at.place;
  if(!site&&at.place.tab!=='bag')return '';
  if(site==='works'||site==='jobs'||site==='almanac')return '';
  let rows=at.place.rooms.filter(open);
  if(site==='tower'&&S.flags.bell)rows.push(['G:bells','Tides']);
  if(site==='inn')rows.push(['almanac','Calendar']);
  if(site==='track'&&(S.flags.hill||S.flags.returning)&&!S.flags.race)rows.push(['F:home','Farm']);
  if(site==='market'&&rows.length>4)rows=rows.filter(r=>r[0]!== (page==='T:demand'?'T:clerk':'T:demand'));
  if(site==='pier'&&!S.w.last&&!S.flags.bell)rows=rows.slice(0,2);
  return rows.length<2?'':'<nav class="rooms">'+rows.map(r=>b('tab:'+r[0],r[1],-1,r===at.room?'on':'')).join('')+'</nav>'
 }
 // Rooms share their place's name, so the header always says where you are. A
 // count after the dot, like "Practice · 1 / 2", stays.
 function title(given){
  const h=heroAt(),at=find();
  if(h)return h.name;
  return at&&strip()?[at.place.name,...given.split(' · ').slice(1)].join(' · '):given
 }
 // Step through the guild without leaving the room you are comparing.
 function siblings(){
  const h=heroAt();if(!h)return '';
  const list=S.heroes.filter(x=>!x.retired),i=list.indexOf(h),[m,k]=page.split(':');
  return list.length<2?'':[-1,1].map(d=>{const x=list[(i+d+list.length)%list.length];return b('tab:'+m+':'+k+':'+x.id,'<i class="chevron '+(d>0?'down':'up')+'"></i>',-1,'step',false,(d>0?'Next · ':'Previous · ')+x.name)}).join('')
 }

 // One line about what to do now. Waiting parties come first, then the story.
 function story(){
  const goal=World.nextGoal();
  return {title:goal[0],text:goal[1],to:goal[2],verb:goal[3],icon:goal[4],route:goal.route,story:goal.story}
 }
 function chart(){
  const n=story();
  const p=n.to==='go:W:pier'&&S.a.list.find(q=>q&&!q.done&&q.r===n.route&&q.mode===2);
  return p?{...n,text:A.crews[p.i]+' on Auto · Wave '+p.w,to:'go:A:fight:'+p.i,verb:'Watch',icon:1}:n
 }
 function decisions(){
  return [0,1].map(i=>A.attention(i)).filter(Boolean).sort((a,b)=>a.priority-b.priority)
 }
 function next(){
  const task=decisions()[0];
  if(task)return task;
  const unfinished={'W:pier':['Your line is in the water','Finish this cast.',9],'W:defense':['The watch is waiting','Your towers are still set.',10],'T:stall':['Your stall is stocked','Customers are waiting.',8],'T:race':['A race is under way','Pick the next lane.',4],'T:auction':['A lot is on the block','The auctioneer is waiting.',23],'T:jobs':['A courier needs an answer','Something is on the road.',11]};
  const open=paused().find(p=>unfinished[p]&&p!==page);
  if(open){const [title,text,icon]=unfinished[open];return {title,text,to:'go:'+open,verb:'Return',icon}}
  return story()
 }
 function nextBar(n=next()){
  return b(n.to,ico(n.icon,30)+'<span class="grow"><b>'+n.title+'</b><small>'+n.text+'</small></span><span class="goes">'+n.verb+'</span>',-1,'next',false,'Next · '+n.title)
 }
 return {places,alias,find,tab,heroAt,survey,siteNew,tabNew,strip,title,siblings,next,nextBar,story,chart,decisions,dot}
})();
