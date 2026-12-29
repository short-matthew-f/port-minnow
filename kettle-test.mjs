// An earned Hillpost save. Use the actual trip resolver for return visits.
import assert from 'node:assert/strict';
import {start} from './pacing.mjs';
const g=start(),{S,tap,show,validate,q,finish}=g,room=()=>show('L:loft');
delete S.kettle;delete S.haptics;
const old=validate();
assert.deepEqual(old.kettle.shelf,['key',null,null,null]);
assert.deepEqual(old.kettle.notes,{});
Object.assign(S,{kettle:old.kettle,haptics:old.haptics});
assert.match(show('A:fight:0'),/Visit Hillpost/);
assert.doesNotMatch(show('A:fight:0'),/Choose a way to Hillpost/);
const data=S.kettle,bank=[S.gold,S.fish,S.wood,S.ore];
show('town');
S.weather='Clear';S.clock=0;tap('L:find:3');assert.deepEqual(data.found,{});
for(const i of [0,1,4]){tap('L:find:'+i);tap('L:find:'+i)}
assert.deepEqual(data.shelf,['key','f0','f1','f4']);
S.weather='Storm';S.clock=200;
for(const i of [2,3,5])tap('L:find:'+i);
assert.equal(Object.keys(data.found).length,6);
assert.match(room(),/lo-mobile/);
assert.match(room(),/Finds 6\/6/);
tap('L:put:0:f1');assert.deepEqual(data.shelf,['f1','f0','key','f4']);
tap('L:put:0:empty');tap('L:put:0:h0');assert.equal(data.shelf[0],null);
tap('L:rug');assert.equal(data.rug,1);
for(const i of [0,1,2]){
 tap('L:reply:'+i+':0');tap('L:reply:'+i+':1');assert.equal(data.neighbors[i],0)
}
assert.deepEqual([S.gold,S.fish,S.wood,S.ore],bank);
assert.match(show('T:shop'),/selling stones/);
S.heroes[0].away='Training';room();tap('L:answer:h0:0');assert.ok(!data.notes.h0);
S.heroes[0].away='';tap('L:answer:h0:0');tap('L:answer:h0:1');
assert.equal(data.notes.h0.pick,0);assert.match(room(),/Win another expedition/);
const key='p0-1';assert.ok(S.a.bonds['0:1']>=8);
tap('L:answer:'+key+':1');
assert.match(room(),/8 more waves together/);
tap('L:end:h0');tap('L:end:'+key);assert.ok(!data.notes.h0.end&&!data.notes[key].end);
q.route=0;q.checkpoint=false;
tap('A:launch:0');assert.equal(finish().done,'Victory');
assert.match(show('A:fight:0'),/Hear what happened/);
room();tap('L:end:h0');tap('L:end:'+key);
assert.ok(data.notes.h0.end&&data.notes[key].end);
tap('L:put:2:h0');tap('L:put:3:'+key);
assert.deepEqual(validate().kettle,data);assert.deepEqual(validate().kettle,data);
for(const bad of [['key','key',null,null],['invalid',null,null,null],[]]){
 const safe=data.shelf;data.shelf=bad;assert.throws(validate);data.shelf=safe
}
data.notes.h0.pick=2;assert.throws(validate);
// On the first winning rescue, show the free seat before optional rewards.
// A second tap must never remove the recruit or start a different journey.
{
 const {S,show,tap}=start(),p=S.a.list[0];
 p.scout=true;S.a.plans[0].ids=[0,1];S.flags.hill=false;
 const report=show('A:fight:0');
 assert.match(report,/Add Tansy to Terns/);
 assert.ok(report.indexOf('Add Tansy')<report.indexOf('Hear the Ferry bell'));
 tap('A:join:0:2:2');tap('A:join:0:2:2');
 assert.deepEqual(S.a.plans[0].ids,[0,1,2]);
 S.lunch=1;
 assert.match(show('A:plan:0'),/Packs 1 lunch · Pip \+6 HP/);
 assert.doesNotMatch(show('A:plan:0'),/6 HP each/);
 S.flags.auction=true;S.w.verdict='Fish auction · Night auction open!';
 assert.match(show('W:defense'),/go:T:auction/)
}
console.log('Brass Kettle migration, exploration, decisions, paired return visits, display and backup checks passed.');
