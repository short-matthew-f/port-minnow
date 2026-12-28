'use strict';
// A quest stays in the same place while the player is in a side activity.
// News is attached to the log entry itself, so it survives a reload.
const Guide=(()=>{
 const news=()=>S.log.filter(o=>o.pin);
 function acknowledge(item){
  delete item.pin;delete item.seen;
  S.unread=news().filter(o=>!o.seen).length
 }
 function hud(){
  if(!S.flags.started)return '';
  const task=Places.decisions()[0],goal=Places.story(),items=news();
  const line=task?.brief||(items.length?items[0].title:'Quest & updates ›');
  return b('guide',face(0)+'<span class="grow"><strong>'+esc(goal.story)+'</strong><small aria-live="polite">'+esc(line)+'</small></span>',-1,
   'clear quest'+(task||items.length?' alert':''),false,goal.story+' · '+line)
 }
 function content(){
  const tasks=Places.decisions(),story=Places.story(),next=Places.next(),items=news();
  if(!tasks.some(t=>t.to===next.to)&&next.to!==story.to)tasks.push(next);
  const queue=tasks.map(t=>Places.nextBar(t)).join('');
  const more=tasks.some(t=>t.to===story.to.replace('go:A:fight:','party:'))?'':Places.nextBar(story);
  return '<div id="guide"><h3 class="gold">'+esc(story.story)+'</h3>'+queue+more+
   (items.length?'<h3>New in the guild · '+items.length+'</h3>'+items.map(o=>
    b('news:'+o.id,'<span class="grow"><b>'+esc(o.title)+'</b><small>'+esc(o.text)+'</small></span>›',11,'guide-news')).join('')+
    b('news:all','Mark news read',-1,'wide mini'):'')+
   '<p class="grid">'+b('go:reports','Log'+(S.unread?' · '+S.unread:''),11)+b('go:help','How to play',13)+'</p></div>'
 }
 // Background Auto can finish while a player reads a menu. Only replace
 // the small changing portion so casts, scroll positions and focus survive.
 function refresh(){
  if(!S.flags.started)return;
  const next=view.querySelector('button.next');
  if(next?.outerHTML){
   const html=Places.nextBar();
   if(next.guideSource!==html){
    next.outerHTML=html;
    view.querySelector('button.next').guideSource=html
   }
  }
  const log=view.querySelector('[data-do="tab:reports"]');
  if(log&&log.dataset.unread!==String(S.unread)){
   log.dataset.unread=S.unread;
   log.innerHTML='Log'+(S.unread?'<i class="badge">'+Math.min(99,S.unread)+'</i>':'');
   log.setAttribute('aria-label',S.unread?'Log · '+S.unread+' unread':'Log')
  }
  const guide=modal.open&&$('#guide');
  if(guide){
   const html=content();
   if(guide.guideSource!==html){
    const scroller=guide.parentElement,y=scroller.scrollTop;
    guide.outerHTML=html;$('#guide').guideSource=html;scroller.scrollTop=y
   }
  }
 }
 function explain(reason){
  if(!modal.open){
   toast(reason);$('#toast').classList.add('explanation');
   clearTimeout(tipTimer);tipTimer=setTimeout(hush,4400);return
  }
  let note=modal.querySelector('.reason');
  if(!note){
   note=document.createElement('p');note.className='reason';note.setAttribute('role','status');
   modal.querySelector('.bar').after(note)
  }
  note.textContent=reason
 }
 function handle(cmd){
  if($('#toast')?.classList?.contains?.('explanation'))hush();
  if(cmd==='guide'){pop('Quest & updates',content());return true}
  if(cmd.startsWith('news:')){
   const id=cmd.slice(5);
   if(id==='all'){
    for(const o of news()){delete o.pin;delete o.seen}
    S.unread=0;
    closePop();toast('News saved in Guild › Log.');return true
   }
   const item=S.log.find(o=>o.id===+id);
   if(item){acknowledge(item);go(item.link||'reports')}
   return true
  }
  const inGuide=modal.open&&!!$('#guide');
  if(inGuide&&cmd!=='close'){
   closePop();
   if(cmd==='go:'+page)return true
  }
  // An automatic render is never an acknowledgement. Reading a report
  // deliberately, using its actions or setting out again acknowledges it.
  const target=cmd.match(/^(?:party:|go:A:fight:)([01])$/);
  const logbook=cmd.match(/^go:A:logbook:(\d+)$/);
  if(logbook){
   const crew=S.a.list.find(p=>p?.done&&p.serial===+logbook[1]);
   if(crew)crew.unread=false
  }
  if(target){
   const p=S.a.list[+target[1]];
   if(p?.done)p.unread=false;
   if(inGuide&&page==='A:fight:'+target[1])return true
  }
  if(/^A:fight:[01]$/.test(page)&&!inGuide){
   const p=S.a.list[+page.at(-1)];
   if(p?.done&&p.unread&&/^(A:|G:sail:|go:(A:|K:|G:port:|build$|cross$|hill$))/.test(cmd))p.unread=false
  }
  return false
 }
 return {hud,refresh,handle,explain}
})();
