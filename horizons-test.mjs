// Headless adventure fixture. Run with --balance to print party benchmarks.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=name=>readFileSync(new URL(name,import.meta.url),'utf8');
const files=[...read('index.html').matchAll(/<script src="([a-z]+\.js)">/g)].map(m=>m[1]);
assert.ok(files.includes('horizons.js'),'Horizon charts must ship in the game');
const src=files.map(read).join('\n').split('try{boot();resume()')[0]
 .replace('return {view,act,migrate,validate,finish,battle,', 'return {board,replay,advice,step,solved,view,act,migrate,validate,finish,battle,')
 .replace('return {ready,init,migrate,validate,view,mounted,act,tick,stats,loot,pass','return {create,ready,init,migrate,validate,view,mounted,act,tick,stats,loot,pass');
const g=Function(`
 const node={close(){},classList:{remove(){},toggle(){},add(){}},querySelector(){},innerHTML:''};
 const document={querySelector:()=>node,addEventListener(){}},addEventListener=()=>{},setTimeout=()=>{};
 ${src}
 render=toast=chrome=pop=()=>{};
 return {A,G,Kit,H:Horizons,action,get state(){return S},get page(){return page},
   start(){fresh();S.flags.started=true;S.sound=false;S.plots[0]={key:'guild',dir:0};A.start()},
   restore(raw){S=validateSave(raw)},save:()=>JSON.stringify({type:key,data:S}),
   view(dest){page=dest;return moduleFor().view()}
 }
`)();
const {A,G,Kit,H}=g;
const tap=(...actions)=>actions.forEach(x=>g.action(x));
const state=()=>g.state.horizons;
function party(level,tier=2,trained=false){
 g.start();
 tap('A:turn:0:0','A:turn:0:0','A:turn:0:1','A:teach:0:2');G.offline(600);
 const s=g.state;
 s.built.push('smith','yard');s.gold=s.lunch=s.potions=100000;
 tap('A:hire');
 s.flags.bell=s.flags.hill=s.flags.scout=true;
 for(const st of s.a.stats)st.win=1;
 G.sync();
 Object.assign(s.a.plans[0],{mode:2,ids:s.heroes.slice(0,3).map(h=>h.id),boss:false,potions:3,campOrder:2});
 for(const [i,h] of s.heroes.slice(0,3).entries()){
  h.lv=level;h.xp=0;
  tap('A:job:'+h.id+':'+[1,2,5][i]);
  const hold=[3,1,0],attack=[8,0,0],link=[9,9,0];
  h.rules=[[hold,link,[6,4,0],attack],[hold,[4,3,0],link,attack],[hold,link,[6,7,0],attack]][i];
  for(const k of level<16?[6,7,2]:level<35?[6,7,8]:[12,13,14])tap('A:buy:'+h.id+':'+k);
  if(trained){
   [1,2,2,1,1,1,1,1].forEach((k,j)=>tap('A:talent:'+h.id+':'+j+':'+k));
   h.temper=3
  }
  if(tier>=0)for(let slot=0;slot<9;slot++){
   const item=Kit.create(tier>=4?3:4,slot,tier);
   item.owner=h.id;s.kit.bag.push(item)
  }
 }
 return s
}
function fight(id){
 const s=g.state;
 assert.ok(H.battle(id),'Unavailable battle '+id);
 tap('X:send:'+id);
 assert.equal(s.a.plans[0].horizon,id);
 tap('A:launch:0');
 const p=s.a.list[0];
 assert.equal(p.horizon,id,'Departure');
 A.offline(36000);
 if(p.pause==='boss'&&p.mission.role===11){
  assert.equal(p.foes.length,3);assert.equal(p.foes[0].role,11);
  assert.ok(p.foes.slice(1).every(f=>f.hp>0&&f.hp<=f.max&&f.max<p.foes[0].max/4))
 }
 if(p.pause==='boss'){tap('A:bossfight:0:2');A.offline(36000)}
 assert.ok(p.done,'Stopped at '+p.pause);
 return p
}
function buildTown(town=6,seasoned=true){
 const s=g.state;
 s.x.lv.fill(town);
 for(const [i,h] of s.heroes.slice(0,3).entries()){
  const track=[10,16,34][i],echo=[8,14,32][i];
  s.careers.book[h.id]={track,echo:seasoned?echo:-1,friend:-1,choice:1,house:0,anchor:0,xp:{[echo]:90},waves:600,wins:60,work:50,trust:100,lessons:0,crews:[60,0]};
  const weapon=s.kit.bag.find(a=>!a.slot&&a.owner===h.id);
  if(weapon)s.careers.items[weapon.id]={exp:600,runes:[0,1,2],evo:seasoned?2:-1,relics:seasoned?[3]:[],fed:0}
 }
}
function benchmark(){
 for(const [tier,trained] of [[-1,false],[2,false],[3,true],[5,true],[3,2],[4,3]]){
  const rows=[];
  for(const id of [0,2,5,100,103,105,108,111,114,117,120,123]){
   const s=party(40,tier,trained),h=state();
   if(trained>1)buildTown(6,trained===3);
   h.floor=id<20?id*5+4:45;
   h.medals.fill(1);
   if(id>=100){
    h.won.fill(1,0,id-100);
    h.ends.fill(1,0,Math.floor((id-100)/6))
   }
   const {power}=H.battle(id);
   const lv=Math.round(power<0?4+(40+power)*.65:30+power*1.3);
   for(const hero of s.heroes)hero.lv=lv;
   const p=fight(id);
   rows.push([lv,p.done==='Victory'?'win':'lost w'+p.w,p.turns,p.units.map(u=>Math.ceil(u.hp)).join('/'),p.xp].join(' '))
  }
  console.log({tier,trained},rows.join(' | '))
 }
}
if(process.argv.includes('--balance'))benchmark();

// Every chart is solvable without hints. Reproduce turns through command
// dispatch, including undo, save restoration and an assisted replay.
function solve(id,assisted=false){
 const dest='H:play:'+id;
 const html=g.view(dest);
 const p=H.board(id);
 assert.equal((html.match(/data-do="H:tap:/g)||[]).length,p.all.length,'Tile count '+id);
 if(assisted)tap('H:hint:'+id);
 for(let n=0;n<=120;n++){
  const s=H.replay(p),i=H.advice(p,s);
  assert.ok(i>=0,'No path '+id);
  if(assisted)assert.match(g.view(dest),/hz-aim/);
  const cmd='H:tap:'+id+':'+i+':'+n;
  tap(cmd);
  if(g.page!==dest){
   if(id<200)assert.equal(state().medals[id],assisted?1:2,'Medal '+id);
   else assert.equal(state().passed[id-200],1);
   return
  }
  if(n===0&&id===0){
   tap(cmd);
   assert.equal(state().moves[0].length,1,'Ignore a duplicate tap');
   g.restore(g.save());
   assert.deepEqual(state().moves[0],[i]);
   tap('H:undo:0');assert.equal(state().moves[0].length,0);tap(cmd)
  }
 }
 assert.fail('Too many moves '+id)
}
// Begin at the ferry with an underleveled solo party. Failure must preserve
// the checkpoint, clear the haul and still leave exactly one real retry.
const poor=party(1,-1);
poor.a.plans[0].ids=[0];
poor.a.stats[4].win=0;
poor.lunch=poor.potions=0;
assert.equal(H.arc(),1);
assert.equal(H.next(),null);
state().floor=4;state().streak=4;state().cache=10;
const defeat=fight(0);
assert.equal(defeat.done,'Party fell');
assert.equal(state().floor,4);
assert.equal(state().cache,0);
assert.equal(H.training(defeat).to,'A:route:0:0');
assert.ok(H.battle(0));
assert.equal(H.battle(1),null);
assert.equal(H.battle(100),null);
g.restore(g.save());
assert.match(g.view('H:well'),/X:send:0/);
tap('X:send:0','A:launch:0');
assert.equal(g.state.a.list[0].horizon,0);
const oldMission=g.state.a.list[0].mission;
for(const key of ['charted','story','gift','letter'])delete oldMission[key];
assert.equal(H.reward(g.state.a.list[0]),1);
g.restore(g.save());
assert.equal(g.state.a.list[0].mission.boss,'Bucket Knight');
A.offline(36000);
assert.equal(state().floor,4);

// The party that lost gets the training trip. The recommendation is a cleared
// crossing at their current level, never a later gate or this same loss.
const learner=party(54,-1);
const routeBook=state();
routeBook.won.fill(1,0,8);routeBook.ends[0]=1;
routeBook.medals.fill(1,100,126);
learner.a.plans[0].ids=[0];
learner.potions=learner.lunch=0;
const wall=fight(108);
assert.equal(wall.done,'Party fell');
assert.match(g.view('A:fight:0'),/Lv 73/);
const advice=H.training(wall);
assert.equal(advice.to,'X:send:104:0');
assert.match(advice.text,/Party Lv 54/);
assert.match(advice.text,/Folded Fort/);
assert.match(advice.title,/Kettle Strait/);
tap(advice.to);assert.equal(learner.a.plans[0].horizon,104);
const alternate=H.findHelp(wall);
assert.equal(alternate.to,'go:H:play:126');
assert.equal(H.battle(108).gift,0);
solve(126,true);
assert.equal(H.battle(108).gift,3);
assert.equal(wall.mission.gift,0,'A later find cannot rewrite the failed fight');
assert.equal(H.findHelp(wall),null);
const crew=learner.heroes[0];
crew.lv=73;assert.equal(H.training(wall),null);
crew.lv=54;
const other=H.training({...wall,i:1});
assert.equal(other.to,'X:send:104:1');
tap(other.to);assert.equal(learner.a.plans[1].horizon,104);
g.restore(g.save());

// Test the two different messages from the ferryman, including their effect
// on a subsequent boss. An immediate reload cannot change either the letter
// or the boss assistance. This fixture starts with a wounded, living hero.
for(const choice of [1,2]){
 party(60,-1);
 const marks=state();
 marks.won.fill(1,0,6);marks.medals.fill(1,100,120);
 tap('H:choose:0:'+choice);
 assert.equal(marks.ends[0],0,'Previewing a letter must not commit it');
 tap('H:end:0:'+choice,'H:end:0:'+(3-choice));
 assert.equal(marks.ends[0],choice);
 assert.equal(marks.crowns,10);
 g.restore(g.save());
 assert.match(g.view('H:act:1'),choice===1?/ferry crews/:/free ferry/);
 const u={hp:50,max:100,mp:1,mana:5},f={hp:100,max:100,arm:4};
 const p={mission:H.battle(106),foes:[f],w:10,link:0,round:1,log:[],blocks:0};
 H.intent(p,f,[u]);
 assert.equal(p.link,choice===1?30:0);
 assert.equal(u.hp,choice===2?60:50)
}

// Guarding the lightning buys a round. Unblocked lightning does not. Paper
// towers keep the fort standing until the last one falls.
{
 const f={hp:100,max:100,arm:4},p={mission:H.battle(105),foes:[f],w:10,link:0,round:3,log:[],blocks:1};
 H.intent(p,f,[]);
 assert.equal(f.heavy,true);assert.match(H.tell(p),/Third beat/);
 const missed=structuredClone(p);
 missed.round++;H.intent(missed,missed.foes[0],[]);
 assert.ok(!missed.foes[0].stun);
 p.blocks++;p.round++;H.intent(p,f,[]);
 assert.ok(f.stun);assert.equal(f.arm,0);
 state().won.fill(1,6,8);state().medals.fill(1,120,126);
 const fort={hp:100,max:100,arm:6},q={mission:H.battle(108),foes:[fort,{hp:0},{hp:8}],w:10,link:0,round:2,blocks:0,log:[]};
 H.intent(q,fort,[]);assert.ok(!fort.stun);assert.match(H.tell(q),/\+3 damage/);
 q.foes[2].hp=0;q.round++;H.intent(q,fort,[]);
 assert.ok(fort.stun);assert.equal(fort.arm,0);
 fort.stun=false;q.round++;H.intent(q,fort,[]);
 assert.ok(!fort.stun,'A crumbled wall cannot keep stunning the boss')
}

// An under-levelled crew must get a new plan when the same outing fails twice.
{
 const partyAtTable=party(118,-1),charts=state();
 charts.won.fill(1,0,20);charts.ends.fill(1);charts.medals.fill(1);
 partyAtTable.lunch=0;partyAtTable.potions=3;
 const first=fight(120);
 assert.equal(first.mission.name,'The Long Table');
 assert.ok(first.failure);
 const second=fight(120),alternate=A.recovery(second);
 assert.ok(second.failure);
 assert.match(alternate.title,/^Train at /);
 assert.equal(alternate.to,H.training(second).to);
 tap(alternate.to);assert.notEqual(partyAtTable.a.plans[0].horizon,120)
}
// Typical post-Starfall Auto rules and a few mixed finds. This run uses no
// Link rule, ascensions, advanced classes, temporary levels or maxed village.
// Restock food between trips and solve the lost letters with hints.
function campaign(){
 const s=party(39,-1);
 const kit=[
  [[2,7,4],[3,2,0],[3,3,0],[4,0,4]],
  [[2,2,0],[2,0,2],[3,6,1],[3,1,0]],
  [[2,3,3],[2,0,1],[2,8,0],[3,1,1],[3,5,4]]
 ];
 const guard=[1,1,0],attack=[8,0,0];
 for(const [j,h] of s.heroes.slice(0,3).entries()){
  tap('A:job:'+h.id+':'+[0,1,3][j]);
  Object.assign(h,{blade:18,shield:17,mail:16,talents:[1,2,2],spd:[5,3,7][j],borrow:j===0?3:0,
   rules:[[guard,[0,3,0],[2,2,0],attack],[guard,[3,1,0],[6,4,0],attack],[guard,[3,1,0],[5,5,0],attack]][j]});
  for(const [set,slot,tier] of kit[j]){
   const v=Kit.create(set,slot,tier);v.owner=h.id;s.kit.bag.push(v)
  }
 }
 const losses=[],arrivals=[];
 for(let i=0;i<24;i++){
  for(let j=0;j<3;j++)solve(100+i*3+j,true);
  arrivals.push(s.heroes[0].lv);
  for(let n=0;;n++){
   const p=fight(100+i);
   if(p.done==='Victory'){losses.push(n);break}
   assert.ok(n<5,p.mission.name+' took more than five losses');
   const trip=H.training(p);
   if(trip?.to.startsWith('X:send:')){
    const id=Number(trip.to.split(':')[2]);
    assert.ok(state().won[id-100]);
    assert.equal(fight(id).done,'Victory')
   }
  }
  if(i%6===5)tap('H:end:'+Math.floor(i/6)+':1')
 }
 assert.ok(arrivals[5]>=53&&arrivals[5]<=61,'Sixth Light arrival '+arrivals[5]);
 assert.ok(arrivals[8]>=69&&arrivals[8]<=77,'Folded Fort arrival '+arrivals[8]);
 assert.equal(H.arc(),6);
 console.log('Post-Starfall Auto · arrivals '+arrivals[5]+' / '+arrivals[8]+' / '+arrivals[23]+' · '+losses.reduce((a,b)=>a+b,0)+' defeats · longest run '+Math.max(...losses))
}
campaign();

// Seed a high-level party to isolate route continuity from the leveling curve.
// The benchmark above checks the same fights at a range of gear strengths.
party(155,4,true);buildTown(9);
const old=JSON.parse(g.save());delete old.data.horizons;
g.restore(JSON.stringify(old));assert.equal(state().floor,0);
const fresh=g.save();g.restore(fresh);assert.equal(g.save(),fresh);
assert.equal(H.arc(),2);
assert.equal(H.battle(0),null);
assert.equal(H.battle(100),null);
assert.equal(H.battle(124),null);
assert.equal(H.battle(9999),null);
const prior=g.state.a.stats[4].win;
const cases=[];
function win(id){
 const p=fight(id);
 assert.equal(p.done,'Victory','Auto fight '+id+' failed at '+p.w);
 const after=g.save();H.finish(p);
 const duplicate=structuredClone(p);delete duplicate.mailHandled;
 H.finish(duplicate);
 assert.equal(g.save(),after,'Duplicate completion');
 assert.equal(g.state.a.stats[4].win,prior,'Preserve Starfall');
 cases.push(p.turns)
}
for(let id=0;id<100;id++){
 assert.match(g.view('H:well'),/Ancient Well/);
 assert.equal(state().floor,id);
 if(id%5===4){
  if(id===4){
   assert.equal(state().cache,10);
   tap('H:bank');assert.equal(state().cache,0)
  }
  win(Math.floor(id/5));assert.equal(state().cache,0)
 }else{
  if(id<4)solve(id,true);
  solve(id)
 }
 H.validate()
}
assert.equal(state().floor,100);assert.equal(H.boost().hp,10);
for(let i=0;i<24;i++){
 const a=Math.floor(i/6),chart=100+i*3;
 assert.equal(H.next().to,'go:H:site:'+i);
 assert.equal(H.arc(),a+2);
 assert.match(g.view('H:act:'+a),new RegExp('go:H:site:'+i+'"'));
 assert.match(g.view('H:site:'+i),/Complete both surveys/);
 solve(chart);assert.equal(H.battle(i+100),null);
 solve(chart+1);solve(chart+2);
 assert.match(g.view('H:site:'+i),new RegExp('X:send:'+(100+i)+'"'));
 win(100+i);assert.equal(state().won[i],1);
 win(124+i);assert.equal(state().gold[i],1);
 assert.match(g.view('H:post'),new RegExp('H:mail:'+i+'"'));
 if(i%6===5){
  assert.equal(H.next().to,'go:H:end:'+a);
  assert.match(g.view('H:end:'+a),/Choose once/);
  tap('H:end:'+a+':1','H:end:'+a+':2');
  assert.equal(state().ends[a],1);
  g.restore(g.save())
 }
}
assert.equal(H.arc(),6);assert.equal(state().medals.filter(x=>x===2).length,152);
assert.deepEqual(state().mail,[0,1,2]);tap('H:mail:3');assert.equal(state().mail.length,3);
tap('H:mail:1','H:mail:6');assert.deepEqual(state().mail,[0,2,6]);
for(let i=0;i<5;i++)for(let n=0;n<4;n++)tap('H:build:'+i);
assert.deepEqual(state().build,[4,4,4,4,4]);
for(let r=0;r<12;r++){
 for(let i=0;i<5;i++){
  const id=200+i+r*5;
  assert.match(g.view('H:beyond'),new RegExp('go:H:play:'+(200+i)+'"'));
  solve(200+i);win(id);
  assert.equal(state().ranks[i],r+1);
  assert.equal(H.battle(id),null,'Stale victory');
 }
}
assert.equal(H.next(),null);assert.match(g.view('H:beyond'),/The Last Post/);
g.restore(g.save());
for(const [field,bad] of [['floor',101],['medals',[3]],['mail',[2,2]],['moves',{100:[-1]}],['ranks',[2]],['ends',[3,1,1,1]]]){
 const envelope=JSON.parse(g.save());envelope.data.horizons[field]=bad;
 assert.throws(()=>g.restore(JSON.stringify(envelope)),field)
}
// Optional exhaustive generator regression. The main run checks all fixed
// charts, plus the first twelve ranks of every house.
if(process.argv.includes('--all-seeds')){
 for(let r=0;r<1200;r++)for(let i=0;i<5;i++){
  state().ranks[i]=r;
  const p=H.board(200+i);
  let v=p.init;
  for(let n=0;n<120&&!H.solved(p,v);n++)v=H.step(p,v,H.advice(p,v));
  assert.ok(H.solved(p,v)&&v.cost<=p.budget,'Unsolvable trial '+i+' rank '+r)
 }
 console.log('Solved every ascension layout within target.')
}
console.log('100 Well floors, 24 chapters, 24 night crossings and 60 ascensions · '+cases.length+' real Auto victories · '+cases.reduce((n,x)=>n+x,0)+' actions');
