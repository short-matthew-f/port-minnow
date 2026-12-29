// Port Minnow's contracts, open market and the odd habits of Hillpost's mail.
const T=(()=>{
 const prof=(k,n)=>{if(typeof P!=='undefined'&&n>0)P.gain(k,n)};
 const perk=k=>typeof P!=='undefined'&&P.perk(k,0);
 const cue=k=>typeof Juice!=='undefined'?Juice.cue(k):sound(k);
 // One-frame cues are intentionally outside the save. An animation never
 // delays a sale, the next button press, or the score of a finishing race.
 let moving=null,buyerIn=false,sold=0;
 function mounted(){moving=null;buyerIn=false;sold=0}
 const colors=['#ff9e2d','#f6e07d','#aaaaff','#83db69','#d2935a','#ed8258','#ffdebf','#dbb0fd'];
 const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>';
 const sprite=(x,y,k,s=1)=>'<use href="#t'+k+'" transform="translate('+x+' '+y+') scale('+s+')"/>';
 function snail(c,pattern=0){
  if(typeof PaperArt!=='undefined'&&PaperArt.live)return PaperArt.snail(c,pattern);
  const shells=['M12 10H7V7h3v2H8M5 10V6h1','M5 10l3-5m1 6 3-5','M5 9h2m1-3h2m0 3h2','M4 7h2v2h2V7h2V5h2M8 9v2'];
  return '<g stroke="#30213a" stroke-width="1"><path fill="#f5c07b" d="M1 12h10V7h3V4h1V2h1v3h2V1h1v4h1v4h-4v3h2v2H1z"/></g><g class="trShell"><path stroke="#30213a" stroke-width="1" fill="'+c+'" d="M3 12V6h1V4h2V3h5v1h2v2h1v5h-2v1z"/>'+
   '<path fill="none" stroke="#662635" d="'+shells[pattern]+'"/>'+
   rect(7,4,3,1,'#fff4a4')+rect(6,5,1,1,'white')+'</g>'+rect(3,12,10,1,'#ffefae')+rect(18,1,1,1,'#fff')+rect(15,2,1,1,'white')+rect(17,6,2,1,'#e47056');
 }
 // Inside the garden, 160 logical pixels span the three running lanes.
 const position=(r,i)=>r.place?8+Math.round(127*r.score[i]/Math.max(...r.score)):8+Math.round(115*r.score[i]/Math.max(r.steps*21,...r.score));
 function arena(r){
  if(typeof PaperArt!=='undefined'&&PaperArt.live)return PaperArt.arena(r,position,moving,S.reduce,colors,runner(r).pattern);
  const sky=['#74cdff','#ffbc78','#b7e7ff','#6d67bc','#f8c576'][r.course];
  let svg='<svg class="trArena" viewBox="0 0 160 95" overflow="hidden" shape-rendering="crispEdges" role="img" aria-label="Snails racing beside the vegetable garden"><defs>'+
   '<g id="tflag">'+rect(0,0,1,14,'#652e38')+'<path d="M1 0h6L1 5z" fill="#fff19b"/></g>'+
   '<g id="tflower">'+rect(2,2,1,5,'#337240')+rect(1,4,4,1,'#559226')+rect(0,1,5,1,'#fff')+rect(1,0,3,3,'#fff4ee')+rect(2,1,1,1,'#ffb237')+'</g>'+
   '<g id="tpost">'+rect(0,0,4,9,'#622d29')+rect(1,1,2,7,'#eda65a')+rect(1,1,1,6,'#fff0af')+'</g>'+
   '<g id="tleaf"><path fill="#1f7044" d="M1 10V6H0V4h5V2h4v3h4v3h-2v2z"/><path fill="#54b42d" d="M2 8V5h3V3h3v4h3v1z"/>'+rect(5,4,2,2,'#b3e335')+'</g>'+
   '<g id="tcrowd">'+rect(0,3,8,7,'#342743')+rect(1,1,6,7,'#342743')+rect(1,4,6,4,'#fbd193')+rect(0,2,8,2,'#bd4237')+rect(2,1,5,1,'#ffc149')+rect(2,5,1,2,'#412642')+rect(5,5,1,2,'#412642')+rect(2,9,4,2,'#72c0ea')+'</g></defs>';
  svg+=rect(0,0,160,95,['', '#4fc0ee','#edac8b','#a4bbed'][r.season]||sky);
  for(let i=0;i<5;i++){
   let x=i*35-12,y=4+(i*7%6);
   svg+=rect(x,y,25,2,'#eef8fa')+rect(x+4,y-2,16,3,'white')+rect(x+7,y-4,7,3,'white')
  }
  svg+='<path fill="#4189ad" d="M0 19L15 8l8 6 9-3 7 4 21-6 18 6 13-7 13 7 13-3 20 2 10-6 13 8v7H0z"/>'+rect(0,17,160,78,['#86c932','#49bb50','#e09436','#f3fcff'][r.season]||'#86c932');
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
   const x=position(r,i),dash=moving&&!S.reduce,leader=r.place&&r.score[i]===Math.max(...r.score);
   const color=i?i===1?'#36d6c4':'#ec739a':colors[r.color%colors.length];
   svg+='<g transform="translate('+x+' '+(y+1)+')"><g class="'+(dash?'trDash ':'')+(leader?'trChampion':'')+'" style="--trDist:'+((moving?.[i]??x)-x)+'px">'+
    (dash?'<g class="trStreak">'+rect(-18,8,16,1,'#fff8cd')+rect(-12,11,15,1,color)+rect(-13,5,9,1,'white')+'</g>':'')+
    '<g class="trSnail">'+snail(color,i?i:runner(r).pattern)+'</g></g></g>';
  }
  if(r.place){
   for(let i=0;i<46;i++)svg+='<g class="trPaper" style="--trDelay:'+((i*97)%420)+'ms">'+rect(i*23%158,i*17%31-8,2,1,colors[i%8])+'</g>';
  }
  for(let j=0;j<18;j++)svg+=sprite(j*10,85+j%4,'flower');
  return svg+'</svg>'
 }
 const state=()=>S.t.version===3?S.t:migrate(),has=k=>S.built.includes(k),hillRoad=()=>S.crossings.includes('trade');
 const guild=()=>typeof G!=='undefined'?G:null;
 const bonus=key=>guild()?.bonus?.(key)||1;
 const earned=(k,text)=>guild()?.earned?.(k,text);
 const tide=()=>guild()?.tide?.()||[];
 const region=()=>guild()?.island?.()||null;
 const seasons=['Spring','Summer','Autumn','Winter'],season=()=>Math.floor((S.day-1)/5)%4;
 const priceFor=(n,rate=bonus('gold'))=>Math.floor(n*rate+1e-7);
 const staffed=()=>S.heroes.some(h=>h.retired&&h.away==='Shopkeeper');
 const free=h=>h&&!h.retired&&!h.away;
 const percent=v=>Math.round((v-1)*100);
 const btn=(cmd,text,i=-1,c='',off=false,title='')=>b('T:'+cmd,text,i,c,off,title);
 const link=(key,text,i=-1,c='')=>b('go:T:'+key,text,i,c);
 const card=(html)=>'<div class="card">'+html+'</div>';
 const hint=text=>'<p class="muted">'+text+'</p>';
 const row=(title,bits)=>'<div class="row"><div class="grow">'+title+'</div>'+bits+'</div>';
 const fmt=x=>num(x)+'g';
 const money=n=>'<b class="gold">'+fmt(n)+'</b>';
 const portrait=(n,who,text)=>'<div class="row">'+face(n,46)+'<div class="grow"><b class="gold">'+who+'</b><p>'+text+'</p></div></div>';
 const notice=(title,text,to)=>{report(title,text,'T:'+to);if(!guild()?.away&&page.startsWith('T:'))toast(title)};
 const plus=(what,label,n,step=1,cap=99999)=>{
  const inc=step>1?' ×'+step:'';
  return row(label+inc,btn('adj:'+what+':-'+step,'−',-1,'',(n<step||what.endsWith(':price')&&n===1)&&'At the minimum. Increase the amount first.','Less '+label)+'<b class="trNum">'+n+'</b>'+btn('adj:'+what+':'+step,'+',-1,'',n+step>cap&&'At the limit. Reduce another allocation or add supplies.','More '+label))
 };
 const snailList=['Seven','Pepper','Slick','Daisy','Ribbon','Mint','Peach','Marble','Zip','Dot','Olive','Crumpet'];
 const hatch=(id,grip,light)=>({id,grip,light,name:snailList[id%snailList.length]+(id>=snailList.length?' '+id:''),
  stamina:3,surface:(2+id)%3,trait:id%5,pattern:id%4,generation:1,parents:[]});
 // Keep the original contract clocks, open trays, clerks, races and snails intact.
 function migrate(t=S.t){
  if(t.version!==2&&t.version!==3){
   t.draft={risk:false,pack:0,policy:0,...t.draft};
   t.snails=t.snails.map(s=>({...hatch(s.id,s.grip,s.light),...s}));
   t.club={school:[],egg:null,lineage:[],seasonBest:[0,0,0,0],titles:[0,0,0,0]};
   t.merchants={regulars:{},rep:0,streak:0,orders:[],day:0};
   if(t.till){
    t.till.served=t.till.log.filter(line=>line.includes(' × ')).length;
    t.till.fillets=0;t.till.rate=1
   }
   t.road={solved:0,streak:0}
  }
  t.club.champions??=[0,0,0,0];
  t.prep??=0;
  t.merchants.notes??={};
  t.merchants.season??=-1;
  if(t.race)t.race.champion??=null;
  t.version=3;
  return t
 }
 function init(){
  S.t={jobs:[],draft:{job:0,crew:[],available:true},receipts:{},serial:0,
   split:{lunch:0,shop:0,smoke:0,dock:0},saved:null,standing:false,stock:S.fish,
   till:null,prep:0,ice:0,round:0,receipt:'',clerk:null,orders:{reserve:6,buy:30,price:4},auction:0,
   race:null,snails:[hatch(0,2,2)],starter:0,bred:0,coach:false,sprays:[],wins:[0,0,0,0,0],best:[0,0,0,0,0],medals:0,starts:0};
  migrate()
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
  if(q.shop){t.round++;prof('trade',Math.min(24,q.shop))}
  prof('cook',z.lunch*5);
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
    card('<b class="trQuote">'+z.fish+' fish → '+money(z.gold)+' + '+z.lunch+' lunches</b>'+hint((room<0?'Short '+(-room)+' fish.':num(room)+' fish left.')+' Same catch at dock · '+fmt(z.fish*2))+btn('split','Send once',19,'wide primary',!legal&&(!z.fish?'Allocate fish before sending a batch.':room<0?'Catch '+(-room)+' more fish.':'Finish your shop order or revise the split.')))+
    card('<div class="grid">'+btn('half','500 fish plan',-1,'',(!has('market')||!has('smoker'))&&'Build both the market and smokehouse first.')+btn('preset','Load saved',-1,'',!t.saved&&'Save a batch before loading it.')+'</div>'+hint(t.saved?'Saved · '+describe(t.saved):'Save a batch, then turn on repeat to send it after each haul.')+
    '<div class="grid">'+btn('remember','Save batch',-1,'',(!z.fish||t.standing)&&(t.standing?'Stop repeats before saving another batch.':'Allocate fish before saving a batch.'))+btn('stand',t.standing?'Stop repeats':'Repeat on catch',-1,t.standing?'bad':'good',!t.saved&&'Save a batch before repeating it.')+'</div>'+hint('One saved batch per haul. Rare fish and specimens stay with you.'))
 }
 function describe(q){return q.lunch+' meals · '+q.smoke+' crates · '+q.shop+' shop · '+num(q.dock)+' dock'}
 const customers=[
  [['Inn wedding',6,6,12,'Lanterns'],['Dock buyer',4,2,13,'Nets']],
  [['Ferry crew',7,4,8,'Nets'],['Soup kitchen',5,3,9,'Herbs'],['Dock buyer',6,2,13,'Nets']],
  [['Café Beak',4,7,15,'Herbs'],['Boatwrights',8,4,7,'Nets'],['Market queue',4,3,10,'Lanterns']],
  [['Light keeper',3,8,0,'Lanterns'],['Guild cook',6,5,2,'Herbs'],['Dock buyer',5,2,13,'Nets']]
 ];
 // A buyer's request and the hint about their preferred display are separate.
 // Weather, destination and season stay as they were when the doors opened.
 const buyerHints={
  'Inn wedding':'The bride wants the hall to glow like the night we met.',
  'Dock buyer':'I’ve a tear in my gear wide enough to lose a tuna.',
  'Ferry crew':'Our cook swears a bowl of soup starts with a good knot.',
  'Soup kitchen':'A little green in each bowl. Makes it taste like home.',
  'Café Beak':'The chef sent me out to find something fragrant for the broth.',
  'Boatwrights':'See the weave in my sleeve? My father made it on the quay.',
  'Market queue':'Keep a little light in the window. My sister’s coming late.',
  'Light keeper':'Ships steer by my window on the darkest nights.',
  'Guild cook':'A sprig of thyme will take the salt out of anything.',
  'Hillpost mail':'Mint in a letter keeps the snails away. Most days.',
  'Island skiff':'We have to mend our gear before we can fish these waters.',
  'Bell divers':'It gets so dark down there. Even a little gleam helps.',
  'Grand hotel':'We set a tiny flame on every table at dusk.'
 };
 function buyerStory(s,c){
  const [name,n,price]=c,wet=['Rain','Storm'].includes(s.weather);
  let clue=buyerHints[name]||'What have you brought to market today?';
  if(name==='Island skiff'&&s.region)clue='We lost two good meshes off '+s.region+'. No fishing until we mend them.';
  else if(wet&&name==='Inn wedding')clue='The storm took out the sconces. The bride deserves a bright evening.';
  else if(wet&&name==='Dock buyer')clue='Too rough to cast today. Time to patch the torn mesh.';
  else if(wet&&name==='Soup kitchen')clue='Rain brings a line to our door. Rosemary stretches a pot of broth.';
  else if(s.season===1&&name==='Ferry crew')clue='Summer brings twice the passengers. Our trawler needs a bigger weave.';
  else if(s.season===3&&name==='Guild cook')clue='We ran out of sage at the first frost. All this stew needs is a pinch.';
  return '“I’ll take '+n+' at '+fmt(price)+' each. '+clue+'”'
 }
 const sellerRate=()=>bonus('gold')*(perk('trade')?1.05:1)*(staffed()?1.1:1);
 const customerKey=name=>name.replace('Café','Cafe');
 const favored=(m,n)=>Math.min(3,Math.floor((m.regulars[customerKey(n)]||0)/2));
 function groups(){
  const t=state(),m=t.merchants,wet=S.weather==='Storm'||S.weather==='Rain',isle=region();
  const list=customers[t.round%customers.length].map((item,i)=>{
   const [name,n,p,f,w]=item;
   const heat=(wet?(w==='Nets'?-1:1):0)+(season()===1&&w==='Nets'?2:0)+(season()===3&&w==='Herbs'?2:0);
   return [name,Math.max(1,n+heat+favored(m,name)),p+(wet&&w==='Lanterns'?1:0),f,w]
  });
  if(hillRoad())list.splice(1,0,['Hillpost mail',5,6,3,'Herbs']);
  if(isle&&has('market'))list.push(['Island skiff',isle.level+2,6,13,'Nets']);
  if(!has('market'))return list.slice(0,2);
  if(tide().includes('deep'))list.push(['Bell divers',4,7,4,'Lanterns']);
  if(m.rep>=12)list.push(['Grand hotel',6,7,11,'Herbs']);
  return list
 }
 // The buyer's offset from the Likely line stays fixed for five town days.
 // A stall opened before the change of season keeps its queue and notes.
 function clients(list){
  const m=state().merchants,term=Math.floor((S.day-1)/5);
  if(m.season!==term){m.season=term;m.notes={}}
  return list.map(([name],i)=>{
   const note=m.notes[customerKey(name)]??={ceiling:Math.floor(Math.random()*3)-1};
   return {mood:(S.day+i+state().round)%3,loyal:favored(m,name),ceiling:note.ceiling}
  })
 }
 function learned(name){
  const note=state().merchants.notes[customerKey(name)];
  if(!note)return '';
  const lines=[note.took?'took '+fmt(note.took):'',note.refused?'refused '+fmt(note.refused):''].filter(Boolean);
  return lines.length?'This season · '+lines.join(', '):''
 }
 const moodNames=['Haggler','Friendly','In a rush'];
 function bargain(s){
  const [name,n,base,f,pref]=s.people[s.i],c=s.visits?.[s.i]||{mood:0,loyal:0,ceiling:0};
  const matched=s.window===pref;
  const premium=(matched?1:0)+(c.mood===0?0:1)+(c.loyal>0?1:0)+(state().merchants.rep>=8?1:0);
  const odds=s.price-base<=premium?'Likely':s.price-base<=premium+1?'Uncertain':'Long shot';
  return {...c,matched,odds,accept:s.price-base<=premium+c.ceiling};
 }
 function sale(s){
  const count=orderSize(s),used=Math.min(count,s.fillets||0),tip=used*Math.max(0,3-s.i);
  return {count,used,tip,gross:priceFor(count*s.price+tip,s.rate||1)}
 }
 function advanceCustomer(s){
  s.i++;buyerIn=true;
  if(s.people[s.i])s.price=s.people[s.i][2];
  if(s.i>=3&&s.fillets){s.log.push(s.fillets+' fillets lost freshness');s.fillets=0}
  if(s.i===s.people.length&&s.served===s.people.length)earned('served',s.served+' customers served')
 }
 function deal(s,counter){
  const buyer=s?.people[s.i];
  if(!buyer||!s.stock||counter!==(s.price>buyer[2]))return;
  const m=state().merchants,who=buyer[0],offer=bargain(s);
  const note=m.notes[customerKey(who)];
  if(note){
   if(counter&&!offer.accept)note.refused=Math.min(note.refused||Infinity,s.price);
   else note.took=Math.max(note.took||0,s.price)
  }
  if(counter&&!offer.accept){
   m.streak=0;m.rep=Math.max(0,m.rep-1);
   s.log.push(who+' left at '+fmt(s.price));advanceCustomer(s);
   toast('Offer declined · reputation −1');sound('bad');return
  }
  const {count,used,tip,gross}=sale(s);
  s.gross+=gross;S.gold+=gross;s.stock-=count;
  s.fillets=(s.fillets||0)-used;s.served=(s.served||0)+1;
  m.regulars[customerKey(who)]=(m.regulars[customerKey(who)]||0)+1;m.rep+=counter?2:1;
  if(counter){
   if(++m.streak>=5)earned('counter',m.streak+' accepted in a row');
   toast('Counter accepted · reputation +2')
  }
  s.log.push(who+' '+count+' × '+fmt(s.price)+(tip?' + '+fmt(tip)+' fresh':''));
  sold=count;prof('trade',Math.max(1,Math.floor(gross/4)));
  advanceCustomer(s);cue('coin')
 }
 function freshOffers(){
  const m=state().merchants;
  if(m.day===S.day)return m;
  const wet=S.weather==='Storm'||S.weather==='Rain',n=5+S.day%4*3;
  m.day=S.day;
  m.orders=[['Wedding feast','fish',n*2,(wet?6:5)*n*2],['Mess hall','lunch',n,14*n],['Aquarium club','rare',Math.ceil(n/4),Math.ceil(n/4)*27]].map(([name,key,q,g])=>({name,key,q,g}));
  m.goods=[['wood',12,15],['ore',8,17],['potions',4,14],['lunch',5,20]][S.day%4];
  m.dealt=false;return m
 }
 function demandView(){
  const m=freshOffers(),[key,q,cost]=m.goods;
  return card(portrait(15,['Lin','Ria','Kip','Tao'][season()]+' · '+seasons[season()]+' caravan','“Today only, I can spare '+q+' '+key+'. Good customers get my best prices.”')+
    btn('vendor','Buy '+q+' '+key+' · '+fmt(Math.max(5,cost-Math.floor(m.rep/4))),19,'wide primary',(m.dealt||S.gold<Math.max(5,cost-Math.floor(m.rep/4)))&&(m.dealt?'Already purchased. Wait for the next offer.':'Earn more gold for this offer.')))+
    card('<b>Day '+S.day+' · Bulk buyers</b>'+hint('Offers change at dawn. No advance commitments. Rare orders take loose catch only.')+
    m.orders.map(({name,key,q,g,done},i)=>row('<b>'+name+'</b><br><small>'+S[key]+' '+key+' available</small>',
     btn('bulk:'+i,done?'Delivered':q+' → '+fmt(priceFor(g,sellerRate())),-1,'',(done||S[key]<q)&&(done?'This order is complete.':'Need '+(q-S[key])+' more '+key+'.')))).join(''))+
    card('<b>Reputation · '+m.rep+'</b>'+hint('Fill a tray order for +1. An accepted counter earns +2, a refusal costs 1. Two sales make a regular. Loyal customers buy more.')+
    Object.entries(m.regulars).map(([name,n])=>row(name.replace('Cafe','Café'),'<span class="gold">'+n+' visits · +'+favored(m,name)+'</span>')).join(''))
 }
 function shopView(){
  const t=state();
  const stock=Math.min(20,S.fish);
  if(typeof Hearth!=='undefined'&&Hearth.invitation())return booth({stock},[0,0,0,15])+
   card(portrait(15,'Mina',stock?'“Borrow my stall. Listen to each customer, then name your price. You keep every fish you don’t sell.”':'“I’ll mind the stall. Bring a catch from the pier and I’ll show you how to haggle.”'))+
   (stock?btn('open','Open the stall · '+stock+' fish',8,'primary wide'):b('go:W:pier','Borrow a rod',9,'primary wide'))+
   (S.rare?btn('rare','Sell a rare fish · 18g',-1,'wide'):'');
  return Kettle.memory(0)+(t.till?link('stall','Return to your stall',8,'wide primary'):t.clerk?link('clerk','Visit your clerk',8,'wide'):link('stall','Set up your stall',8,'wide primary'))+'<div class="trStand"><div>'+ico(9)+' '+num(S.fish)+' fish</div><div>'+ico(24)+' '+S.lunch+' meals</div></div>'+
   card(row('Dock · 2g per fish',btn('sell:5','Sell 5 · 10g',-1,'',S.fish<5&&'Catch at least five ordinary fish.'))+
   '<div class="grid">'+btn('sell:'+S.fish,'Sell all · '+fmt(2*S.fish),19,'',!S.fish&&'Catch ordinary fish at the pier.')+link('split','Split catch',11)+'</div>'+
   (S.rare?row('Rare fish · '+S.rare,btn('rare','Sell one · 18g')):'')+
   hint('Only ordinary fish go to the dock. Your specimens stay in the aquarium.'))+
   card(hint('The dock buys anything for 2g. A stall pays up to three times that, one visitor at a time. A clerk runs it for you, and bulk buyers want specific goods each day.'))+
   (t.receipt?card('<b>Last sale</b>'+hint(t.receipt)):'')
 }
 function booth(s,c){
  const arriving=buyerIn&&!S.reduce,amount=S.reduce?0:sold;
  let art='<svg class="trBooth" viewBox="0 0 160 40" shape-rendering="crispEdges" aria-hidden="true" preserveAspectRatio="none">';
  art+=rect(0,29,160,12,'#b0603a')+rect(0,29,160,3,'#ffd980')+rect(0,34,160,2,'#773837');
  for(let n=0;n<160;n+=18)art+=rect(n,32,1,10,'#823c2d')+rect(n+5,36,8,1,'#de985a');
  for(const x of [4,151])art+=rect(x,0,5,29,'#44233b')+rect(x+1,0,2,29,'#f8a54e');
  for(const y of [12,21])art+=rect(11,y,89,10,'#49283b')+rect(12,y+1,87,7,'#286579')+rect(12,y+8,87,1,'#dfa44e');
  const stock=Math.min(20,s.stock),total=stock+Math.min(amount,20-stock);
  for(let n=0;n<total;n++){
   const x=13+n%10*8.5,y=14+Math.floor(n/10)*9;
   art+='<g transform="translate('+x+' '+y+')"><g class="'+(n>=stock?'trSold':'')+'"><path d="M0 1h1V0h4v1h1l2-1v4L6 3H5v1H1V3H0z" fill="'+(n<(s.fillets||0)?'#ff9f76':'#9ddfff')+'"/>'+rect(1,2,1,1,'#1c1a38')+rect(2,3,3,1,'white')+'</g></g>'
  }
  for(let n=0;n<16;n++)art+=rect(n*10,0,10,6,n%2?'#fff5cf':'#ed5956')+rect(n*10+1,6,8,2,n%2?'#efcb9a':'#bf4352');
  for(let n=0;n<Math.min(8,amount);n++)art+='<g transform="translate('+(78-n*6)+' 29)"><g class="trCoin" style="--trDX:'+(42+n*6)+'px;--trDelay:'+(n*33)+'ms">'+rect(-2,-2,5,5,'#a0451a')+rect(-2,-3,4,5,'#ffe46b')+rect(-1,-2,2,3,'#ff970b')+'</g></g>';
  return '<div class="trScene">'+art+'</svg><div class="trBuyer '+(arriving?'trEnter':'')+'">'+face(c?c[3]:10,38)+'</div></div>'
 }
 // Only opened stock counts against the boats. Returning a reservation
 // is free, and the player's own catches never use this allowance.
 const fromBoats=t=>t.landingDay===S.day?t.landingSold:0;
 const supply=t=>Math.max(0,20-fromBoats(t)-t.prep);
 function stallView(){
  const t=state(),s=t.till;
  if(t.clerk)return link('clerk','Visit your clerk',8,'wide');
  if(!s){
   const left=supply(t),reason='The boats return next town day. Bring your own fish from the pier.';
   return card('<b>Day '+S.day+' · Round '+(t.round+1)+'</b> · '+(has('market')?'Your own shop':'Neighbor’s counter')+
    hint(seasons[season()]+' · '+(S.weather||'Clear')+' · Shop bonus +'+percent(sellerRate())+'%'+(staffed()?' with shopkeeper.':'.'))+
    (t.ice?hint('The next buyer pays '+fmt(6*t.ice)+' for your '+t.ice+' iced fish when you open.'):'')+
    groups().map(([name,n,p,f,w])=>row(face(f,36)+' '+name,'<b>'+n+' × '+fmt(p)+'</b>')).join('')+
    hint((['Storm','Rain'].includes(S.weather)?'On wet days, the inn and soup kitchen buy more. ':season()===1?'Ferry crews buy extra in summer. ':season()===3?'Winter brings extra orders from the kitchens. ':'')+'Listen for clues. A display they like can sell one extra fish.'))+
    card(row('Pantry · '+S.fish,'Reserved · '+t.prep)+
    hint('Local boats · '+left+'/20 left today. Bring your own catch any time.')+
    '<div class="grid">'+btn('buy:1','Buy 1 · 3g',-1,'',!left?reason:S.gold<3&&'Need 3 gold.')+btn('buy:10','Buy 10 · 30g',-1,'',!left?reason:left<10?'Fewer than ten left. Buy one instead.':S.gold<30&&'Need 30 gold.')+'</div>')+
    btn('open','Open the doors',8,'wide primary',(!S.fish&&!t.ice&&!t.prep)&&(left?'Catch ordinary fish or buy stock for the pantry.':reason))+
    (t.prep?btn('refund','Return '+t.prep+' reserved fish · '+fmt(t.prep*3),9,'wide'):'')+
    (!left?b('go:W:pier','Catch more at the pier',9,'wide'):'')+hint(t.receipt||'Unsold fish stay safe indefinitely.')+hint('Even Likely offers can be refused. Each buyer’s appetite for a higher price lasts one season. Watch their replies.')
  }
  const c=s.people[s.i],profit=s.gross-s.cost;
  let html=booth(s,c)+card(row('Tray · '+s.stock+' fish','<span class="lo-gross">'+money(s.gross)+'</span>')+
   hint('Purchases '+fmt(s.cost)+' · Net '+fmt(profit))+
   '<div class="grid trStock">'+btn('addStock',S.fish?'Add '+S.fish+' fish':'Pantry empty',9,'mini',!S.fish&&'Catch more fish at the pier.')+
    btn('shut','Close and return stock',-1,'mini')+'</div>');
  if(c){
   const [name,,p,f]=c,{count,tip,gross}=sale(s),offer=bargain(s),counter=s.price>p,margin=Math.max(0,3-s.i);
   html+=card('<div class="trPitch">'+portrait(f,name,buyerStory(s,c))+
    '<small class="muted">'+(learned(name)||'No offers recorded this season.')+'</small></div>'+
    '<div class="trChips"><small>'+moodNames[offer.mood]+(offer.loyal?' · Regular':'')+'</small><small>Streak '+t.merchants.streak+'/5</small>'+
    '<small>Rep '+t.merchants.rep+'</small></div>'+
    '<div class="grid trThree">'+['Nets','Lanterns','Herbs'].map(win=>btn('window:'+win,win,-1,s.window===win?'on':'')).join('')+'</div>'+
    plus('till:price','Price each',s.price,1,12)+
    '<div class="deal-risk"><b>'+(!counter?'● ○ ○ · Safe':offer.odds==='Long shot'?'● ● ● · High risk':'● ● ○ · Negotiating')+'</b></div>'+
    hint(!count?'No fish left in the tray.':(counter?offer.odds+' counter · Reject ends visit. ':'')+count+' × '+fmt(s.price)+(tip?' + '+fmt(tip)+' fresh':'')+' → '+fmt(gross))+
    '<div class="grid">'+btn('pass','Pass')+btn(counter?'counter':'deal',counter?'Counter':'Sell '+count,-1,'primary',!count&&'Allocate at least one fish to this buyer.')+'</div>')+
    (margin&&has('market')?card(row('Fresh fillets · '+(s.fillets||0),btn('fillet','Prep 4 · 4g',22,'',(S.gold<4||s.stock-(s.fillets||0)<4)&&(S.gold<4?'Need 4 gold.':'Need four uncut fish.')))+
     hint('Adds '+fmt(margin)+' each now. Bonus falls by 1g per visitor. Unsold fillets become ordinary stock.')):'')+
    hint('Next · '+(s.people[s.i+1]?.[0]||'The baker needs ice.'))
  }else{
   const n=Math.min(4,s.stock),paid=t.rentalDay===S.day;
   html+=card(portrait(10,'The baker',paid?'“I’ve paid for tonight. Try me again tomorrow.”':'“Spare me the icebox? Twelve gold for one night!”')+hint('Ice up to four fish for a premium buyer next round. The baker rents once per town day.')+
     '<div class="grid">'+btn('ice','Ice '+n+' · '+fmt(n*6),-1,'',(!n||!has('market'))&&(!has('market')?'Build the market hall first.':'No unsold fish left to ice.'))+btn('rent',paid?'Paid today':'Rent · 12g',-1,paid?'':'primary',paid?'The baker returns next town day.':!s.gross&&'Make a sale first.')+'</div>'+(!s.gross?hint('The baker pays only on a day with sales.'):!has('market')?hint('Build the market to keep an icebox.'):''))
  }
  return html+(s.log.length?hint(s.log.join(' · ')):'')
 }
 const orderSize=s=>Math.min(s.stock,s.people[s.i][1]+(s.window===s.people[s.i][4]?1:0));
 function closeStore(how){
  const t=state(),s=t.till;
  if(!s||how==='rent'&&(t.rentalDay===S.day||!s.gross||s.people[s.i]))return;
  if(!s.stock&&s.served)earned('tray',s.served+' sales · '+fmt(s.gross));
  if(how==='ice'&&has('market')){t.ice=Math.min(4,s.stock);s.stock-=t.ice}
  if(how==='rent'){t.rentalDay=S.day;S.gold+=12;s.gross+=12}
  S.fish+=s.stock;t.stock=S.fish;
  t.receipt='Round '+(++t.round)+' · '+fmt(s.gross)+' taken − '+fmt(s.cost)+' spent = '+fmt(s.gross-s.cost)+' net. '+s.stock+' returned, '+t.ice+' iced.';
  t.till=null;notice('Stall closed',t.receipt+' '+s.log.join(' · '),'shop');sound('coin')
 }
 function clerkView(){
  const t=state(),c=t.clerk,o=t.orders;
  if(!has('market'))return card(portrait(15,'Mina','“Build our market hall and I’ll work the counter while you fish.”')+b('go:build','Town works',12,'wide'));
  if(t.till)return link('stall','Close your stall first',8,'wide');
  if(c)return card('<b>Clerk on duty</b>'+hint(c.summary)+bar(c.elapsed,c.duration)+
   '<p><span data-tr-clock="clerk">'+Math.ceil(c.duration-c.elapsed)+'s</span> remaining</p>'+hint(c.log.join(' · ')||'Finding buyers…')+btn('stop','Stop and refund balance',-1,'wide'));
  return card(portrait(15,'Mina','“One shift, three customers. I’ll hand back the change.”')+
   plus('orders:reserve','Keep fish',o.reserve)+plus('orders:price','Minimum',o.price,1,9)+plus('orders:buy','Budget',o.buy,3,60)+
   hint(summary(o))+hint('Visitors pay 6g, 4g and 2g. Only stock that sells is purchased. Returns in 45s.')+
   btn('hire','Reserve '+fmt(o.buy)+' & send',19,'primary wide',S.gold<o.buy&&shortfall({gold:o.buy})))+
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
  const sold=stock+buy,cash=priceFor(p*sold,c.rate||1);c.balance-=3*buy;S.fish-=stock;
  c.gross+=cash;S.gold+=cash;prof('trade',Math.floor(cash/4));c.log.push(sold+' × '+fmt(p));
  if(!c.balance&&c.buy)stopClerk('Budget reached')
 }
 const contracts=[
  {name:'Brass fittings',n:2,legs:3,gold:40,note:'The ferryman supplies the cargo.'},
  {name:'Inn courier',n:1,legs:2,gold:20,shells:5,note:'Bring five shells for the inn sign.'},
  {name:'Miller’s cart',n:1,legs:4,gold:12,wood:12,note:'Stack wood at the mill and share the take.'},
  {name:'Lantern oil',n:2,legs:4,gold:30,ore:7,note:'Make a delivery to the quarry.'},
  {name:'Cross-valley post',n:3,legs:5,gold:80,wood:10,note:'Keep the air holes in the mailbags clear.'}
 ];
 const hero=id=>S.heroes.find(h=>h.id===id);
 const payment=k=>fmt(k.gold)+(k.wood?' + '+k.wood+' wood':'')+(k.ore?' + '+k.ore+' ore':'');
 const roadStories=[
  ['Clatter Bridge','The old boards shake under the brass cart. Shore them up before crossing.','Knight'],
  ['Lunch thief','A gull has snatched the shell pouch. Lure it out of the rafters.','Cook'],
  ['Wood jam','Two carts are wedged together on a hairpin turn. Unhook the front team.','Ranger'],
  ['Blackout','Something has blown out every lamp on the quarry path. Trace the old trail.','Mage'],
  ['Airmail','Tiny patients are peering from a punctured mailbag. Help them breathe.','Medic']
 ];
 const policies=['Ask me','Use packed food','Take a detour','Push through'];
 const span=j=>(j.turn?j.turnAt*2:j.legs)*(j.seconds||15)+(j.delay||0);
 const duration=j=>Math.max(0,Math.ceil(span(j)-j.elapsed-1e-7));
 const jobById=id=>state().jobs.find(x=>x.id===id);
 function quoteJob({job,crew,risk,pack,policy}){
  const k=contracts[job],people=crew.map(hero),short=people.some(h=>h?.job==='Ranger');
  const raw=people.reduce((v,h)=>v+(h?1+Number(h.lv>=8)+Number(h.lv>=16)+(h.job===roadStories[job][2]?3:0):0),0);
  const bells=tide(),isle=region(),extra=(isle?1:0)+(bells.includes('ferry')?1:0);
  const threshold=k.n*3+1+extra;
  const seconds=15/bonus('jobs'),legs=Math.max(1,k.legs-(short?1:0)-(risk?1:0));
  const scale=risk?1.65+extra*.15:1;
  const pay={gold:priceFor(Math.round(k.gold*scale)),wood:Math.round((k.wood||0)*scale),ore:Math.round((k.ore||0)*scale)};
  const need=Math.max(0,Math.ceil((threshold-raw)/2));
  return {k,people,legs,seconds,short,raw,threshold,need,pay,extra,
    valid:crew.length===k.n&&new Set(crew).size===k.n&&people.every(free)&&S.shells>=(k.shells||0)&&
     (!risk||(S.lunch||0)>=pack)&&(job!==4||S.flags.hill)}
 }
 const specialist=j=>j.crew.some(id=>hero(id)?.job===roadStories[j.job][2]);
 function eventCard(j){
  const [title,story,job]=roadStories[j.job];
  const safe=j.need<=j.pack;
  return card('<b class="gold">'+title+' · '+contracts[j.job].name+'</b>'+hint(j.names+' · '+story)+
   '<p>Skill '+j.raw+'/'+j.threshold+' · '+j.pack+' lunch'+(j.pack===1?'':'es')+' packed.</p>'+
   btn('solve:'+j.id+':1',j.need?'Use '+j.need+' lunch'+(j.need===1?'':'es')+' · full pay':'Clear with skill · full pay',24,'good wide',!safe&&'Too few packed lunches. Detour or recall the crew.')+
   btn('solve:'+j.id+':2','Detour · +20s, half pay',1,'wide')+
   (j.need&&(specialist(j)||j.pack)?btn('solve:'+j.id+':3','Risk it'+(specialist(j)?'':' · 1 lunch')+' · '+chance(j)+'% or lose pay',2,'wide'):'')+
   btn('recall:'+j.id,'Recall crew · no pay',-1,'wide'))
 }
 function transit(j){
  if(j.waiting)return eventCard(j);
  return card(row('<b>'+contracts[j.job].name+'</b>','<b data-tr-clock="'+j.id+'">'+duration(j)+'s</b>')+
    hint(j.names+' · '+(j.turn?j.elapsed>=(j.seconds||15)*j.turnAt?'Returning home':'Turning at next stop':j.legs+' legs · '+payment(j.pay||contracts[j.job])))+
    (j.risk?hint(j.outcome||roadStories[j.job][0]+' · '+policies[j.policy]):'')+
    bar(j.elapsed,span(j))+(!j.turn?btn('recall:'+j.id,'Recall at next stop',-1,'wide'):''))
 }
 function jobView(){
  const t=state();
  return [...t.jobs].sort((a,b)=>Number(!!b.waiting)-Number(!!a.waiting)).map(transit).join('')+
   card(row('<b>Open jobs</b>','<small>'+t.road.streak+' clean in a row</small>')+contracts.map((k,i)=>i===4&&!S.flags.hill?'':btn('job:'+i,
    '<span class="grow">'+k.name+'<br><small>'+k.n+' crew · '+k.legs+' legs'+(t.road.solved&1<<i?' · ◆':'')+'</small></span>'+money(priceFor(k.gold))+(k.wood?' + '+k.wood+ico(18,18):k.ore?' + '+k.ore+ico(17,18):''),11,'wide trOffer')).join('')+
    hint('◆ Road event solved. Track a fast route to meet one on the way.'))+
   Object.values(t.receipts).reverse().map(r=>card('<b>'+contracts[r.job].name+' · '+r.total+' returned</b>'+hint(r.text)+btn('repeat:'+r.job,'Inspect & repeat',-1,'wide'))).join('')
 }
 function draftView(){
  const d=state().draft,{k,people,legs,short,valid,pay,seconds,need,raw,threshold,extra}=quoteJob(d);
  const risk=d.risk,full=need<=d.pack;
  let preview='Safe road · no hazards.';
  if(risk)preview=d.policy===0?'Wait for your decision.':
   d.policy===2||d.policy===1&&!full?'Detour · 20s extra, half pay.':d.policy===1?'Use '+need+' lunch'+(need===1?'':'es')+' · full pay.':
   !need?'Skill clears the road · full pay.':!specialist(d)&&!d.pack?'Detour unless you pack a lunch or bring a '+roadStories[d.job][2]+'.':
   (specialist(d)?'':'Use 1 lunch · ')+chance({raw,threshold})+'% success or lose pay.';
  return card(row('<b>'+k.name+'</b>',payment(pay))+hint(k.note)+
    '<div class="grid">'+btn('road:0','Safe',7,risk?'':'on')+btn('road:1','Fast · risk',2,risk?'on':'')+'</div>'+
    '<b>'+legs+' legs · '+Math.ceil(legs*seconds)+'s</b> · '+(short?'Ranger shortcut':'A Ranger saves a leg')+
    (risk?'<div class="trRoute"><b class="gold">'+roadStories[d.job][0]+' · '+raw+'/'+threshold+'</b>'+
     hint(roadStories[d.job][2]+' +3. Crew +1 each, +1 at levels 8 and 16. Lunch +2.'+(extra?' Crossing hazard +'+extra+'.':'')+' Unused food returns.')+
     plus('draft:pack','Pack lunches',d.pack,1,Math.min(S.lunch,5))+
     '<div class="grid">'+policies.map((v,n)=>btn('policy:'+n,v,-1,n===d.policy?'on':'')).join('')+'</div></div>':'')+
    hint(preview)+'<p>'+people.map(h=>h.name).join(', ')+' ('+people.length+'/'+k.n+')</p>'+
    btn('dispatch','Send once'+(k.shells?' · 5 shells':'')+(risk&&d.pack?' · '+d.pack+' lunch'+(d.pack===1?'':'es'):''),11,'primary wide',!valid&&(people.length!==k.n?'Choose exactly '+k.n+' heroes.':!people.every(free)?'Choose heroes who are home.':S.shells<(k.shells||0)?'Need 5 shells.':risk&&S.lunch<d.pack?'Pack fewer lunches.':'Reach Hillpost first.')))+
    row(S.heroes.filter(free).length+' available',btn('free',d.available?'Show all':'Free only'))+
    '<div class="grid">'+S.heroes.filter(h=>!d.available||free(h)||d.crew.includes(h.id)).map(h=>
    btn('crew:'+h.id,face(h.face,30)+'<span class="grow">'+h.name+'<br><small>'+(h.away||h.job)+'</small></span>',-1,d.crew.includes(h.id)?'on trOffer':'trOffer',!free(h)&&!d.crew.includes(h.id)&&unavailable(h))).join('')+'</div>'+
    b('go:A:guild','Recruit more',2,'wide')
 }
 function dispatch(){
  const t=state(),d=t.draft,{k,people,legs,valid,raw,threshold,seconds,pay,need}=quoteJob(d);
  if(!valid){toast('Check the crew and cargo.');return}
  const pack=d.risk?d.pack:0;
  S.shells-=k.shells||0;S.lunch-=pack;
  t.jobs.push({id:++t.serial,job:d.job,crew:d.crew.slice(),names:people.map(h=>h.name).join(', '),elapsed:0,legs,
   risk:d.risk,policy:d.policy,pack,sent:pack,raw,threshold,need,seconds,pay,roll:Math.random()*100});
  people.forEach(h=>h.away='Delivery');d.crew=[];sound('tap');back()
 }
 const chance=j=>j.need===0?100:Math.min(90,Math.ceil(j.raw/j.threshold*82));
 function solveRoad(j,code){
  if(!j?.waiting||code===1&&j.need>j.pack)return;
  j.waiting=false;
  if(code===3&&j.need&&!specialist(j)){
   if(j.pack)j.pack--;
   else code=2
  }
  if(code===2){
   j.delay=20;
   for(const k of ['gold','wood','ore'])j.pay[k]=Math.floor(j.pay[k]/2);
   j.outcome='Detour · +20s, half pay.'
  }else if(code===3&&j.need&&j.roll>=chance(j)){
   j.pay={gold:0,wood:0,ore:0};j.failed=true;
   j.outcome='Push failed. Crew safe, no pay.'
  }else{
   if(code===1)j.pack-=j.need;
   j.cleared=true;
   j.outcome=roadStories[j.job][0]+' cleared · '+(code===3&&j.need?'pushed through':j.sent-j.pack+' lunches used')+'.'
  }
 }
 function advanceJob(j,dt){
  if(j.waiting)return false;
  j.elapsed+=dt;
  let changed=false;
  if(j.risk&&!j.turn&&!j.outcome&&j.elapsed>=span(j)/2){
   j.waiting=true;changed=true;
   if(!j.policy){
    j.elapsed=span(j)/2;
    report('Decision on the road',j.names+' · '+roadStories[j.job][0]+'. The crew will wait.','T:jobs');
    return true
   }
   solveRoad(j,j.policy===1&&j.need>j.pack?2:j.policy)
  }
  if(duration(j)>0)return changed;
  returnJob(j);return true
 }
 function returnJob(j){
  const t=state(),k=contracts[j.job];
  j.crew.forEach(id=>{if(hero(id)?.away==='Delivery')hero(id).away=''});
  t.jobs.splice(t.jobs.indexOf(j),1);
  S.lunch+=j.pack||0;
  let text=j.names+' · '+(j.risk?policies[j.policy]+' · '+(j.outcome||'')+' ':'');
  if(j.turn||j.failed){S.shells+=k.shells||0;if(j.turn)text+='Recalled. Cargo returned.';t.road.streak=0}
  else{
   const pay=j.pay||k;
   S.gold+=pay.gold;S.wood+=pay.wood||0;S.ore+=pay.ore||0;
   text+=payment(pay)+'.';prof('trade',j.delay?6:12);
   if(!j.job&&!S.flags.bracket){S.flags.bracket=true;text+=' The ferryman fits a new brass bracket for the bell.'}
   if(j.cleared){
    t.road.solved|=1<<j.job;
    earned('event',roadStories[j.job][0]);
    if(t.road.solved===31)earned('contracts','Five roads cleared')
   }
   if(j.delay)t.road.streak=0;
   else{
    if(j.job===4)earned('mail',j.names);
    if(++t.road.streak>=5)earned('clean',t.road.streak+' clean deliveries')
   }
  }
  if(j.sent)text+=' Returned '+j.pack+' lunches.';
  t.receipts[j.job]={job:j.job,crew:j.crew,text,total:1+(t.receipts[j.job]?.total||0),risk:!!j.risk,pack:j.sent||0,policy:j.policy||0};
  report(k.name+' · Home',text,'T:jobs')
 }
 function bridgeView(){
  const done=hillRoad();
  return card(portrait(7,'Bridge foreman',done?'“The mail coach just came through! What a funny sack.”':'“The flood took the bridge. Can you supply 32 wood and pay my crew?”')+
   hint('A permanent road brings Hillpost customers and reduces wood freight from 30g to 20g per 10 wood.')+
   (done?b('go:hill','Visit Hillpost',1,'wide primary'):!S.flags.bell?b('go:A:route:0','Recover the ferry bell',2,'wide'):btn('cross','Build · 32 wood + 90g',12,'primary wide',(S.wood<32||S.gold<90)&&shortfall({wood:32,gold:90}))))+
   card(row('Wood · '+S.wood,ico(18))+btn('lumber','Buy ten · '+(done?20:30)+'g',19,'wide',S.gold<(done?20:30)&&shortfall({gold:done?20:30}))+btn('job:2','Escort a mill cart',11,'wide'))
 }
 // The postmistress's racing book. Points are measured in shell lengths.
 const courses=['Post garden','Dew terrace','Tile roofs','Ribbon relay','Minnow Cup'];
 const traits=['grip','light','stamina'];
 const markings=['Spiral','Stripe','Speckle','Ripple'];
 const talents=['Climber','Surefoot','Skipper','Drifter','Darter'];
 const powers=['+2 uphill','+2 on curves','+3 at gates','+3 in crosswinds','+2 sprinting'];
 const seasonGround=[0,2,1,-1];
 const climate=q=>q===3?'Brisk air · recover +1 energy':surfaces[seasonGround[q]]+' +2 this season';
 const paces=['Rest','Cruise','Sprint'];
 const locals=[{id:-1,name:'Sage',grip:5,light:1,stamina:4,surface:0,pattern:1,trait:1,generation:1},
  {id:-2,name:'Tulip',grip:1,light:5,stamina:4,surface:1,pattern:2,trait:4,generation:1}];
 // Seasonal visitors bring traits that the two regular rivals cannot pass on.
 const visitors=[['Puddle',3,2,4,0,2],['Breeze',2,4,3,2,3],['Chestnut',4,1,4,1,2],['Flurry',3,3,5,0,3]]
  .map(([name,grip,light,stamina,surface,trait],i)=>({name,grip,light,stamina,surface,trait,id:-3-i,generation:1,pattern:3}));
 const partners=()=>[...locals,...state().snails,visitors[season()]];
 const names=locals.map(s=>s.name);
 const totalWins=()=>state().wins.reduce((n,v)=>n+v,0);
 function available(i){
  const t=state();
  return [true,t.starts>=1,t.starts>=3,t.snails.length>=3&&t.starts>=5,t.coach&&has('track')&&t.wins[3]>0&&t.snails.length>=3][i]
 }
 const surfaces=['Dew','Gravel','Grass'];
 const namesOf=r=>r.team.map(s=>s.name).join(' / ');
 const runner=(r,z=r.bend)=>r.team[Math.min(r.team.length-1,Math.floor(z*r.team.length/r.steps))];
 const capacity=s=>s.stamina+2;
 const energyCost=(r,n)=>[r.season===3?-3:-2,1,3][n];
 const gain=(type,pace)=>pace===0?-3:pace===1?0:type==='Climb'?7:type==='Gate'?2:5;
 const camp=r=>Math.min(2,Math.floor((r.starts||0)/9));
 const lastBend=r=>r.bend===r.steps-1;
 function makeRace(i,champion=false){
  const t=state(),steps=[5,6,7,9,10][i];
  const team=[...t.snails.slice(t.starter),...t.snails.slice(0,t.starter)].slice(0,i>=3?3:1).map(s=>({...s}));
  if(!champion&&perk('race'))for(const s of team)s.stamina++;
  const plot=S.plots?.findIndex(p=>p?.key==='track')??-1;
  return {course:i,bend:0,steps,score:[0,0,0],color:team[0].id,team,slice:1,eat:false,
    season:season(),pace:1,energy:capacity(team[0]),starts:t.starts,
    offset:i===4?Math.max(plot,0)+(S.plots?.[plot]?.dir||0):0,
    sprayers:t.sprays.slice(),note:'★ Inside lane +2. The slice adds 5 once.'}
 }
 function bendInfo(r,z=r.bend){
  const i=r.course,home=i===4,final=z===r.steps-1;
  const inside=(z+i+(z>>1)+r.offset+(r.season||0))%3;
  const type=final?'Climb':(z===2||z===5)?'Gate':(i>=2&&z%3===1)?'Crosswind':z%4===3?'Climb':'Curve';
  const lanes=[0,1,2].map(n=>home&&r.sprayers.includes(n)?0:(n+z*2+i+r.offset*2+(r.season||0))%3);
  const rivals=[lanes.indexOf(0),z%2?1:inside];
  if(rivals[0]<0)rivals[0]=2;
  const berry=r.energy!==undefined&&z%3===1&&!final&&runner(r,z).id===runner(r,z+1).id?(inside+2)%3:-1;
  return {inside,lanes,type,rivals,berry}
 }
 function advance(r,lane,who=0){
  const {type,lanes,inside,rivals}=bendInfo(r);
  const old=r.energy===undefined;
  const s=!who?runner(r):old?{grip:who===1?4:2,light:who===2?4:1}:locals[who-1];
  const surface=lanes[lane],traction=surface===0?4+s.grip*2:surface===1?8+Math.floor(s.grip/2):9;
  const incline=type==='Climb'?s.light*(lastBend(r)?2:1):type==='Crosswind'?3-s.light:0;
  const jam=type==='Gate'&&!who&&!r.eat&&rivals.includes(lane)?5:0;
  const base=traction+incline+(lane===inside?2:0)+(who?0:r.eat?5:0)-jam;
  // Preserve the rules for races already in flight on older saves.
  if(old)return base+(who?Math.floor(r.course*0.65)-1:0);
  const terrain=(s.surface===surface?2:0)+(surface===seasonGround[r.season]?2:0);
  if(who){
   // Sage practices wet curves, Tulip specializes in hill sprints.
   const drills=(who===1&&type==='Curve'||who===2&&type==='Climb')?2+camp(r):0;
   return base+terrain+drills+(who===1?[-7,-4,-2,0,0]:[-2,0,2,5,6])[r.course]
  }
  const talent=[type==='Climb'?2:0,type==='Curve'?2:0,type==='Gate'?3:0,type==='Crosswind'?3:0,r.pace===2?2:0][s.trait];
  return Math.max(1,base+terrain+talent+gain(type,r.pace))
 }
 function nextEnergy(r,lane,berry){
  const s=runner(r),next=runner(r,r.bend+1);
  if(s.id!==next.id)return capacity(next);
  return Math.min(capacity(s),r.energy-energyCost(r,r.pace)+(berry===lane?2:0))
 }
 // Publish a score to beat before the first move. Match this team's inherited
 // traits on this course, but always benchmark at full training. A runner can
 // reach the next bend in only eight energy states, with or without the slice.
 function championMark(r){
  const full={...r,team:r.team.map(s=>({...s,grip:5,light:5,stamina:5}))};
  const cache=[];
  function plan(bend,energy,slice){
   if(bend===r.steps)return 0;
   const key=16*bend+2*energy+slice;
   if(cache[key]!==undefined)return cache[key];
   const turn={...full,bend,energy},berry=bendInfo(turn).berry;
   let best=0;
   for(let pace=0;pace<=2;pace++){
    if(energyCost(turn,pace)>energy)continue;
    turn.pace=pace;
    for(let eat=0;eat<=slice;eat++){
     turn.eat=eat;
     for(let lane=0;lane<3;lane++){
      const score=advance(turn,lane)+plan(bend+1,nextEnergy(turn,lane,berry),slice-eat);
      best=Math.max(best,score)
     }
    }
   }
   return cache[key]=best
  }
  return plan(0,capacity(runner(full)),1)-[1,2,3,1,5][r.course]
 }
 // Scale each rival's usual splits to finish on a fixed published score.
 function championRace(i){
  const r=makeRace(i,true),target=championMark(r);
  const splits=[1,2].map(who=>{
   let sum=0;
   return Array.from({length:r.steps},(_,bend)=>{
    const at={...r,bend},lane=bendInfo(at).rivals[who-1];
    return sum+=advance(at,lane,who)
   })
  });
  const leader=splits[0].at(-1)>=splits[1].at(-1)?0:1;
  r.champion={target,splits:splits.map((a,n)=>a.map(v=>Math.round(v*(target-(n===leader?0:4))/a.at(-1))))};
  return r
 }
 function raceTurn(lane){
  const t=state(),r=t.race;if(!r||r.bend>=r.steps||lane<0||lane>2)return;
  const {type,lanes,berry,rivals}=bendInfo(r),pts=advance(r,lane);
  moving=r.score.map((_,i)=>position(r,i));
  r.score[0]+=pts;
  for(let n=0;n<2;n++)r.score[n+1]=r.champion?r.champion.splits[n][r.bend]:r.score[n+1]+advance(r,rivals[n],n+1);
  r.note=runner(r).name+' · '+surfaces[lanes[lane]]+' '+type.toLowerCase()+' +'+pts+'!'+(berry===lane?' Berry +2 energy.':'');
  if(r.energy!==undefined){
   r.energy=nextEnergy(r,lane,berry);
   r.pace=r.energy?1:0
  }
  r.bend++;if(r.eat){r.eat=false;r.slice=0}
  if(r.bend<r.steps){r.color=runner(r).id;cue('step');return}
  const place=1+r.score.filter(n=>n>r.score[0]).length,i=r.course;
  r.place=place;t.starts++;prof('race',8+(place===1?(r.champion?16:8):0));
  if(r.champion){
   r.medals=[0,5,2,1][place];t.medals+=r.medals;
   if(place===1)t.club.champions[r.season]|=1<<i;
   cue(place===1?'win':'coin');return
  }
  r.reward=[0,18,10,6][place]*(i+1);S.gold+=r.reward;
  if(place===1)t.wins[i]++;
  r.medals=4-place;
  if(r.season!==undefined){
   const c=t.club,q=r.season;
   if(place===1&&!(c.titles[q]&1<<i)){
    c.titles[q]|=1<<i;r.medals+=2;r.ribbon=true
   }
   c.seasonBest[q]=Math.max(c.seasonBest[q],r.score[0])
  }
  t.medals+=r.medals;
  t.best[i]=Math.max(t.best[i],r.score[0]);cue(place===1?'win':'coin')
 }
 function bendText(type){
  return {Climb:'Light shells fly uphill.',Crosswind:'Heavy shells hold the roof.',Gate:'Crowded lanes cost 5 unless boosted.',Curve:'Dew favors grip. Gravel is safe.'}[type]
 }
 function trackView(r){
  const done=r.place,s=runner(r);
  let html=arena(r)+'<div class="row trScore"><b>You '+r.score[0]+'</b><b>Sage '+r.score[1]+'</b><b>Tulip '+r.score[2]+'</b></div>';
  if(done&&r.champion)return html+card(portrait(12,done===1?'★ '+seasons[r.season]+' Champion!':'Target · '+r.champion.target,
    namesOf(r)+' earned '+r.medals+' medal'+(r.medals===1?'':'s')+(done===1?' and a Champion ribbon.':'.'))+
    btn('finish','Back to the races',4,'primary wide'));
  if(done)return html+card(portrait(12,['','First place!','Silver medal','Bronze medal'][done],namesOf(r)+' earned '+fmt(r.reward)+' and '+(r.medals||4-done)+' medals.'+(r.ribbon?' New '+seasons[r.season]+' ribbon! +2 included.':''))+
    hint('Personal best · '+state().best[r.course]+' lengths')+
    (state().starts===1?hint('Seven can now carry Nell’s letters. Beat a keeper on the Bell Roads and pack a lunch for the trip.'):'')+btn('finish','Back to the races',4,'primary wide'))+
    (state().starts===1&&typeof World!=='undefined'?World.woodLetter():'');
  const {type,rivals,inside,lanes,berry}=bendInfo(r);
  const paced=r.energy!==undefined,next=!lastBend(r)&&bendInfo(r,r.bend+1);
  const first=!state().starts;
  return html+'<div class="trBoard">'+(first?hint(['Tap a lane to move. Look for the most distance.','Sprint costs energy. Take the berry for +2.','Use Slice once for 5 extra lengths.'][r.bend]||bendText(type)):'')+row('<b>'+type+' · '+(r.bend+1)+' / '+r.steps+'</b>',btn('slice',r.slice?r.eat?'Boost ready':'Slice +5':'Used',-1,r.eat?'on':'',!r.slice&&'The boost is spent for this race.'))+
    (paced?'<div class="trEnergy">'+row('<b>'+s.name+' · '+r.energy+'/'+capacity(s)+'</b>','<small>'+surfaces[s.surface]+' · '+talents[s.trait]+'</small>')+
      '<div class="grid trThree">'+paces.map((p,n)=>btn('pace:'+n,p+' '+(n?'−':'+')+Math.abs(energyCost(r,n)),-1,n===r.pace?'on':'',energyCost(r,n)>r.energy&&'Not enough energy. Pick an easier pace.')).join('')+'</div></div>':'')+
    '<div class="grid trThree">'+lanes.map((x,n)=>btn('lane:'+n,
    '<span>'+(inside===n?'★ ':'')+surfaces[x]+'<br><b>+'+advance(r,n)+'</b><br><small>'+(berry===n?'Berry +2':rivals.map((a,j)=>a===n?names[j]:'').filter(Boolean).join(' '))+'</small></span>',-1,'trLane trLane'+x)).join('')+'</div>'+
    (first?'':row('<small>'+(next?'Next · '+next.type+' / '+runner(r,r.bend+1).name:'Final climb · double light')+'</small>',btn('scout','Scout')))+
    '<p>'+r.note+'</p>'+(first?'':hint(berry!==-1?'Take the berry lane for 2 extra energy.':bendText(type)))+'</div>'
 }
 // Training and incubation are prepaid. Their clocks can advance together.
 const byId=id=>state().snails.find(s=>s.id===id);
 const coat=s=>s.id<0?['#36d6c4','#ec739a','#8cacef','#8cd27e','#ea9059','#e0f4ff'][-1-s.id]:colors[s.id%colors.length];
 const icon=s=>'<svg width="43" height="32" viewBox="0 0 21 16" shape-rendering="crispEdges">'+snail(coat(s),s.pattern)+'</svg>';
 const stats=s=>'Grip '+s.grip+' · Light '+s.light+' · Stamina '+s.stamina;
 const dna=s=>surfaces[s.surface]+' · '+markings[s.pattern]+' · '+talents[s.trait];
 const leadSnail=()=>state().snails[state().starter];
 const drills=(id,key)=>state().club.school.filter(d=>d.id===id&&(!key||d.stat===key)).length;
 const remaining=(key,sec)=>'<b data-tr-stable="'+key+'">'+Math.ceil(sec)+'s</b>';
 function stableView(){
  const t=state(),s=leadSnail(),c=t.club;
  return card(row(icon(s)+'<b>'+s.name+'</b>',t.medals+' medals')+hint(stats(s))+
   hint(dna(s)+' · '+powers[s.trait])+'')+
   card('<b>Train '+s.name+'</b>'+hint('Grip helps on dew. Light shells climb but catch crosswinds. Stamina gives more energy. Each drill costs 2 medals for +1, up to 5.')+
   '<div class="grid trThree">'+traits.map(k=>btn('train:'+k,k[0].toUpperCase()+k.slice(1)+' +1',-1,'',(s[k]+drills(s.id,k)>=5||t.medals<2||c.school.length>=4)&&(c.school.length>=4?'Wait for a drill to finish.':s[k]+drills(s.id,k)>=5?'Training limit reached. Choose another stat.':'Win two medals to start a drill.'))).join('')+'</div>'+
   (c.school.length?c.school.map(({id,stat,left},i)=>row((i+1)+'. '+byId(id).name+' · '+stat,(i?left+'s':remaining('drill',left))+btn('untrain:'+i,'Refund',-1))).join(''):hint('Queue four 20s drills. Your team can still race.')))+
   card('<b>Your team · '+t.snails.length+'/8</b>'+hint('Choose a lead. The next two in line join relays.')+
   t.snails.map((a,i)=>btn('lead:'+i,icon(a)+'<span class="grow"><b>'+a.name+'</b> · '+dna(a)+'<br><small>'+stats(a)+'</small></span>',-1,'wide trOffer '+(i===t.starter?'on':''))).join(''))
 }
 const mean=(s,p,k)=>Math.round((s[k]+p[k])/2);
 function nursery(){
  const t=state(),s=leadSnail(),c=t.club;
  if(c.egg)return card(row(icon(c.egg.child)+'<b>Hatching</b>',remaining('egg',c.egg.left))+
   hint(c.egg.child.parents.map(x=>x.name).join(' × ')+' · Generation '+c.egg.child.generation)+
   hint('The new hatchling will join your team even if you close the game.')+b('back','Stable',4,'wide'));
  const full=t.snails.length>=8;
  return card(row(icon(s)+'<b>'+s.name+'</b>',t.medals+' medals')+hint(dna(s)+' · '+powers[s.trait])+
   hint('Each hatchling takes the average of both parents’ stats. It inherits one surface, shell pattern and talent, each from a parent. Incubation takes 30s.'))+
   (full?card('<b>The stable is full</b>'+hint('Pick a reserve to retire in the family tree.')+link('family','Family tree',11,'wide')):'')+
   partners().map((p,i)=>s.id===p.id?'':card(row(icon(p)+'<b>'+p.name+(p.id< -2?' · '+seasons[season()]:'')+'</b>',btn('breed:'+i,'Pair · 1 medal',4,'',(!t.medals||full)&&(full?'Stable full. Retire a snail to make room.':'Earn a medal in a race first.')))+
    hint(dna(p)+' · '+powers[p.trait])+
    '<small>Child · '+stats(Object.fromEntries(traits.map(k=>[k,mean(s,p,k)])))+'</small>')).join('')
 }
 function breed(index){
  const t=state(),s=leadSnail(),c=t.club,p=partners()[index];
  if(!p||p.id===s.id||t.snails.length>=8||!t.medals||c.egg)return;
  const child=hatch(++t.bred,mean(s,p,'grip'),mean(s,p,'light'));
  child.stamina=mean(s,p,'stamina');
  for(const k of ['trait','surface','pattern'])child[k]=(Math.random()<.5?s:p)[k];
  child.parents=[s,p].map(({id,name})=>({id,name}));
  child.generation=1+Math.max(s.generation,p.generation);
  t.medals--;c.egg={child,left:30}
 }
 function family(){
  const t=state(),c=t.club;
  return card('<b>The garden register</b>'+hint('Retired racers keep their place in the family tree. They cannot return to the active team.'))+
   [...t.snails,...c.lineage.slice().reverse()].map(s=>card(row(icon(s)+'<b>'+s.name+' · Gen '+s.generation+'</b>',
    !byId(s.id)?'Retired':s.id===leadSnail().id?'Lead':btn('retire:'+s.id,'Retire',-1,'',!!drills(s.id)&&'Wait for training to finish.'))+
    hint(s.parents.length?s.parents.map(p=>p.name).join(' × '):'Founder')+'<small>'+dna(s)+'</small>')).join('')
 }
 function progressClub(dt){
  const t=state(),c=t.club;
  let changed=false;
  if(c.egg&&(c.egg.left-=dt)<=0){
   const s=c.egg.child;
   c.egg=null;t.snails.push(s);changed=true;
   notice('Egg hatched',s.name+' · '+dna(s)+'. Generation '+s.generation+' joined your team.','stable')
  }
  while(c.school.length&&dt>0){
   const d=c.school[0],s=byId(d.id);
   d.left-=dt;
   if(d.left>0)break;
   dt=-d.left;c.school.shift();changed=true;
   if(s){s[d.stat]=Math.min(5,s[d.stat]+1);notice('Drill complete',s.name+' · '+d.stat+' reached '+s[d.stat]+'.','stable')}
  }
  return changed
 }
 function league(){
  const t=state();
  if(!S.flags.hill)return b('go:map','Visit Hillpost',1);
  if(!S.flags.race)return card(portrait(12,'Postmistress','“Your letter arrived just before you did.”')+
   hint('Tiny holes dot every mailbag. Something inside is crunching a cucumber.')+
   btn('reveal','Look inside the bag',11,'primary wide'));
  if(t.race)return trackView(t.race);
  if(!t.starts)return '<svg viewBox="0 0 42 19" class="post-snail" shape-rendering="crispEdges" aria-label="Seven carries the mail"><g transform="translate(10 3)">'+snail('#ff844e',0)+
   '<path fill="#fff0bf" stroke="#352641" d="M0 0h10v6H0zM0 0l5 3 5-3"/></g></svg>'+
   card(portrait(12,'Postmistress','“Number Seven delivered your letter. It says the path to Briar Wood has moved again. Think you can outrun Sage and Tulip in five bends?”')+
    hint('Choose a pace, then tap a lane. A bigger + number moves Seven farther. Berries refill energy.')+
    btn('run:0','Race Seven · '+courses[0],4,'wide primary'));
  const newest=courses.findIndex((_,i)=>available(i)&&!t.wins[i]);
  return card(row('Starts '+t.starts+' · Wins '+totalWins(),'<b class="gold">'+t.medals+' medals</b>')+
     hint(seasons[season()]+' · '+climate(season())+'. Win each course this season for a ribbon and 2 extra medals.')+
     (totalWins()?hint('Champion rivals match your team’s traits at full training. Tie or beat the posted score for ★ and 5 medals.'):'')+
     courses.map((name,i)=>'<div class="row">'+btn('run:'+i,'<span class="grow">'+name+(t.club.titles[season()]&1<<i?' ◆':'')+'<br><small>'+(available(i)?(i>=3?'Relay · ':'')+t.wins[i]+(t.wins[i]===1?' win':' wins')+' · best '+t.best[i]:['','Race once','Race three times','Five starts & three snails','Coach, track, relay win & three snails'][i])+'</small></span>',available(i)?4:13,'grow trOffer'+(i===newest?' primary':''),!available(i)&&['','Race once.','Start three races.','Start five races and keep three snails.','Hire a coach, build a track and win a relay with three snails.'][i])+
      (t.wins[i]&&available(i)?btn('champion:'+i,'<span>Champion<br><small>'+(t.club.champions[season()]&1<<i?'★ ':'')+championMark(makeRace(i))+' lengths</small></span>'):'')+'</div>').join(''))+
     card(row('<b>Season ribbons</b>',t.club.titles.reduce((n,m)=>n+m.toString(2).replace(/0/g,'').length,0)+' / 20')+
      seasons.map((name,q)=>row(name+' · best '+t.club.seasonBest[q],'<b class="gold">'+courses.map((_,i)=>t.club.titles[q]&1<<i?'◆':'◇').join(' ')+'</b>')).join(''))+
     (totalWins()?card('<b>Champion ribbons</b>'+seasons.map((name,q)=>row(name,'<b class="gold">'+courses.map((_,i)=>t.club.champions[q]&1<<i?'★':'☆').join(' ')+'</b>')).join('')):'')+
     card(t.coach?has('track')?'<b>Port Minnow · Home lanes</b>'+hint('Move or rotate your track to change the bends. Equip two dew sprayers. Sage always seeks dew first.')+'<div class="grid trThree">'+[0,1,2].map(i=>btn('spray:'+i,'Lane '+(i+1),-1,t.sprays.includes(i)?'on':'')).join('')+'</div>':b('go:build','Build a home track',12,'wide'):
      btn('coach','Hire coach · 3 medals',4,'wide',t.medals<3&&'Win three medals to hire a coach.'))
 }
 function blueprint(){
  const g=guild();
  if(!g?.artifacts?.length)return -1;
  for(let k=0;k<g.artifacts.length;k++){
   const id=(S.day+k)%g.artifacts.length;
   if(!g.blueprintKnown(id))return id
  }
  return -1
 }
 function openSale(){
  const id=blueprint();
  const e={day:S.day,tells:[0,1,2,3].map(()=>1+Math.floor(Math.random()*2)),prices:[26,18,22],bids:[6,2,6].map(base=>base+4*Math.floor(Math.random()*3))};
  if(id!==-1){e.blueprint=id;e.prices.push(110);e.bids.push(46+Math.floor(Math.random()*10)*4)}
  return e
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
    offer.prices.map((price,i)=>{
     const plan=i===3?guild()?.artifacts?.[offer.blueprint]:null;
     const [,label,,icon]=lots[i]||['plan',(plan?.name||'Workshop')+' plan',1,12];
     const margin=price-offer.bids[i],step=i===3?8:4,signal=step*(offer.tells?.[i]||1);
     if(!price)return card(row(ico(icon)+' '+label,'Sold to a rival'));
     if(plan&&guild().blueprintKnown(offer.blueprint))return card(row(label,'Already learned'));
     return card(row(ico(icon)+' <b>'+label+'</b>',money(price))+
      (plan?hint(plan.effect):'')+
      hint(margin<=signal?'A rival raises a hand. Are they bluffing?':margin<=signal+step?'A rival reaches for a coin purse.':'The crowd is quiet.')+
      '<div class="grid">'+btn('bid:'+i,'Buy · '+fmt(price),-1,'primary',price>S.gold&&shortfall({gold:price}))+btn('wait:'+i,i===3?'Ask −8g':'Ask −4g')+'</div>')
    }).join('')+btn('leave','Leave without buying',-1,'wide')
 }
 function settleBid(note){
  const t=state();
  t.bidResult=note;t.auction=t.offer.day;t.offer=null;
  report('Lantern sale',note,'T:auction')
 }
 let lastAvailability='';
 function availability(){
  if(page==='T:draft')return S.lunch+'|'+S.shells+'|'+tide()+'|'+S.heroes.map(h=>h.away).join('|');
  if(page==='T:bridge')return [S.wood,S.gold,S.flags.bell].join('|');
  if(page==='T:demand')return [S.day,S.gold,S.fish,S.rare,S.lunch].join('|');
  if(page==='T:auction')return [S.day,S.gold].join('|');
  if(page==='T:nursery'||page==='T:race'&&!state().race)return season();
  if(page==='T:stall'||page==='T:clerk')return [S.gold,S.fish,S.day,S.weather,tide()].join('|');
  return ''
 }
 function view(){
  lastAvailability=availability();
  const t=state(),route=page.split(':')[1];
  const defs={
   demand:['Caravan',11,demandView],shop:['Fish market',8,shopView],split:['Divide the catch',9,splitView],
   stall:['Market stall',8,stallView],clerk:['Standing orders',11,clerkView],
   jobs:['Job board',11,jobView],draft:['Assign crew',11,draftView],bridge:['Stone bridge',18,bridgeView],
   auction:['Night auction',23,auctionView],stable:['Stable',4,stableView],nursery:['Nursery',4,nursery],family:['Family tree',11,family],
   race:[!S.flags.race?'Hillpost mail':t.race?t.race.champion?'Champion · '+t.race.champion.target+' lengths':courses[t.race.course]:'Garden league',S.flags.race?4:11,league]
  };
  const [name,icon,paint]=defs[route]||defs.shop;
  return panel(name,'<div class="trPane">'+paint()+'</div>',icon)
 }
 function pendings(){
  const t=state();
  return [t.race&&!t.race.place?'T:race':'',t.till||t.prep?'T:stall':'',t.offer?'T:auction':'',t.jobs.some(j=>j.waiting)?'T:jobs':''].filter(Boolean)
 }
 const pending=()=>pendings()[0]||'';
 function act(cmd){
  const [,key,a,j,x]=cmd.split(':'),i=Number(a),t=state(),d=t.draft,s=t.till,r=t.race;
  const lead=t.snails[t.starter];
  switch(key){
   case 'adj':{
    const counts={draft:{pack:5},split:{shop:40,smoke:999,lunch:999,dock:99999},orders:{buy:60,price:9,reserve:999},till:{price:12}};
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
   case 'batch':if(t.saved&&!t.standing)return sell(t.saved);break;
   case 'split':return sell(t.split);
   case 'buy':if(!s&&!t.clerk&&[1,10].includes(i)&&i<=supply(t)&&S.gold>=3*i){S.gold-=3*i;t.prep+=i;sound('coin')}break;
   case 'refund':S.gold+=3*(t.prep||0);t.prep=0;break;
   case 'open':{
    if(s||t.clerk||!S.fish&&!t.prep&&!t.ice)break;
    const own=Math.min(S.fish,Math.max(0,20-t.prep));
    const people=groups();
    t.landingSold=fromBoats(t)+t.prep;t.landingDay=S.day;
    t.till={people,visits:clients(people),rate:sellerRate(),weather:S.weather,season:season(),region:region()?.name,served:0,fillets:0,stock:own+t.prep,gross:t.ice*6,price:people[0][2],i:0,window:'Nets',log:[],cost:3*t.prep};
    buyerIn=true;S.gold+=t.ice*6;S.fish-=own;t.prep=t.ice=0;if(typeof page!=='undefined'&&page==='T:shop')return go('T:stall');break
   }
   case 'addStock':if(s){s.stock+=S.fish;S.fish=0}break;
   case 'window':if(s)s.window=a;break;
   case 'vendor':{
    const m=freshOffers(),[key,q,p]=m.goods,cost=Math.max(5,p-Math.floor(m.rep/4));
    if(!m.dealt&&S.gold>=cost){S.gold-=cost;S[key]+=q;m.dealt=true;sound('coin')}
    break
   }
   case 'bulk':{
    const m=freshOffers(),order=m.orders[i];
    if(order&&!order.done&&S[order.key]>=order.q){
     S[order.key]-=order.q;S.gold+=priceFor(order.g,sellerRate());order.done=true;m.rep++;prof('trade',Math.max(1,Math.floor(order.g/4)));cue('coin')
    }
    break
   }
   case 'fillet':if(s&&s.i<3&&S.gold>=4&&has('market')&&s.stock-(s.fillets||0)>=4){
    s.fillets=(s.fillets||0)+4;s.cost+=4;S.gold-=4
   }break;
   case 'pass':if(s?.people[s.i]){s.log.push(s.people[s.i][0]+' skipped');advanceCustomer(s)}break;
   case 'counter':case 'deal':deal(s,key==='counter');break;
   case 'ice':case 'rent':case 'shut':closeStore(key);break;
   case 'hire':if(!s&&!t.clerk&&has('market')&&t.orders.buy<=S.gold){
    S.gold-=t.orders.buy;
    t.clerk={...t.orders,rate:sellerRate(),balance:t.orders.buy,gross:0,duration:45,i:0,log:[],elapsed:0,summary:summary(t.orders)}
   }break;
   case 'stop':stopClerk('Stopped');break;
   case 'job':case 'repeat':{
    const rec=key==='repeat'&&t.receipts[i];
    Object.assign(d,{job:i,crew:rec?rec.crew.slice():[],risk:!!rec?.risk,pack:rec?.pack||0,policy:rec?.policy||0});
    return go('T:draft')
   }
   case 'road':d.risk=!!i;break;
   case 'policy':d.policy=i;break;
   case 'solve':solveRoad(jobById(i),+j);break;
   case 'free':d.available=!d.available;break;
   case 'crew':if(d.crew.includes(i))d.crew.splice(d.crew.indexOf(i),1);
    else if(free(hero(i))&&d.crew.length<contracts[d.job].n)d.crew.push(i);
    else toast('Remove an escort first.');break;
   case 'dispatch':return dispatch();
   case 'recall':{
    const current=t.jobs.find(z=>z.id===i);
    if(current&&!current.turn){current.turn=true;current.waiting=false;current.turnAt=Math.min(current.legs,Math.floor(current.elapsed/(current.seconds||15))+1)}break
   }
   case 'cross':if(!hillRoad()&&S.flags.bell&&S.wood>=32&&S.gold>=90){S.wood-=32;S.gold-=90;cross('trade');return go('hill')}break;
   case 'lumber':{
    const fee=hillRoad()?20:30;if(S.gold>=fee){S.gold-=fee;S.wood+=10}break
   }
   case 'auction':if(S.flags.auction&&!t.offer&&t.auction!==S.day){
    t.offer=openSale()
   }break;
   case 'wait':if(t.offer?.prices[i]){
    t.offer.prices[i]-=i===3?8:4;
    if(t.offer.prices[i]<=t.offer.bids[i]){
     t.offer.prices[i]=0;toast('A rival got there first.');
     if(!t.offer.prices.some(Boolean))settleBid('All lots went to other bidders.')
    }
   }break;
   case 'bid':if(t.offer?.prices[i]&&S.gold>=t.offer.prices[i]){
    const price=t.offer.prices[i],id=t.offer.blueprint;
    let label;
    if(i===3){
     if(!guild()?.artifacts?.[id]||guild().blueprintKnown(id))break;
     guild().blueprint(id);label=guild().artifacts[id].name+' plan'
    }else{
     const [k,title,q]=lots[i];label=title;S[k]+=q
    }
    S.gold-=price;
    if(price-t.offer.bids[i]<=(i===3?8:4))earned('auction',label+' · '+fmt(price));
    settleBid('Won '+label+' for '+fmt(price)+'.');sound('coin')
   }break;
   case 'leave':if(t.offer)settleBid('No bids made.');break;
   case 'reveal':if(S.flags.hill&&!S.flags.race){
    S.flags.race=true;report('Secret league','Pick a lane at each bend. A star marks the fast inside turn.','T:race',true);sound('win')
   }break;
   case 'champion':if(S.flags.race&&available(i)&&t.wins[i]&&!r)t.race=championRace(i);break;
   case 'run':if(S.flags.race&&available(i)&&!r)t.race=makeRace(i);break;
   case 'lane':raceTurn(i);break;
   case 'pace':if(r&&!r.place&&i>=0&&i<=2&&r.energy>=energyCost(r,i))r.pace=i;break;
   case 'slice':if(r?.slice)r.eat=!r.eat;break;
   case 'finish':if(r?.place)t.race=null;break;
   case 'lead':if(t.snails[i])t.starter=i;break;
   case 'train':if(t.medals>=2&&traits.includes(a)&&lead[a]+drills(lead.id,a)<5&&t.club.school.length<4){
    t.medals-=2;t.club.school.push({id:lead.id,stat:a,left:20})
   }break;
   case 'untrain':if(t.club.school[i]){t.club.school.splice(i,1);t.medals+=2}break;
   case 'breed':breed(i);break;
   case 'retire':if(byId(i)&&!drills(i)&&i!==lead.id)return pop('Retire '+byId(i).name+'?',
    hint('Your snail will retire permanently to the family tree.')+btn('archive:'+i,'Retire permanently',-1,'wide bad'));break;
   case 'archive':if(byId(i)&&!drills(i)&&i!==lead.id){
    t.club.lineage.push(byId(i));t.snails=t.snails.filter(s=>s.id!==i);t.starter=t.snails.indexOf(lead);closePop()
   }break;
   case 'coach':if(t.medals>=3&&!t.coach){t.medals-=3;t.coach=true;S.flags.coach=true}break;
   case 'spray':if(t.sprays.includes(i))t.sprays.splice(t.sprays.indexOf(i),1);
    else if(t.sprays.length<2)t.sprays.push(i);else toast('Move an existing sprayer first.');break;
   case 'scout':if(r)return pop('Scout the course',
    portrait(12,'Postmistress','“Sage seeks the first dewy lane. Tulip loves the inside turn and the middle lane on alternate bends.”')+
    hint('★ means +2. A berry restores 2 energy, a slice skips gate traffic. Ties share a medal.')+
    (r.energy!==undefined?card('<b>'+seasons[r.season]+' · '+climate(r.season)+'</b>'+
      hint('A favorite surface adds 2 lengths. Sage trains curves and Tulip trains climbs. Their specialty bonus is +'+(2+camp(r))+'.')+
      hint('Rest costs 3 lengths. Sprint adds 7 uphill, 2 at a gate and 5 elsewhere. Each new relay runner starts fresh.')+
      r.team.map(s=>hint(s.name+' · '+surfaces[s.surface]+' · '+powers[s.trait])).join('')):'')+
    Array.from({length:r.steps},(_,z)=>{const q=bendInfo(r,z);return z>=r.bend?card('<b>'+(z+1)+' · '+q.type+' · '+runner(r,z).name+'</b>'+hint(q.lanes.map((l,n)=>(n===q.inside?'★':'')+surfaces[l]+(n===q.berry?' +berry':'')).join(' / '))):''}).join(''));break
  }
  render();
  if(['run','champion','open','finish','reveal','shut','ice','rent'].includes(key))$('#view .scroll').scrollTop=0
 }
 let slice=0;
 function tick(dt){
  const t=state();
  if(page.startsWith('T:')&&lastAvailability!==availability())render();
  if(t.stock<S.fish&&t.standing&&canSplit(t.saved))sell(t.saved,true);
  t.stock=S.fish;
  let active=t.jobs.length||t.clerk||t.club.school.length||t.club.egg;
  if(!active)return;
  let change=progressClub(dt);
  for(const j of [...t.jobs]){
   if(advanceJob(j,dt))change=true;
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
    if(['T:clerk','T:shop','T:jobs','T:draft','T:split','T:stable','T:nursery','T:family'].includes(page))render()
   }else if(page==='T:stable'||page==='T:nursery'){
    for(const [key,item] of [['egg',t.club.egg],['drill',t.club.school[0]]]){
     const node=$('[data-tr-stable="'+key+'"]');
     if(node&&item)node.textContent=Math.ceil(item.left)+'s'
    }
   }else if(page==='T:clerk'||page==='T:jobs'){
    for(const entry of t.jobs.concat(c?[c]:[])){
     const node=$('[data-tr-clock="'+(entry.id||'clerk')+'"]');if(!node)continue;
     const cap=entry.id?span(entry):c.duration;
     node.textContent=Math.ceil(cap-entry.elapsed)+'s';
     const barNode=node.closest('.card').querySelector('.meter i');
     if(barNode)barNode.style.width=(entry.elapsed*100/cap)+'%'
    }
   }
  }
 }
 function offline(seconds){
  if(!Number.isFinite(seconds)||seconds<=0)return;
  for(const j of [...state().jobs])advanceJob(j,seconds);
  progressClub(seconds);
 }
 // New or ready things, by room. See places.js for how marks clear.
 function ready(){
  const t=state(),out={'T:shop':S.fish>=20?['full']:[],'T:jobs':[...t.jobs.filter(j=>j.waiting).map((_,i)=>'w'+i),...Object.values(t.receipts).map(r=>'r'+r.job+'x'+r.total)],'T:stall':t.ice&&!t.till?['ice']:[]};
  if(S.flags.auction)out['T:auction']=['open'];
  if(S.flags.race){
   out['T:race']=courses.map((_,i)=>i).filter(i=>available(i)&&!t.wins[i]).map(i=>'c'+i);
   const s=leadSnail();out['T:stable']=s&&t.medals>=2&&!t.club.school.length&&traits.some(k=>s[k]<5)?['drill']:[]
  }
  return out
 }
 return {ready,init,migrate,view,act,pending,pendings,tick,offline,mounted}
})();
