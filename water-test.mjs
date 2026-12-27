import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'

const src=readFileSync(new URL('water.js',import.meta.url),'utf8')
const {W,S,visit}=Function(`
 const S={weather:'Clear',gold:500,fish:0,rare:0,built:[],flags:{bell:true},crossings:[],
  heroes:[{id:0,name:'Pip',job:'Apprentice',lv:2,away:'Delivery'},{id:1,name:'Nell',job:'Knight',lv:2,away:''}]}
 const noop=()=>{},modal={open:false},$=noop,toast=noop,sound=noop,report=noop,
  save=noop,chrome=noop,closePop=noop,render=noop,cross=x=>S.crossings.push(x)
 let page='W:pier'
 ${src}
 return {W,S,visit:n=>page='W:'+n}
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

// Campaign proofs with no heroes at home and a real gate use each wave.
visit('defense')
for(const [m,order,type] of [
 [0,[21,22,10,19,32,7,11,13,12],1],
 [1,[27,19,25,28,4,31,29,23],3],
 [2,[22,8,34,7,12,31,33,32,6],4],
 [3,[22,26,10,8,7,18,30,2],3]
]){
 act('map:'+m)
 const d=w.watch
 for(let wave=0;wave<8&&w.watch;wave++){
  for(const k of order)act('post:'+k+':'+type)
  if(Object.keys(d.posts).length>3)for(const k of order)act('post:'+k+':-1')
  act('wave')
  for(let j=0;j<1200&&w.watch&&d.mode==='active';j++){
   if(!d.spent&&d.enemy.length>=4)act('gate')
   W.tick(1/30)
  }
 }
 assert.ok(w.medals[m]>0,'Map '+m+' should be winnable with this loadout')
}
assert.ok(S.flags.auction)
assert.deepEqual(S.crossings,['fishing','defense'])
console.log('Pier, markers, keeper, four defenses, assignments and both crossings passed')
