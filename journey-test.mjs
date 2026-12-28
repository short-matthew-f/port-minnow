// Play through the handoffs with the public actions and actual combat resolver.
// Fixture progress is used only for later abilities, mail and boundary cases.
import assert from 'node:assert/strict';
import {guild,start} from './pacing.mjs';
function openShore(){
 const g=guild(),{A,tap}=g;
 for(const step of ['A:turn:0:0','A:turn:0:0','A:turn:0:1','A:teach:0:2'])tap(step);
 A.offline(600);tap('A:pair:0:1');tap('rekindle');
 return g
}
function run(g){
 const p=g.S.a.list[0];
 for(let n=0;n<600&&!p.pause&&!p.done&&p.mode===2;n++)g.A.tick(1.6);
 assert.ok(p.pause||p.done||p.mode!==2);
 return p
}
{
 const {S,tap,show,page,node,validate}=openShore();
 assert.equal(page,'town');
 assert.match(show('town'),/pin [^"]*invited/);
 assert.doesNotMatch(show('W:pier'),/tab:W:|Tackle|w-lure/);
 assert.match(show('W:pier'),/Cast a line/);
 assert.doesNotMatch(show('W:defense'),/Research|W:map:1/);
 assert.match(show('W:defense'),/W:map:0/);
 const before=structuredClone(S.heroes[0].rules);
 assert.match(show('A:rules:0'),/4 \/ 5 rules/);
 tap('A:edit:0:4');assert.doesNotMatch(node.innerHTML,/Add a condition/);
 for(const [field,short,all] of [[0,6,29],[2,5,22]]){
  tap('A:phrase:'+field);
  const count=()=>(node.innerHTML.match(/A:part:/g)||[]).length;
  assert.equal(count(),short);
  tap('A:expand:'+field);assert.equal(count(),all);
  tap('A:expand:'+field);assert.equal(count(),short)
 }
 tap('close');tap('A:advanced');assert.match(show('A:rules:0'),/4 \/ 10 rules/);
 tap('A:advanced');assert.deepEqual(S.heroes[0].rules,before);
 S.fish=9;
 assert.doesNotMatch(show('T:shop'),/Sell all|T:split|T:clerk/);
 tap('T:open');assert.equal(S.t.till.stock,9);tap('T:shut');
 assert.equal(S.fish,9);assert.match(show('T:shop'),/Sell all/);
 validate()
}
for(const answer of [0,1,2]){
 const g=openShore(),{A,S,G,tap,show,validate}=g;
 const p=run(g),screen=()=>show('A:fight:0');
 assert.equal(p.pause,'camp');assert.match(screen(),/over my shoulder/);
 tap('A:path:0:1');run(g);
 assert.equal(p.pause,'crossfire');assert.equal(p.w,9);assert.equal(p.units[0].hp,9);
 assert.match(screen(),/Guard cuts it/);
 assert.equal(validate().a.list[0].pause,'crossfire');
 tap('A:answer:0:'+answer);
 if(answer===2){assert.equal(p.mode,0);assert.equal(p.units[0].hp,9);continue}
 run(g);assert.equal(p.pause,'boss');assert.match(screen(),/class="arrival"/);
 assert.doesNotMatch(screen(),/class="[^"]*primary/);
 if(!answer)assert.match(screen(),/Fell on wave 9/);
 tap('A:bossfight:0:2');run(g);
 const camp=screen();assert.match(camp,/Try Volley/);
 if(!answer){
  assert.equal(p.done,'Party fell');assert.equal(p.firstFall.id,0);
  assert.ok(camp.indexOf('Party fell')<camp.indexOf('Try Volley'));
  const gold=S.gold;
  assert.match(show('A:fall:'+p.serial),/Pip survives with 4 HP/);
  tap('A:coach:0:8');assert.deepEqual(S.heroes[0].rules[0],[13,1,0]);assert.equal(S.gold,gold);
  tap('A:undo');assert.deepEqual(S.heroes[0].rules[0],[1,1,0]);validate();continue
 }
 assert.equal(p.done,'Victory');assert.ok(camp.indexOf('Ferry bell recovered')<camp.indexOf('Try Volley'));
 assert.match(camp,/A spare shield/);
 assert.ok(!p.firstFall);
 tap('A:scout:try');tap('A:scout:teach');
 const gold=S.gold;tap('G:resolve:0');tap('G:resolve:0');assert.equal(S.gold,gold+55);
 assert.match(show('cross'),/my brother/);
 tap('A:route:0:1');assert.match(show('A:plan:0'),/Bring Tansy/);
 tap('A:join:0:2:2');tap('A:restock:0');tap('A:launch:0');
 assert.match(show('A:fight:0'),/Pika/);
 assert.equal(g.Places.story().to,'party:0');
 const pass=run(g);assert.equal(pass.pause,'camp');tap('A:path:0:1');
 assert.match(screen(),/Snow Owl/);
 run(g);assert.equal(pass.pause,'boss');
 tap('A:bossfight:0:0');
 for(let j=0;j<12&&!pass.done;j++)tap('A:turn:0:1');
 assert.ok(pass.guidedRam&&pass.ramBounty);
 assert.match(screen(),/red scarf/);
 assert.match(screen(),/Shepherd’s reward/);
 tap('G:resolve:1');
 const cost=G.budget(3);assert.ok(G.afford(cost));
 const money=S.gold;
 tap('G:saving:3');assert.equal(S.gold,money);
 assert.match(screen(),/Saving for Breakwater/);
 assert.equal(validate().g.saving,3);
 tap('G:invest:3');assert.equal(G.target(),-1);assert.equal(S.gold,money-cost.gold);
 assert.equal(S.g.projects[3],1);validate()
}
{
 const {S,R,tap,show,validate,node}=start();
 const pip=S.heroes[0],size=pip.rules.length;
 pip.mastery[0]=30;pip.calling=0;
 const original=JSON.stringify(pip.rules);
 tap('A:opening:0');assert.match(node.innerHTML,/At least half MP/);
 tap('A:set:0:'+size);
 assert.deepEqual(pip.rules.at(-2),[2005,10,0]);assert.equal(pip.rules.at(-1)[0],8);
 tap('A:undo');assert.equal(JSON.stringify(pip.rules),original);
 // Only one stamp per chapter, even if the action is tapped twice.
 S.lunch=1;S.fish=0;S.t.starts=1;
 tap('A:mail:0');assert.equal(S.lunch,1);
 for(let z=0;z<9;z++){
  Object.assign(R.record(z*4+3),{win:1,far:10});
  const amount=S.roads.thread[z];S.fish=z?3:0;
  const id='A:mail:'+z;
  assert.ok(show('G:tales').includes(id));
  tap(id);tap(id);
  assert.equal(S.lunch,0);assert.equal(S.fish,0);
  assert.equal(S.roads.thread[z],amount+2);assert.equal(S.roads.mail,z+1)
 }
 assert.match(show('G:tales'),/breadbasket/);
 assert.equal(validate().roads.mail,9)
}
console.log('Phone journey passed · guided editor, harbor invitations, first fall, two boss outcomes, ram, tracked projects, Dash and all nine letters.');
