// Headless adventure fixture. Run with --balance to print party benchmarks.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=name=>readFileSync(new URL(name,import.meta.url),'utf8');
const files=[...read('index.html').matchAll(/<script src="([a-z]+\.js)">/g)].map(m=>m[1]);
assert.ok(files.includes('horizons.js'),'Horizon charts must ship in the game');
const src=files.map(read).join('\n').split('try{boot();resume()')[0]
 .replace('return {view,act,migrate,validate,finish,battle,boost,arc,next}', 'return {view,act,migrate,validate,finish,battle,boost,arc,next,board,replay,advice,step,solved}')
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
assert.ok(H.battle(0));
assert.equal(H.battle(1),null);
assert.equal(H.battle(100),null);
g.restore(g.save());
assert.match(g.view('H:well'),/X:send:0/);
tap('X:send:0','A:launch:0');
assert.equal(g.state.a.list[0].horizon,0);
g.restore(g.save());
assert.equal(g.state.a.list[0].mission.boss,'Bucket Knight');
A.offline(36000);
assert.equal(state().floor,4);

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
