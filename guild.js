// The guild owns permanent progress. Activities take a copy of their tide and
// destination before departure so a second party can sail elsewhere.
'use strict';
const G=(()=>{
 const state=()=>S.g;
 const heroes=id=>S.heroes.find(h=>h.id===id);
 const bells=[
  ['ferry','Ferry','Gull Beach','The ferry sails again. High and low water trade places every six town hours.','The ferryman taps the rail twice. Three sleepy figures on the other shore stand up at once. They have been waiting all winter.','A:route:0'],
  ['hedge','Hedge','Briar Wood','Long high water. Fish move inshore and the watch floods early. The mill grinds grain for lunches.','Roots let go of the mill wheel. A floury wind blows all the way across the Sound. Everyone in the garden sneezes at once.','A:route:2'],
  ['drowned','Drowned','Sunken Keep','The tide draws back. Walk the old steps to the submerged forge.','A row of roofs surfaces at the end of the pier. At number seven, a hammer still sits where the smith left it.','A:route:3'],
  ['sky','Sky','Starfall Peak','Storm tide. Risk harder expeditions and storm fishing. The lighthouse opens routes to six islands. Pair two bells.','A white beam sweeps the harbor. Six pinpricks of light answer from beyond the old map.','A:route:4'],
  ['deep','Deep','Optional · the pier','A strange night current stirs the trench. Reach the chamber and chain five sparkfins to wake the keeper.','Something immense turns in its sleep. Every bell in town answers, even the little one on the bakery door.','W:pier']
 ];
 const islands=[
  ['Marigold Cay','swarm','Petal ray','Brass cicadas','Clear the net sheds','A cloud of golden wings eats straight through the nets.','Children chase the last few wings down the pier. The first new nets are yours.','wood',24,'fish',20],
  ['Anvil Rock','armor','Copper sturgeon','Iron limpets','Rebuild the breakwater','The stone workers lost their tools when the harbor wall fell.','The stonecutters carve a tiny ferry into the new wall.','ore',24,'shells',32],
  ['Lantern Fen','drain','Lantern eel','Hollow lanterns','Relight the ferry path','The ferries need a string of floating lamps to guide them through the fog.','For the first time in years the night ferry runs on schedule.','wood',46,'ore',18],
  ['Emberglass','rage','Kiln koi','Cinder wolves','Temper the glass','With the volcano awake, even the sand burns the soles of your feet.','The glassblower gives you a window into the heart of the mountain.','shells',85,'ore',25],
  ['Rimehaven','frost','Snowcap char','Frost owls','Open a winter kitchen','The first snowfall came a month early. A dozen ships are stranded.','A line forms around the soup kettle. Your sailors get the first bowl.','lunch',12,'wood',60],
  ['Lastlight','storm','Aurora whale','Tempest rooks','Raise the last beacon','The oldest light in the world has gone dark. A child is keeping watch.','Six lights answer. The child finally crawls under a blanket.','ore',60,'wood',95]
 ].map(([name,trait,fish,enemy,title,before,after,a,n,b,m],id)=>({id,level:id+1,name,trait,fish,enemy,title,before,after,needs:{[a]:n,[b]:m}}));
 const artifacts=[
  ['Echo shell','Restore 2 MP on a perfect pounce block.'],
  ['Miller’s brooch','Healing power rises by 25%.'],
  ['King’s nail','Deal 2 extra damage against bosses.'],
  ['Tideglass vial','Cure cleanses poison and eases a second ally for 4 HP.'],
  ['Hearthstone','Start expeditions with 8 extra HP.'],
  ['Twin flames','Bonded attacks build 8 extra Link charge.']
 ].map(([name,effect],id)=>({name,effect,id}));
 const labels={hp:'Max HP',damage:'Damage',heal:'Healing',gold:'Gold',xp:'XP',jobs:'Job speed'};
 const groups=[['Anglers','W:pier',9],['Watch','W:defense',10],['League','T:race',23],['Market','T:shop',8],['Couriers','T:jobs',11]];
 const treasures=[
  ['Pier regular','Cork bobber','Land fish on five casts','hp'],
  ['High tide','Brass hook','Bring back 18 fish at once','damage'],
  ['Storm chaser','Glass scale','Catch three glass eels in a storm','damage'],
  ['Treasure diver','Pearl button','Bring back six rarities together','gold',2],
  ['Long line','Sounding lead','Reach the bell chamber from the surface in one cast','hp'],
  ['Beacon','Sparkfin lamp','Chain eight sparkfins','heal',2],
  ['Surveyor','Aquarium key','Record all 18 native species','xp',2],
  ...['Fish auction','Salt canals','Stranded ferry','Engineer escort'].map((m,i)=>['medal'+i,['Fishmonger’s apron','Sluice wheel','Ferry whistle','Rivet hammer'][i],'Save all three at '+m,['hp','hp','jobs','damage'][i],i===2?2:1]),
  ...['Fish auction','Salt canals','Stranded ferry','Engineer escort'].map((m,i)=>['expert'+i,['Crab claw','Salt crystal','Hermit shell','Ballista bolt'][i],'Perfect '+m+' on Expert',['damage','hp','hp','damage'][i]]),
  ...['Post garden','Dew terrace','Tile roofs','Ribbon relay','Minnow Cup'].map((m,i)=>['race'+i,['Cucumber pin','Dew vial','Roof slate','Relay ribbon','Tiny cup'][i],'Win '+m,['jobs','heal','hp','xp','damage'][i],[2,2,1,2,1][i]]),
  ['tray','Shop bell','Sell every fish on the tray','gold',2],
  ['served','Chalk board','Serve every customer in a day','gold',2],
  ['auction','Lantern wick','Buy a lot at its lowest price','damage'],
  ['counter','Abacus bead','Win five counteroffers in a row','xp',2],
  ['event','Compass needle','Solve your first road event','hp'],
  ['contracts','Road map','Solve an event on each of the five contracts','jobs',2],
  ['mail','Patched mailbag','Deliver the cross-valley post without losses','heal',2],
  ['clean','Courier’s boot','Complete five clean deliveries in a row','damage']
 ].map(([key,name,goal,stat,points=1],id)=>({key,name,goal,stat,points,id,group:id<7?0:id<15?1:id<20?2:id<24?3:4}));
 const titles=['Dockside school','Village guild','Keepers of the Sound','Beacon guild','Master mariners','House of legends'];
 const thresholds=[0,15,45,105,200,400];
 const projects=[
  ['Garden school','Add 2 class mastery to each practice session per rank.',7],
  ['Foundry bellows','Cut order times by 10% per rank.',6],
  ['Sail loft','Bring back 25% more cargo per trade route per rank.',1],
  ['Breakwater','Gain 5 extra ore and wood per rank with each successful expedition.',18]
 ];
 function budget(i){
  const n=state().projects[i],gold=[320,980,2500,6800][n];
  if(!gold)return null;
  return {gold,wood:10*(n+1),ore:6*(n+1)}
 }
 function invest(i){
  const n=state().projects[i],cost=budget(i);
  if(!cost||rank()<=n||!spend(cost))return;
  state().projects[i]++;
  if(state().saving===i)delete state().saving;
  report(projects[i][0]+' · Rank '+(n+1),projects[i][1],'G:invest')
 }
 // A savings goal is a reminder. It never reserves a player's gold.
 function target(){
  const s=state(),i=s?.saving;
  return Number.isInteger(i)&&projects[i]&&budget(i)?i:-1
 }
 function savings(suggest=false){
  if(rank()<1)return '';
  const pinned=target(),i=pinned>=0?pinned:suggest&&state().projects.every(n=>!n)?3:-1;
  if(i<0)return '';
  const cost=budget(i),missing=shortfall(cost),n=state().projects[i];
  const note=rank()<=n?'Reach guild rank '+(n+2):missing||'Ready to build';
  return b('go:G:invest','<span class="grow"><b>'+(pinned>=0?'Saving for ':'Build the ')+projects[i][0]+' · '+num(cost.gold)+'g</b><small>'+projects[i][1]+' '+note+'.</small></span>',projects[i][2],'wide heading-link project-goal')
 }
 function forgeCost(h){
  const n=h.temper||0;
  return n>=3?null:{gold:[650,1500,3600][n],ore:[25,55,115][n],shells:[25,65,125][n]}
 }
 function temper(id){
  const h=heroes(id);if(!h||h.away||!known('drowned')||!S.built.includes('smith'))return;
  const cost=forgeCost(h);
  if(!cost||!spend(cost))return;
  h.temper=(h.temper||0)+1;P.gain('smith',14);Juice.cue('forge');report(h.name+' · Temper '+h.temper,'The smith added 1 attack and 2 HP to this hero’s kit.','A:hero:'+id)
 }
 const orders=[
  ['The last ferry','ferry','frost',0,'Start at wave 1 during high water. Take the cliffs with at least two heroes.',p=>!p.skipped&&p.path==='cliff'&&p.units.length>=2,'Three families make the crossing before dark.'],
  ['The wild orchard','hedge','swarm',2,'Keep the drake out of the orchard without drinking a potion.',p=>!p.pots,'The children pluck the first apple. There is a tiny dragon curled around the stem.'],
  ['A stair in the sea','drowned','drain',3,'Reach the old steps with all heroes standing at the end.',p=>p.units.every(u=>u.hp>0),'A hundred steps lead down into the old harbor. You hear the smith at work.'],
  ['The lightning rod','sky','storm',4,'Block at least three pounces and defeat the dragon.',p=>p.blocks>=3,'The beacon burns bright enough to see the next island.'],
  ['The keeper’s favor','deep','rage',5,'Defeat the Siren Queen with only two heroes.',p=>p.units.length===2,'An enormous eye opens beneath the boat, then shuts again.']
 ];
 function honors(p){
  const s=state(),i=orders.findIndex(([,k,trait,r,,check],j)=>!s.honors[j]&&p.r===r&&!p.voyage&&p.hazards.includes(trait)&&p.bells?.includes(k)&&check(p));
  if(i===-1)return;
  const [title,,,,,,note]=orders[i];
  s.honors[i]={day:S.day,crew:p.units.map(u=>u.id)};
  rep(12);s.tickets++;S.gold+=250*(i+1);
  p.charter=i;
  p.loot.push('Charter · '+title+' · +'+250*(i+1)+' gold and a training grant.');
  report(title,note+' Spend your grant at the charter desk.','G:orders')
 }
 const yields=[['fish',24],['ore',19],['wood',35],['gold',225],['lunch',9],['shells',46]];
 function cargo(i,lv=state().projects[2]){
  const [k,n]=yields[i];return [k,Math.floor(n*(1+lv*.25+(S.d?.levels?.[2]||0)*.15))]
 }
 const roles=[['Mentor','Training grants 4 more mastery.'],['Captain','Gives the watch a veteran captain’s advantage.'],['Shopkeeper','Helps the market earn more from sales.'],['Shipwright','Saves a quarter of workshop time.']];
 const jobs=['Apprentice','Knight','Medic','Ranger','Cook','Mage'];
 const skillNames=['Attack','Guard','Arc','Cure','Bash','Volley','Supper','Flare'];
 const recipes=[
  ['Harbor tonics',{gold:18,ore:1},60,'potions',4],
  ['Mill provisions',{wood:3,gold:25},120,'lunch',5,'hedge'],
  ['Salvage diving',{shells:6},180,'ore',14,'drowned'],
  ['Sawmill order',{gold:30},150,'wood',24,'hedge'],
  ['Lightkeeper’s chest',{ore:8,wood:8},300,'shells',30,'sky']
 ];
 let away=false,totals=null;
 function migrate(){
  const legacy=!S.g;
  S.g??={};
  const g=state();
  const base={projects:[0,0,0,0],honors:{},tickets:0,rep:0,shelf:{},bells:[],ring:[],picks:[null,null],island:null,ports:islands.map(()=>({wins:0,fish:0,watch:0,home:false})),artifacts:[],gear:[],equipped:{},works:[],study:[],tales:{},victories:{},generation:1,ending:null,freight:null,winCount:0};
  for(const k in base)g[k]??=base[k];
  totals=null;
  if(legacy){
   for(const rec of S.a.history.slice().reverse()){
    if(rec.done==='Victory')recordWin(rec);
   }
   g.winCount=S.a.stats.reduce((n,s)=>n+s.win,0);
   g.rep=g.winCount*5+S.crossings.length*3;
   if(A.cleared(4))g.ending={day:S.day,team:[],turns:0};
  }
  sync(legacy);
  // A returning player already knows every section they had access to.
  g.visited??=Object.fromEntries(Object.keys(entries()).filter(k=>entries()[k]).map(k=>[k,true]));
 }
 function entries(){
  const s=state(),bell=s.bells.length>0,sky=known('sky');
  return {workshop:S.built.includes('smith'),training:S.built.includes('yard'),bells:bell,orders:bell,
   shelf:Object.keys(s.shelf).length>0,tales:S.heroes.some(h=>{const t=tale(h);return t.met||t.done}),
   morning:!!s.morning,invest:rank()>=1,sea:sky,crew:sky}
 }
 function visible(dest){
  if(!dest.startsWith('G:')||!S.g)return true;
  const k=dest.split(':')[1],e=entries();
  return !(k in e)||e[k]
 }
 const bonus=k=>{
  if(!S.g)return 1;
  if(!totals||totals.source!==S.g){
   totals={source:S.g};
   for(const t of treasures)if(state().shelf[t.key])totals[t.stat]=(totals[t.stat]||0)+t.points;
  }
  return 1+(totals[k]||0)/100
 };
 const rank=()=>thresholds.filter(v=>v<=state().rep).length-1;
 function rep(n,quiet=false){
  const r=rank();state().rep+=n;
  if(rank()>r&&!quiet)report('Guild promoted',titles[rank()]+' · Visit the guild charter for new benefits.','G:home',true)
 }
 function earned(key,record='',legacy=false){
  const t=treasures.find(t=>t.key===key);
  if(!t||state().shelf[key])return false;
  state().shelf[key]={day:legacy?0:S.day,record:String(record||'').slice(0,140)};
  totals=null;rep(2,legacy);
  if(!legacy)report('Trinket · '+t.name,'Both parties gain +'+t.points+'% '+labels[t.stat]+'.','G:item:'+t.id,true);
  return true
 }
 function sync(legacy=false){
  const g=state();if(!g)return;
  let oldCount=Object.keys(g.shelf).length;
  for(const k of S.w.ribbons||[])if(!g.shelf[k])earned(k,'Anglers’ club stamp',legacy);
  for(let i=0;i<4;i++){
   if(S.w.medals[i]===3)earned('medal'+i,'3 of 3 safe',legacy);
   if(S.w.expert[i]===3)earned('expert'+i,'3 of 3 safe · Expert',legacy)
  }
  for(let i=0;i<5;i++)if(S.t.wins[i])earned('race'+i,'Winning race · '+(S.t.best[i]||'—'),legacy);
  if(legacy&&oldCount<Object.keys(g.shelf).length)report('Keepsakes unpacked','We found '+Object.keys(g.shelf).length+' trinkets in the old guild records. Their bonuses are active.','G:shelf');
  for(const h of S.heroes)if(!g.tales[h.id])g.tales[h.id]={index:h.id<3?h.id:3+jobs.indexOf(h.job)};
  const found=[S.flags.bell,A.cleared(2),A.cleared(3),A.cleared(4),S.w.counts[14]>0];
  bells.forEach(([k,title,,,story],i)=>{
   if(!found[i]||g.bells.includes(k))return;
   g.bells.push(k);
   rep(6,legacy);if(!legacy)report(title+' bell recovered',story,'G:bell:'+i,true);
  })
 }
 const known=k=>state().bells.includes(k);
 const high=()=>Math.floor(S.clock/90)%2===0;
 function tide(){
  const g=state();if(!g)return [];
  return g.ring.filter(k=>k!=='ferry'||high())
 }
 function ring(k){
  const g=state();
  if(!known(k))return;
  if(g.ring.includes(k))g.ring=g.ring.filter(x=>x!==k);
  else {g.ring.push(k);g.ring=g.ring.slice(known('sky')?-2:-1)}
 }
 function open(i){return !!islands[i]&&known('sky')&&(!i||state().ports[i-1].wins>0)}
 function island(){const i=state()?.island;return open(i)?{...islands[i]}:null}
 function voyage(i){const id=state()?.picks[i];return open(id)&&S.a.plans[i].route===5?{...islands[id]}:null}
 function cancel(i){state().picks[i]=null}
 const blueprintKnown=id=>!!state()?.artifacts.includes(id);
 function blueprint(id){
  if(!artifacts[id]||blueprintKnown(id))return false;
  state().artifacts.push(id);
  report('New blueprint',artifacts[id].name+' · '+artifacts[id].effect,'G:workshop',true);return true
 }
 function gear(h){return state()?.equipped[h.id]??-1}
 function stamp(id,type){
  if(!open(id))return;
  const p=state().ports[id];p[type]++;
  if(p[type]===1){
   rep(6);S.shells+=25;
   report(islands[id].name+' · '+(type==='fish'?islands[id].fish:'Watch held'),'The harbor sent 25 shells and 6 reputation.','G:port:'+id)
  }
 }
 function recordWin(p){
  for(const unit of p.units){
   const wins=state().victories;
   const h=heroes(unit.id),t=h&&tale(h);
   if(t&&!t.done&&!t.met&&t.r===p.r)(p.letters??=[]).push(unit.id);
   wins[unit.id]??=[0,0,0,0,0,0];wins[unit.id][p.r]++;
  }
 }
 function victory(p){
  const g=state();sync();recordWin(p);g.winCount++;rep(3+p.r);
  honors(p);
  P.gain('explore',p.skipped?12:24);
  if(P.perk('explore',0)){S.shells++;p.loot.push('Explorer · +1 shell.')}
  const supplies=g.projects[3]*5;
  if(supplies){S.wood+=supplies;S.ore+=supplies;p.loot.push('Breakwater · +'+supplies+' wood and ore.')}
  for(const u of p.units){
   if(u.bonusHP>0&&u.hp>0&&u.hp<=u.bonusHP){
    p.loot.push(heroes(u.id).name+' finished at '+Math.ceil(u.hp)+' HP. Your shelf added '+Math.ceil(u.bonusHP)+' max HP.');
    break
   }
  }
  if(p.r===4&&!g.ending){
   g.ending={day:S.day,team:p.units.map(u=>u.id),turns:p.turns,blocks:p.blocks,memory:p.memory||null};
   p.loot.push('A letter is waiting at the lighthouse.');
   report('The fourth dragon','Your sword is still hanging on the wall. Meet Pip at the lighthouse.','G:ending')
  }
  if(p.r===5&&p.voyage&&open(p.voyage.id)){
   const id=p.voyage.id,port=g.ports[id],isle=islands[id];port.wins++;
   if(port.wins===1){
    blueprint(id);rep(10);p.loot.push(isle.name+' charted. Visit the port to deliver supplies.');
    report(isle.name+' · safe harbor',isle.before,'G:port:'+id,true)
   }
   cancel(p.i)
  }
  p.loot.push('Guild +'+(3+p.r)+' reputation.')
 }
 function defeat(p){if(p.turns>=5&&['Party fell','An ally fell'].includes(p.done))rep(1)}
 const afford=cost=>Object.entries(cost).every(([k,v])=>S[k]>=v);
 function spend(cost){if(!afford(cost))return false;for(const k in cost)S[k]-=cost[k];return true}
 function settle(i){
  const port=state().ports[i],a=islands[i];
  if(!open(i)||!port.wins||port.home||!spend(a.needs))return;
  port.home=true;rep(18);
  report(a.name+' · partner port',a.after,'G:sea')
 }
 const hasRole=i=>S.heroes.some(h=>h.retired&&h.away===roles[i][0]);
 const berths=()=>1+Number(rank()>=1)+Number(rank()>=4);
 const benches=()=>1+Number(rank()>=2)+Number(rank()>=5);
 const studyCost=long=>long?{gold:80,shells:4}:{gold:20};
 function train(id,long){
  const g=state(),h=heroes(id);
  if(!S.built.includes('yard')||!h||h.away||g.study.length>=berths()||A.jobXP(h)>=150||!spend(studyCost(long)))return;
  h.away='Training';
  const time=long?480:100;
  g.study.push({id,time,left:time,xp:(long?16:6)+(hasRole(0)?4:0)+2*g.projects[0]})
 }
 function recipe(i){
  const a=artifacts[i-10],base=recipes[i];
  if(!a&&!base)return null;
  const [name,cost,time,item,n,bell]=base||[a.name,{gold:225+a.id*55,ore:16+a.id*4,shells:20+a.id*8},240+a.id*35,'gear',a.id];
  return {i,name,cost,time:Math.ceil(time*(item==='gear'&&P.perk('smith',0)?.9:1)*(hasRole(3)?.75:1)*(1-state().projects[1]*.1)),item,n,bell}
 }
 function craft(i){
  const g=state(),r=recipe(i);
  if(!S.built.includes('smith')||!r||g.works.length>=benches()||r.bell&&!known(r.bell))return;
  if(r.item==='gear'&&(!blueprintKnown(r.n)||g.gear.includes(r.n)||g.works.some(o=>o.i===i)))return;
  if(spend(r.cost))g.works.push({i,left:r.time,time:r.time})
 }
 function equip(id,n){
  const g=state(),h=heroes(id);
  if(!h||h.away||!g.gear.includes(n))return;
  if(gear(h)===n){delete g.equipped[id];return}
  if(S.heroes.some(x=>gear(x)===n))return;
  g.equipped[id]=n
 }
 const links=()=>state().ports.filter(p=>p.home).length;
 function freight(){
  const g=state();if(!links()||g.freight)return;
  const time=300;
  g.freight={time,left:time,lv:g.projects[2],ids:g.ports.map((p,i)=>p.home?i:null).filter(i=>i!==null)}
 }
 function progress(dt){
  const g=state();if(!g.works.length&&!g.study.length&&!g.freight)return false;
  let changed=false;
  function advance(task){task.left=Math.max(0,task.left-dt);if(!task.left)changed=true;return !task.left}
  g.study=g.study.filter(task=>{
   if(!advance(task))return true;
   const h=heroes(task.id);h.away='';A.master(h,task.xp);
   report(h.name+' finished practice',h.job+' · +'+task.xp+' mastery.','A:hero:'+h.id);return false
  });
  g.works=g.works.filter(task=>{
   if(!advance(task))return true;
   const r=recipe(task.i);
   const extra=Number(r.item==='potions'&&P.perk('alchemy',0)||r.item==='lunch'&&P.perk('cook',0));
   if(r.item==='gear'){g.gear.push(r.n);P.gain('smith',20);if(!away)Juice.cue('forge')}
   else {
    S[r.item]+=r.n+extra;
    if(r.item==='potions')P.gain('alchemy',12);
    if(r.item==='lunch')P.gain('cook',r.n*5)
   }
   report('Workshop finished',r.name+(r.item==='gear'?' · ready to equip.':' · +'+(r.n+extra)+' '+r.item+'.'),'G:workshop');return false
  });
  if(g.freight&&advance(g.freight)){
   const manifest=g.freight.ids.map(i=>{const [key,n]=cargo(i,g.freight.lv);S[key]+=n;return n+' '+key});
   report('Fleet returned',manifest.join(' · '),'G:sea');g.freight=null;
  }
  return changed
 }
 const tales=[
  ['A spare shield',0,'I keep looking over my shoulder, in case there’s someone behind me who hasn’t got one.','Pip builds a little rack by the practice yard. The smallest shield hangs at knee height.'],
  ['On the other side',1,'They said the ram knew my brother. Could you take me through the pass?','Nell finds a scrap of his red scarf tied to the gate. She saves it for the journey home.'],
  ['A path through thorns',2,'I know the cliffs by heart. But in the wood the path seems to move.','Tansy sketches a map on the back of her sleeve. You have never seen her look so proud.'],
  ['The wooden sword',0,'I left my old practice sword where the waves would find it.','It has a new owner. A gull has made a nest inside the guard.'],
  ['A borrowed pennant',1,'I want to take our colors through the pass.','The pennant comes back carrying a dozen tiny signatures from Hillpost.'],
  ['A bottle of stars',4,'Would a jar of mountain air help the children sleep?','They stay up half the night just to watch it sparkle.'],
  ['The hidden rookery',2,'I heard something singing in the thorns.','A row of feathery heads pokes through the window at breakfast.'],
  ['The lost recipe',3,'The king’s last cook left a recipe carved in stone.','The new dish tastes exactly like home. Nobody can agree whose.'],
  ['Salt and cinders',3,'Even underwater, the lamp in the keep still burns.','One flame lights a hundred candles and does not grow smaller.']
 ];
 function tale(h){
  const g=state(),index=g.tales[h.id]?.index??(h.id<3?h.id:3+jobs.indexOf(h.job));
  const [title,r,line,ending]=tales[index];
  return {title,r,line,ending,index,done:!!g.tales[h.id]?.done,met:!!g.victories[h.id]?.[r]}
 }
 function resolve(id){
  const h=heroes(id),g=state(),t=tale(h);
  if(!t.met||t.done)return;
  g.tales[id]={index:t.index,done:true};rep(5);S.gold+=55;S.ore+=4;
  report(h.name+' · '+t.title,t.ending,'G:tales')
 }
 const canRetire=h=>h&&!h.away&&known('sky')&&h.lv>=10&&S.heroes.filter(a=>!a.retired).length>3;
 function retire(id,next,role,skill){
  const g=state(),h=heroes(id),student=heroes(next);
  if(!canRetire(h)||!student||student===h||student.away||!roles[role]||!h.learned.includes(skill))return false;
  const gen=(h.gen||1)+1;g.generation=Math.max(gen,g.generation);
  h.retired={day:S.day,student:next,skill,role};h.away=roles[role][0];
  delete g.equipped[id];for(const p of S.a.plans)p.ids=p.ids.filter(v=>v!==id);
  if(!student.learned.includes(skill))student.learned.push(skill);
  student.gen=Math.max(gen,student.gen||1);
  Kit.pass(h,student);S.d.patrons[h.id]=student.id;
  student.mentor=h.id;A.master(student,25);rep(12);
  report('A new generation',h.name+' taught '+student.name+' '+skillNames[skill]+' and stayed in town as '+h.away+'.','G:crew');
  return true
 }
 function offline(seconds){
  if(!S?.flags.started||!Number.isFinite(seconds)||seconds<1||away||S.freeze)return;
  const g=state();
  const active=S.a.list.some(p=>p&&!p.done&&!p.pause&&p.mode===2)||S.t.jobs.length||g.study.length||g.works.length||g.freight||S.p.queue.length||S.d.lessons.length||S.t.club?.school?.length||S.t.club?.egg;
  const old={log:S.log[0],bag:['gold','wood','ore','lunch','fish','potions','shells'].map(k=>S[k]),levels:S.heroes.reduce((n,h)=>n+h.lv,0)};
  away=true;
  try{
   const updates=A.offline?.(seconds)||[];
   for(const {i,turns,reason} of updates){
    const p=S.a.list[i],tag=p.mission?.name||(p.chart>=0?Atlas.trails[p.chart].name:p.voyage?.name||A.routes[p.r]);
    const note={camp:'Choose a path at camp.',boss:'A new boss is waiting.',learn:'A new lesson is ready.',traveling:'Still traveling.'}[reason]||reason+'.';
    report(tag+' · Party '+(i+1),turns+' turns · Wave '+(p.mission?p.w+p.mission.waves-10:p.w)+' · '+note,p.done?'A:logbook:'+p.serial:'A:fight:'+i)
   }
   T.offline?.(seconds);progress(seconds);P.offline(seconds);District.offline(seconds);if(typeof Saga!=='undefined')Saga.offline(seconds);sync();
   if(seconds>=15&&(active||old.log!==S.log[0])){
    const list=S.log.slice(0,old.log?Math.max(0,S.log.indexOf(old.log)):S.log.length).slice(0,12);
    const deltas=Object.fromEntries(['gold','wood','ore','lunch','fish','potions','shells'].map((k,i)=>[k,S[k]-old.bag[i]]));
    g.morning={seconds:Math.floor(seconds),...deltas,levels:S.heroes.reduce((n,h)=>n+h.lv,0)-old.levels,events:list,pending:true};
   }
  }finally{away=false}
 }
 function tick(dt){
  const changed=progress(dt);
  if(changed&&!modal.open&&['G:training','G:workshop','G:sea','G:home','G:crew'].includes(page))render();
 }
 // New or ready things, by room. See places.js for how marks clear.
 function ready(){
  const s=S.g,free=S.heroes.some(h=>!h.away&&!h.retired&&A.jobXP(h)<150);
  return {
   'G:workshop':S.built.includes('smith')&&s.works.length<benches()&&recipes.some((_,i)=>{const r=recipe(i);return (!r.bell||known(r.bell))&&afford(r.cost)})?['idle']:[],
   'G:training':S.built.includes('yard')&&s.study.length<berths()&&free&&afford(studyCost(0))?['idle']:[],
   'G:invest':projects.map((_,i)=>i).filter(i=>{const c=budget(i);return c&&rank()>s.projects[i]&&afford(c)}).map(i=>'$i'+i+'x'+s.projects[i]),
   'G:temper':known('drowned')&&S.heroes.some(h=>{const c=!h.retired&&!h.away&&forgeCost(h);return c&&afford(c)})?['$t']:[],
   'G:bells':s.bells.map(k=>'b'+k),'G:shelf':Object.keys(s.shelf).map(k=>'k'+k),
   'G:sea':known('sky')?[...islands.filter(a=>open(a.id)&&!s.ports[a.id].wins).map(a=>'i'+a.id),...(links()&&!s.freight?['fleet']:[])]:[],
   'G:tales':S.heroes.filter(h=>{const t=tale(h);return t.met&&!t.done}).map(h=>'m'+h.id),
   'G:home':[...(s.rep>=105&&s.stipend!==S.day?['stipend']:[]),'r'+rank()]
  }
 }
 return {ready,entries,visible,projects,budget,invest,target,savings,forgeCost,temper,orders,cargo,state,heroes,bells,islands,artifacts,labels,groups,treasures,titles,thresholds,roles,jobs,skillNames,recipes,migrate,bonus,rank,rep,earned,sync,known,high,tide,ring,open,island,voyage,cancel,blueprintKnown,blueprint,gear,watch:id=>stamp(id,'watch'),catchFish:id=>stamp(id,'fish'),victory,defeat,afford,settle,hasRole,berths,benches,studyCost,train,recipe,craft,equip,links,freight,progress,tale,resolve,canRetire,retire,offline,tick,get away(){return away}}
})();
