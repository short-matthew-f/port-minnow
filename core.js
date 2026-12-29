'use strict';
const $=s=>document.querySelector(s),modal=$('#modal'),root=$('#app'),view=$('#view');
const key='minnow.guild.v1',num=n=>Math.floor(n).toLocaleString('en-US');
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
let S,page='town',trail=[],lastPage='',spots={},returning=false,pendingSave=false,saveFailed=false,tipTimer,ctx;
function ico(n,size=24){return '<i aria-hidden="true" class="pic" style="--size:'+size+'px;background-position:'+((n%5)*25)+'% '+(Math.floor(n/5)*25)+'%"></i>'}
function face(n,size=32){return '<i aria-hidden="true" class="face" style="--size:'+size+'px;background-position:'+((n%4)*100/3)+'% '+(Math.floor(n/4)*100/3)+'%"></i>'}
function shortfall(cost,stock=S){
 const parts=Object.entries(cost).filter(([k,n])=>(stock[k]||0)<n).map(([k,n])=>num(n-(stock[k]||0))+' '+k);
 return parts.length?'Need '+parts.join(' and ')+'.':''
}
function unavailable(h){
 return h.retired?h.name+' has retired. Choose an active hero.':h.away?h.name+' is at '+h.away+'. Wait for their return.':''
}
function b(action,text='',icon=-1,cssClasses='',disabled=false,title=''){
 if(action.startsWith('go:G:')&&!G.visible(action.slice(3)))return '';
 if(/^go:A:(atlas|trail)\b/.test(action)&&!Atlas.ready())return '';
 return '<button type="button" data-do="'+esc(action)+'" class="'+cssClasses+'"'+(disabled?' aria-disabled="true" data-reason="'+esc(disabled)+'" aria-description="'+esc(disabled)+'"':'')+(title?' title="'+esc(title)+'" aria-label="'+esc(title)+'"':'')+'>'+(icon>=0?ico(icon):'')+text+'</button>'
}
function bar(v,max,color='#4cd9a0'){return '<div class="meter"><i style="width:'+Math.min(100,Math.max(0,100*v/(max||1)))+'%;background:'+color+'"></i></div>'}
// Pages go back with an arrow on the left. A × only ever closes or removes.
function head(title,icon=-1){
 const play=Hearth.hands();
 const extra=play?b('B:road','Road',-1,'clear peek-road',false,'Check the Road'):
  /^(A:(forge|smith|heroes)|K:|W:tackle|build|X:site|T:shop|D:build|P:)/.test(page)?b('go:bag','<span class="coin-count">'+shortNumber(S.gold)+'g</span>',19,'clear pocket'):'';
 return '<div class="bar top">'+b('back','<i class="chevron"></i>',-1,'clear',false,'Back')+(icon>=0?ico(icon):'')+'<strong class="grow">'+title+'</strong>'+Places.siblings()+extra+Hearth.options()+'</div>'
}
// Every page is the same four layers: where you are, the rooms of that place,
// the content, and an optional footer with what to do next.
function panel(title,bodyHTML,icon=-1,foot=''){return '<section class="panel">'+head(Places.title(title),icon)+Places.strip()+'<div class="scroll">'+bodyHTML+'</div>'+(foot?'<div class="foot">'+foot+'</div>':'')+'</section>'}
function pop(title,html){
 const y=modal.open?modal.querySelector('.scroll')?.scrollTop:0;
 modal.innerHTML='<div class="bar"><strong id="heading" class="grow">'+title+'</strong>'+b('close','×',-1,'clear x',false,'Close')+'</div><div class="scroll">'+html+'</div>';
 if(!modal.open)modal.showModal();
 modal.querySelector('.scroll').scrollTop=y||0
}
function closePop(){if(modal.open)modal.close()}
// Pass an action to offer a button, such as Undo. It stays long enough to read
// and reach, and only that kind of note accepts taps.
function toast(text,act='',name=''){
 if(G.away)return;
 let el=$('#toast');
 if(act)el.innerHTML='<span>'+esc(text)+'</span>'+b(act,name,-1,'mini primary');else el.textContent=text;
 el.classList.remove('explanation');el.classList.toggle('offer',!!act);el.classList.add('visible');
 clearTimeout(tipTimer);tipTimer=setTimeout(hush,act?8000:2400)
}
function hush(){const el=$('#toast');el.classList.remove('visible','offer','explanation');el.querySelector('button')?.remove()}
// Badge the latest decision in each destination. The entire story remains
// readable in the guild log, including earlier updates to the same room.
function newsRoom(link){
 return typeof Places!=='undefined'&&link?Places.find(Places.alias(link))?.room[0]||link:link
}
function groupNews(){
 const seen=new Set();
 for(const o of S.log)if(o.pin){
  const room=newsRoom(o.link);
  if(!room||seen.has(room))delete o.pin;
  else seen.add(room)
 }
 S.unread=S.log.filter(o=>o.pin&&!o.seen).length
}
function report(title,text,link='',pin=false){
 const entry={title,text,link,day:S.day};
 if(pin){
  // Repeated promotions and skill points lead to the same decision.
  if(link.startsWith('P:tree:')||title==='Guild promoted')for(const o of S.log)
   if(o.pin&&o.link===link&&(title!=='Guild promoted'||o.title===title))delete o.pin;
  S.newsId=(S.newsId||0)+1;entry.id=S.newsId;entry.pin=true
 }
 S.log.unshift(entry);
 if(S.log.length>150){
  const old=S.log.findLastIndex(o=>!o.pin);
  S.log.splice(old<=0?150:old,1)
 }
 // The log keeps ordinary receipts, weather and completed sales quietly.
 // Only discoveries and new choices merit a numbered badge.
 if(pin)groupNews()
}
function sound(type='tap'){
 if(!S.sound||G.away)return;
 try{
  ctx??=new(window.AudioContext||window.webkitAudioContext)();
  if(ctx.state==='suspended')ctx.resume();
  Juice.prime();
  if(Juice.turning&&['hit','win'].includes(type))return;
  const t=ctx.currentTime,o=ctx.createOscillator(),a=ctx.createGain(),[f,g,l]=({tap:[600,450,.042],win:[630,1470,.25],hit:[188,45,.13],coin:[1170,1730,.135],bad:[220,100,.24]})[type]||[420,360,.08];
  o.type=type==='hit'?'sawtooth':'square';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(g,t+l*.8);a.gain.setValueAtTime(.023,t);a.gain.exponentialRampToValueAtTime(.0001,t+l);o.connect(a).connect(ctx.destination);o.start();o.stop(t+l)
 }catch{}
}
function fresh(){
 S={gold:15,wood:16,ore:8,fish:0,rare:0,shells:0,lunch:0,potions:2,heroes:[],built:['guild'],flags:{},weather:'Clear',weathers:['Clear'],day:1,clock:0,labels:true,labelsSet:true,large:false,log:[],unread:0,crossings:[],smokeLocation:'',favorites:['W:pier','T:shop'],start:'last',sound:true,music:true,plots:[],festival:0,seen:{},week:1};
 for(const mod of [A,W,T])mod.init();
 G.migrate();Kit.init();P.init();District.migrate();Saga.init();Hearth.init();Kettle.init()
}
function save(){
 pendingSave=true
}
let hiddenSince=0;
function flush(){
 if(!S)return;
 try{
  localStorage.setItem(key,JSON.stringify({S,page,trail,stamp:hiddenSince||Date.now()}));
  pendingSave=false;saveFailed=false
 }catch(e){if(!saveFailed)toast('Save unavailable. Keep this tab open.');saveFailed=true}
}
function cross(method){
 if(!S.flags.bell||S.crossings.includes(method))return;
 S.crossings.push(method);G.rep(3);
 const line={pass:'A very stubborn ram trots into Port Minnow. The old pass is clear.',defense:'The floating bridge is secure. Hillpost guards light a beacon.',fishing:'Your channel buoys guide the first ferry through the rocks.',trade:'A wagon of Hillpost peaches rattles over your wooden bridge.'}[method];
 if(!S.flags.hill){S.flags.hill=true;S.flags.arrival=method;report('Welcome to Hillpost',line+' Visit the post office on the map.','hill',true)}
 else report('Another way to Hillpost',line,'hill');
 sound('win');save()
}
function busy(){return page!=='town'||modal.open||!S.flags.started}
function moduleFor(){return ({L:Kettle,B:Hearth,A,W,T,G:Chronicle,P,K:Kit,D:District,...Saga.modules()})[page.split(':')[0]]||World}
function go(next){
 if(!next)return;closePop();next=Places.alias(next);
 if(next!==page){if(next==='town')trail=[];else if(trail.at(-1)===next){trail.pop();returning=true}else trail=[...trail.slice(-24),page];page=next}
 render();save()
}
function back(){closePop();page=trail.pop()||'town';returning=true;render();save()}
function render(){
 Juice.before();
 // Redraws keep their place. Going back returns to where you left that page.
 // A redraw can follow a tap inside an expanded menu. Restore both open
 // and closed choices before measuring scroll, ignoring changing counts.
 const foldKey=el=>el.dataset.fold||el.querySelector('summary')?.textContent.split(' · ')[0];
 const folds=new Map();
 if(typeof window!=='undefined'&&page===lastPage)
  for(const el of view.querySelectorAll('details'))folds.set(foldKey(el),el.open);
 const old=view.querySelector('.scroll')?.scrollTop||0;
 if(lastPage)spots[lastPage]=old;
 const y=lastPage===page?old:returning?spots[page]:0;
 returning=false;
 const mod=moduleFor();
 view.innerHTML=mod.view();
 if(folds.size)for(const el of view.querySelectorAll('details')){
  const k=foldKey(el);if(folds.has(k))el.open=folds.get(k)
 }
 lastPage=page;
 if(y&&view.querySelector('.scroll'))view.querySelector('.scroll').scrollTop=y;
 chrome();mod.mounted?.();Juice.mounted();Firelight.mount()
}
