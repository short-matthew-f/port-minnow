import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

// Exercise the actual transactions against a tiny in-memory version of the shell.
const src=readFileSync(new URL('trade.js',import.meta.url),'utf8')
const {T,S,notes}=Function(`
 const S={gold:100,wood:32,ore:0,fish:0,rare:2,shells:10,lunch:0,flags:{bell:true},crossings:[],
  heroes:[{id:1,name:'Pip',job:'Knight'},{id:2,name:'Nell',job:'Ranger'}],
  built:['smoker','market','track'],day:1};
 const page='T:race',notes=[],num=String,noop=()=>{},go=noop,back=noop,render=noop,toast=noop,
  panel=(t,body)=>body,face=noop,ico=noop,b=(cmd,html)=>'<button data-do="'+cmd+'">'+html+'</button>',
  sound=noop,chrome=noop,save=noop,$=()=>({}),report=(...args)=>notes.push(args);
 function cross(route){S.flags.hill=true;S.crossings.push(route)}
 ${src};
 return {T,S,notes}
`)()
T.init()
const doIt=(...cmds)=>cmds.forEach(cmd=>T.act('T:'+cmd))
const t=S.t

// The two example contracts in the design document.
doIt('buy:10','open','deal')
for(let i=0;i<4;i++)doIt('adj:till:price:-1')
doIt('deal','shut')
assert.equal(S.gold,114)
S.fish=500
doIt('half','split')
assert.deepEqual([S.gold,S.lunch,S.fish,S.rare],[1174,20,0,2])

// A held order never consumes a protected catch.
doIt('clear','adj:split:lunch:1','remember','stand')
S.fish=2;T.tick(1);assert.equal(S.lunch,20)
S.fish=7;T.tick(1);T.tick(5)
assert.deepEqual([S.lunch,S.fish,S.rare],[21,4,2])
doIt('stand')
S.fish=6;doIt('hire')
assert.equal(S.gold,1144)
T.tick(16)
assert.equal(t.clerk.balance,12)
T.tick(40)
assert.equal(t.clerk,null)
assert.deepEqual([S.fish,S.gold],[6,1196])

// Customers and clerks can be left mid-visit. No spending while paused.
doIt('buy:10','open','hire')
assert(!t.clerk)
const paused=JSON.stringify(t.till);T.tick(600)
assert.equal(JSON.stringify(t.till),paused)
doIt('pass','pass','ice')
assert.equal(t.ice,4)
const gold=S.gold
doIt('open','shut')
assert.equal(S.gold,gold+24)

// Repeated requests for a busy escort cannot create overlapping trips.
doIt('job:0','crew:1','crew:2','dispatch')
assert.equal(t.jobs[0].legs,2)
doIt('job:2','crew:1','dispatch')
assert.equal(t.jobs.length,1)
T.tick(30)
assert(S.flags.bracket)
assert(S.heroes.every(h=>!h.away))
doIt('job:1','crew:1','dispatch','recall:2')
assert.equal(S.shells,5)
T.tick(15)
assert(S.heroes[0].away)
T.tick(15)
assert.equal(S.shells,10)
assert(!S.heroes[0].away)

doIt('cross','reveal')
assert.equal(S.wood,0)
assert(S.flags.race)
doIt('run:0','lane:0','lane:1','slice','lane:0','lane:1','lane:0')
assert.equal(t.race.place,1)
assert.equal(t.medals,3)
doIt('finish','breed:1','breed:0')
assert.equal(t.snails.length,3)
function race(i){
 doIt('run:'+i)
 assert.ok(t.race)
 while(!t.race.place){
  if(t.race.bend===2)doIt('slice')
  const choices=[...T.view().matchAll(/<b>\+(\d+)<\/b>/g)].map(m=>Number(m[1]))
  assert.equal(choices.length,3)
  doIt('lane:'+choices.indexOf(Math.max(...choices)))
 }
 doIt('finish')
}
for(let j=0;j<16;j++)race(0)
for(let j=0;j<3;j++){
 doIt('lead:'+j)
 for(let k=1;k<5;k++)doIt('train:light','train:grip')
}
doIt('coach','spray:1')
for(let j=1;j<5;j++)race(j)
assert.ok(t.wins.every(n=>n>=1))
S.flags.auction=true
doIt('auction','wait:0')
assert.equal(t.offer.prices[0],22)
doIt('bid:0','auction')
assert.equal(t.offer,null)
assert.equal(S.ore,8)
assert(notes.length>4)
console.log('Market, split sales, clerk, delivery, bridge, five race courses and lantern auction passed')
