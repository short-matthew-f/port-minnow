// Exercise the actual UI actions against a blank guild, including new-boss waits.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const src=readFileSync(new URL('adventure.js',import.meta.url),'utf8');
const S={heroes:[],flags:{},crossings:[],gold:15,ore:8,wood:16,built:['guild'],lunch:0,potions:2,shells:0};
const A=Function('S',`
 const no=()=>{},modal={open:false},toast=no,report=no,sound=no,go=no,closePop=no,render=no,save=no,chrome=no;
 const cross=x=>{S.crossings.push(x);S.flags.hill=true};
 const page='W:pier';
 ${src}
 return A
`)(S);
const act=(...events)=>events.forEach(x=>A.act('A:'+x));
A.init();
A.start();
const a=S.a;
assert.equal(a.list[0].foes[0].hp,8);
act('turn:0:0','turn:0:0');
assert.equal(a.list[0].w,2);
assert.ok(a.list[0].foes[0].heavy);
act('turn:0:1');
assert.equal(a.list[0].pause,'learn');
assert.equal(a.list[0].blocks,1);
act('teach:0:2');
assert.deepEqual(S.heroes[0].rules[0],[1,1,0]);
function run(){
 for(let i=0;i<365;i++){
  const p=a.list[0];
  if(p.done){
   assert.notEqual(p.done,'Turn limit reached');
   return p
  }
  if(p.pause){
   const frozen=JSON.stringify(p);
   A.tick(2);
   assert.equal(JSON.stringify(p),frozen);
   if(p.pause==='camp')act('path:0:1');
   if(p.pause==='boss')act('bossfight:0:2')
  }
  A.tick(2)
 }
 throw Error('Unexpected stall')
}
assert.equal(run().done,'Party fell');
assert.ok(S.gold>=26);
S.built.push('smith','yard');
assert.equal(S.heroes[1].name,'Nell');
act('buy:0:2','member:0:1');
assert.equal(S.heroes[0].shield,2);
for(let r=0;r<6;r++){
 assert.ok(A.open(r));
 for(let n=0;n<20&&!A.cleared(r);n++){
  if(S.flags.scout&&a.plans[0].ids.length===2)act('member:0:2');
  act('route:0:'+r);
  a.plans[0].checkpoint=!!a.stats[r].camp;
  act('launch:0');
  assert.ok(A.status(0).busy);
  const out=run();
  if(out.done==='Victory')assert.ok(out.reel.length);
  assert.equal(S.heroes.filter(h=>h.away).length,0);
  for(const piece of r>=2?[6,7,2]:[3,2,1])for(let id of a.plans[0].ids)act('buy:'+id+':'+piece)
 }
 assert.ok(A.cleared(r),A.routes[r])
}
assert.ok(S.flags.bell&&S.flags.scout&&S.flags.hill);
assert.deepEqual(S.crossings,['pass']);
assert.ok(a.history.length<=12);
S.gold=100000;
for(let i=0;i<50;i++)act('hire');
assert.equal(S.heroes.length,45);
assert.equal(new Set(S.heroes.map(h=>h.id)).size,45);
act('job:1:2','job:1:1','borrow:1:3');
assert.equal(S.heroes[1].borrow,3);
assert.equal(S.heroes[1].job,'Knight');
act('launch:0','launch:1');
assert.equal(A.status(1).busy,false);
act('member:1:1','member:1:3','launch:1');
assert.equal(A.status(1).busy,true);
assert.equal(S.heroes.filter(h=>h.away).length,4);
act('recall:0','recall:1');
assert.ok(S.heroes.every(h=>!h.away));
console.log('Pip, teaching, losses, two parties, all six routes, boss recordings, job borrowing and roster capacity passed.');

// A deterministic second guild covers exact replay, mastery and offline limits.
const state={heroes:[],flags:{},crossings:[],gold:10000,ore:0,wood:0,built:['guild','smith','yard'],lunch:0,potions:3,shells:0};
const G={
 tide:()=>['ferry'],voyage:()=>null,gear:()=>-1,bonus:()=>1,
 victory(){this.wins++},defeat(){this.losses++},wins:0,losses:0
};
const game=Function('S','G',`
 const no=()=>{},modal={open:false},toast=no,report=no,sound=no,go=no,closePop=no,render=no,save=no,chrome=no;
 const panel=(t,body)=>t+' '+body,b=(id,t)=>t,face=no,bar=no,ico=no,unavailable=no,shortfall=no;
 let page='town';
 ${src}
 return {A,view:name=>{page='A:'+name;return A.view()}}
`)(state,G);
const api=game.A;
const tap=(...events)=>events.forEach(x=>api.act('A:'+x));
api.init();api.start();
const {a:g,heroes:crew}=state;
const pip=crew[0],party=()=>g.list[0];
assert.deepEqual(party().hazards,[],'Opening outing stays calm');
tap('turn:0:0','turn:0:0','turn:0:1','teach:0:2');
api.offline(1000);
assert.equal(party().done,'Party fell');
assert.equal(G.losses,1);
assert.ok(party().failure);
assert.ok(party().check.moves.length);
assert.ok(g.book[0]&&g.book[1]);
const frozen=JSON.stringify(state);
assert.match(game.view('drill:1'),/Party fell/);
assert.equal(JSON.stringify(state),frozen,'Replay must not change live game state');
tap('learn:0:1');
assert.deepEqual(pip.rules[0],[3,1,0]);
// With Guard now covering all pounces, the fatal round is two light hits.
tap('coach:0:8');assert.deepEqual(pip.rules[0],[13,1,0]);
assert.match(game.view('drill:1'),/Still standing/);
assert.match(game.view('drill:1'),/Party fell/);
tap('copy:1');
assert.deepEqual(crew[1].rules,pip.rules);
tap('buy:0:2','route:0:0','launch:0');
const p=party(),slime=p.foes[0];
assert.deepEqual(p.hazards,['frost']);
const beforeHP=p.units[0].hp;
tap('turn:0:1');
assert.equal(p.units[0].hp,beforeHP-1);
assert.equal(slime.hp,8,'No riposte against normal hits');
slime.heavy=true;
tap('turn:0:1');
assert.equal(p.units[0].hp,beforeHP-1);
assert.equal(slime.hp,4,'Perfect guard counters a pounce');
tap('recall:0');
api.master(pip,75);
tap('special:0:1','job:0:1','passive:0:1');
assert.equal(pip.passive,1);
assert.equal(api.jobXP(pip),0);
assert.equal(api.master(pip,200),150);
tap('special:0:3','member:0:1','launch:0');
tap('turn:0:0','turn:0:0');
assert.equal(api.jobXP(crew[1]),2,'Carried Mentor grants job XP to a teammate');
tap('recall:0');
pip.lv=crew[1].lv=50;
pip.rules=crew[1].rules=[[8,8,0],[8,0,0]];
g.plans[0].potions=3;g.plans[0].boss=false;g.plans[0].mode=2;
g.plans[0].goal=1;
G.tide=()=>[];
tap('launch:0');
api.offline(5000);
assert.equal(party().pause,'camp');
assert.equal(state.potions,3);
tap('path:0:1');
api.offline(5000);
assert.equal(party().pause,'boss');
assert.ok(g.bonds['0:1']>=8);
tap('bossfight:0:2');
api.offline(5000);
assert.equal(state.potions,3);
assert.equal(party().done,'Victory');
assert.equal(G.wins,1);
assert.ok(party().loot.some(x=>x.includes('Challenge met')));
assert.equal(crew[2].spd,7);
g.stats[4].win=1;g.stats[5].win=45;
G.voyage=()=>({id:1,name:'Anvil Rock',level:2,trait:'armor'});
tap('route:0:5','launch:0');
const islandHP=party().foes[0].max;
assert.equal(party().depth,0);
assert.equal(party().voyage.name,'Anvil Rock');
assert.deepEqual(party().hazards,['armor']);
G.voyage=()=>null;
tap('recall:0','launch:0');
assert.equal(party().depth,45);
assert.ok(party().foes[0].max>islandHP);
assert.deepEqual(party().hazards,['frost']);
tap('recall:0');
// Legacy saves can be part-way through a fight and lack the new dictionaries.
delete g.bonds;delete g.book;delete g.counts;
delete pip.mastery;delete pip.paths;delete pip.passive;
crew[1].retired=true;crew[1].away='Mentor';crew[2].spd=4;
tap('route:0:0');
api.migrate();api.migrate();
assert.equal(crew[2].spd,7);
assert.deepEqual(g.plans[0].ids,[0]);
assert.equal(api.locate(crew[1]),'G:crew');
assert.equal(api.jobXP(pip),0);
assert.ok(g.book[0]);
assert.match(game.view('mastery:0'),/Knight · Bash/);
assert.ok(game.view('mastery:0:0').includes('Mentor'));
console.log('Training replay, guard timing, cross-job mastery, offline pauses, objectives, voyages and legacy saves passed.');

// Hundredths are part of the saved battle, even before a trinket can add a
// whole HP. Small gains accumulate without fractional currency in the bag.
pip.job='Apprentice';pip.borrow=3;pip.lv=1;pip.xp=0;pip.shield=0;pip.blade=0;pip.mail=0;
g.plans[0].mode=0;g.plans[0].potions=0;g.plans[0].goal=0;
G.bonus=k=>['gold','xp'].includes(k)?1.02:1.01;
g.fractions={};
tap('launch:0');
assert.equal(party().units[0].hp,23.23);
tap('turn:0:0');
assert.equal(party().foes[0].hp,3.96);
assert.equal(party().units[0].hp,21.23);
tap('turn:0:0');
assert.deepEqual(g.fractions,{gold:12,xp:10});
party().units[0].hp=5;
tap('turn:0:3');
assert.equal(party().units[0].hp,8.11);
tap('recall:0');
const coin=state.gold;
for(let i=0;i<9;i++)tap('launch:0','turn:0:0','turn:0:0','recall:0');
assert.equal(state.gold-coin,55);
assert.deepEqual(g.fractions,{gold:20,xp:0});
G.bonus=()=>1;
pip.shield=2;pip.rules=[[8,1,0]];g.plans[0].mode=2;
tap('launch:0');api.offline(10000);
assert.equal(party().done,'Party fell','Always Guard with a buckler is not invulnerable');
assert.ok(party().worst.n>0);
assert.ok(game.view('logbook:'+party().serial).includes('Biggest hit'));
tap('preset:0');
assert.ok(game.view('drill:'+party().serial+':0').includes('Saved program'));
console.log('Fractional trinkets, carry, defeat coaching and the Guard-only regression passed.');

// A stock high-level team must benefit from clearing a later route. Keep
// heroes at the same level, ignore menus and run all ten waves every time.
const routesTeam=S.heroes.filter(h=>h.id<3);
a.plans[0].ids=[0,1,2];
const expedition=r=>{
 for(const h of routesTeam){h.lv=80;h.xp=0}
 a.stats[5].win=0;
 act('route:0:'+r,'launch:0');
 const p=run();
 assert.equal(p.done,'Victory',A.routes[r]);
 return p
};
let previous={gold:0,xp:0};
for(let r=0;r<6;r++){
 const p=expedition(r),minutes=p.turns*1.55/60;
 for(const kind of ['xp','gold']){
  assert.ok(p[kind]/minutes>previous[kind],A.routes[r]+' must improve '+kind+' per minute');
  previous[kind]=p[kind]/minutes
 }
}
console.log('Full-route yield increases from Gull Beach through the Reef.');
let cancelIndex=-1;
G.cancel=i=>{cancelIndex=i};
tap('route:0:5','route:0:0');
assert.equal(cancelIndex,0,'Changing off Reef clears the selected voyage');

// The same trained party can leave one set of orders overnight. No call to
// path or bossfight is made on its behalf by the test.
{
 const plan=g.plans[0];
 delete plan.campOrder;
 api.migrate();
 assert.equal(plan.campOrder,0);
 pip.lv=85;pip.rules=[[8,0,0]];plan.mode=2;plan.checkpoint=false;
 const night=8*3600;
 tap('launch:0');api.offline(night);
 assert.equal(party().pause,'camp');
 assert.equal(party().w,6);
 tap('path:0:1');
 const manual=structuredClone(party().units);
 tap('recall:0');
 plan.campOrder=2;
 tap('launch:0');
 for(let j=0;j<100&&party().w<6;j++)api.tick(2);
 assert.equal(party().path,'cliff');
 assert.deepEqual(party().units,manual,'Auto must give exactly the same refill');
 api.offline(night);
 assert.equal(party().done,'Victory');
 for(const checkpoint of [false,true])for(const campOrder of [1,2]){
  Object.assign(plan,{checkpoint,campOrder});
  tap('launch:0');const serial=party().serial;
  api.offline(night);api.offline(night);
  assert.equal(party().serial,serial);
  assert.equal(party().path,campOrder===1?'sand':'cliff');
  assert.equal(party().done,'Victory')
 }
 plan.mode=1;tap('launch:0');assert.equal(party().pause,'camp');tap('recall:0');
 Object.assign(plan,{mode:2,checkpoint:false,goal:6,campOrder:1});
 assert.match(game.view('plan:0'),/requires the long path/);
 plan.stop=1;tap('launch:0');api.offline(night);
 assert.equal(party().done,'Returned at camp');
 plan.stop=0;tap('route:0:1','launch:0');api.offline(night);
 assert.equal(party().pause,'boss');
 console.log('Eight-hour camp orders, refill, checkpoint, manual and new boss stops passed.')
}

// Replay the same full outings twice, spending only the opening purse and what
// the party actually earns. No camp shortcuts, minigames, supplies or boosts.
const islandList=Function(readFileSync(new URL('guild.js',import.meta.url),'utf8')+';return G.islands')();
function routeCheck(taught,sail=false){
 let destination=null;
 const s={heroes:[],flags:{},crossings:[],gold:15,ore:8,wood:16,built:['guild'],lunch:0,potions:2,shells:0};
 const api=Function('S','G',`
  const no=()=>{},modal={open:false},toast=no,report=no,sound=no,go=no,closePop=no,render=no,save=no,chrome=no;
  const cross=x=>{S.crossings.push(x);S.flags.hill=true},page='town';
  ${src}
  return A
 `)(s,{voyage:()=>destination});
 const input=(...buttons)=>buttons.forEach(x=>api.act('A:'+x));
 api.init();api.start();
 const a=s.a,plan=a.plans[0],counts=[];
 input('turn:0:0','turn:0:0','turn:0:1','teach:0:2');
 api.offline(3600);assert.equal(a.list[0].done,'Party fell');
 s.built.push('smith','yard');
 input('buy:0:2','member:0:1');
 plan.campOrder=2;
 const guard=[3,1,0],link=[9,9,0],attack=[8,0,0];
 const tactics=[
  [guard,link,[6,4,0],attack],
  [guard,[4,3,0],link,attack],
  [guard,link,[6,7,0],attack]
 ];
 function clear(r,limit){
  assert.ok(api.open(r));
  for(let n=1;n<=limit;n++){
   if(s.flags.scout&&!plan.ids.includes(2))input('member:0:2');
   input('route:0:'+r,'launch:0');
   const p=a.list[0];
   assert.ok(api.status(0).busy);
   if(destination?.id===0){
    assert.equal(p.foes.length,2,'Marigold sends an extra flier');
    assert.equal(p.foes[1].max,Math.ceil(p.foes[0].max/2),'Only the extra flier has half health')
   }
   api.offline(3600);
   if(p.pause==='boss'){input('bossfight:0:2');api.offline(3600)}
   assert.ok(p.done);assert.notEqual(p.done,'Turn limit reached');
   assert.equal(p.pots,0);assert.equal(p.skipped,false);
   assert.ok(s.heroes.every(h=>!h.away));
   for(const piece of r>=2?[6,7,2,12,13,14]:[3,2,1])for(const id of plan.ids)input('buy:'+id+':'+piece);
   assert.ok(s.gold>=0);
   if(p.done==='Victory'){assert.ok(p.reel.length);return n}
  }
  assert.fail(api.routes[r]+' missed its '+limit+'-attempt limit')
 }
 for(let r=0;r<6;r++){
  if(r===2&&taught){
   input('job:0:1','job:1:2','job:2:5');
   assert.deepEqual(s.heroes.map(h=>h.job),['Knight','Medic','Mage']);
   for(const h of s.heroes)h.rules=structuredClone(tactics[h.id])
  }
  if(r===5&&sail){
   const attempts=[];
   for(const island of islandList){
    destination=island;
    attempts.push(clear(5,island.id===0?10:6))
   }
   return attempts
  }
  counts.push(clear(r,taught?6:12))
 }
 return counts
}
const coached=routeCheck(true),starting=routeCheck(false);
for(const r of [3,4])assert.ok(starting[r]>=2*coached[r],A.routes[r]+' should reward better tactics');
console.log('Attempts by route · taught '+coached.join('/')+' · defaults '+starting.join('/'));

const islands=routeCheck(true,true);
assert.equal(islands.length,6);
console.log('Fresh from Peak · island attempts '+islands.join('/'));
