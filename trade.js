// Port Minnow's contracts, open market and the odd habits of Hillpost's mail.
const T=(()=>{
 const colors=['#ff9e2d','#f6e07d','#aaaaff','#83db69','#d2935a','#ed8258','#ffdebf','#dbb0fd'];
 const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>';
 const sprite=(x,y,k,s=1)=>'<use href="#t'+k+'" transform="translate('+x+' '+y+') scale('+s+')"/>';
 function snail(c){
  return '<g stroke="#30213a" stroke-width="1"><path fill="#f5c07b" d="M1 12h10V7h3V4h1V2h1v3h2V1h1v4h1v4h-4v3h2v2H1z"/><path fill="'+c+'" d="M3 12V6h1V4h2V3h5v1h2v2h1v5h-2v1z"/></g>'+
   '<path fill="none" stroke="#662635" d="M12 10H7V7h3v2H8M5 10V6h1"/>'+
   rect(7,4,3,1,'#fff4a4')+rect(6,5,1,1,'white')+rect(3,12,10,1,'#ffefae')+rect(18,1,1,1,'#fff')+rect(15,2,1,1,'white')+rect(17,6,2,1,'#e47056');
 }
 // Inside the garden, 160 logical pixels span the three running lanes.
 function arena(r){
  const sky=['#74cdff','#ffbc78','#b7e7ff','#6d67bc','#f8c576'][r.course];
  let svg='<svg class="trArena" viewBox="0 0 160 95" overflow="hidden" shape-rendering="crispEdges" role="img" aria-label="Snails racing beside the vegetable garden"><defs>'+
   '<g id="tflag">'+rect(0,0,1,14,'#652e38')+'<path d="M1 0h6L1 5z" fill="#fff19b"/></g>'+
   '<g id="tflower">'+rect(2,2,1,5,'#337240')+rect(1,4,4,1,'#559226')+rect(0,1,5,1,'#fff')+rect(1,0,3,3,'#fff4ee')+rect(2,1,1,1,'#ffb237')+'</g>'+
   '<g id="tpost">'+rect(0,0,4,9,'#622d29')+rect(1,1,2,7,'#eda65a')+rect(1,1,1,6,'#fff0af')+'</g>'+
   '<g id="tleaf"><path fill="#1f7044" d="M1 10V6H0V4h5V2h4v3h4v3h-2v2z"/><path fill="#54b42d" d="M2 8V5h3V3h3v4h3v1z"/>'+rect(5,4,2,2,'#b3e335')+'</g>'+
   '<g id="tcrowd">'+rect(0,3,8,7,'#342743')+rect(1,1,6,7,'#342743')+rect(1,4,6,4,'#fbd193')+rect(0,2,8,2,'#bd4237')+rect(2,1,5,1,'#ffc149')+rect(2,5,1,2,'#412642')+rect(5,5,1,2,'#412642')+rect(2,9,4,2,'#72c0ea')+'</g></defs>';
  svg+=rect(0,0,160,95,sky);
  for(let i=0;i<5;i++){
   let x=i*35-12,y=4+(i*7%6);
   svg+=rect(x,y,25,2,'#eef8fa')+rect(x+4,y-2,16,3,'white')+rect(x+7,y-4,7,3,'white')
  }
  svg+='<path fill="#4189ad" d="M0 19L15 8l8 6 9-3 7 4 21-6 18 6 13-7 13 7 13-3 20 2 10-6 13 8v7H0z"/>'+rect(0,17,160,78,'#86c932');
  for(let i=-2;i<18;i++)svg+=sprite(i*10-r.bend*2,10+i%4,'leaf');
  for(let i=0;i<10;i++)svg+=sprite(i*18-4,i%2+12,'crowd');
  if(r.course>=2){
   for(let i=0;i<4;i++){
    let x=i*44,y=i%2?8:10;
    svg+=rect(x,y,12,11,'#fff7ba')+rect(x+3,y+2,3,4,'#284361')+rect(x+8,y+2,2,4,'#284361')+
     '<path transform="translate('+x+' '+y+')" d="M-2 1l8 -7 8 7z" fill="#ca4032" stroke="#84363c"/>';
   }
  }
  for(const y of [22,84]){
   svg+=rect(0,y,160,3,'#733131')+rect(0,y,160,1,'#ffc46c');
   for(let i=-1;i<13;i++)svg+=sprite(i*15-(r.bend*4)%15,y-3,'post');
  }
  for(let i=0;i<3;i++){
   let y=27+i*19;
   svg+=rect(0,y-1,160,19,'#548b39')+rect(0,y,160,17,['#e1ae64','#eed07c','#ecbb6f'][i]);
   for(let j=0;j<24;j++)svg+=rect((j*53+i*11)%160,y+2+j*7%14,2+j%3,1,j%2?'#ffe499':'#c68257');
   svg+=sprite(1,y+2,'flag');
   for(let j=0;j<8;j++)svg+=rect(151+(j%2)*2,y+j*2,2,2,'#493029')+rect(153-(j%2)*2,y+j*2,2,2,'white');
   const x=8+Math.round(121*r.score[i]/(r.place?Math.max(...r.score):Math.max(r.steps*16,...r.score)));
   svg+='<g class="trSnail" transform="translate('+Math.min(137,x)+' '+(y+1)+')">'+snail(i?i===1?'#36d6c4':'#ec739a':colors[r.color%colors.length])+'</g>';
  }
  for(let j=0;j<18;j++)svg+=sprite(j*10,85+j%4,'flower');
  return svg+'</svg>'
 }
 const state=()=>S.t,has=k=>S.built.includes(k),hillRoad=()=>S.crossings.includes('trade');
 const btn=(cmd,text,i=-1,c='',off=false,title='')=>b('T:'+cmd,text,i,c,off,title);
 const link=(key,text,i=-1,c='')=>b('go:T:'+key,text,i,c);
 const card=(html)=>'<div class="card">'+html+'</div>';
 const hint=text=>'<p class="muted">'+text+'</p>';
 const row=(title,bits)=>'<div class="row"><div class="grow">'+title+'</div>'+bits+'</div>';
 const fmt=x=>num(x)+'g';
 const money=n=>'<b class="gold">'+fmt(n)+'</b>';
 const portrait=(n,who,text)=>'<div class="row">'+face(n,46)+'<div class="grow"><b class="gold">'+who+'</b><p>'+text+'</p></div></div>';
 const notice=(title,text,to)=>{report(title,text,'T:'+to);if(page.startsWith('T:'))toast(title)};
 const plus=(what,label,n,step=1,cap=99999)=>{
  const inc=step>1?' ×'+step:'';
  return row(label+inc,btn('adj:'+what+':-'+step,'−',-1,'',n<step||what.endsWith(':price')&&n===1,'Less '+label)+'<b class="trNum">'+n+'</b>'+btn('adj:'+what+':'+step,'+',-1,'',n+step>cap,'More '+label))
 };
 const snailList=['Seven','Pepper','Slick','Daisy','Ribbon','Mint','Peach','Marble','Zip','Dot','Olive','Crumpet'];
 const hatch=(id,grip,light)=>({id,grip,light,name:snailList[id%snailList.length]+(id>=snailList.length?' '+id:'')});
 function init(){
  S.t={jobs:[],draft:{job:0,crew:[],available:true},receipts:{},serial:0,
   split:{lunch:0,shop:0,smoke:0,dock:0},saved:null,standing:false,stock:S.fish,
   till:null,prep:0,ice:0,round:0,receipt:'',clerk:null,orders:{reserve:6,buy:30,price:4},auction:0,
   race:null,snails:[hatch(0,2,2)],starter:0,bred:0,coach:false,sprays:[],wins:[0,0,0,0,0],best:[0,0,0,0,0],medals:0,starts:0}
 }
 // Stock is ordinary fish only. Committed ice, shop trays and the clerk's float
 // are removed from spendable balances until the respective orders are settled.
 const mealCost=()=>S.smokeLocation==='inn'?2:3;
 function quote(q){
  const n=q.shop,local=6*Math.min(n,10)+4*Math.min(10,Math.max(n-10,0))+2*Math.max(0,n-20);
  return {gold:q.dock*2+local+q.smoke*(S.smokeLocation==='dock'?36:32),
   fish:q.lunch*mealCost()+n+q.smoke*10+q.dock,lunch:q.lunch}
 }
 function canSplit(q){
  const z=quote(q);
  return z.fish>0&&z.fish<=S.fish&&(!q.smoke||has('smoker'))&&(!q.shop||has('market')&&q.shop<=40&&!state().till&&!state().clerk)
 }
 function sell(q,automatic=false){
  if(!canSplit(q))return toast('Check the fish and workshop totals.');
  const z=quote(q),t=state();
  S.fish-=z.fish;S.gold+=z.gold;S.lunch+=z.lunch;
  if(q.shop)t.round++;
  t.stock=S.fish;
  const text=num(z.fish)+' fish → '+fmt(z.gold)+' + '+z.lunch+' lunches';
  if(automatic)report('Standing order',text,'T:split');else {toast(text);sound('coin');render()}
 }
 function splitView(){
  const t=state(),q=t.split,z=quote(q),legal=canSplit(q),room=S.fish-z.fish;
  return card(row('<b>'+num(S.fish)+' fish</b> on hand',ico(9))+
    plus('split:lunch','Meals',q.lunch)+hint(mealCost()+' fish each'+(S.smokeLocation==='inn'?' · Supper menu.':'.'))+
    (has('market')?plus('split:shop','Shop',q.shop,1,40)+hint('10 at 6g · 10 at 4g · 20 at 2g. Uses one shop round.'+(q.shop&&(t.clerk||t.till)?' Finish your current order first.':'')):b('go:build','Build market hall',8))+
    (has('smoker')?plus('split:smoke','Crates',q.smoke)+hint('10 fish each · 36g less '+(S.smokeLocation==='dock'?'0g with direct delivery':'4g processing')+'.'):b('go:build','Build smokehouse',12))+
    plus('split:dock','Dock',q.dock)+'<div class="grid">'+btn('fill','Rest to dock')+btn('clear','Clear')+'</div>')+
    card('<b>'+z.fish+' fish → '+money(z.gold)+' + '+z.lunch+' lunches</b>'+hint((room<0?'Short '+(-room)+' fish.':num(room)+' fish left.')+' Same catch at dock · '+fmt(z.fish*2))+btn('split','Send once',19,'wide primary',!legal))+
    card('<div class="grid">'+btn('half','500 fish plan',-1,'',!has('market')||!has('smoker'))+btn('preset','Load saved',-1,'',!t.saved)+'</div>'+hint(t.saved?'Saved · '+describe(t.saved):'Save a batch, then turn on repeat to send it after each haul.')+
    '<div class="grid">'+btn('remember','Save batch',-1,'',!z.fish||t.standing)+btn('stand',t.standing?'Stop repeats':'Repeat on catch',-1,t.standing?'bad':'good',!t.saved)+'</div>'+hint('One saved batch per haul. Rare fish and specimens stay with you.'))
 }
 function describe(q){return q.lunch+' meals · '+q.smoke+' crates · '+q.shop+' shop · '+num(q.dock)+' dock'}
 const customers=[
  [['Inn wedding',6,6,12,'Lanterns'],['Dock buyer',4,2,13,'Nets']],
  [['Ferry crew',7,4,8,'Nets'],['Soup kitchen',5,3,9,'Herbs'],['Dock buyer',6,2,13,'Nets']],
  [['Café Beak',4,7,15,'Herbs'],['Boatwrights',8,4,7,'Nets'],['Market queue',4,3,10,'Lanterns']],
  [['Light keeper',3,8,0,'Lanterns'],['Guild cook',6,5,2,'Herbs'],['Dock buyer',5,2,13,'Nets']]
 ];
 function groups(){
  const t=state(),list=customers[t.round%customers.length].map(x=>x.slice());
  if(hillRoad())list.splice(1,0,['Hillpost mail',5,6,3,'Herbs']);
  if(!has('market'))return list.slice(0,2);
  return list
 }
 function shopView(){
  const t=state();
  return '<div class="trStand"><div>'+ico(9)+' '+num(S.fish)+' fish</div><div>'+ico(24)+' '+S.lunch+' meals</div></div>'+
   card(row('Dock · 2g per fish',btn('sell:5','Sell 5 · 10g',-1,'',S.fish<5))+
   '<div class="grid">'+btn('sell:'+S.fish,'Sell all · '+fmt(2*S.fish),19,'primary',!S.fish)+link('split','Split catch',11)+'</div>'+
   (S.rare?row('Rare fish · '+S.rare,btn('rare','Sell one · 18g')):'')+
   hint('Only ordinary fish go to the dock. Your specimens stay in the aquarium.'))+
   card('<div class="grid">'+link('stall',t.till?'Resume stall':has('market')?'Open stall':'Try stall',8,t.till?'good':'')+link('clerk',t.clerk?'On duty':'Clerk',11,t.clerk?'good':'')+'</div>'+
   (t.receipt?hint(t.receipt):hint('Stock the window and name a price for each visitor.')))+
   '<div class="grid">'+b('go:W:pier','Go fish',9)+link('jobs','Deliveries',11)+link('bridge','Stone bridge',18)+(S.flags.auction?link('auction','Night auction',23):b('go:build','Town works',12))+'</div>'
 }
 function stallView(){
  const t=state(),s=t.till;
  if(t.clerk)return link('clerk','Visit your clerk',8,'wide');
  if(!s){
   return card('<b>Market day '+(t.round+1)+'</b> · '+(has('market')?'Your own shop':'Neighbor’s counter')+
    (t.ice?hint('Tomorrow’s buyer pays '+fmt(6*t.ice)+' for your '+t.ice+' iced fish when you open.'):'')+
    groups().map(([name,n,p,f,w])=>row(face(f,36)+' '+name,'<b>'+n+' × '+fmt(p)+'</b>')).join('')+
    hint('Visitors may take one extra if the window suits them.'))+
    card(row('Pantry · '+S.fish,ico(9))+hint('Buy from local boats. Fill up to 20 spaces with pantry fish, then set a price for each group.')+
    '<div class="grid">'+btn('buy:1','Buy 1 · 3g',-1,'',S.gold<3||t.prep>=20)+btn('buy:10','Buy 10 · 30g',-1,'',S.gold<30||t.prep>10)+'</div>')+
    (t.prep?btn("refund","Return "+t.prep+" reserved fish · "+fmt(t.prep*3),9,"wide"):"")+btn('open','Open the doors',8,'wide primary',!S.fish&&!t.ice&&!t.prep)+hint(t.receipt||'Unsold fish stay safe indefinitely.')
  }
  const c=s.people[s.i],profit=s.gross-s.cost;
  let html='<div class="trAwning"></div>'+card(row('Tray · '+s.stock+' fish',money(s.gross))+
   hint('Purchases '+fmt(s.cost)+' · Net '+fmt(profit))+
   (S.fish?btn('addStock','Add '+S.fish+' from pantry',9,'wide'):''));
  if(c){
   const [name,n,p,f,w]=c,k=orderSize(s),will=s.price<=p&&k>0;
   html+=card(portrait(f,name,'“I’ll take '+n+' for up to '+fmt(p)+' each. I love '+w.toLowerCase()+'!”')+
    '<div class="grid trThree">'+['Nets','Lanterns','Herbs'].map(win=>btn('window:'+win,win,-1,s.window===win?'on':'')).join('')+'</div>'+
    plus('till:price','Ask',s.price,1,12)+
    hint(will?'Sale · '+k+' × '+fmt(s.price)+' = '+fmt(k*s.price):k?'Too expensive for this visitor.':'No fish left in the tray.')+
    '<div class="grid">'+btn('pass','Pass')+btn('deal','Sell '+k,-1,'primary',!will)+'</div>')+
    hint('Next · '+(s.people[s.i+1]?.[0]||'The baker needs ice.'))
  }else{
   const n=Math.min(4,s.stock);
   html+=card(portrait(10,'The baker','“Spare me the icebox? Twelve gold for one night!”')+hint('Ice up to four fish for a premium buyer next round, or rent the space now.')+
     '<div class="grid">'+btn('ice','Ice '+n+' · '+fmt(n*6),-1,'',!n||!has('market'))+btn('rent','Rent · 12g',-1,'primary',!s.gross)+'</div>'+(!s.gross?hint('The baker pays only on a day with sales.'):!has('market')?hint('Build the market to keep an icebox.'):''))
  }
  return html+(s.log.length?hint(s.log.join(' · ')):'')+btn('shut','Close and return stock',-1,'wide')
 }
 const orderSize=s=>Math.min(s.stock,s.people[s.i][1]+(s.window===s.people[s.i][4]?1:0));
 function closeStore(how){
  const t=state(),s=t.till;
  if(!s)return;
  if(how==='ice'&&has('market')){t.ice=Math.min(4,s.stock);s.stock-=t.ice}
  if(how==='rent'&&s.gross&&!s.people[s.i]){S.gold+=12;s.gross+=12}
  S.fish+=s.stock;t.stock=S.fish;
  t.receipt='Day '+(++t.round)+' · '+fmt(s.gross)+' taken − '+fmt(s.cost)+' spent = '+fmt(s.gross-s.cost)+' net. '+s.stock+' returned, '+t.ice+' iced.';
  t.till=null;notice('Stall closed',t.receipt+' '+s.log.join(' · '),'shop');sound('coin')
 }
 function clerkView(){
  const t=state(),c=t.clerk,o=t.orders;
  if(!has('market'))return card(portrait(15,'Mina','“Build our market hall and I’ll work the counter while you fish.”')+b('go:build','Town works',12,'wide'));
  if(t.till)return link('stall','Close your stall first',8,'wide');
  if(c)return card('<b>Clerk on duty</b>'+hint(c.summary)+bar(c.elapsed,c.duration)+
   '<p data-tr-clock="clerk">'+Math.ceil(c.duration-c.elapsed)+'s remaining</p>'+hint(c.log.join(' · ')||'Finding buyers…')+btn('stop','Stop and refund balance',-1,'wide'));
  return card(portrait(15,'Mina','“One shift, three customers. I’ll hand back the change.”')+
   plus('orders:reserve','Keep fish',o.reserve)+plus('orders:price','Minimum',o.price,1,9)+plus('orders:buy','Budget',o.buy,3,60)+
   hint(summary(o))+hint('Visitors pay 6g, 4g and 2g. Only stock that sells is purchased. Returns in 45s.')+
   btn('hire','Reserve '+fmt(o.buy)+' & send',19,'primary wide',S.gold<o.buy))+
   (t.receipt?card(t.receipt):'')
 }
 function summary(o){return 'Keep '+o.reserve+' in pantry. Sell at '+fmt(o.price)+' or better. At most '+fmt(o.buy)+' for restocking.'}
 function stopClerk(why){
  const t=state(),c=t.clerk;if(!c)return;
  S.gold+=c.balance;
  t.receipt=why+' · '+fmt(c.gross)+' sold, '+fmt(c.buy-c.balance)+' spent, '+fmt(c.balance)+' refunded.';
  notice('Clerk returned',t.receipt+' '+c.summary+' '+c.log.join(' · '),'clerk');t.clerk=null
 }
 function client(c){
  const [n,p]=[[6,6],[6,4],[4,2]][c.i++];
  if(p<c.price){c.log.push('Skipped '+fmt(p));return}
  const stock=Math.min(n,Math.max(S.fish-c.reserve,0)),buy=p>=3?Math.min(n-stock,Math.floor(c.balance/3)):0;
  const sold=stock+buy;c.balance-=3*buy;S.fish-=stock;
  c.gross+=p*sold;S.gold+=p*sold;c.log.push(sold+' × '+fmt(p));
  if(!c.balance&&c.buy)stopClerk('Budget reached')
 }
 const contracts=[
  {name:'Brass fittings',n:2,legs:3,gold:40,note:'The ferryman supplies the cargo.'},
  {name:'Inn courier',n:1,legs:2,gold:20,shells:5,note:'Bring five shells for the inn sign.'},
  {name:'Miller’s cart',n:1,legs:4,gold:12,wood:12,note:'Stack timber at the mill and share the take.'},
  {name:'Lantern oil',n:2,legs:4,gold:30,ore:7,note:'Make a delivery to the quarry.'},
  {name:'Cross-valley post',n:3,legs:5,gold:80,wood:10,note:'Keep the air holes in the mailbags clear.'}
 ];
 const hero=id=>S.heroes.find(h=>h.id===id);
 const payment=k=>fmt(k.gold)+(k.wood?' + '+k.wood+' wood':'')+(k.ore?' + '+k.ore+' ore':'');
 const duration=j=>Math.max(0,Math.ceil((j.turn?j.turnAt*2:j.legs)*15-j.elapsed));
 function transit(j){
  return card(row('<b>'+contracts[j.job].name+'</b>','<b data-tr-clock="'+j.id+'">'+duration(j)+'s</b>')+
    hint(j.names+' · '+(j.turn?j.elapsed>=15*j.turnAt?'Returning home':'Turning at next stop':j.legs+' legs · '+payment(contracts[j.job])))+
    bar(j.elapsed,(j.turn?j.turnAt*2:j.legs)*15)+(!j.turn?btn('recall:'+j.id,'Recall at next stop',-1,'wide'):''))
 }
 function jobView(){
  const t=state();
  return t.jobs.map(transit).join('')+
   card('<b>Open jobs</b>'+contracts.map((k,i)=>i===4&&!S.flags.hill?'':btn('job:'+i,
    '<span class="grow">'+k.name+'<br><small>'+k.n+' crew · '+k.legs+' legs</small></span>'+money(k.gold)+(k.wood?' + '+k.wood+ico(18,18):k.ore?' + '+k.ore+ico(17,18):''),11,'wide trOffer')).join(''))+
   Object.values(t.receipts).reverse().map(r=>card('<b>'+contracts[r.job].name+' · '+r.total+' returned</b>'+hint(r.text)+btn('repeat:'+r.job,'Inspect & repeat',-1,'wide'))).join('')
 }
 function quoteJob({job,crew}){
  const k=contracts[job],people=crew.map(hero),short=people.some(h=>h?.job==='Ranger');
  return {k,people,legs:k.legs-(short?1:0),short,
    valid:crew.length===k.n&&new Set(crew).size===k.n&&people.every(h=>h&&!h.away)&&S.shells>=(k.shells||0)&&(job!==4||S.flags.hill)}
 }
 function draftView(){
  const d=state().draft,{k,people,legs,short,valid}=quoteJob(d);
  return card(row('<b>'+k.name+'</b>',payment(k))+hint(k.note)+
    '<b>'+legs+' legs · '+legs*15+'s</b> · '+(short?'Ranger shortcut':'Ranger saves 15s')+
    '<p>'+people.map(h=>h.name).join(', ')+' ('+people.length+'/'+k.n+')</p>'+
    btn('dispatch','Send once'+(k.shells?' · 5 shells':''),11,'primary wide',!valid))+
    row(S.heroes.filter(h=>!h.away).length+' available',btn('free',d.available?'Show all':'Free only'))+
    '<div class="grid">'+S.heroes.filter(h=>!d.available||!h.away||d.crew.includes(h.id)).map(h=>
    btn('crew:'+h.id,face(h.face,30)+'<span class="grow">'+h.name+'<br><small>'+(h.away||h.job)+'</small></span>',-1,d.crew.includes(h.id)?'on trOffer':'trOffer',!!h.away&&!d.crew.includes(h.id))).join('')+'</div>'+
    b('go:A:guild','Recruit more',2,'wide')
 }
 function dispatch(){
  const t=state(),d=t.draft,{k,people,legs,valid}=quoteJob(d);
  if(!valid){toast('Check the crew and cargo.');return}
  S.shells-=k.shells||0;
  t.jobs.push({id:++t.serial,job:d.job,crew:d.crew.slice(),names:people.map(h=>h.name).join(', '),elapsed:0,legs});
  people.forEach(h=>h.away='Delivery');d.crew=[];sound('tap');back()
 }
 function returnJob(j){
  const t=state(),k=contracts[j.job];
  j.crew.forEach(id=>{if(hero(id)?.away==='Delivery')hero(id).away=''});
  t.jobs.splice(t.jobs.indexOf(j),1);
  let text=j.names+' · ';
  if(j.turn){S.shells+=k.shells||0;text+='Recalled. Cargo returned.'}
  else{
   S.gold+=k.gold;S.wood+=k.wood||0;S.ore+=k.ore||0;
   text+=payment(k)+'.';
   if(!j.job&&!S.flags.bracket){S.flags.bracket=true;text+=' The ferryman fits a new brass bracket for the bell.'}
  }
  t.receipts[j.job]={job:j.job,crew:j.crew,text,total:1+(t.receipts[j.job]?.total||0)};
  notice(k.name+' · Home',text,'jobs')
 }
 function bridgeView(){
  const done=hillRoad();
  return card(portrait(7,'Bridge foreman',done?'“The mail coach just came through! What a funny sack.”':'“The flood took the bridge. Can you supply thirty-two logs and pay my crew?”')+
   hint('A permanent road brings Hillpost customers and reduces timber freight from 30g to 20g per ten logs.')+
   (done?b('go:hill','Visit Hillpost',1,'wide primary'):!S.flags.bell?b('go:A:route:0','Recover the ferry bell',2,'wide'):btn('cross','Build · 32 logs + 90g',12,'primary wide',S.wood<32||S.gold<90)))+
   card(row('Timber · '+S.wood,ico(18))+btn('lumber','Buy ten · '+(done?20:30)+'g',19,'wide',S.gold<(done?20:30))+btn('job:2','Escort a mill cart',11,'wide'))
 }
 // The postmistress's racing book. Points are measured in shell lengths.
 const courses=['Post garden','Dew terrace','Tile roofs','Ribbon relay','Minnow Cup'];
 const traits=['grip','light'];
 const names=['Sage','Tulip'];
 const totalWins=()=>state().wins.reduce((n,v)=>n+v,0);
 function available(i){
  const t=state();
  return [true,t.starts>=1,t.starts>=3,t.snails.length>=3&&t.starts>=5,t.coach&&has('track')&&t.wins[3]>0][i]
 }
 const surfaces=['Dew','Gravel','Grass'];
 const namesOf=r=>r.team.map(s=>s.name).join(' / ');
 const runner=r=>r.team[Math.floor(r.bend*r.team.length/r.steps)%r.team.length];
 const lastBend=r=>r.bend===r.steps-1;
 function makeRace(i){
  const t=state(),steps=[5,6,7,9,10][i];
  const team=[...t.snails.slice(t.starter),...t.snails.slice(0,t.starter)].slice(0,i>=3?3:1).map(s=>({...s}));
  const plot=S.plots?.findIndex(p=>p?.key==='track')??-1;
  return {course:i,bend:0,steps,score:[0,0,0],color:team[0].id,team,slice:1,eat:false,
    offset:i===4?Math.max(plot,0)+(S.plots?.[plot]?.dir||0):0,
    sprayers:t.sprays.slice(),note:'A cucumber slice gives +5 once. Try the inside lane.'}
 }
 function bendInfo(r,z=r.bend){
  const i=r.course,home=i===4,final=z===r.steps-1;
  const inside=(z+i+(z>>1)+r.offset)%3;
  const type=final?'Climb':(z===2||z===5)?'Gate':(i>=2&&z%3===1)?'Crosswind':z%4===3?'Climb':'Curve';
  const lanes=[0,1,2].map(n=>home&&r.sprayers.includes(n)?0:(n+z*2+i+r.offset*2)%3);
  const rivals=[lanes.indexOf(0),z%2?1:inside];
  if(rivals[0]<0)rivals[0]=2;
  return {inside,lanes,type,rivals}
 }
 function advance(r,lane,who=0){
  const {type,lanes,inside,rivals}=bendInfo(r),s=who?{grip:who===1?4:2,light:who===2?4:1}:runner(r);
  const traction=lanes[lane]===0?4+s.grip*2:lanes[lane]===1?8+Math.floor(s.grip/2):9;
  const incline=type==='Climb'?s.light*(lastBend(r)?2:1):type==='Crosswind'?3-s.light:0;
  const jam=type==='Gate'&&!who&&!r.eat&&rivals.includes(lane)?5:0;
  return traction+incline+(lane===inside?2:0)+(who?Math.floor(r.course*0.65)-1:r.eat?5:0)-jam
 }
 function raceTurn(lane){
  const t=state(),r=t.race;if(!r||r.bend>=r.steps||lane<0||lane>2)return;
  const {type,lanes,rivals}=bendInfo(r),pts=advance(r,lane);
  r.score[0]+=pts;r.score[1]+=advance(r,rivals[0],1);r.score[2]+=advance(r,rivals[1],2);
  r.note=runner(r).name+' · '+surfaces[lanes[lane]]+' '+type.toLowerCase()+' +'+pts+'!';
  r.bend++;if(r.eat){r.eat=false;r.slice=0}
  if(r.bend<r.steps){r.color=runner(r).id;sound('tap');return}
  const place=1+r.score.filter(n=>n>r.score[0]).length,i=r.course;
  r.place=place;r.reward=[0,18,10,6][place]*(i+1);S.gold+=r.reward;t.starts++;
  t.medals+=4-place;if(place===1)t.wins[i]++;
  t.best[i]=Math.max(t.best[i],r.score[0]);sound(place===1?'win':'coin')
 }
 function bendText(type){
  return {Climb:'Light shells fly uphill.',Crosswind:'Heavy shells hold the roof.',Gate:'Crowded lanes cost 5 unless boosted.',Curve:'Dew favors grip. Gravel is safe.'}[type]
 }
 function trackView(r){
  const done=r.place,s=runner(r);
  let html=arena(r)+'<div class="row trScore"><b>You '+r.score[0]+'</b><b>Sage '+r.score[1]+'</b><b>Tulip '+r.score[2]+'</b></div>';
  if(done)return html+card(portrait(12,['','First place!','Silver medal','Bronze medal'][done],namesOf(r)+' earned '+fmt(r.reward)+' and '+(4-done)+' medals.')+
    hint('Personal best · '+state().best[r.course]+' lengths')+btn('finish','To the stable',4,'primary wide'));
  const {type,rivals,inside,lanes}=bendInfo(r);
  return html+'<div class="trBoard">'+row('<b>'+type+' · '+(r.bend+1)+' / '+r.steps+'</b>',btn('slice',r.slice?r.eat?'Boost ready':'Slice +5':'Used',-1,r.eat?'on':'',!r.slice))+
    hint(lastBend(r)?'Uphill finish · double the light bonus.':bendText(type))+'<div class="grid trThree">'+lanes.map((x,n)=>btn('lane:'+n,
    '<span>'+(inside===n?'★ ':'')+surfaces[x]+'<br><b>+'+advance(r,n)+'</b><br><small>'+rivals.map((a,j)=>a===n?names[j]:'').filter(Boolean).join(' ')+'</small></span>',-1,'trLane trLane'+x)).join('')+'</div>'+
    '<p>'+r.note+'</p>'+row('<small>'+s.name+' · grip '+s.grip+' · light '+s.light+'</small>',btn('scout','Scout'))+'</div>'
 }
 function stableView(){
  const t=state(),s=t.snails[t.starter],left=t.snails.length<8;
  return card('<b>Your team · '+t.medals+' medals</b>'+hint('Pick a lead. The next two in line join relays. Grip aids wet turns. Light shells climb faster but catch crosswinds.')+
   t.snails.map((a,i)=>btn('lead:'+i,'<svg width="43" height="32" viewBox="0 0 21 16">'+snail(colors[a.id%colors.length])+'</svg> '+a.name+' · G'+a.grip+' L'+a.light,-1,'wide '+(i===t.starter?'on':''))).join(''))+
   card('<b>Train '+s.name+'</b>'+hint('Each +1 costs two medals. Traits cap at 5.')+'<div class="grid">'+traits.map(k=>btn('train:'+k,k+' +1',-1,'',s[k]>=5||t.medals<2)).join('')+'</div>')+
   (left?card('<b>Breed with a local · 1 medal</b>'+hint('The hatchling favors one parent. You can train the children too.')+
    '<div class="grid">'+btn('breed:0','Sage · Grip',-1,'',!t.medals)+btn('breed:1','Tulip · Light',-1,'',!t.medals)+'</div>'):'')+
    b('back','Race book',1,'wide')
 }
 function league(){
  const t=state();
  if(!S.flags.hill)return b('go:map','Visit Hillpost',1);
  if(!S.flags.race)return card(portrait(12,'Postmistress','“Your letter arrived just before you did.”')+
   hint('Tiny holes dot every mailbag. Something inside is crunching a cucumber.')+
   btn('reveal','Look inside the bag',11,'primary wide'));
  if(t.race)return trackView(t.race);
  return card(row('Starts '+t.starts+' · Wins '+totalWins(),link('stable','Stable · '+t.medals,4))+
     (!t.starts?portrait(12,'Postmistress','“Meet Number Seven. Pick a lane at each bend. The little star marks the faster inside turn!”'):'')+
     courses.map((name,i)=>btn('run:'+i,'<span class="grow">'+name+'<br><small>'+(available(i)?(i>=3?'Relay · ':'')+t.wins[i]+' wins · best '+t.best[i]:['','Race once','Race three times','Five starts & three snails','Coach + track + relay win'][i])+'</small></span>',available(i)?4:13,'wide trOffer',!available(i))).join(''))+
     card(t.coach?has('track')?'<b>Port Minnow · Home lanes</b>'+hint('Move or rotate your track to change the bends. Equip two dew sprayers. Sage always seeks dew first.')+'<div class="grid trThree">'+[0,1,2].map(i=>btn('spray:'+i,'Lane '+(i+1),-1,t.sprays.includes(i)?'on':'')).join('')+'</div>':b('go:build','Build a home track',12,'wide'):
      btn('coach','Hire coach · 3 medals',4,'wide',t.medals<3))
 }
 const lots=[['ore','8 ore',8,17],['lunch','5 lunches',5,24],['potions','3 potions',3,15]];
 function auctionView(){
  const t=state(),offer=t.offer;
  if(!S.flags.auction)return card(portrait(13,'Night crew','“Rescue all three fishmongers to meet our night crew.”')+b('go:W:defense','Defend the market',10));
  if(!offer){
   const done=t.auction===S.day;
   return card(portrait(13,'Night auction',done?'“Come back tomorrow. A fresh lot arrives at dawn.”':'“You saved all three fishmongers! Join our lantern sale.”')+
     (t.bidResult?hint(t.bidResult):'')+
     (!done?btn('auction','Inspect tonight’s lots',23,'wide primary'):''))
  }
  return card('<b>Lantern sale · Day '+offer.day+'</b>'+hint('Win one lot. Ask for a lower price and another bidder may take it first. No hurry, the auction waits for you.'))+
    lots.map(([key,label,n,icon],i)=>{
     const price=offer.prices[i],margin=price-offer.bids[i];
     if(!price)return card(row(ico(icon)+' '+label,'Sold to a rival'));
     return card(row(ico(icon)+' <b>'+label+'</b>',money(price))+
      hint(margin<=4?'A rival already has a hand up.':margin<=8?'A rival reaches for a coin purse.':'The crowd is quiet.')+
      '<div class="grid">'+btn('bid:'+i,'Buy · '+fmt(price),-1,'primary',price>S.gold)+btn('wait:'+i,'Ask −4g')+'</div>')
    }).join('')+btn('leave','Leave without buying',-1,'wide')
 }
 function settleBid(note){
  const t=state();
  t.bidResult=note;t.auction=t.offer.day;t.offer=null;
  report('Lantern sale',note,'T:auction')
 }
 let lastAvailability='';
 function availability(){
  if(page==='T:draft')return S.shells+'|'+S.heroes.map(h=>h.away).join('|');
  if(page==='T:bridge')return [S.wood,S.gold,S.flags.bell].join('|');
  if(page==='T:auction')return [S.day,S.gold].join('|');
  if(page==='T:stall'||page==='T:clerk')return String(S.gold);
  return ''
 }
 function view(){
  lastAvailability=availability();
  const t=state(),route=page.split(':')[1];
  const defs={
   shop:['Fish market',8,shopView],split:['Divide the catch',9,splitView],
   stall:['Market stall',8,stallView],clerk:['Standing orders',11,clerkView],
   jobs:['Job board',11,jobView],draft:['Assign crew',11,draftView],bridge:['Stone bridge',18,bridgeView],
   auction:['Night auction',23,auctionView],stable:['Stable',4,stableView],
   race:[!S.flags.race?'Hillpost mail':t.race?courses[t.race.course]:'Garden league',S.flags.race?4:11,league]
  };
  const [name,icon,paint]=defs[route]||defs.shop;
  return panel(name,'<div class="trPane">'+paint()+'</div>',icon)
 }
 function pendings(){
  const t=state();
  return [t.race?'T:race':'',t.till||t.prep?'T:stall':'',t.offer?'T:auction':''].filter(Boolean)
 }
 const pending=()=>pendings()[0]||'';
 function act(cmd){
  const [,key,a,j,x]=cmd.split(':'),i=Number(a),t=state(),d=t.draft,s=t.till,r=t.race;
  const lead=t.snails[t.starter];
  switch(key){
   case 'adj':{
    const counts={split:{shop:40,smoke:999,lunch:999,dock:99999},orders:{buy:60,price:9,reserve:999},till:{price:12}};
    const cap=counts[a]?.[j];
    if(cap&&t[a])t[a][j]=Math.min(cap,Math.max(j==='price'?1:0,t[a][j]+Number(x)));
    break
   }
   case 'sell':return sell({lunch:0,dock:i,shop:0,smoke:0});
   case 'rare':if(S.rare>0){S.rare--;S.gold+=18;sound('coin')}break;
   case 'fill':t.split.dock=Math.max(0,S.fish-quote({...t.split,dock:0}).fish);break;
   case 'clear':t.split={lunch:0,dock:0,smoke:0,shop:0};break;
   case 'half':t.split={lunch:20,dock:300,shop:40,smoke:10};break;
   case 'preset':if(t.saved)t.split={...t.saved};break;
   case 'remember':if(quote(t.split).fish&&!t.standing)t.saved={...t.split};break;
   case 'stand':if(t.saved){t.standing=!t.standing;t.stock=S.fish}break;
   case 'split':return sell(t.split);
   case 'buy':if(!s&&!t.clerk&&t.prep+i<=20&&S.gold>=3*i){S.gold-=3*i;t.prep+=i;sound('coin')}break;
   case 'refund':S.gold+=3*(t.prep||0);t.prep=0;break;
   case 'open':{
    if(s||t.clerk||!S.fish&&!t.prep&&!t.ice)break;
    const own=Math.min(S.fish,Math.max(0,20-t.prep));
    t.till={people:groups(),stock:own+t.prep,gross:t.ice*6,price:6,i:0,window:'Nets',log:[],cost:3*t.prep};
    S.gold+=t.ice*6;S.fish-=own;t.prep=t.ice=0;break
   }
   case 'addStock':if(s){s.stock+=S.fish;S.fish=0}break;
   case 'window':if(s)s.window=a;break;
   case 'pass':if(s?.people[s.i]){s.log.push(s.people[s.i][0]+' skipped');s.i++}break;
   case 'deal':{
    const buyer=s?.people[s.i];
    if(buyer&&s.price<=buyer[2]&&orderSize(s)>0){
     const n=orderSize(s);s.gross+=n*s.price;S.gold+=n*s.price;s.stock-=n;
     s.log.push(buyer[0]+' '+n+' × '+fmt(s.price));s.i++;sound('coin')
    }break
   }
   case 'ice':case 'rent':case 'shut':closeStore(key);break;
   case 'hire':if(!s&&!t.clerk&&has('market')&&t.orders.buy<=S.gold){
    S.gold-=t.orders.buy;
    t.clerk={...t.orders,balance:t.orders.buy,gross:0,duration:45,i:0,log:[],elapsed:0,summary:summary(t.orders)}
   }break;
   case 'stop':stopClerk('Stopped');break;
   case 'job':case 'repeat':
    d.job=i;d.crew=key==='job'?[]:t.receipts[i].crew.slice();return go('T:draft');
   case 'free':d.available=!d.available;break;
   case 'crew':if(d.crew.includes(i))d.crew.splice(d.crew.indexOf(i),1);
    else if(!hero(i).away&&d.crew.length<contracts[d.job].n)d.crew.push(i);
    else toast('Remove an escort first.');break;
   case 'dispatch':return dispatch();
   case 'recall':{
    const current=t.jobs.find(z=>z.id===i);
    if(current&&!current.turn){current.turn=true;current.turnAt=Math.min(current.legs,Math.floor(current.elapsed/15)+1)}break
   }
   case 'cross':if(!hillRoad()&&S.flags.bell&&S.wood>=32&&S.gold>=90){S.wood-=32;S.gold-=90;cross('trade');return go('hill')}break;
   case 'lumber':{
    const fee=hillRoad()?20:30;if(S.gold>=fee){S.gold-=fee;S.wood+=10}break
   }
   case 'auction':if(S.flags.auction&&!t.offer&&t.auction!==S.day){
    t.offer={day:S.day,prices:[26,18,22],bids:[6,2,6].map(base=>base+4*Math.floor(Math.random()*3))}
   }break;
   case 'wait':if(t.offer?.prices[i]){
    t.offer.prices[i]-=4;
    if(t.offer.prices[i]<=t.offer.bids[i]){
     t.offer.prices[i]=0;toast('A rival got there first.');
     if(!t.offer.prices.some(Boolean))settleBid('All lots went to other bidders.')
    }
   }break;
   case 'bid':if(t.offer?.prices[i]&&S.gold>=t.offer.prices[i]){
    const [key,label,q]=lots[i],price=t.offer.prices[i];S.gold-=price;S[key]+=q;
    settleBid('Won '+label+' for '+fmt(price)+'.');sound('coin')
   }break;
   case 'leave':if(t.offer)settleBid('No bids made.');break;
   case 'reveal':if(S.flags.hill&&!S.flags.race){
    S.flags.race=true;report('Secret league','A fence folds down. The whole garden becomes a grandstand.','T:race');sound('win')
   }break;
   case 'run':if(S.flags.race&&available(i)&&!r)t.race=makeRace(i);break;
   case 'lane':raceTurn(i);break;
   case 'slice':if(r?.slice)r.eat=!r.eat;break;
   case 'finish':if(r?.place)t.race=null;break;
   case 'lead':if(t.snails[i])t.starter=i;break;
   case 'train':if(t.medals>=2&&traits.includes(a)&&lead[a]<5){lead[a]++;t.medals-=2}break;
   case 'breed':if(t.snails.length<8&&t.medals>0){
    t.medals--;t.snails.push(hatch(++t.bred,Math.round((lead.grip+(i?1:5))/2),Math.round((lead.light+(i?5:1))/2)));
    sound('win')
   }break;
   case 'coach':if(t.medals>=3&&!t.coach){t.medals-=3;t.coach=true;S.flags.coach=true}break;
   case 'spray':if(t.sprays.includes(i))t.sprays.splice(t.sprays.indexOf(i),1);
    else if(t.sprays.length<2)t.sprays.push(i);else toast('Move an existing sprayer first.');break;
   case 'scout':if(r)return pop('Scout the course',
    portrait(12,'Postmistress','“Sage seeks the first dewy lane. Tulip loves the inside turn and the middle lane on alternate bends.”')+
    hint('★ means +2. A cucumber counters traffic at a gate. Ties share a medal.')+
    Array.from({length:r.steps},(_,z)=>{const q=bendInfo(r,z);return z>=r.bend?card('<b>'+(z+1)+' · '+q.type+'</b>'+hint(q.lanes.map((l,n)=>(n===q.inside?'★':'')+surfaces[l]).join(' / '))):''}).join(''));break
  }
  render();
  if(['run','open','finish','reveal','shut','ice','rent'].includes(key))$('#view .scroll').scrollTop=0
 }
 let slice=0;
 function tick(dt){
  const t=state();
  if(page.startsWith('T:')&&lastAvailability!==availability())render();
  if(t.stock<S.fish&&t.standing&&canSplit(t.saved))sell(t.saved,true);
  t.stock=S.fish;
  let change=false,active=t.jobs.length||t.clerk;
  if(!active)return;
  for(const j of [...t.jobs]){
   j.elapsed+=dt;
   if(duration(j)<=0){returnJob(j);change=true}
  }
  const c=t.clerk;
  if(c){
   c.elapsed+=dt;
   while(t.clerk&&c.i<3&&c.elapsed>=(c.i+1)*15){client(c);change=true}
   if(t.clerk&&c.elapsed>=c.duration){stopClerk('Shift complete');change=true}
  }
  slice+=dt;
  if(slice>=1||change){
   slice=0;save();
   if(change){
    chrome();
    if(['T:clerk','T:shop','T:jobs','T:draft','T:split'].includes(page))render()
   }else if(page==='T:clerk'||page==='T:jobs'){
    for(const entry of t.jobs.concat(c?[c]:[])){
     const node=$('[data-tr-clock="'+(entry.id||'clerk')+'"]');if(!node)continue;
     const cap=entry.id?(entry.turn?entry.turnAt*2:entry.legs)*15:c.duration;
     node.textContent=Math.ceil(cap-entry.elapsed)+'s';
     const barNode=node.closest('.card').querySelector('.meter i');
     if(barNode)barNode.style.width=(entry.elapsed*100/cap)+'%'
    }
   }
  }
 }
 return {init,view,act,pending,pendings,tick}
})();
