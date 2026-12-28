import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const src=readFileSync(new URL('kit.js',import.meta.url),'utf8')
function fixture(){
 const S={gold:2000,ore:60,built:['smith'],heroes:[{name:'Pip',id:0,lv:8},{name:'Nell',id:1,lv:10}]}
 const notes=[],xp=[]
 const kit=Function('S','notes','xp',`
 const P={gain:(...args)=>xp.push(args)},no=()=>{},sound=no,toast=no,render=no,pop=no,closePop=no,back=no;
 let page;
 const report=(...args)=>notes.push(args),num=String,bar=no,panel=(t,h)=>t+h,face=no,ico=no,b=(id,text)=>'<button data-do="'+id+'">'+text+'</button>';
 ${src}
 return {...Kit,inspect:key=>{page='K:'+key;return Kit.view()}}
 `)(S,notes,xp)
 kit.migrate()
 const play=(...cmds)=>cmds.forEach(c=>kit.act('K:'+c))
 let serial=0
 const win=(r=3,opts={})=>{
  const p={i:0,r,w:10,turns:24,done:'Victory',serial:++serial,loot:[],...opts}
  kit.loot(p);return p
 }
 return {kit,S,notes,xp,play,win}
}
const {kit,S,play,win,xp}=fixture()
const [pip,nell]=S.heroes
assert.equal(kit.stats(pip).atk,0)
assert.match(kit.inspect('home'),/No drops/)
assert.equal(win(0,{done:'Recalled'}).findId,undefined)
assert.equal(win(0,{done:'Party fell',w:2}).findId,undefined)
const first=win(0,{done:'Party fell',w:4})
assert.ok(first.findId)
const count=S.kit.bag.length
kit.loot(first)
assert.equal(S.kit.bag.length,count)
play('focus:3:0')
for(let i=1;i<=5;i++){
 const p=win()
 if(i%2===0)assert.equal(kit.find(p.findId).slot,0)
}
assert.match(kit.inspect('hunt'),/1 to Legendary/)
const sword=win().findId
assert.equal(kit.find(sword).name,'The Undertow')
assert.equal(kit.find().rarity,'Legendary')
play('wear:'+sword+':0')
assert.deepEqual(kit.stats(pip),{atk:18,def:0,hp:0,mp:0,heal:8,counter:12,link:0,echo:true})
assert.match(kit.inspect('item:'+sword+':0'),/Returning Tide/)
assert.match(kit.inspect('slot:0:0'),/Worn by Pip/)
const gem=S.kit.gems.findIndex(n=>n>0),previous=S.kit.gems[gem]
play('gem:'+sword+':'+gem)
assert.equal(S.kit.gems[gem],previous-1)
play('remove:'+sword+':0')
assert.equal(S.kit.gems[gem],previous)
pip.away='Expedition'
const frozen=JSON.stringify(S)
play('refine:'+sword,'off:'+sword,'enchant:'+sword+':3','gem:'+sword+':'+gem)
assert.equal(JSON.stringify(S),frozen)
pip.away=''
play('refine:'+sword,'enchant:'+sword+':3','legacy:'+sword)
assert.equal(kit.stats(pip).atk,19)
assert.equal(kit.stats(pip).counter,15)
assert.deepEqual(xp[0],['smith',10])
// Filling the other eight slots on the same hero grants multiple set perks.
for(let i=1;i<=8;i++){
 play('focus:3:'+i)
 win()
 const id=win().findId
 assert.equal(kit.find(id).slot,i)
 play('wear:'+id+':0')
}
assert.match(kit.inspect('hero:0'),/9\/9 worn/)
assert.equal(kit.equipName(pip,0).name,'The Undertow')
assert.equal(kit.equipName(0,8).name,'Tidemark Compass')
assert.equal(kit.equipName(nell,0),null)
assert.match(kit.inspect('hero:0'),/Tidemark · 9 pieces/)
assert.equal(kit.stats(pip).atk,22)
assert.ok(S.kit.bag.some(a=>kit.find(a.id).rarity==='Mythic'))
const reroll=S.kit.bag.find(a=>a.mods.length&&!a.locked)
const original=structuredClone(reroll.mods)
play('roll:'+reroll.id+':0')
assert.notDeepEqual(reroll.mods,original)
assert.deepEqual(reroll.mods.slice(1),original.slice(1))
assert.match(kit.inspect('bench:'+sword),/Refine/)
assert.match(kit.inspect('choose:'+sword),/Compare/)
pip.retired=true
kit.pass(pip,nell)
assert.equal(kit.find(sword).rarity,'Heirloom')
assert.match(kit.inspect("item:"+sword),/Pip → Nell/)
assert.equal(kit.stats(pip).atk,0)
assert.equal(kit.stats(nell).echo,true)
assert.equal(kit.equipName(nell).name,'The Undertow')
play('off:'+sword,'lock:'+sword,'break:'+sword,'scrap:1')
assert.equal(kit.find(sword).rarity,'Heirloom')
assert.match(kit.inspect("item:"+sword),/Pip → Nell/)
const locked=first.findId
play('lock:'+locked,'batch:0')
const late=win(0,{w:3,done:'Party fell'})
play('scrap:0')
assert.ok(kit.find(locked)&&kit.find(late.findId))
play('break:'+late.findId,'scrap:1')
assert.equal(kit.find(late.findId),null)
play('auto:2')
const bulk=win(0,{w:4,done:'Party fell'})
assert.equal(bulk.findId,undefined)
assert.match(bulk.loot[0],/salvaged/)
S.d={levels:[0,3]}
const before=S.kit.shards
win(3)
assert.ok(S.kit.shards>=before+5)
S.kit=JSON.parse(JSON.stringify(S.kit))
kit.migrate()
assert.ok(kit.validate())
assert.match(kit.inspect('bag'),/pieces/)
assert.match(kit.inspect('salvage'),/Auto-salvage/)
console.log('Nine slots, sets, named gear, route guarantees, socket refunds, forging, salvage locks, auto-salvage and inheritance passed.')

// A set fitting uses only the offered spare items and protects heirlooms.
{
 const {play,win,S,kit}=fixture()
 for(let i=0;i<24;i++)win(4)
 const [a,b]=S.kit.bag
 play('wear:'+a.id+':1','fit:4','outfit:4:0')
 const equipped=S.kit.bag.filter(v=>v.owner===0)
 assert.equal(a.owner,1)
 assert.ok(equipped.length>=6)
 assert.equal(new Set(equipped.map(v=>v.slot)).size,equipped.length)
 assert.match(kit.inspect('item:'+b.id),/Compare & equip/)
 const locked=equipped[0]
 play('lock:'+locked.id)
 for(let i=0;i<24;i++)win(3)
 play('fit:3','outfit:3:0')
 assert.equal(locked.owner,0)
 assert.ok(S.kit.bag.some(v=>v.owner===0&&v.set===3))
 const spare=S.kit.bag.find(v=>v.owner===-1&&v.set===4)
 play('fit:4','wear:'+spare.id+':1','outfit:4:1')
 assert.equal(S.kit.bag.filter(v=>v.owner===1).length,a.slot===spare.slot?1:2)
}
