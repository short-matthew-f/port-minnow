// Only the Pages build has a release id. A local file works without a worker.
(()=>{
 const release=document.documentElement.dataset.release;
 if(!release||!('serviceWorker' in navigator))return;
 const workers=navigator.serviceWorker;
 const banner=$('#update'),title=$('#update-title'),info=$('#update-info');
 const reload=$('#update-now'),later=$('#update-later');
 let pending='',deferred=false,reloading=false,failure='',idleSince=null;
 const fingers=new Set();
 function safeView(){
  if(!S||Hearth.hands()||S.d.orders.some(Boolean))return false;
  return !page.startsWith('A:fight:')||!!S.a.list[+page.at(-1)]?.done
 }
 function apply(){
  if(!pending||reloading||document.hidden||modal.open||!safeView())return;
  flush();
  if(saveFailed){
   failure='Save failed';idleSince=null;refreshBanner();return
  }
  reloading=reload.disabled=later.disabled=true;
  title.textContent='Reloading…';
  info.textContent='Progress saved';
  // A browser can cancel navigation and leave this document running.
  setTimeout(()=>{
   reloading=reload.disabled=later.disabled=false;
   failure='Reload stalled';idleSince=null;refreshBanner()
  },8000);
  location.reload()
 }
 function refreshBanner(){
  if(reloading)return;
  // Show a postponed release in Settings. Never insert a row mid-gesture
  // or move a battle, a live board, or an open dialog to announce an update.
  const visible=!banner.hidden;
  const show=!!pending&&(!deferred||page==='settings')&&safeView()&&
   (visible||!document.hidden&&!modal.open&&!fingers.size);
  if(show!==visible){
   banner.hidden=!show;root.classList.toggle('with-update',show)
  }
  const idle=show&&!failure&&!deferred&&!document.hidden&&!busy()&&!fingers.size&&
   !paused().length&&!S.a.list.some(p=>p&&!p.done);
  if(!idle)idleSince=null;
  if(!show)return;
  const time=performance.now();
  if(idle)idleSince??=time;
  const seconds=idle?Math.ceil(30-(time-idleSince)/1000):0;
  if(idle&&seconds<=0){apply();return}
  later.hidden=deferred;
  const label=failure||'Update ready';
  if(title.textContent!==label)title.textContent=label;
  const text=failure?'Tap to retry':idle?'Auto-reload in '+seconds+'s':deferred?'Saved for later':'Saves before reload';
  if(info.textContent!==text)info.textContent=text
 }
 reload.addEventListener('click',apply);
 later.addEventListener('click',()=>{
  deferred=true;idleSince=null;refreshBanner();
  if(page!=='settings')toast('Reload later in Settings.')
 });
 function activity(){idleSince=null}
 document.addEventListener('pointerdown',e=>{activity();fingers.add(e.pointerId)},true);
 for(const name of ['pointerup','pointercancel'])document.addEventListener(name,e=>fingers.delete(e.pointerId),true);
 for(const name of ['keydown','wheel','focusin'])document.addEventListener(name,activity,{capture:true,passive:true});
 document.addEventListener('visibilitychange',()=>{activity();fingers.clear();refreshBanner()});
 updateNotice=refreshBanner;
 function checkVersion(){workers.controller?.postMessage('get-release')}
 workers.addEventListener('message',event=>{
  if(event.source!==workers.controller||!event.data?.portMinnow)return;
  const next=event.data.portMinnow===release?'':event.data.portMinnow;
  if(next===pending)return;
  pending=next;deferred=false;failure='';idleSince=null;
  refreshBanner()
 });
 workers.addEventListener('controllerchange',checkVersion);
 // Reuse our registration offline and avoid racing registration against update().
 const scope=new URL('./',location.href).href;
 workers.getRegistration(scope).then(existing=>{
  if(existing?.scope===scope&&existing.active)return existing;
  return workers.register('./sw.js',{scope,updateViaCache:'none'});
 }).then(registration=>{
  function refresh(){
   if(document.hidden)return;
   checkVersion();
   if(navigator.onLine)registration.update().catch(()=>{});
  }
  if(registration.active)refresh();
  document.addEventListener('visibilitychange',refresh);
  window.addEventListener('pageshow',refresh);
  window.addEventListener('online',refresh);
  setInterval(refresh,60000);
 }).catch(error=>console.warn('Offline installation unavailable',error));
})();
