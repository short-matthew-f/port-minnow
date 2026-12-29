'use strict';
// Harbor and Road each remember their own last page. The bell only calls
// for an expedition. The bell also opens the crew overview when quiet.
const Hearth=(()=>{
 let previous={},owner,ring='',crew=0;
 const two=()=>!!(S.a.list[1]||S.flags.secondCrew||S.heroes.filter(h=>!h.retired).length>=4);
 function init(old=false){
  if(![0,1,2].includes(S.coach))S.coach=0;
  if(old&&!S.flags.hearth){
   if(S.flags.outing)S.flags.returning=true;
   if(S.a.list[1]||S.a.plans[1].ids.length>1||S.heroes.length>=4)S.flags.secondCrew=true
  }
  S.flags.hearth=true;
 }
 const outing=()=>S.flags.outing;
 const openSea=()=>S.flags.returning||S.flags.bell;
 const opening=()=>!outing()||page==='A:fight:0'&&S.a.list[0]?.nell&&!S.flags.firstPair&&!S.flags.returning;
 const board=p=>/^(H:play:|F:(dig|canal|parade)$)/.test(p)||
  p==='F:mine'&&!!S.farm?.shaft||p?.startsWith('F:kitchen')&&!!S.farm?.bench;
 const side=()=>{
  for(const p of [page,...trail.slice().reverse()]){
   if(board(p)||p==='town'||/^(L:|W:|T:(?!bridge)|F:|X:(site|town|crew)|build|inn|almanac|A:smith|B:guild)/.test(p))return 'harbor';
   if(/^(map|cross|hill|village|H:|X:|A:(fight|details|plan|route|roads|atlas|trail)|G:(port|sea|ending))/.test(p))return 'road'
  }
  return 'harbor'
 };
 const atCrew=()=>/^A:(fight|plan|details):[01]$/.test(page)?+page.at(-1):null;
 const main=i=>'A:'+(S.a.list[i]?'fight':'plan')+':'+i;
 const cmd=(p,label,icon=-1,cls='')=>b('go:'+p,label,icon,cls);
 const grid=s=>'<div class="grid">'+s+'</div>';
 const list=rows=>grid(rows.filter(Boolean).map(([p,t,n])=>cmd(p,t,n)).join(''));
 const alert=()=>Places.decisions().filter(t=>t.priority!==1&&t.to!=='party:'+atCrew());
 const waiting=()=>S.a.list.find(p=>p&&!p.done);
 const hands=()=>board(page)||paused().includes(page)&&page!=='T:jobs'&&!(page==='T:stall'&&!S.t.till);
 const bell=PaperArt.live?PaperArt.icon('bell',27,27):'<svg viewBox="0 0 24 24" aria-hidden="true" width="27" height="27" shape-rendering="crispEdges"><path fill="#874032" d="M9 2h6v4h3v3h2v6h2v5h-7v3H9v-3H2v-5h2V9h2V6h3z"/><path fill="#ffb539" d="M10 1h4v4h3v3h2v6h2v4H3v-4h2V8h2V5h3zM10 19h4v2h-4z"/><path fill="#ffefae" d="M7 8h2V6h5v2H9v5H7zM4 15h16v1H4z"/></svg>';
 function banner(){
  const pending=alert(),p=waiting()||S.a.list[crew],many=two()&&S.a.list.every(q=>q&&!q.done);
  const current=pending[0]?.brief||(p?.pause&&A.attention(p.i)?.brief)||(many?S.a.list.map(o=>A.crews[o.i]+' '+A.status(o.i).wave).join(' · '):p&&!p.done?
   A.crews[p.i]+' · '+(p.mode===2?'Auto':'Your turn')+' '+A.status(p.i).wave+'/'+A.status(p.i).total:'Campfire');
  const active=side(),show=!!S.flags.bell&&pending.length>0;
  const harbor=paused().find(x=>active==='road'&&(!previous.harbor||previous.harbor.page===x)),label=active==='road'&&previous.harbor?.page==='inn'?'Resume inn':active==='road'&&previous.harbor?.page==='L:loft'?'Your room':active==='road'&&board(previous.harbor?.page)?'Resume puzzle':harbor?'Resume '+(Places.find(harbor)?.place.name||'play'):S.built.includes('smith')?'Day '+S.day+' · '+shortNumber(S.gold)+'g':'Light the forge';
  const tab=(where,what,n,sub)=>b('B:'+where,'<span>'+what+'<small>'+esc(sub)+'</small></span>',n,'clear port-tab'+(active===where?' chosen':''),false,what+' · '+sub);
  const center=b(show?'B:ring':'B:book',(S.flags.bell?bell:ico(13,23))+'<small>'+(show?'Answer':S.flags.bell?'Bell':'Crew')+'</small>',-1,'clear chime'+(show?' calling':''),false,show?'Answer · '+current:S.flags.bell?'Bell · Crew & plans':'Crew & plans');
  const key=show?pending.map(q=>q.brief).join('/'):'';
  if(key&&key!==ring&&!G.away&&!document.hidden)chime();
  ring=key;
  const brief=current.replace('Boss waiting','Boss').replace('Camp choice','Camp');
  return tab('harbor','Harbor',0,label)+center+tab('road','Road',1,brief)
 }
 function chime(){
  if(!ctx||!S.sound)return;
  const t=ctx.currentTime;
  for(const f of [950,1923,2617]){
   const o=ctx.createOscillator(),a=ctx.createGain();o.frequency.value=f;
   a.gain.setValueAtTime(f===950?.055:.012,t);a.gain.exponentialRampToValueAtTime(.0001,t+1);
   o.connect(a).connect(ctx.destination);o.start(t);o.stop(t+1)
  }
 }
 function chrome(){
  if(owner!==S){owner=S;previous={};ring='';crew=0}
  if(atCrew()!=null)crew=atCrew();
  const here=side();
  if(S.flags.started&&page!=='intro'&&previous[here]?.page!==page)previous[here]={page,trail:[...trail]};
  if(!two())crew=0;
  else S.flags.secondCrew=true;
  const intro=opening(),play=!intro&&hands();
  root.classList.toggle('lesson',!!intro);
  root.classList.toggle('immersed',play);
  const set=(el,html)=>{if(el&&el.contentKey!==html){el.innerHTML=html;el.contentKey=html}};
  const tabs=$('#tabs'),html=intro?'':banner();
  // A changed count or wave should not replace a button under a finger
  // or restart the bell beside it. Only swap controls whose action changed.
  if(tabs&&tabs.contentKey!==html&&html&&tabs.children?.length===3){
   const next=document.createElement('template');next.innerHTML=html;
   [...next.content.children].forEach((item,i)=>{
    const old=tabs.children[i];
    if(item.dataset.do!==old.dataset.do||old.className!==item.className||
       item.classList.contains('chime')&&item.innerHTML!==old.innerHTML)old.replaceWith(item);
    else if(item.title!==old.title){
     old.title=item.title;old.setAttribute('aria-label',item.title);
     old.querySelector('small').textContent=item.querySelector('small').textContent
    }
   });
   tabs.contentKey=html
  }else set(tabs,html);
  if(play){
   const btn=view.querySelector('.peek-road'),task=alert()[0];
   const p=task&&S.a.list[+task.to.at(-1)];
   const call=p?.done?'Report':p?.pause==='camp'?'Camp':p?.pause==='boss'?'Boss':p?.pause==='crossfire'?'Guard?':task?'Turn':'Road';
   set(btn,(task&&S.flags.bell?bell:ico(1,20))+'<small>'+call+'</small>')
  }
  const coin=view.querySelector('.coin-count');
  if(coin)set(coin,shortNumber(S.gold)+'g');
  if(page==='B:work'){
   set(view.querySelector('.errands'),errands());
   const ids=S.heroes.filter(h=>h.away&&!h.retired).map(h=>h.id).join();
   const list=view.querySelector('[data-workers]');
   if(list&&list.dataset.workers!==ids){render();return}
  }
  if(page==='B:work')for(const h of S.heroes){
   const el=view.querySelector('[data-time="'+h.id+'"]');
   if(el)set(el,h.away?remaining(h):'Home')
  }
 }
 function visit(way,i){
  const current=side(),road=way==='road',task=alert()[0];
  const saved=previous[way],take=i!=null?i:road&&task?+task.to.at(-1):null;
  if(current!==way)previous[current]={page,trail:[...trail]};
  const base=road?main(take??waiting()?.i??crew):(current!=='harbor'&&paused()[0]||'town');
  const restore=take==null&&current!==way&&saved;
  closePop();
  if(restore){
   page=saved.page;trail=saved.trail;returning=true
  }else{
   page=base;trail=[]
  }
  const j=atCrew();if(j!=null&&S.a.list[j]?.done)S.a.list[j].unread=false;
  render();save()
 }
 function book(){
  const next=Places.story(),more=openSea();
  return panel(S.flags.bell?'Ship’s bell':'Crew & plans',
   b(next.to,'<span class="grow"><b>'+esc(next.story)+'</b><small>'+esc(next.text)+'</small></span>'+next.verb,next.icon,'wide heading-link')+
   A.ambushLink()+crews()+G.savings()+
   list([['A:heroes','Heroes',2],['bag','Supplies',3],S.built.includes('smith')&&['K:bag','Equipment',22],more&&['B:worlds','Destinations',1]])+
   '<div class="stock">'+['gold','wood','ore','shells'].map((k,i)=>'<span>'+ico([19,18,17,3][i],20)+shortNumber(S[k])+' '+k+'</span>').join('')+'</div>'+
   (S.shells?'<p>Spend shells on training and forging at the guild.</p>':'')+
   Kettle.banner()+
   (more?'<details class="trial"><summary>Guild hall & records</summary>'+list([['B:work','Assignments',11],['G:home','Guild charter',13],['P:home','Trades',7],['G:shelf','Trinkets',23],['G:tales','Letters',11],['almanac','Calendar',4]])+'</details>':'')+
   '<details class="trial"><summary>Town & help</summary>'+list([['build','Improve harbor',12],['reports','Log',11],['help','Quick guide',13],['settings','Settings',14]])+coachLink()+'</details>',13)
 }
 function crews(){
  return '<div class="row crew-list">'+(two()?[0,1]:[0]).map(i=>{
   const s=A.status(i),p=S.a.list[i];
   return b('B:road:'+i,face(s.face)+'<span>'+A.crews[i]+'<small>'+esc(A.attention(i)?.title||(!s.busy?(p?.done||'Choose crew'):s.label+' · '+s.wave+'/'+s.total))+'</small></span>',-1,'grow')
  }).join('')+'</div>'
 }
 const coaches=['Guided','Adventurer','Veteran'];
 const coachLink=()=>b('B:coach','Coaching · '+coaches[S.coach||0]+' ›',-1,'clear wide coach');
 function coaching(){
  pop('Campfire coaching','<p>Change this anytime. Enemy strength and rewards stay the same.</p>'+
   coaches.map((s,i)=>b('B:choose:'+i,'<span><b>'+s+'</b><small>'+['Show a specific fix and offer to try it.','Explain the problem. I’ll make the change.','Only the evidence. Let me work it out.'][i]+'</small></span>',-1,'wide heading-link '+(S.coach===i?'on':''))).join(''))
 }
 function remaining(h){
  const j=S.t.jobs.find(j=>j.crew.includes(h.id)),p=S.a.list.find(o=>o&&!o.done&&o.units.some(v=>v.id===h.id));
  if(p)return A.crews[p.i]+' · Wave '+A.status(p.i).wave;
  if(j?.waiting)return 'Delivery · Waiting';
  const t=j?(j.turn?j.turnAt*2:j.legs)*(j.seconds||15)+(j.delay||0)-j.elapsed:
   (S.d.lessons.find(o=>o.id===h.id)||S.g.study.find(o=>o.id===h.id)||S.x.borough.teams.find(o=>o.h===h.id))?.left;
  return esc(h.away||'Free')+(t>0?' · '+Math.ceil(t/60)+' min':'')
 }
 function assignment(h){
  const j=S.t.jobs.find(j=>j.crew.includes(h.id)),watch=h.away==='Defense';
  const recall=h.away==='Training'?'B:stop:'+h.id:h.away==='Outrider'?'X:recall:'+h.id:h.away==='Apprentice'?'D:ask:'+h.id:watch?'W:quit':j&&!j.turn?'B:return:'+j.id:'';
  return '<div class="row work">'+cmd(A.locate(h),face(h.face)+'<span>'+esc(h.name)+'<small data-time="'+h.id+'">'+remaining(h)+'</small></span>',-1,'grow heading-link')+(recall?b(recall,'Recall',-1,'mini'):'')+'</div>'
 }
 function errands(){
  const rows=[];
  if(S.g.freight)rows.push(['G:sea','Trade fleet · '+Math.ceil(S.g.freight.left/60)+' min',1]);
  for(const w of S.farm.crew){
   const what=w.done===w.total?'Collect shifts':'Next in '+Math.ceil((w.period-w.progress)/60)+' min';
   rows.push(['F:work',Homestead.name(w.i)+' · '+w.done+'/'+w.total+' · '+what,23])
  }
  if(S.g.works.length)rows.push(['G:workshop','Workshop · '+S.g.works.length+' in progress',6]);
  return rows.length?list(rows):''
 }
 function work(){
  const workers=S.heroes.filter(h=>h.away&&!h.retired);
  return panel('Assignments','<div data-workers="'+workers.map(h=>h.id).join()+'">'+(workers.map(assignment).join('')||'<p>All heroes are home.</p>')+'</div><div class="errands">'+errands()+'</div>'+
   '<h3>'+A.freeHeroes().length+' free heroes</h3>'+list([['A:heroes','Roster',2],['T:jobs','Deliveries',11],['X:crew','Outriders',1],['G:training','Practice',7],['D:study','Apprentices',13],['W:defense','Watch',10]])+
   '<h3>Town work</h3>'+list([['G:sea','Trading fleet',1],['F:home','Willowbank',23],['T:clerk','Market clerk',8],['P:home','Trades',13]]),11)
 }
 function guild(){
  if(!openSea())return panel('Guild hall','<div class="welcome">'+face(0,48)+'<p>“You’ve got a crew now. Teach Nell the moves that kept Pip safe.”</p></div>'+
   crews()+list([['A:heroes','Heroes',2],['A:yard','Practice yard',7],['B:book','Crew & plans',13],['reports','Log',11]]),2);
  return panel('Guild hall','<div class="welcome">'+face(0,48)+'<p>“I know every face at this table. Ask me where they’ve gone.”</p></div>'+
   G.savings(true)+crews()+list([['A:heroes','Hire & train',2],['B:work','Assignments',11],['A:yard','Practice yard',7],['T:jobs','Deliveries',11],['C:home','Classes',4],['G:crew','Legacy',13]])+
   '<h3>Records</h3>'+list([['B:book','Crew & plans',13],['G:home','Charter',2],G.rank()>=1&&['G:invest','Town projects',12],['G:tales','Letters',11],['G:shelf','Trinkets',23],['P:home','Trades',4],['reports','Log',11]])+improve(0),2)
 }
 function worlds(){
  const row=(p,name,why,icon)=>cmd(p,'<span class="grow"><b>'+name+'</b><small>'+why+'</small></span><i class="chevron onward"></i>',icon,'heading-link wide');
  return panel('Destinations',row('map','Minnow Sound',esc(Places.story().story),1)+
   (S.flags.hill||S.flags.returning?row('X:stories','Bell roads · Stories','Visit the nine communities along the road.',11):'')+
   (S.flags.bell?row('G:bells','Tide bells','Choose an added danger and earn more XP and gold.',10)+row('H:well','Ancient Well','Risk the next descent or bank your haul.',22):'')+
   (A.cleared(4)?row('H:home','Beyond Starfall','Follow the letters past the lighthouse.',1)+
    row('G:sea','Trade islands',G.links()+' of 6 lights restored.',1)+
    row('A:atlas','School atlas',Atlas.progress().cleared+' of 108 roads cleared.',13):''),1)
 }
 const improve=i=>cmd('X:site:'+i,'Improve · '+['Guildhall','Foundry','Bakehouse','Fish stairs','Drill hall','Lamplighters','Cloth market','Shipwrights'][i]+' '+S.x.lv[i]+'/12',12,'wide mini');
 const quickGuide=()=>panel('Field guide',[
  ['Harbor & Road','Switch places below. Tap the current place again to return to town or camp. Your cast, race or tower defense waits for you.'],
  ['The bell','When a crew pauses at a fork or a boss, or finishes a trip, visit the Road. After you recover the ferry bell, tap it to answer a call. When quiet it opens crew plans and supplies.'],
  ['Your room','Visit the room above the inn. Follow the gold glints in town to find souvenirs. After a trip, look in on the people you’ve taken along.'],
  ['Teach a hero','Guard blocks any pounce and halves ordinary hits. Auto uses the first rule that fits. Tap a portrait at camp to edit rules, gear and training.'],
  ['After a loss','Keep your XP and loot. Replay the round or change your orders. Retrying from camp starts at wave 6. The full route gives more loot.'],
  ['Bring supplies','Auto uses potions below 30% HP unless guarding or following its own rule. Buy supplies in the book. The inn packs lunches.'],
  ['Tides & trinkets','Ring a recovered bell at the lighthouse for more danger and rewards. Trinkets on the guild shelf always help both crews. Spend shells on training and forging.']
 ].map(([a,t])=>'<h3>'+a+'</h3><p>'+t+'</p>').join('')+cmd('settings','Settings & backups',14,'wide'),13);
 const facilities={smith:[1,'smith'],pier:[3,'fish'],market:[6,'trade'],tower:[5,'watch'],inn:[2,'cook'],track:[0,'race'],yard:[4,'explore'],jobs:[7,'trade']};
 // Only the first invitation is stripped back. A veteran can always reach the facilities.
 function invitation(){
  if(S.flags.returning)return false;
  if(page==='T:race'&&S.flags.hill&&!S.t.starts&&!S.t.race)return true;
  if(S.flags.hill)return false;
  if(page==='W:pier')return !S.w.last&&!S.w.cast&&!S.w.up.some(Boolean);
  if(page==='W:defense')return !S.w.verdict&&!S.w.watch&&!S.w.medals.some(Boolean);
  if(page==='T:shop')return !S.t.round&&!S.t.till&&!S.t.clerk&&!S.t.prep&&!S.t.ice&&!S.t.saved&&!S.t.receipt;
  return false
 }
 function options(){
  if(invitation())return '';
  const at=Places.find();
  if(!at||!facilities[at.place.site]||at.room[0]!==page||hands())return '';
  return b('B:options','⋯',-1,'clear more-place',false,'More at '+at.place.name)
 }
 function facilitiesMenu(){
  const at=Places.find(),site=at?.place.site;
  if(!facilities[site])return;
  const [i,key]=facilities[site];
  const more={pier:[['W:guide','Aquarium',9],['W:folio:0','Field guide',13]],tower:[['G:bells','Tide bells',10],['G:orders','Challenges',11]],inn:[['almanac','Calendar',4]],market:[['T:demand','Buyers',11],['T:split','Split catch',9]],track:[['F:home','Willowbank',23]],smith:[['K:bag','Equipment',22],['K:hunt','Find gear',1]],yard:[['B:work','Assignments',2]]};
  pop(at.place.name,list([...(more[site]||[]),['P:tree:'+key,'Trade skills',7],['build','Construction',12]])+improve(i))
 }
 function viewPage(){
  return ({guild,book,work,worlds})[page.slice(2)]?.()||book()
 }
 function act(s){
  const [,k,id]=s.split(':'),i=id==null?null:+id;
  if(k==='options')return facilitiesMenu();
  if(k==='harbor'||k==='road')return visit(k,i);
  if(k==='ring'){
   const a=alert();if(a.length===1)return visit('road',+a[0].to.at(-1));
   if(a.length)return pop('Crews waiting',crews()+cmd('B:book','Crew & plans',13,'wide'));
   return go('B:book')
  }
  if(k==='book')return page==='B:book'?back():go('B:book');
  if(k==='crews')return pop('Your crews',crews()+cmd('A:heroes','Heroes',2,'wide')+cmd('B:work','Assignments',11,'wide'));
  if(k==='coach')return coaching();
  if(k==='choose'&&coaches[i]){S.coach=i;closePop();render();return}
  if(k==='stop')return pop('Leave practice?','<p>Lose this session’s mastery and fee.</p>'+b('B:drop:'+i,'Leave practice',-1,'bad wide'));
  if(k==='drop'){
   if(G.heroes(i)?.away==='Training'){S.g.study=S.g.study.filter(t=>t.id!==i);G.heroes(i).away=''}
   closePop();render();return
  }
  if(k==='return')return pop('Recall the delivery?','<p>Everyone turns back at the next stop. You give up the delivery pay.</p>'+b('B:cancel:'+i,'Turn back',-1,'bad wide'));
  if(k==='cancel'){closePop();T.act('T:recall:'+i);return}
 }
 return {invitation,options,init,chime,chrome,two,hands,opening,openSea,coachLink,assignment,improve,quickGuide,crews,act,view:viewPage}
})();
