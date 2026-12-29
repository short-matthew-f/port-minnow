// A guild member can follow every trade. Separate ranks and permanent choices
// let players concentrate on one craft without spending a party's job mastery.
const P=(()=>{
 const book={
  fish:['Angling',9,'#5ae2f0','W:pier','Land a catch. A new specimen earns extra XP.','Fine mesh','Catalogue fish take 25% less time to tag.','The pier naturalist','Glass float','rare',3,[
   ['Herring wrap',{fish:3},'lunch',1],['Pearl grading',{rare:1,gold:8},'shells',7],['Kelp compress',{fish:6,wood:1},'potions',3],['Fisher’s hamper',{fish:18,rare:1},'lunch',11]
  ]],
  watch:['Harbor watch',10,'#f49c81','W:defense','Survive waves. A completed defense earns extra XP.','War chest','Start each new defense with 10 extra brass.','The watch engineer','Bronze cannon','ore',6,[
   ['Driftwood fort',{gold:8},'wood',5],['Sunk anchors',{wood:6,gold:10},'ore',8],['Signal parcel',{ore:4,fish:3},'shells',8],['Rescue stores',{wood:10,ore:5},'potions',10]
  ]],
  race:['Racing',4,'#bbef80','T:race','Complete races. Wins and championship ribbons earn more XP.','Second wind','Start each leg with 1 extra energy in regular races.','The league steward','Snail pennant','lunch',4,[
   ['Cucumber sandwiches',{gold:8},'lunch',2],['Shell polish',{ore:2,gold:8},'shells',5],['Dew cordial',{shells:5,wood:2},'potions',5],['Relay picnic',{wood:8,gold:18},'lunch',10]
  ]],
  smith:['Smithing',12,'#ffb073','G:workshop','Forge equipment or finish a commission.','Hot coals','Cut workshop gear time by 10%.','The quay smith','Anvil brooch','wood',9,[
   ['Salvage nails',{gold:6},'ore',3],['Gear salvage',{wood:8},'ore',7],['Silver studs',{ore:5},'shells',6],['Refine ballast',{wood:12,shells:6},'ore',23]
  ]],
  trade:['Merchant',8,'#ffd370','T:shop','Fill market orders, serve customers and send couriers.','Goodwill','Market sales earn 5% more. Dock prices are fixed.','The market guild','Tally stick','fish',14,[
   ['Wharf shipment',{gold:8},'wood',5],['Mason’s order',{gold:13},'ore',9],['Shore exchange',{fish:10},'shells',8],['Hotel contract',{lunch:9,wood:4},'gold',120]
  ]],
  alchemy:['Alchemy',23,'#cfb3ff','G:workshop','Brew draughts here or at the workshop.','Distillation','Brew an extra potion in each workshop batch.','The lighthouse keeper','Violet flask','potions',4,[
   ['Sea tonic',{gold:6,ore:1},'potions',2],['Amber salts',{wood:4,potions:1},'shells',6],['Stone tincture',{shells:7},'ore',9],['Moonlight elixir',{rare:2,ore:4},'potions',15]
  ]],
  cook:['Cooking',24,'#f9a5bc','inn','Prepare meals from fish, or use your recipe book.','Hearty servings','Prepare an extra lunch in each workshop batch.','The innkeeper','Enamel spoon','lunch',6,[
   ['Cracker basket',{gold:4},'lunch',1],['Garden stew',{wood:2,fish:4},'lunch',4],['Spiced broth',{fish:8},'potions',4],['Festival feast',{rare:1,fish:13},'lunch',12]
  ]],
  explore:['Exploration',1,'#90b8ff','map','Finish expeditions. Explore farther or return to familiar paths.','Beachcomber','Successful expeditions bring back an extra shell.','The ferry scout','Star compass','shells',9,[
   ['Beach survey',{gold:6},'shells',2],['Trail cache',{lunch:2},'wood',9],['Quarry survey',{lunch:3},'ore',9],['Wreck chart',{wood:8,lunch:6},'shells',24]
  ]]
 };
 const keys=Object.keys(book);
 function def(k){
  const [title,icon,tint,where,hint,talent,bonus,patron,gift,supply,amount,recipes]=book[k];
  return {title,icon,tint,where,hint,talent,bonus,patron,gift,supply,amount,recipes}
 }
 const data=k=>S.p.trades[k],cap=30;
 const needs=[1,1,4,4,9,9,19],pointRanks=[1,4,7,11,15,19,25];
 const parent=[-1,-1,0,1,2,3,-2],times=[20,55,90,150],marks=[0,0,0,0];
 const names={gold:'gold',wood:'wood',ore:'ore',fish:'fish',rare:'rare fish',potions:'potions',lunch:'lunches',shells:'shells'};
 const threshold=r=>r*(3*r+17);
 const level=x=>Math.min(cap,Math.floor((Math.sqrt(289+12*x)-17)/6));
 const rank=k=>level(S.p?.trades?.[k]?.xp||0);
 const perk=(k,i)=>!!(S.p?.trades?.[k]?.learned&(1<<i));
 const xpPercent=k=>(S.d?.levels?.[6]||0)*5+(k==='race'?(S.d?.levels?.[5]||0)*8:0)+(perk(k,1)?20:0);
 const total=n=>n.toString(2).replaceAll('0','').length;
 const points=k=>pointRanks.filter(n=>rank(k)>=n).length-total(data(k).learned);
 const cue=s=>{if(typeof Juice!=='undefined')Juice.cue(s);else sound('win')};
 function init(){S.p={};migrate()}
 function migrate(){
  S.p??={};S.p.trades??={};S.p.queue??=[];
  for(const k of keys){
   const t=S.p.trades[k]??={};
   t.xp??=0;t.fraction??=0;t.learned??=0;t.claimed??=0;t.made??=marks.slice();t.visits??=0
  }
 }
 function validate(){
  const check=ok=>{if(!ok)throw Error('Invalid profession data')};
  const count=n=>Number.isSafeInteger(n)&&n>=0;
  for(const k of keys){
   const t=data(k);
   check(count(t.fraction)&&t.fraction<100&&count(t.xp)&&t.xp<=threshold(cap)&&count(t.learned)&&t.learned<=127&&points(k)>=0);
   check([0,1,3,7,15,31].includes(t.claimed)&&count(t.visits)&&Array.isArray(t.made)&&t.made.length===4&&t.made.every(count));
   check(needs.every((n,i)=>!perk(k,i)||pathOpen(k,i)))
  }
  check(Array.isArray(S.p.queue)&&S.p.queue.length<=4&&S.p.queue.every(q=>keys.includes(q.k)&&
    count(q.i)&&q.i<4&&Number.isFinite(q.left)&&q.left>0&&q.left<=times[q.i]&&known(q.k,q.i)));
  return true
 }
 function add(k,n){
  const t=data(k),old=rank(k);
  t.xp=Math.min(threshold(cap),t.xp+n);
  const r=rank(k);
  if(r>old)report(def(k).title+' · Rank '+r,(points(k)?'Choose a new skill. ':'')+t.xp+' total XP.','P:tree:'+k,points(k)>0)
 }
 function gain(k,n){
  if(!keys.includes(k)||!Number.isFinite(n)||n<1)return;
  if(!S.p?.trades?.[k])migrate();
  const t=data(k);t.visits++;
  // Carry hundredths so five small sales receive the same bonus as a single lot.
  const hundredths=t.fraction+Math.floor(n)*(100+xpPercent(k));
  t.fraction=hundredths%100;
  add(k,Math.floor(hundredths/100))
 }
 function pathOpen(k,i){
  const a=parent[i];
  return rank(k)>=needs[i]&&(a===-1||(a===-2?perk(k,4)||perk(k,5):perk(k,a)))
 }
 function skills(k){
  const d=def(k),r=d.recipes;
  return [[d.talent,d.bonus],['Apprentice notes','Gain 20% more XP from activities.'],
   [r[1][0],'Learn a specialty recipe.'],[r[2][0],'Learn a second specialty recipe.'],
   ['Quick hands','Craft batches 25% faster.'],['Careful measure','Get an extra item, or 10 more gold, per batch.'],
   [r[3][0],'Master recipe. Finish either branch to learn this.']]
 }
 const known=(k,i)=>!i||perk(k,[0,2,3,6][i]);
 function recipe(k,i){
  const [name,cost,out,q]=def(k).recipes[i];
  return {name,cost,out,n:q+(perk(k,5)?out==='gold'?10:1:0),time:Math.ceil(times[i]*(perk(k,4)?.75:1)),xp:[8,15,22,35][i]}
 }
 function afford(cost){return Object.keys(cost).every(k=>S[k]>=cost[k])}
 function pay(cost){for(const k in cost)S[k]-=cost[k]}
 const costText=cost=>Object.entries(cost).map(([k,n])=>n+' '+names[k]).join(' · ');
 function craft(k,i){
  const q=S.p.queue;if(!Number.isInteger(i)||i<0||i>3||!known(k,i)||q.length>=4)return;
  const r=recipe(k,i);if(!afford(r.cost))return;
  pay(r.cost);q.push({k,i,left:r.time});cue(k==='smith'?'forge':'pop')
 }
 function advance(dt){
  const queue=S.p.queue;
  let changed=false;
  while(queue.length&&dt>0){
   const q=queue[0];
   if(dt<q.left){q.left-=dt;break}
   dt-=q.left;queue.shift();
   const r=recipe(q.k,q.i);
   S[r.out]+=r.n;data(q.k).made[q.i]++;add(q.k,r.xp);
   report(r.name+' · '+def(q.k).title,'+ '+r.n+' '+names[r.out]+' · '+r.xp+' craft XP','P:recipes:'+q.k);
   changed=true
  }
  return changed
 }
 function offline(seconds){if(S.p&&Number.isFinite(seconds)&&seconds>0)advance(seconds)}
 // Apprentices can earn exploration XP without bringing a party home.
 const safeReturns=t=>S.g?(S.g.winCount||0)+Object.values(S.a?.atlas?.records||{}).reduce((n,r)=>n+(r.win||0),0):t.visits;
 const errands={
  fish:['An empty tide pool','Tag three different field guide fish',3,()=>S.w?.album?.filter(Boolean).length||0,'A new tide washed the labels off our display. I can copy the missing names from your field guide.'],
  watch:['Night shift','Hold four waves',4,t=>t.visits,'The night crew needs four clear tides to set the last piles. Keep the auction safe until then.'],
  race:['In the running','Complete three races',3,t=>Math.max(t.visits,S.t?.starts||0),'The league needs three finishing times to set the new lane markers. Even a slow run helps.'],
  smith:['Bent pins','Finish two gear orders or salvage batches',2,t=>t.visits+t.made[0],'Someone tried to fix a gangplank with fishing hooks. We need good metal before the tide rises.'],
  trade:['The guest book','Complete four sales or deliveries',4,t=>t.visits,'When the road opens again, the courier needs names to call on. Show me four deals from your ledger.'],
  alchemy:['Winter stores','Brew three batches of Harbor tonics or Sea tonic',3,t=>t.visits+t.made[0],'The keeper cannot leave the lamp on foggy nights. Three batches will see her through the cold.'],
  cook:['The morning bell','Make three batches of crackers',3,t=>t.made[0],'Three crews leave before the bread is baked. Pack something for each boat.'],
  explore:['Two safe returns','Win two expeditions',2,safeReturns,'Bring back notes from two crossings. A rumor is a fine thing, but a scout checks twice.']
 };
 const stamps={
  fish:['....22....','..222222..','.23333332.','.23311132.','2211211122','2211211122','.21111112.','.22222222.','..222222..','....22....'],
  watch:['.......11.','......1231','....11221.','..11322...','.13221....','.22222222.','..1331.13.','.131121213','..1221.12.','..........'],
  race:['.2333333..','.21222233.','.21211223.','.2122122..','.211221...','.21111....','.2........','.2........','222.......','..........'],
  smith:['..........','..........','...3333333','1222222222','.11121112.','...11211..','....121...','...11121..','..2222222.','..........'],
  trade:['....33332.','...331122.','..3311221.','.3311231..','.3112311..','.112311...','.123112...','.23112....','.2112.....','..........'],
  alchemy:['...2222...','...3113...','...3113...','..311113..','.31122113.','.31221213.','3122211113','3122122213','.31111113.','..333333..'],
  cook:['.....333..','....31213.','....32213.','....3113..','....133...','...21.....','..21......','.21.......','.1........','..........'],
  explore:['...2222...','.22111122.','.21311312.','2111331112','2113231112','2113211112','2111311112','.21311312.','.22111122.','...2222...']
 };
 function keepsake(k,owned){
  const colors=['',def(k).tint,'#ffd974','#fffae1'];
  const lines=stamps[k].map((row,y)=>[...row].map((c,x)=>c==='.'?'':'<rect x="'+x+'" y="'+y+'" width="1" height="1" fill="'+(owned?colors[c]:'#465870')+'"/>').join('')).join('');
  return '<svg class="p-cut" width="44" height="44" viewBox="-1 -1 12 12" shape-rendering="crispEdges" aria-hidden="true">'+lines+'</svg>'
 }
 function quests(k){
  const t=data(k),d=def(k),cost={[d.supply]:d.amount};
  const [title,goal,count,done]=errands[k],unique=t.made.filter(Boolean).length;
  return [
   ['First lesson','Earn your first rank',rank(k),1,10],
   [title,goal,done(t),count,30],
   ['Supply request','Deliver '+costText(cost),Math.min(S[d.supply],d.amount),d.amount,40,cost],
   ['Open house','Make three different recipes',unique,3,70],
   [d.patron+'’s gift','Complete the recipe book',unique,4,125]
  ]
 }
 function canClaim(k,i){
  const q=quests(k)[i],t=data(k);
  return q&&t.claimed===(1<<i)-1&&q[2]>=q[3]&&(!q[5]||afford(q[5]))
 }
 function claim(k,i){
  if(!canClaim(k,i))return;
  const q=quests(k)[i];if(q[5])pay(q[5]);
  data(k).claimed|=1<<i;add(k,q[4]);cue('win');
  const gift=i===4?def(k).patron+' gave you the '+def(k).gift+'.':'';
  toast('+'+q[4]+' XP'+(i===4?' · '+def(k).gift:''));
  report(q[0],q[4]+' '+def(k).title+' XP. '+gift,'P:quests:'+k)
 }
 const jump=(to,text,icon=-1,css='')=>b('go:'+to,text,icon,css);
 const tag=(k,title)=>'<span class="p-stamp" style="--tone:'+def(k).tint+'">'+ico(def(k).icon,29)+'</span>'+title;
 const out=(n,k)=>n+' '+(n===1&&k==='lunch'?'lunch':names[k]);
 const nextQuest=k=>total(data(k).claimed);
 function progress(k){
  const r=rank(k),xp=data(k).xp-threshold(r),need=threshold(r+1)-threshold(r);
  return '<div class="row"><b class="grow">Rank '+r+'</b><small>'+(r===cap?'Master':xp+' / '+need+' XP')+'</small></div>'+bar(r===cap?need:xp,need,def(k).tint)
 }
 function bench(){
  const list=S.p.queue;
  if(!list.length)return '';
  return '<div class="card p-bench"><div class="row"><strong class="grow gold">Worktable · '+list.length+'/4</strong><small>Continues offline</small></div>'+
   list.map(({k,i,left},j)=>'<div class="row">'+ico(def(k).icon,20)+'<small class="grow">'+recipe(k,i).name+'</small><b '+(!j?'id="p-time"':'')+'>'+Math.ceil(left)+'s</b>'+b('P:cancel:'+j,'Refund',-1,'mini')+'</div>').join('')+'</div>'
 }
 function home(){
  const gifts=keys.filter(k=>nextQuest(k)===5).length;
  return panel('Professions','<div class="p-banner"><b>Quayside guild</b><small>'+keys.reduce((n,k)=>n+rank(k),0)+' / '+(keys.length*cap)+' ranks</small></div>'+
   '<p>Practice a trade or make a batch to earn XP. Choose your first skill at rank 1.</p>'+bench()+
   jump('P:album','Keepsakes · '+gifts+'/8   ·   Recipe book',13,'wide')+
   '<div class="p-grid">'+keys.map(k=>{
    const t=def(k),free=points(k),quest=canClaim(k,nextQuest(k));
    return jump('P:tree:'+k,'<div>'+tag(k,'<strong>'+t.title+'</strong>')+progress(k)+
     '<small>'+(free?'◆ '+free+' skill point'+(free===1?'':'s'):quest?'◆ Favor ready':total(data(k).learned)+' / 7 skills')+'</small></div>',-1,'p-trade'+(free||quest?' p-ready':''))
   }).join('')+'</div>',13)
 }
 function tree(k){
  const free=points(k),next=pointRanks.find(r=>r>rank(k));
  const available=i=>!perk(k,i)&&free>0&&pathOpen(k,i);
  return '<p>'+def(k).hint+(xpPercent(k)?' <span class="gold">+'+xpPercent(k)+'% activity XP</span>':'')+'</p>'+jump(def(k).where,'Practice · '+def(k).title,def(k).icon,'primary wide')+
   '<div class="row p-line"><b class="gold grow">'+free+' point'+(free===1?'':'s')+' available</b><small>'+(next?'Next at rank '+next:'All points earned')+'</small></div>'+
   '<div class="p-branches">'+skills(k).map(([title,desc],i)=>{
    const yes=perk(k,i);
    return b('P:detail:'+k+':'+i,'<span><small>'+(yes?'◆ Learned':available(i)?'◆ Available':'Rank '+needs[i])+'</small><b>'+title+'</b><small>'+desc+'</small></span>',-1,yes?'p-node good':available(i)?'p-node on':'p-node')
   }).join('')+'</div><p class="muted">Follow either branch downward. Choose the other skills as you level up. Rank 25 gives the final point.</p>'
 }
 function lesson(k,i){
  const [title,desc]=skills(k)[i],open=pathOpen(k,i),a=parent[i];
  const prereq=a===-2?'Finish either branch.':a===-1?'Choose either starting skill.':'Learn '+skills(k)[a][0]+' first.';
  pop(title,'<p>'+desc+'</p><p>'+(perk(k,i)?'Learned permanently.':'Rank '+needs[i]+' · '+prereq)+'</p>'+
   (perk(k,i)?b('close','Close',-1,'wide'):b('P:learn:'+k+':'+i,'Learn · 1 point',13,'wide primary',(!open||!points(k))&&(!open?'Rank '+needs[i]+' · '+prereq:'Gain another skill point by ranking up.'))))
 }
 function recipes(k){
  return bench()+'<p>Queue four batches. Each uses supplies up front and finishes in order. Refund an unfinished batch to get its ingredients back.</p>'+
   times.map((_,i)=>{
    const {name,cost,n,out:kind,time,xp}=recipe(k,i),yes=known(k,i);
    return '<div class="card"><div class="row"><strong class="grow">'+name+'</strong><small>'+data(k).made[i]+' made</small></div>'+
     '<p class="gold">'+out(n,kind)+' · '+xp+' XP · '+time+'s</p><p>'+Object.keys(cost).map(j=>'<span class="'+(S[j]>=cost[j]?'muted':'p-short')+'">'+names[j]+' '+S[j]+'/'+cost[j]+'</span>').join(' · ')+'</p>'+
     (yes?b('P:make:'+k+':'+i,'Queue batch',def(k).icon,'wide good',(!afford(cost)||S.p.queue.length>=4)&&(S.p.queue.length>=4?'Wait for a batch to finish.':shortfall(cost))):jump('P:tree:'+k,'Learn · '+name,13,'wide'))+'</div>'
   }).join('')
 }
 function favors(k){
  const m=nextQuest(k),d=def(k);
  return '<div class="p-banner"><b>'+d.patron+'</b><small>'+m+' / 5 favors · '+d.gift+'</small></div><p>“'+errands[k][4]+'”</p><p class="muted">Finish each request in order to keep the '+d.gift+'.</p>'+
   quests(k).map(([title,text,have,need,xp,cost],i)=>'<div class="card"><strong class="'+(m>=i?'gold':'muted')+'">'+(m>i?'◆ ':'◇ ')+title+'</strong>'+
    (m>i?'<p>Completed · '+xp+' XP</p>':'<p>'+text+' · '+xp+' XP</p>'+bar(Math.min(have,need),need)+
     (m===i?b('P:claim:'+k+':'+i,(cost?'Deliver':'Collect')+' · '+Math.min(have,need)+' / '+need,-1,'wide primary',!canClaim(k,i)&&text+' · '+have+' / '+need):''))+'</div>').join('')
 }
 function album(){
  let made=keys.reduce((n,k)=>n+data(k).made.filter(Boolean).length,0);
  return panel('Trade album','<div class="p-banner"><b>'+made+'/32 recipes</b><small>Make each batch once to stamp its page.</small></div>'+
   keys.map(k=>{
    const d=def(k),completed=nextQuest(k)===5;
    return '<div class="card"><div class="row">'+keepsake(k,completed)+'<div class="grow"><strong>'+d.gift+'</strong><br><small>'+(completed?'Collected':nextQuest(k)+'/5 favors')+'</small></div>'+
     jump('P:quests:'+k,'Favors',-1,completed?'mini good':'mini')+'</div><p>'+d.recipes.map(([name],i)=>'<span class="'+(data(k).made[i]?'gold':'muted')+'">'+(data(k).made[i]?'◆':'◇')+' '+name+'</span>').join('<br>')+'</p>'+
     jump('P:recipes:'+k,d.title+' recipes',-1,'wide')+'</div>'
   }).join(''),13)
 }
 function view(){
  const [,tab,k]=page.split(':');
  if(tab==='album')return album();
  if(!keys.includes(k))return home();
  const d=def(k);
  return panel(d.title,'<div class="p-hero" style="--tone:'+d.tint+'">'+tag(k,'<div class="grow">'+progress(k)+'</div>')+'</div>'+
   '<div class="p-tabs">'+['tree','recipes','quests'].map((name,i)=>jump('P:'+name+':'+k,['Skills','Recipes','Favors'][i]+(name==='quests'&&canClaim(k,nextQuest(k))?' ◆':''),-1,name===tab?'mini on':'mini')).join('')+'</div>'+
   (tab==='recipes'?recipes(k):tab==='quests'?favors(k):tree(k)),d.icon)
 }
 function act(cmd){
  const [,action,k,v]=cmd.split(':'),i=Number(v);
  if(action==='cancel'){
   if(!Number.isInteger(Number(k))||Number(k)<0)return;
   const q=S.p.queue.splice(Number(k),1)[0];if(!q)return;
   const {cost}=recipe(q.k,q.i);for(const item in cost)S[item]+=cost[item]
  }else{
   if(!keys.includes(k)||!Number.isInteger(i)||i<0||i>6)return;
   if(action==='detail')return lesson(k,i);
   if(action==='learn'&&pathOpen(k,i)&&points(k)&&!perk(k,i)){
    data(k).learned|=1<<i;closePop();cue('magic')
   }
   if(action==='claim')claim(k,i);
   if(action==='make')craft(k,i)
  }
  render();save()
 }
 let stale='';
 const stock=()=>[S.fish,S.gold,S.wood,S.ore,S.lunch,S.rare,S.potions,S.shells,S.p.queue.length,...keys.map(k=>data(k).xp)].join('/');
 function mounted(){stale=stock()}
 function tick(dt){
  if(S.p.queue.length)advance(dt);
  if(page.startsWith('P:')&&!modal.open){
   if(stale!==stock())return render();
   const timer=$('#p-time');if(timer&&S.p.queue.length)timer.textContent=Math.ceil(S.p.queue[0].left)+'s'
  }
 }
 function ready(){
  return {'P:home':keys.flatMap(k=>[...(points(k)>0?['p'+k+points(k)]:[]),...(canClaim(k,nextQuest(k))?['q'+k+nextQuest(k)]:[])])}
 }
 return {ready,keys,cap,init,migrate,view,act,mounted,tick,offline,gain,rank,perk,validate}
})();
