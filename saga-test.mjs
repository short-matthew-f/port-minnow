// Play all nine local stories with the same action entry point as a tap.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const game=[...read('index.html').matchAll(/<script src="([a-z]+\.js)">/g)].map(m=>read(m[1])).join('\n').split('try{boot();resume()')[0];
const g=Function(`
 const node={close(){},classList:{remove(){},toggle(){},add(){}},querySelector(){},innerHTML:''};
 const document={querySelector:()=>node,addEventListener(){}},addEventListener=()=>{},setTimeout=()=>{};
 ${game}
 render=toast=chrome=()=>{};
 fresh();S.flags.started=true;S.sound=false;S.plots[0]={key:'guild',dir:0};page='town';A.start();
 return {A,G,Saga,R:Roads,cmd:action,get S(){return S},get page(){return page},
   view:()=>moduleFor().view(),validate:data=>validateSave(JSON.stringify({type:key,data})),
   reload(){S=this.validate(S)}}
`)();
const {A,G,R,Saga}=g,tap=(...keys)=>keys.forEach(g.cmd),x=()=>g.S.x,m=()=>x().mill;
const click=(...keys)=>keys.forEach(k=>{assert.ok(g.view().includes('data-do="X:'+k+'"'),'Missing '+k+' at '+g.page);tap('X:'+k)});
const area=z=>tap('go:X:area:'+z);
tap('A:turn:0:0','A:turn:0:0','A:turn:0:1','A:teach:0:2');G.offline(600);
const old=structuredClone(g.S);
for(const k of ['x','farm','careers','horizons'])delete old[k];
assert.deepEqual(g.validate(old).a.list,old.a.list);
g.S.flags.hill=g.S.flags.bell=g.S.flags.letter=true;
area(0);assert.doesNotMatch(g.view(),/X:lead/);
R.record(0).win=1;
assert.equal(Saga.lead(2).title,'The fifth sack');
tap('go:town');assert.match(g.view(),/go:X:area:0/);area(0);
g.S.fish=0;click('lead:0');assert.equal(g.S.fish,0);
assert.ok(!Saga.lead(2));
assert.deepEqual(m().packed,[[0],[0]]);
g.S.wood=100;g.S.ore=100;g.S.shells=100;g.S.lunch=3;
click('lead:1','lead:2');
const after=g.S.ore;tap('X:lead:1');assert.equal(g.S.ore,after);
tap('go:X:cellar');click('spin:1','chute');assert.equal(m().floor,1);assert.doesNotMatch(g.view(),/X:hook/);
R.record(4).win=1;area(1);click('side:1:1','row:2');assert.equal(m().ferry,0);
for(const n of [1,0,2,1,3,0,1])click('row:'+n);
assert.ok(Saga.restored(1));g.reload();
tap('go:X:cellar');click('hook','hook','hook','catch','meal:2','bug:0','bug:1','bug:1','bug:1');
assert.equal(m().floor,4);click('meal:1');assert.equal(m().kitchen,3);
assert.doesNotMatch(g.view(),/X:chime/);
// A returning player who cleared bell bosses before the road system has access too.
for(const i of [2,3,4])g.S.a.stats[i].win=1;
area(2);const egg=g.S.farm.egg;click('light:1','light:2','light:3','light:6');
tap('X:light:6');assert.equal(g.S.farm.egg,egg+1);
area(3);click('side:3:1');
for(const [a,b] of [[0,1],[1,2],[2,0],[1,2],[0,1],[1,2],[2,0]]){
 if(m().source!==a)click('pour:'+a);
 click('pour:'+b)
}
assert.deepEqual(m().tanks,[4,4,0]);
area(4);click('hour:1','hour:3');g.reload();click('hour:0','hour:2');
area(5);for(const j of [0,1,2,1,2,0,1,2,0,1,2,0])click('voice:'+j);
assert.ok(Saga.restored(5));
tap('go:X:cellar');click('chime:0','chime:2','chime:1','chime:0');
assert.equal(m().floor,5);
area(6);click('side:6:1','lift:0','lift:1','lift:5');
area(7);click('side:7:1','post:0','post:1','post:2');
area(8);click('star:0','star:1','star:2','star:2','signal:1');
assert.deepEqual(x().done,Array(9).fill(1));g.reload();
area(1);assert.match(g.view(),/go:X:area:0/);assert.doesNotMatch(g.view(),/go:X:cellar/);
tap('go:town');assert.doesNotMatch(g.view(),/x-invite/);
tap('go:X:bag:0');click('pack:0:1');
assert.deepEqual(m().packed,[[0,1],[0]]);
tap('A:route:0:0','A:launch:0');
const party=g.S.a.list[0];assert.ok(party.boon.pie&&party.boon.rope&&party.boon.harmony);
assert.equal(party.boon.atk,3);
area(8);click('signal:0');assert.equal(party.boon.atk,3);
tap('A:recall:0','go:X:crew');click('out:0');assert.equal(A.locate(g.S.heroes[0]),'X:crew');
const wood=g.S.wood;g.reload();G.offline(601);assert.ok(g.S.wood>wood);assert.equal(g.S.heroes[0].away,'');
const saved=g.S.wood;G.offline(800);assert.equal(g.S.wood,saved);
tap('go:X:site:0');g.S.gold=0;tap('X:raise:0');assert.equal(Saga.level(0),0);
g.S.gold=g.S.wood=g.S.ore=g.S.shells=1e8;
for(let i=0;i<8;i++)for(let j=0;j<13;j++)tap('X:raise:'+i);
assert.deepEqual(x().lv,Array(8).fill(12));g.reload();
for(const edit of [q=>q.x.lv[1]=13,q=>q.x.mill.packed[0]=[1,1],q=>q.x.mill.tanks[0]=-1,q=>q.x.borough.teams=[{h:0,j:3,m:0,left:45}]]){
 const bad=structuredClone(g.S);edit(bad);assert.throws(()=>g.validate(bad))
}
console.log('Nine restorations, all five cellar landings, two provision slots, 96 town upgrades, outrider returns and existing save migration passed.');
