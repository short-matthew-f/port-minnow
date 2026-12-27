// Continuous progression from the tutorial. This isolates the fighting and
// uses fixed equipment packages for the long simulation, no town income.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const src=name=>readFileSync(new URL(name+'.js',import.meta.url),'utf8');
const S={heroes:[],flags:{},crossings:[],gold:15,ore:8,wood:16,built:['guild'],lunch:0,potions:2,shells:0};
const packages=[
 {},
 {atk:6,hp:14,def:3,mp:7,heal:15,counter:15,link:15},
 {atk:15,hp:26,def:5,mp:11,heal:22,counter:22,link:22,echo:true}
];
let gear=0,rewards=0;
const Kit={stats:()=>packages[gear],loot:()=>rewards++};
const {A,Atlas,view}=Function('S','Kit',`
 const no=()=>{},modal={open:false},toast=no,report=no,sound=no,go=no,closePop=no,render=no,save=no,chrome=no;
 const cross=x=>{S.crossings.push(x);S.flags.hill=true};
 const panel=(t,body)=>t+' '+body,b=(id,t)=>t,face=no,bar=no,ico=no;
 let page='town';
 ${src('atlas')}
 ${src('adventure')}
 return {A,Atlas,view:name=>{page='A:'+name;return A.view()}}
`)(S,Kit);
const act=(...cmds)=>cmds.forEach(x=>A.act('A:'+x));
A.init();A.start();
const a=S.a,plan=a.plans[0],heroes=S.heroes,party=()=>a.list[0];
const old=structuredClone(S);
delete S.a.atlas;
for(const h of heroes){delete h.talents;delete h.calling;delete h.programs}
A.migrate();Atlas.validate();
assert.deepEqual(S.a.atlas,old.a.atlas);
assert.equal(Atlas.open(0),false);
assert.equal(new Set(Atlas.trails.map(t=>t.name)).size,108);
assert.equal(new Set(Atlas.trails.filter(t=>t.boss).map(t=>t.leader)).size,36);
assert.equal(new Set(Atlas.chapters.flatMap(t=>t.foes.map(f=>f.name))).size,60);
function finish(){
 const p=party();
 A.offline(28800);
 if(p.pause==='boss'){act('bossfight:0:2');A.offline(28800)}
 assert.ok(['Party fell','Victory'].includes(p.done),p.done||p.pause);
 return p.done==='Victory'
}
act('turn:0:0','turn:0:0','turn:0:1','teach:0:2');
assert.equal(finish(),false);
assert.equal(A.locate({away:'Apprentice'}),'D:study');
const before=view('drill:1'),stamp=rewards;
assert.match(before,/Party fell/);
gear=2;
const savedCheck=a.history[0].check;
assert.deepEqual(savedCheck.kits[0],packages[0]);
assert.equal(view('drill:1'),before,'Equipment earned later must not affect past defeats');
savedCheck.kits[0]=packages[2];
gear=0;
assert.notEqual(view('drill:1'),before,'Archived gear counts even after it is gone');
delete savedCheck.kits;
gear=2;
assert.equal(view('drill:1'),before,'Legacy replays predate equipment');
assert.equal(rewards,stamp,'Drills cannot award loot');
gear=0;view('guild');
// The atlas waits for Starfall Peak, unless this guild already started it.
assert.equal(Atlas.open(0),false);
assert.match(view('atlas'),/Clear Starfall Peak/);assert.match(view('trail:0:0'),/Clear Starfall Peak/);
S.a.atlas.records['0:0']={win:1};assert.equal(Atlas.open(1),true);delete S.a.atlas.records['0:0'];
plan.chart=0;assert.equal(Atlas.open(0),true);plan.chart=-1;
assert.equal(Atlas.open(1),false);
S.built.push('smith','yard');
act('buy:0:2','member:0:1');
plan.campOrder=2;
const hold=[3,1,0],link=[9,9,0],attack=[8,0,0];
for(let r=0;r<=4;r++){
 assert.equal(Atlas.ready(),false);
 for(let n=0;n<6&&!A.cleared(r);n++){
  if(S.flags.scout&&!plan.ids.includes(2))act('member:0:2');
  if(r===2){
   act('job:0:1','job:1:2','job:2:5');
   heroes[0].rules=[hold,link,[6,4,0],attack];
   heroes[1].rules=[hold,[4,3,0],link,attack];
   heroes[2].rules=[hold,link,[6,7,0],attack]
  }
  act('route:0:'+r,'launch:0');
  finish();
  for(const piece of r>=2?[6,7,2,12,13,14]:[3,2,1])for(const id of plan.ids)act('buy:'+id+':'+piece)
 }
 assert.ok(A.cleared(r))
}
const oldRoads=structuredClone(a.stats);
const original=structuredClone(heroes[0].rules);
act('program:0:2','cut:0:0','program:0:0');
assert.deepEqual(heroes[0].rules,original);
act('program:0:2');assert.equal(heroes[0].rules.length,original.length-1);
act('program:0:0','talent:0:7:2');assert.equal(heroes[0].talents[7],undefined);
act('chart:0:107:0');assert.equal(plan.chart,-1);
gear=1;
let turns=0,taught=false;
const timings=[];
for(let rank=0;rank<4;rank++){
 for(let id=0;id<108;id++){
  assert.ok(Atlas.open(id,rank),id+' / '+rank);
  for(const h of heroes){
   for(const piece of [14,12,13])act('buy:'+h.id+':'+piece);
   act('special:'+h.id+':'+[3,4,10][h.id]);
   [1,2,2,1,1,1,1,1].forEach((v,j)=>act('talent:'+h.id+':'+j+':'+v));
  }
  if(!taught&&heroes[0].lv>70){
   // Reached through combat. Use advanced job skills to handle attrition.
   heroes[1].rules=[[15,12,0],hold,link,[29,12,0],[4,3,0],attack];
   heroes[2].rules=[hold,link,[2,15,0],[6,7,0],attack];
   for(const h of heroes){
    act('calling:'+h.id+':'+[1,2,5][h.id]);
    assert.equal(h.calling,[1,2,5][h.id]);
    h.temper=3
   }
   taught=true
  }
  if(rank===3&&id>=99)gear=2;
  act('chart:0:'+id+':'+rank,'launch:0');
  assert.equal(party().chart,id);assert.equal(party().rank,rank);
  assert.equal(party().done,undefined);
  const stamp=rewards;
  A.offline(28800);
  assert.equal(party().pause,'boss','Wait at each new boss');
  assert.equal(finish(),true,Atlas.trails[id].name+' / '+rank);
  assert.equal(rewards,stamp+1);
  assert.equal(Atlas.won(id,rank),1);
  turns+=party().turns;
  if(id===0&&rank===0){
   const serial=party().serial;
   assert.ok(A.repeat(0));A.offline(28800);assert.equal(party().done,'Victory');
   assert.equal(party().serial,serial+1);
   assert.equal(Atlas.won(0),2);
   assert.equal(Atlas.progress().secrets,1);
   plan.mode=0;assert.equal(A.repeat(0),false);plan.mode=2;
   act('chart:0:0:0','escort:0','launch:0');assert.equal(party().escort,true);
   assert.ok(finish());assert.equal(a.atlas.escorts['0:0'],true)
  }
 }
 timings.push([Atlas.progress().stars,heroes[0].lv,Math.round(turns*1.55/60)]);
 Atlas.validate()
}
assert.deepEqual(a.stats,oldRoads);
assert.equal(Atlas.progress().cleared,108);
assert.equal(Atlas.progress().stars,432);
assert.equal(a.atlas.nights,108);
assert.equal(heroes[0].lv,200);
const corrupt=structuredClone(S);corrupt.a.plans[0].chart=108;
assert.throws(()=>Atlas.validate(corrupt));
console.log('Atlas · seals / lead level / nominal combat minutes across all four tiers',timings);
