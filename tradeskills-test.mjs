import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const source=readFileSync(new URL('tradeskills.js',import.meta.url),'utf8')
const {P,S,visit,notes}=Function(`
 let page='P:home'
 const notes=[],S={w:{album:[1,1,2]},gold:50,fish:12,wood:8,ore:8,shells:8,lunch:0,potions:0,rare:0}
 const modal={open:false},noop=()=>{},toast=noop,save=noop,sound=noop,render=noop,closePop=noop,$=noop
 const ico=()=>'',bar=()=>'',panel=(title,contents)=>title+contents,b=(cmd,text)=>cmd+text
 const report=(...args)=>notes.push(args)
 ${source}
 return {P,S,visit:label=>{page='P:'+label;return P.view()},notes}
`)()
const doIt=(...cmds)=>cmds.forEach(a=>P.act('P:'+a))
const activities=['fish','watch','race','trade','cook','explore','alchemy','smith']
P.migrate() // existing town without professions
assert.ok(P.validate())
assert.ok(activities.every(k=>P.rank(k)===0))
assert.match(visit('home'),/0 \/ 240 ranks/)
P.gain('fish',19)
doIt('learn:fish:0')
assert.ok(!P.perk('fish',0))
P.gain('fish',1)
doIt('learn:fish:0','learn:fish:1','make:fish:1')
assert.ok(P.perk('fish',0)&&!P.perk('fish',1))
assert.equal(S.p.queue.length,0)
doIt('make:fish:0','make:fish:0','make:fish:0','make:fish:0','make:fish:0')
assert.equal(S.fish,0)
assert.equal(S.p.queue.length,4)
doIt('cancel:1')
assert.equal(S.fish,3)
P.tick(5)
S.p=JSON.parse(JSON.stringify(S.p));P.migrate()
P.offline(15)
assert.equal(S.lunch,1)
P.offline(8*3600)
assert.equal(S.lunch,3)
assert.equal(S.fish,3)
assert.equal(S.p.queue.length,0)
doIt('claim:fish:0','claim:fish:1','claim:fish:2')
assert.equal(S.p.trades.fish.claimed,3,'A delivery needs all supplies')
S.rare=4
doIt('claim:fish:2','claim:fish:2')
assert.equal(S.rare,1,'A patron can only take a delivery once')
for(const k of ['gold','wood','ore','fish','lunch','potions','rare','shells'])S[k]=500
for(const k of activities){
 for(let n=0;n<4;n++)P.gain(k,10)
 P.gain(k,3210)
 assert.equal(P.rank(k),30)
 doIt('learn:'+k+':6')
 assert.ok(!P.perk(k,6),'A master must still learn a branch')
 for(let i=0;i<7;i++){
  doIt('learn:'+k+':'+i)
  assert.ok(P.perk(k,i))
 }
 const made=S.p.trades[k].made.slice()
 for(let i=0;i<4;i++)doIt('make:'+k+':'+i)
 assert.ok(P.validate())
 assert.equal(S.p.queue.length,4)
 P.offline(15)
 assert.equal(S.p.queue.length,3,'Quick hands shorten the opening recipe to 15s')
 P.offline(400)
 assert.deepEqual(S.p.trades[k].made,made.map(n=>n+1))
 if(k==='cook'){doIt('make:cook:0','make:cook:0');P.offline(120)}
 for(let i=0;i<5;i++)doIt('claim:'+k+':'+i)
 assert.equal(S.p.trades[k].claimed,31)
 for(const tab of ['tree','recipes','quests'])assert.doesNotMatch(visit(tab+':'+k),/undefined|NaN/)
}
assert.match(visit('album'),/32\/32 recipes/)
assert.match(visit('home'),/8\/8/)
assert.ok(notes.every(([,text,link])=>text&&!/[<>"`]/.test(text)&&/^P:[a-z]+:[a-z]+$/.test(link)))
assert.ok(P.validate())
P.init()
S.d={levels:[0,0,0,0,0,2,3]}
P.gain('race',100)
P.gain('watch',100)
assert.equal(S.p.trades.race.xp,131)
assert.equal(S.p.trades.watch.xp,115)
S.g={winCount:1}
P.gain('explore',25)
P.gain('explore',25)
doIt('claim:explore:0','claim:explore:1')
assert.equal(S.p.trades.explore.claimed,1,'Apprenticeship XP is not a victory')
S.a={atlas:{records:{'0:0':{win:1}}}}
doIt('claim:explore:1')
assert.equal(S.p.trades.explore.claimed,3,'The atlas and main expedition ledgers both count')
S.p.trades.fish.xp=-1
assert.throws(()=>P.validate())
console.log('Eight profession paths, favors, 32 recipes, prepaid queues, offline progress and save validation passed')
