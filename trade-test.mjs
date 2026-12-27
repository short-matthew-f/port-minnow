import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

// Exercise the actual transactions against a tiny in-memory version of the shell.
const src=readFileSync(new URL('trade.js',import.meta.url),'utf8')
const {T,S,G,notes}=Function(`
 let seed=1;
 const Math=Object.create(globalThis.Math);
 Math.random=()=>((seed=seed*16807%2147483647)/2147483647);
 const G={shelf:{},plans:[],artifacts:Array.from({length:6},(_,i)=>({name:'Plan '+i,effect:'Effect '+i})),
  earned(k,text){this.shelf[k]??=text},bonus:()=>1,tide:()=>[],island:()=>null,
  blueprintKnown(i){return this.plans.includes(i)},blueprint(i){this.plans.push(i)}};
 const S={gold:100,wood:32,ore:0,fish:0,rare:2,shells:10,lunch:0,flags:{bell:true},crossings:[],
  heroes:[{id:1,name:'Pip',job:'Knight'},{id:2,name:'Nell',job:'Ranger'}],
  built:['smoker','market','track'],day:1};
 let page='T:race';
 const notes=[],num=String,noop=()=>{},go=noop,back=noop,render=noop,toast=noop,
  panel=(t,body)=>body,face=noop,ico=noop,b=(cmd,html)=>'<button data-do="'+cmd+'">'+html+'</button>',
  sound=noop,chrome=noop,save=noop,closePop=noop,$=()=>({}),report=(...args)=>notes.push(args);
 function cross(route){S.flags.hill=true;S.crossings.push(route)}
 ${src};
 return {T:Object.assign(T,{inspect:route=>{const previous=page;page=route;try{return T.view()}finally{page=previous}}}),S,G,notes}
`)()
T.init()
const doIt=(...cmds)=>cmds.forEach(cmd=>T.act('T:'+cmd))
const t=S.t

// The two example contracts in the design document.
doIt('buy:10','open','deal')
for(let i=0;i<4;i++)doIt('adj:till:price:-1')
doIt('deal','shut')
assert.equal(S.gold,114)
assert.ok(G.shelf.tray&&G.shelf.served)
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
assert.equal(t.medals,5)
assert.equal(t.club.titles[0],1)
doIt('finish','breed:1','breed:0')
assert.equal(t.snails.length,1)
T.offline(29)
assert.equal(t.club.egg.left,1)
T.offline(1)
doIt('breed:0');T.tick(30)
assert.equal(t.snails.length,3)
const child=t.snails[1]
assert.equal(child.generation,2)
assert.deepEqual(child.parents.map(p=>p.name),['Seven','Tulip'])
assert.ok([0,4].includes(child.trait))
assert.ok([1,2].includes(child.surface))
assert.ok([0,2].includes(child.pattern))
function race(i){
 doIt('run:'+i)
 assert.ok(t.race)
 while(!t.race.place){
  if(t.race.energy>=3)doIt('pace:2')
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
 for(let k=1;k<5;k++){doIt('train:light','train:grip','train:stamina');T.offline(60)}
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

// A race takes a season and team snapshot. Mid-race drills cannot change it.
S.day=6
doIt('run:3')
const r=t.race
assert.equal(r.season,1)
const opening=r.energy
doIt('pace:2','lane:1')
assert.equal(r.energy,opening-3)
doIt('pace:0','lane:2')
assert.ok(r.energy>=opening-1)
S.day=11
assert.equal(r.season,1)
while(!r.place)doIt('lane:0')
const reward=S.gold
doIt('lane:0','finish')
assert.equal(S.gold,reward)
doIt('lead:1','breed:2')
T.offline(30)
assert.equal(t.snails[3].generation,3)
doIt('lead:0','archive:1')
assert.equal(t.club.lineage[0].name,'Pepper')
assert.equal(t.snails.length,3)
assert.equal(t.snails[2].parents[0].name,'Pepper')

// At a gear sale we can lose a lot, then win a different one at its floor.
doIt('auction')
const offer=t.offer
assert.equal(offer.prices.length,4)
while(offer.prices[0])doIt('wait:0')
assert.equal(offer.prices[0],0)
while(offer.prices[3]-offer.bids[3]>8)doIt('wait:3')
doIt('bid:3','bid:3')
assert.deepEqual(G.plans,[offer.blueprint])
assert.ok(G.shelf.auction)
S.day++
doIt('auction')
assert.notEqual(t.offer.blueprint,offer.blueprint)
doIt('leave')

// Regulars, selling perishable stock, weather changes and a retired merchant.
T.init()
const market=S.t
S.heroes.push({id:3,name:'Cora',job:'Medic',retired:true,away:'Shopkeeper'})
S.fish=140;S.weather='Rain'
doIt('open','fillet')
assert.equal(market.till.rate,1.1)
assert.equal(market.till.people[0][1],7)
const prior=S.gold
S.weather='Clear'
const rainOffer=T.inspect('T:stall')
assert.match(rainOffer,/7 at 7g each/)
assert.match(rainOffer,/storm took out the sconces/)
assert.doesNotMatch(rainOffer,/I love (nets|herbs|lanterns)/i)
G.away=true
const pausedTill=structuredClone(market.till)
T.offline(3600)
assert.deepEqual(market.till,pausedTill)
G.away=false
doIt('window:Lanterns','adj:till:price:2','counter')
assert.equal(S.gold-prior,Math.floor((8*8+4*3)*1.1))
for(let i=0;i<4;i++){
 if(!market.till)doIt('open')
 const s=market.till
 while(s.people[s.i]&&s.stock){
  const [,,price,,window]=s.people[s.i]
  doIt('window:'+window,'adj:till:price:'+(price+1-s.price),'counter')
 }
 doIt('shut')
}
assert.ok(G.shelf.counter)
assert.ok(market.merchants.regulars['Dock buyer']>=2)
assert.ok(Object.keys(market.merchants.regulars).every(name=>/^[-a-zA-Z0-9_ :]*$/.test(name)))
doIt('open','adj:till:price:12','counter','shut')
assert.equal(market.merchants.streak,0)
const pantry=S.fish
doIt('bulk:0','bulk:0')
assert.equal(S.fish,pantry-market.merchants.orders[0].q)
doIt('vendor')
const paid=S.gold
doIt('vendor')
assert.equal(S.gold,paid)
doIt('hire')
const clerk=structuredClone(market.clerk)
T.offline(320)
assert.deepEqual(market.clerk,clerk)
doIt('stop')

// The apprentice cannot cover the hazard without supplies. Manual decisions
// block catch-up. Reserved food returns if unused and never raids the pantry.
S.heroes.push({id:4,name:'Orris',job:'Apprentice'})
S.lunch=50;S.shells=50
doIt('job:2','crew:3','dispatch')
assert.equal(market.jobs.length,0)
doIt('crew:4','road:1','adj:draft:pack:2','dispatch')
assert.equal(S.lunch,48)
G.away=true
T.offline(600)
assert.ok(market.jobs[0].waiting)
assert.ok(T.pendings().includes('T:jobs'))
const snapshot=structuredClone(market.jobs)
T.offline(600)
assert.deepEqual(market.jobs,snapshot)
doIt('solve:1:1','solve:1:1')
T.offline(600)
assert.equal(S.lunch,49)
assert.ok(G.shelf.event)
G.tide=()=>['ferry']
G.island=()=>({id:0,level:1})
G.bonus=k=>k==='jobs'?1.03:1.05
for(const [i,crew] of [[0,[1,2]],[1,[2]],[3,[2,4]],[4,[1,2,4]]]){
 doIt('job:'+i,'road:1','policy:1','adj:draft:pack:5',...crew.map(id=>'crew:'+id),'dispatch')
 const j=market.jobs[0],lunch=S.lunch
 assert.ok(j.seconds<15)
 assert.ok(j.need<=5)
 T.offline(1000)
 assert.equal(S.lunch,lunch+5-j.need)
 assert.equal(market.jobs.length,0)
 assert.ok(crew.every(id=>!S.heroes.find(h=>h.id===id).away))
}
assert.equal(market.road.solved,31)
assert.ok(G.shelf.clean&&G.shelf.mail&&G.shelf.contracts)
doIt('job:2','crew:4','road:1','policy:1','dispatch')
T.offline(50)
assert.equal(market.jobs[0].delay,20)
T.offline(60)
assert.equal(market.road.streak,0)
doIt('job:1','crew:4','road:1','policy:3','dispatch')
market.jobs[0].roll=99
const cash=S.gold,shells=S.shells
T.offline(1000)
assert.equal(S.gold,cash)
assert.equal(S.shells,shells+5)
assert.match(market.receipts[1].text,/failed/)
G.away=false

// Old clocks and racers are upgraded once. Progress, purchases and in-flight
// race outcomes stay intact, even across repeated loads.
doIt('run:0','lane:1')
const legacy=structuredClone(market)
for(const k of ['version','club','merchants','road'])delete legacy[k]
for(const k of ['pace','season','energy','starts'])delete legacy.race[k]
for(const s of [...legacy.snails,...legacy.race.team]){
 for(const k of ['trait','pattern','surface','stamina','parents','generation'])delete s[k]
}
S.t=legacy
T.migrate();T.migrate()
assert.equal(S.t.race.bend,1)
assert.equal(S.t.snails[0].stamina,3)
while(!S.t.race.place)doIt('lane:0')
assert.ok(S.t.race.score.every(Number.isInteger))
doIt('finish')
S.t.medals=10
doIt('train:grip','train:light','train:stamina','train:light','train:grip')
assert.equal(S.t.club.school.length,4)
doIt('untrain:3')
assert.equal(S.t.medals,4)
T.offline(59)
assert.equal(S.t.club.school.length,1)
T.tick(1)
assert.equal(S.t.snails[0].stamina,4)
console.log('Perishable stock, regulars, counters, gear auctions, road events, offline orders, family trees, training and migrations passed')
