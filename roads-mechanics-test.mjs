import assert from 'node:assert/strict';
import {start} from './pacing.mjs';

// Reach the first keeper by taking B first, using only earned resources.
// Returning later for A must pay normally without reverting the story.
{
 const {S,R,Places,tap,show,finish,validate,q}=start();
 S.flags.letter=true;
 q.campOrder=2;
 function play(id){
  for(let turn=0;turn<8;turn++){
   for(const h of S.heroes){
    const pick=show('A:forge:'+h.id).match(/Recommended · [\s\S]*?data-do="A:quote:(\d+:\d+)"/);
    if(pick)tap('A:buy:'+pick[1])
   }
   tap('A:restock:0');tap('A:road:0:'+id+':0');tap('A:launch:0');
   if(id===2)assert.equal(Places.story().story,R.name(2));
   const p=finish();
   assert.equal(p.road,id);assert.equal(p.grade,0);
   if(p.done==='Victory')return p
  }
  assert.fail('Unexpected wall on '+R.name(id))
 }
 play(0);
 assert.ok(R.branch(0));assert.equal(R.next(2),1);
 assert.ok(R.open(1)&&R.open(2)&&!R.open(3));
 play(2);
 assert.equal(R.next(2),3);
 assert.ok(R.open(1)&&R.open(3)&&!R.branch(0));
 assert.equal(R.aid({i:0,road:3,grade:0}).to,'A:road:0:1:0');
 assert.equal(R.aid({i:0,road:3,grade:1}),undefined);
 assert.match(show('A:roads:0'),/Optional · Sugar Press/);
 const keeper=play(3);
 assert.ok(!keeper.foes[0].counter&&keeper.foes[0].mend);
 assert.equal(R.aid(keeper),undefined);assert.equal(R.next(2),4);
 assert.equal(R.won(1),0);assert.equal(R.won(3),1);
 assert.ok(R.open(1)&&R.open(2,1)&&R.open(3,1)&&R.open(4));
 assert.ok(show('A:roads:0').includes(R.land(0)[7]));
 assert.match(show('A:fight:0'),/Optional · Sugar Press/);
 assert.equal(validate().roads.entries['3:0'].win,1);
 const thread=S.roads.thread[0],side=play(1);
 assert.equal(S.roads.thread[0],thread+3+Number(side.favor));
 assert.equal(R.next(2),4);assert.ok(R.open(1,1));
 const replay=play(3);
 assert.ok(replay.foes[0].counter&&replay.foes[0].mend);
 assert.equal(R.won(3),2);assert.equal(validate().roads.stars[0],1)
}

// The slot numbered 0 belongs to hero 2. Verify both directions of the
// old indexing bug, including favor checks on a trip saved before the fix.
{
 const {S,R}=start();
 const [a,b,c]=S.heroes;
 S.heroes=[c,a,b];
 for(const [road,job] of [[0,'Ranger'],[17,'Cook'],[26,'Mage']]){
  c.job=job;a.job=b.job='Apprentice';
  for(const [id,match] of [[a.id,false],[c.id,true]]){
   const p={i:0,road,grade:0,units:[{id,hp:10}],path:'cliff',gains:[],loot:[]};
   R.embark(p,{flag:-1});
   assert.equal(p.scoutBonus,match);assert.equal(p.gains.length,Number(match));
   if(!road)continue;
   p.scoutBonus=!match;
   R.record(road).win++;R.win(p);
   assert.equal(p.favor,match,job+' favor must check hero ID');
   for(const opt of [{path:'sand'},{skipped:true}]){
    const other={...p,...opt};
    R.record(road).win++;R.win(other);assert.equal(other.favor,false)
   }
  }
 }
}

// Exercise the same hooks as the battle resolver. A new enemy's signal
// must describe its current state even after a half-health phase change.
{
 const {R}=start();
 function encounter(road,w=10,grade=0){
  const p={road,w,grade,round:1,path:'cliff',link:0,units:[0,1,2].map(id=>({id,hp:20+id,max:30,mp:id,mana:10}))};
  const party=R.pack(p);
  p.foes=party.map((spec,j)=>{
   const f={clock:j,heavy:false,target:0};
   R.foe(p,f,j,spec,party.length);return f
  });
  return p
 }
 function ready(p,r){
  p.round=r;
  const f=p.foes[0];f.stun=false;f.clock=r;f.target=0;
  R.intent(p,f,p.units);
  return f
 }
 const tips=new Set();
 for(let n=0;n<36;n++){
  const duel=encounter(n),chief=encounter(n,5);
  tips.add(R.tip(duel));
  for(let r=1;r<=8;r++){
   if(r===5)for(const p of [chief,duel])p.foes[0].hp=p.foes[0].max>>1;
   const f=ready(duel,r),small=ready(chief,r);
   assert.equal(small.heavy,f.heavy,R.name(n)+' preview rhythm');
   assert.equal(small.role,f.role);
   assert.match(R.signal(duel),/class="a-pack"/);
   assert.doesNotMatch(R.signal(chief),/undefined|NaN/);
   for(const p of [chief,duel]){
    const foe=p.foes[0];
    if(foe.heavy&&!foe.stun)R.react(p,foe,p.units[foe.target],true)
   }
  }
  for(const rank of [1,2]){
   const rematch=encounter(n,10,rank);
   assert.ok(!rematch.foes[0].lesson);
   assert.ok(R.tip(rematch).length>5)
  }
 }
 assert.equal(tips.size,36);
 const press=encounter(1),baron=ready(press,2);
 assert.ok(baron.arm&&baron.heavy);
 R.react(press,baron,press.units[0],false);
 assert.ok(ready(press,3).arm);
 ready(press,4);R.react(press,baron,press.units[0],true);
 assert.equal(ready(press,5).arm,0);assert.equal(R.bonus(press,baron),4);
 assert.ok(ready(press,6).arm);
 const clock=encounter(19),lord=ready(clock,3);
 assert.ok(lord.steady&&lord.heavy);
 R.react(clock,lord,clock.units[0],true);
 assert.ok(ready(clock,4).stun);assert.ok(!ready(clock,5).stun);
 const thief=encounter(29),f=ready(thief,1);
 assert.equal(f.target,0);R.react(thief,f,thief.units[0],true);
 assert.equal(thief.units[0].hp,24);assert.equal(ready(thief,2).target,2);
 const choir=encounter(23),conductor=ready(choir,3);
 assert.equal(conductor.role,7);
 conductor.hp=1;assert.equal(ready(choir,4).role,3);
 R.react(choir,conductor,choir.units[0],true);
 assert.deepEqual(choir.units.map(u=>u.mp),[3,4,5])
}
console.log('B-first keeper, optional return, both allies, guide IDs, favors and all 36 Trail patterns passed.');
