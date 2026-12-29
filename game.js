const shortcuts=[
 ['W:pier','Pier',9],['T:shop','Market',8],['A:guild','Guild',2],['T:jobs','Jobs',11],['A:smith','Smithy',6],['A:yard','Yard',7],
 ['G:home','Charter',13],['G:bells','Bells',10],['G:shelf','Shelf',23],['G:workshop','Works',6],['G:training','Study',7],['G:sea','Sea',1],
 ['G:orders','Tide challenges',11],['G:tales','Letters',11],['G:crew','Legacy',13],['G:invest','Improve town',12],['G:morning','Last report',5],
 ['W:defense','Watch',10],['build','Build',12],['W:guide','Fish log',13],['inn','Inn',5],['almanac','Calendar',4],['reports','Reports',11],['T:race','League',23],
 ['map','Map',1],['X:stories','Stories',11],['H:home','Beyond',1],['X:town','Townscape',12],['F:home','Farm',23],['C:home','Classes',2],['H:well','Well',22],['A:atlas','Atlas',1],['P:home','Professions',7],['K:home','Equipment',22],['D:home','East quay',12],['A:heroes','Heroes',2],['K:bag','Equipment',22],['D:build','East quay',12]
];
// Kept for old saves that pinned them. New pins use the pages that replaced them.
const retiredPins=['A:guild','K:home','D:home'];
const canPin=p=>(S.flags.outing||!['X:stories','H:home','X:town','F:home','C:home','H:well','A:atlas','P:home','K:home','D:home'].includes(p))&&(p!=='H:home'||A.cleared(4))&&(p!=='H:well'||S.flags.bell)&&!retiredPins.includes(p)&&(p!=='A:atlas'||Atlas.ready())&&G.visible(p)&&(p!=='T:race'||S.flags.race);
const label=s=>S.labels?'<span>'+s+'</span>':'';
const shortNumber=v=>v>=100000?Math.floor(v/1000)+'k':num(v);
let updateNotice;
function chrome(){
 G.sync();
 for(const [at,yes] of [['town',page==='town'],['map',page==='map'],['hero',!!Places.heroAt()]])root.classList.toggle('at-'+at,yes);
 root.classList.toggle('big',S.large);root.classList.toggle('labels',S.labels);
 root.classList.toggle('opening',!S.flags.started);
 Hearth.chrome();Guide.refresh();updateNotice?.()
}
function action(cmd){
 if(Guide.handle(cmd))return;
 if(cmd.startsWith('B:'))return Hearth.act(cmd);
 if(cmd==='back'){back();return}
 if(cmd==='close'){closePop();return}
 if(cmd==='home'){go('town');return}
 if(cmd.startsWith('go:')){go(cmd.slice(3));return}
 // Changing rooms is not a step to walk back through. Back leaves the place.
 if(cmd.startsWith('tab:')){closePop();page=cmd.slice(4);render();save();return}
 // Support links from saved views that opened one of the old tabs.
 if(cmd.startsWith('root:')){closePop();page=cmd.slice(5);trail=page==='town'?[]:['town'];render();save();return}
 if(cmd.startsWith('party:')){
  const dest='A:fight:'+cmd.slice(-1);
  if(page===dest)back();
  else {
   // A crew status link must return to the activity that opened it.
   closePop();
   if(!page.startsWith('A:fight:'))trail=[...trail.slice(-24),page];
   page=dest;render();save()
  }
  return
 }
 const mod=({L:Kettle,A,W,T,G:Chronicle,P,K:Kit,D:District,...Saga.modules()})[cmd.split(':')[0]]||World;mod.act(cmd)
}
let held=null,blockClick=false;
document.addEventListener('pointerdown',e=>{
 clearTimeout(held);blockClick=false;
 const el=e.target.closest('button[title]');if(!el||el.dataset.reason)return;
 held=setTimeout(()=>{blockClick=true;toast(el.title)},470)
});
for(const e of ['pointerup','pointercancel','pointermove'])document.addEventListener(e,ev=>{if(e!=='pointermove'||Math.abs(ev.movementX)+Math.abs(ev.movementY)>4)clearTimeout(held)},{passive:true});
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-do]');if(!el||el.disabled||e.defaultPrevented)return;
 if(blockClick&&e.detail!==0){blockClick=false;return}
 if(el.dataset.reason){Juice.denied(el);Guide.explain(el.dataset.reason);return}
 if(el.closest('#toast'))hush();
 const prior=page,gold=S.gold,build=S.built.length,bells=S.g.bells.length;
 Juice.tap(el);sound('tap');action(el.dataset.do);chrome();save();audioStarted=true;score();
 Juice.feedback(el.dataset.do,prior,gold,build,bells)
});
// Tapping the dimmed area closes a dialog, the same as its ×. The press has to
// start out there too, so a drag that slips off the dialog does not close it.
let outside=false;
const beyond=e=>{const r=modal.getBoundingClientRect();return e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)};
modal.addEventListener?.('pointerdown',e=>{outside=beyond(e)});
modal.addEventListener?.('click',e=>{if(outside&&beyond(e))closePop();outside=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.open&&page!=='town'&&S.flags.started)back()});
// The visual viewport and WebKit's layout viewport can change in different
// frames. Stay inside the shared hit-test area until both have caught up.
if(typeof window!=='undefined'&&window.visualViewport){
 const viewport=window.visualViewport,body=document.body,html=document.documentElement;
 let settle,frame;
 function align(){
  if(document.hidden)return;
  if(viewport.scale===1&&(scrollX||scrollY||viewport.offsetTop||viewport.offsetLeft))window.scrollTo(0,0);
  if(innerWidth<=innerHeight){view.scrollLeft=0;view.scrollTop=0}
  // Bound the fixed frame by the area accepting taps. WebKit can report
  // a taller visual viewport before the document accepts touches there.
  if(html.clientWidth&&html.clientHeight){
   body.style.maxWidth=html.clientWidth+'px';
   body.style.maxHeight=html.clientHeight+'px'
  }
 }
 function layout(){
  clearTimeout(held);outside=false;
  Juice.resize();
  cancelAnimationFrame(frame);
  frame=requestAnimationFrame(align);
  clearTimeout(settle);
  settle=setTimeout(()=>requestAnimationFrame(align),400)
 }
 for(const event of ['orientationchange','resize','pageshow'])window.addEventListener(event,layout);
 viewport.addEventListener('resize',layout);
 new ResizeObserver(layout).observe(html)
}
function paused(){return [ ...W.pendings?.()||[W.pending()], ...T.pendings?.()||[T.pending()] ].filter(Boolean)}
function upgrade(){
 for(const mod of [A,W,T,G,Kit,P,District])mod.migrate?.();
 Saga.init();A.rememberPrep();Hearth.init(true);Kettle.init();
 S.favorites=S.favorites.map(Places.alias);
 groupNews();
 // Names under icons are now on by default. Turn them on once for older saves,
 // which never recorded a choice, then leave the switch alone.
 if(!S.labelsSet){S.labelsSet=true;S.labels=true}
}
function boot(){
 let data;
 try{data=JSON.parse(localStorage.getItem(key))}catch{}
 if(!data?.S){fresh();page='intro'}
 else{
  S=data.S;page=Places.alias(data.page);trail=data.trail.map(Places.alias);
  upgrade();District.suspend();
  if(data.stamp)G.offline((Date.now()-data.stamp)/1000);
  if(S.flags.started){
   const manual=[0,1].find(i=>A.status(i).manual&&A.status(i).busy);
   const queue=paused();if(manual!=null)queue.push("A:fight:"+manual);
   const resume=[page,...trail.slice().reverse()].find(p=>queue.includes(p))||queue[0];
   const auto=[0,1].find(i=>A.status(i).busy);
   if(resume&&page==='town'){trail=['town'];page=resume}
   else if(!resume&&auto!=null&&S.start!=='last'){page=S.start==='town'?'town':'A:fight:'+auto;trail=page==='town'?[]:['town']}
  }
 }
 render();flush();Chronicle.welcome()
}
let since=0,accum=0,last=0;
function frame(t){
 if(document.hidden){last=0;return}
 const delta=last?Math.min(.2,(t-last)/1000):0;last=t;
 Juice.frame(t);Firelight.draw(t);Kettle.draw(t);
 if(S.flags.started){
  accum+=delta;since+=delta;
  while(accum>=1/30){for(const mod of [A,W,T,World,G,P,Kit,District,Saga])mod.tick?.(1/30);accum-=1/30}
  if(since>=.5){since=0;chrome();Chronicle.timers();Haul?.tick();flush();score()}
 }else if(pendingSave)flush();
 frameID=requestAnimationFrame(frame)
}
let frameID;
function suspend(){
 Haul?.hide();if(S)District.suspend();
 hiddenSince||=Date.now();flush();cancelAnimationFrame(frameID);last=0;ctx?.suspend();track?.pause();track=null
}
function resume(){
 if(document.hidden)return;
 Haul?.show();last=0;cancelAnimationFrame(frameID);
 if(hiddenSince&&S){
  const seconds=(Date.now()-hiddenSince)/1000;hiddenSince=0;
  G.offline(seconds);
  if(seconds>=1){render();flush();Chronicle.welcome()}
 }
 ctx?.resume();score();frameID=requestAnimationFrame(frame)
}
document.addEventListener('visibilitychange',()=>document.hidden?suspend():resume());
addEventListener('pagehide',suspend);addEventListener('pageshow',resume);
let audioStarted=false,track;
function score(){
 const fight=/^A:fight:/.test(page)&&A.status(+page.slice(-1)).busy;
 const next=(!document.hidden&&audioStarted&&S.music)?$(fight||page==='W:defense'&&S.w.watch?'#battleSong':'#harborSong'):null;
 if(track===next)return;
 track?.pause();track=next;
 if(track)track.play().catch(()=>{if(next===track)track=null})
}
function backup(which){
 if(which==='export'){
  flush();
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([JSON.stringify({type:key,data:S})],{type:'application/json'}));
  a.download='Port-Minnow-day-'+S.day+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
 }
 pop('Restore progress','<p>Choose a Port Minnow save you exported. Importing replaces the guild on this device.</p><input style="width:100%" id="loadfile" type="file" accept=".json,application/json"><div id="restoreResult"></div>');
 $('#loadfile').onchange=async e=>{
  try{
   const file=e.target.files[0];if(!file||file.size>5000000)throw Error();
   const data=validateSave(await file.text());
   const dest=$('#restoreResult');if(!dest)return;
   dest.innerHTML='<p>Day '+data.day+' · '+data.heroes.length+' heroes · '+num(data.gold)+' gold</p><button id="confirmRestore" class="primary wide">Replace current save</button>';
   $('#confirmRestore').onclick=()=>{
    try{
     localStorage.setItem(key+'.previous',JSON.stringify({S,page,trail}));
     localStorage.setItem(key,JSON.stringify({S:data,page:'town',trail:[]}));
     S=data;page='town';trail=[];location.reload()
    }catch{dest.textContent='Unable to write save. Your current guild is intact.'}
   }
  }catch{if($('#restoreResult'))$('#restoreResult').textContent='This file is not a compatible Port Minnow save.'}
 }
}
function validateSave(raw){
 const {type,data:d}=JSON.parse(raw,(k,v)=>{
  if(['__proto__','constructor','prototype'].includes(k)||!/^[-a-zA-Z0-9_ :]*$/.test(k)||
   typeof v==='string'&&(/[<>"`]/.test(v)||v.length>2500)||typeof v==='number'&&(!isFinite(v)||Math.abs(v)>1e12))throw Error();
  return v
 });
 if(type!==key||!d.flags.started||!Array.isArray(d.heroes)||!d.heroes.length||d.heroes.length>50||
    !d.heroes.every(h=>Number.isInteger(h.id)&&h.lv>=1&&h.lv<=200&&Array.isArray(h.rules))||
    !['fish','rare','gold','ore','wood','lunch','shells','potions','day'].every(k=>Number.isSafeInteger(d[k])&&d[k]>=0)||
    !['log','plots','built','weathers','crossings'].every(k=>Array.isArray(d[k]))||
    d.favorites.length!==2||!d.favorites.every(k=>shortcuts.some(v=>v[0]===k))||
    !Array.isArray(d.t.jobs)||!Array.isArray(d.w.counts)||d.a.list.length!==2||d.a.plans.length!==2||
    !d.log.every(x=>(!x.link||/^[a-zA-Z0-9:]+$/.test(x.link))&&(!x.pin||Number.isSafeInteger(x.id)))||
    d.newsId!=null&&!Number.isSafeInteger(d.newsId))throw Error();
 const ints=(a,n)=>Array.isArray(a)&&a.length===n&&a.every(v=>Number.isInteger(v)&&v>=0);
 const ids=new Set(d.heroes.map(h=>h.id));
 const check=ok=>{if(!ok)throw Error('Invalid save')};
 check(ids.has(0)&&ids.size===d.heroes.length&&d.heroes.length<=45);
 check(Number.isFinite(d.clock)&&d.clock>=0&&d.clock<360&&d.day>0);
 check(Array.isArray(d.a.history)&&Array.isArray(d.a.list)&&Array.isArray(d.a.plans));
 check(d.a.stats.length===6&&d.a.stats.every(s=>s&&Number.isInteger(s.win)&&s.win>=0));
 check(d.heroes.every(h=>h.id>=0&&h.id<45&&h.name&&typeof h.name==='string'&&
   Array.isArray(h.learned)&&Array.isArray(h.bag)&&h.rules.every(r=>ints(r,3))&&
   ['Apprentice','Knight','Medic','Ranger','Cook','Mage'].includes(h.job)));
 check(d.a.plans.every(p=>p&&Array.isArray(p.ids)&&p.ids.every(id=>ids.has(id))&&d.a.stats[p.route]));
 check(d.a.list.every(p=>!p||p.units.length>0&&p.units.every(u=>ids.has(u.id))&&(Array.isArray(p.foes)||p.pause==='camp')&&Array.isArray(p.log)));
 check(ints(d.w.up,4)&&ints(d.w.counts,18)&&ints(d.w.medals,4)&&ints(d.w.expert,4));
 check(!d.w.cast||Array.isArray(d.w.cast.school)&&Array.isArray(d.w.cast.rings));
 check(!d.w.watch||Array.isArray(d.w.watch.enemy)&&d.w.watch.posts&&Array.isArray(d.w.watch.shots));
 check([d.t.rentalDay,d.t.landingDay].every(day=>day==null||Number.isSafeInteger(day)&&day>=1&&day<=d.day));
 check(d.t.landingDay==null||Number.isInteger(d.t.landingSold)&&d.t.landingSold>=0&&d.t.landingSold<=20);
 check(Number.isInteger(d.t.prep)&&d.t.prep>=0&&d.t.prep<=20);
 check(d.t.snails[d.t.starter]&&Array.isArray(d.t.snails)&&ints(d.t.wins,5)&&d.t.jobs.every(j=>j.crew.every(id=>ids.has(id))));
 check(d.plots.length<=9&&d.plots.every(l=>!l||d.built.includes(l.key))&&d.built.includes('guild'));
 const original=S;
 try{
  S=d;upgrade();validateExpansion(d);
  for(const i of [0,1])A.status(i);
  paused();
  for(let i=0;i<6;i++)A.open(i);
 }finally{S=original}
 return d
}
function validateExpansion(d){
 const g=d.g;
 Kit.validate();P.validate();Atlas.validate?.(d);Roads.validate();W.validate?.();District.validate();Saga.validate();Kettle.validate(check);
 function check(ok){if(!ok)throw Error('Incompatible guild data')}
 check(g.saving==null||Number.isInteger(g.saving)&&!!G.projects[g.saving]);
 check(d.a.fullEditor==null||typeof d.a.fullEditor==='boolean');
 check(d.a.seenSigns==null||Array.isArray(d.a.seenSigns)&&d.a.seenSigns.every(n=>Number.isInteger(n)&&n>=0&&n<30));
 check(d.a.list.every(p=>!p||p.letters==null||Array.isArray(p.letters)&&p.letters.every(id=>G.heroes(id))));
 check(Array.isArray(g.bells)&&g.bells.every(k=>G.bells.some(b=>b[0]===k))&&Array.isArray(g.ring)&&g.ring.every(k=>g.bells.includes(k)));
 check(Array.isArray(g.ports)&&g.ports.length===6&&g.ports.every(p=>Number.isInteger(p.wins)&&p.wins>=0)&&g.picks.length===2);
 check(g.gear.every(n=>G.artifacts[n])&&g.artifacts.every(n=>G.artifacts[n]));
 check(g.study.every(t=>G.heroes(t.id)&&t.left>0)&&g.works.every(t=>G.recipe(t.i)&&t.left>0));
 check(!g.freight||g.freight.ids.every(n=>G.islands[n]));
 check(g.shelf&&Object.keys(g.shelf).every(k=>G.treasures.some(t=>t.key===k)));
 check(!g.morning||Array.isArray(g.morning.events)&&g.morning.events.every(x=>!x.link||/^[a-zA-Z0-9:]+$/.test(x.link)));
}
function recover(){
 try{
  const previous=JSON.parse(localStorage.getItem(key+'.previous')||'null');
  if(!previous?.S)return false;
  validateSave(JSON.stringify({type:key,data:previous.S}));
  localStorage.setItem(key,JSON.stringify(previous));location.reload();return true
 }catch{return false}
}
try{boot();resume()}catch(error){
 console.error(error);
 if(!recover()){
  root.innerHTML='<section class="panel"><div class="scroll">The save could not load. Your progress has been kept on this device.</div></section>';
  S=null
 }
}
