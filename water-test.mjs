import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'

const src=readFileSync(new URL('water.js',import.meta.url),'utf8')
const {W,S,visit,connect}=Function(`
 const S={weather:'Clear',gold:500,fish:0,rare:0,built:[],flags:{bell:true},crossings:[],
  heroes:[{id:0,name:'Pip',job:'Apprentice',lv:2,away:'Delivery'},{id:1,name:'Nell',job:'Knight',lv:2,away:''}]}
 const noop=()=>{},modal={open:false},$=noop,toast=noop,sound=noop,report=noop,
  pop=noop,b=noop,save=noop,chrome=noop,closePop=noop,render=noop,cross=x=>S.crossings.push(x)
 let G,page='W:pier'
 ${src}
 return {W,S,connect:g=>G=g,visit:n=>page='W:'+n}
`)()
W.init()
const act=(...actions)=>actions.forEach(a=>W.act('W:'+a))
const wait=seconds=>{for(let i=0;i<seconds*30;i++)W.tick(1/30)}
const w=S.w
// A frozen, serializable cast and an independent defense.
act('cast')
const data=JSON.stringify(w.cast)
assert.equal(w.cast.max,322)
visit('defense');act('map:0','crew:0')
assert.equal(w.watch.crew,null)
act('crew:1','post:7:5','post:7:-1','crew:-1')
assert.equal(S.heroes[1].away,'')
assert.equal(w.watch.budget,110)
act('post:21:0','wave');wait(1)
assert.equal(JSON.stringify(w.cast),data)
const battle=JSON.stringify(w.watch)
visit('pier');wait(2)
assert.equal(JSON.stringify(w.watch),battle)
assert.ok(w.cast.n>0)
act('land')
assert.ok(S.fish>0)
assert.equal(S.rare,0)
visit('defense');act('end')
assert.equal(S.heroes[0].away,'Delivery')
assert.equal(w.watch,undefined)

// Find each river rock by following a continuous series of lure waypoints.
S.built.push('pier','tower')
visit('pier');act('buy:0','buy:0','buy:0','buy:1','buy:2','buy:3','cast')
const move=(x,y)=>{w.cast.X=x;w.cast.Y=y;wait(Math.hypot(y-w.cast.y,x-w.cast.x)/168+.17)}
move(55,521);move(55,595);move(243,727);move(104,920)
assert.equal(w.markers,7)
assert.ok(S.crossings.includes('fishing'))
assert.equal(w.depth,2)
act('land','from:2','cast')
move(170,1360);move(150,1455);wait(1.2)
assert.ok(w.best>=5)
assert.equal(w.counts[14],1)
assert.equal(w.depth,4)
act('land','from:5','cast')
assert.ok(w.cast.river)
act('land')

// Mixed crews of towers can clear regular and expert with no free heroes.
// Each group opens with a pair, upgrades the pair and then fills out the route.
const pads=[
 [21,22,10,19,32,7,11,13,12],
 [27,19,25,28,4,31,29,23],
 [22,8,34,7,12,31,33,32,6],
 [22,26,10,8,7,18,30,2]
]
const foes=new Set()
function defend(m,mode=0,types=m===2?[2,1,3,4]:[2,1,0,2],limit=20){
 act('map:'+m+':'+mode)
 const d=w.watch
 for(let wave=0;wave<limit&&w.watch;wave++){
  const order=pads[m]
  const build=(k,i)=>act('post:'+k+':'+types[i%types.length])
  order.slice(0,2).forEach(build)
  if(Object.keys(d.posts).length>=2){
   for(const k of order.slice(0,2))act(d.posts[k]?.type===2?'branch:'+k:'post:'+k+':-1')
  }
  order.forEach(build)
  act('wave')
  for(let j=0;j<1500&&w.watch&&d.mode==='active';j++){
   for(const e of d.enemy)foes.add(e.kind)
   if(!d.spent&&d.enemy.length>=4)act('gate')
   W.tick(1/30)
  }
  if(w.watch)assert.equal(d.mode,'ready')
 }
 return d
}
visit('defense')
for(const m of [0,1,2,3]){
 assert.equal(defend(m).hp,3,'Full clear · '+m)
 assert.equal(w.medals[m],3)
}
assert.ok(S.flags.auction)
assert.deepEqual(S.crossings,['fishing','defense'])
for(const type of ['swarm','armor','ghost','digger','healer','leviathan'])assert.ok(foes.has(type))
for(const m of [0,1,2,3]){
 assert.equal(defend(m,1).hp,3,'Expert full clear · '+m)
 assert.equal(w.expert[m],3)
 assert.equal(defend(m,0,[4]).hp,0,'Ballista-only strategy should fail · '+m)
}
const endless=defend(0,2,undefined,6)
assert.equal(w.survival[0],6)
assert.equal(endless.prize,45)
act('end')
assert.equal(w.survival[0],6)

let bells=['hedge'],zone=0
const legendary=[],protectedIsles=[]
const G={tide:()=>bells.slice(),island:()=>zone===null?null:{id:zone,name:'Gold',level:zone+1,trait:['swarm','armor','drain','rage','frost','storm'][zone],fish:'Petal ray'},
 bonus:k=>1.05,watch:i=>protectedIsles.push(i),catchFish:i=>legendary.push(i)}
connect(G)
S.heroes.push({retired:true,id:2,away:'Captain'})
act('map:0','crew:2')
const d=w.watch
assert.equal(d.crew,null)
assert.equal(d.budget,130)
act('crew:1','post:7:5','post:21:2','branch:21','wave')
assert.equal(d.posts[21].branch,1)
bells=[];zone=null
assert.equal(d.zone.id,0)
assert.deepEqual(d.tides,['hedge'])
act('skill');wait(1)
assert.ok(d.freeze>2.9)
act('skill');assert.ok(d.freeze<3.1)
wait(26)
assert.equal(d.wave,2)
act('wave');assert.equal(d.skill,false)
act('end')
zone=0
assert.equal(defend(0).hp,3)
for(zone=1;zone<6;zone++)assert.ok(defend(0).hp>0,'Island defense '+zone)
zone=0
assert.deepEqual(protectedIsles,[0,1,2,3,4,5])
console.log('Perfect regular and expert defenses, Ballista counters, branches, tide snapshots, captains and endless records passed')

// A full-length trip from the bell. Bank first, then earn a real deep haul.
// Let the low-line pause fire, serialize, resume and lose just the extras.
visit('pier')
const startDive=()=>{
 act('from:4','cast')
 move(150,1510);wait(1)
 assert.ok(w.cast.n+w.cast.r>0)
 act('deeper')
 assert.equal(w.cast.stage,1)
}
startDive()
const normal=S.fish,rare=S.rare,base=w.cast.safe,counts=w.counts.slice(),chests=w.caches
move(150,160);wait(2)
assert.ok(w.cast.n+w.cast.r>base.n+base.r)
wait(60)
assert.ok(w.cast.paused&&w.cast.warning&&w.cast.line>0)
w.cast=JSON.parse(JSON.stringify(w.cast))
act('pause');wait(16)
assert.equal(w.cast,undefined)
assert.match(w.last.note,/Line snapped/)
assert.deepEqual(w.counts,counts)
assert.equal(w.caches,chests+base.loot)
assert.equal(S.fish,normal+base.n);assert.equal(S.rare,rare+base.r)
assert.deepEqual(legendary,[])

// Find treasure in the shallows, buy specialist gear and land an island legend.
for(let j=0;j<4;j++){
 act('from:4','cast')
 const q=w.cast.boxes[0]
 move(q.x,q.y);wait(1.6);assert.ok(q.m>=1)
 act('land')
}
act('equip:2:bait','equip:1:reel','buy:1','buy:1','buy:1')
assert.equal(w.bait,2);assert.equal(w.reel,1)
startDive()
zone=null
move(150,160);wait(1.5)
assert.equal(w.cast.charge,3)
for(let t=0;t<240&&w.cast.legend&&!w.cast.paused;t++){
 w.cast.X=w.cast.legend.x;w.cast.Y=w.cast.legend.y;W.tick(1/30)
}
assert.ok(w.cast.special)
assert.deepEqual(legendary,[])
act('land')
assert.deepEqual(legendary,[0]);assert.equal(w.legends[0],1)
assert.ok(w.haulBest>=w.last.n+w.last.r)
startDive()
for(let i=2;i<=3;i++){
 move(150,150);wait(2);act('deeper')
 assert.equal(w.cast.stage,i)
}
act('land')

// Three separate storm landings count. Sky effects are fixed on departure.
bells=['sky']
for(let i=0;i<3;i++){
 act('from:0','cast');assert.equal(w.cast.sky,'Storm')
 const e=w.cast.school.find(f=>f.id===3)
 move(e.x,e.y);wait(.8)
 act('land')
}
assert.ok(w.ribbons.includes('Storm chaser'))
console.log('Pier, rocks, keeper, treasure, all three dives, snap safety, storm eels and island fishing passed')

// Downstream casts leave more line for fishing. Bells stay fixed on an active trip.
const lineAfterMove=key=>{
 bells=[key];act('from:0','cast')
 bells=[]
 move(150,184)
 const spare=w.cast.line
 act('land');return spare
}
assert.ok(lineAfterMove('ferry')>lineAfterMove('drowned')+40)

// Prior saves can contain both a submerged lure and a live battle.
connect(undefined)
visit('pier');act('from:4','cast')
visit('defense');act('map:0','post:21:2','post:22:1','wave');wait(.7)
for(const k of ['tides','zone','stage','initial','boxes','bait','reel','deepRod','loot','gold'])delete w.cast[k]
for(const k of ['tides','zone','skill','endless','burst','freeze'])delete w.watch[k]
for(const e of w.watch.enemy)for(const k of ['kind','wait','roar','heal'])delete e[k]
for(const k of ['legends','names','favorites','unlocked','bait','reel','survival','haulBest','caches','pearls'])delete w[k]
S.w=JSON.parse(JSON.stringify(w))
W.migrate()
assert.deepEqual(W.pendings(),['W:pier','W:defense'])
wait(28)
assert.equal(S.w.watch.wave,2)
act('end')
visit('pier');wait(1);act('land')
assert.ok(Number.isFinite(S.gold))
assert.deepEqual(W.pendings(),[])
console.log('Existing casts and battles resume after migration')
