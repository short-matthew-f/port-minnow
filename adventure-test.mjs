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
 for(let n=0;n<12&&!A.cleared(r);n++){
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
