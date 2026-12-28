// Exercise real actions and earned loot. Only the battle clock is accelerated.
import assert from 'node:assert/strict';
import {guild,start} from './pacing.mjs';
const buttons=html=>[...html.matchAll(/data-do="([^"]+)"/g)].map(a=>a[1]);
const primary=html=>html.match(/data-do="([^"]+)" class="[^"]*\bprimary\b[^"]*"/)?.[1];
{
 const g=guild(),{S,A,tap,show,validate}=g,screen=()=>show('A:fight:0'),crew=()=>S.a.list[0];
 for(const step of ['A:turn:0:0','A:turn:0:0','A:turn:0:1']){
  assert.deepEqual(buttons(screen()),[step]);
  tap(step)
 }
 assert.equal(primary(screen()),'A:teach:0:2');
 tap(primary(screen()));A.offline(600);
 assert.ok(crew().nell&&S.heroes[0].firstBlock);
 const pair=primary(screen());assert.equal(pair,'A:pair:0:'+crew().serial);
 tap(pair);tap(pair);
 assert.deepEqual(crew().units.map(u=>u.id),[0,1]);
 assert.equal(crew().serial,2);
 assert.doesNotMatch(show('B:book'),/Gulls|Guild charter|Willowbank/);
 assert.equal(show('town').match(/class="clear pin /g).length,1);
 tap('rekindle');assert.ok(['yard','smith'].every(k=>S.built.includes(k)));
 const gold=S.gold;tap('raise:pier');assert.equal(S.gold,gold);
 show('W:pier');tap('W:cast');const line=S.w.cast.line;
 tap('B:road');assert.equal(g.page,'A:fight:0');
 A.offline(600);assert.equal(crew().pause,'camp');
 tap('B:harbor');assert.equal(g.page,'W:pier');assert.equal(S.w.cast.line,line);
 tap('W:land');tap('B:road');tap('A:path:0:1');A.offline(600);
 assert.equal(primary(screen()),'A:scout:try');
 assert.match(show('B:book'),/Tansy’s lesson · Ambush/);
 const scout=S.heroes.find(h=>h.id===2),before=JSON.stringify(scout.rules);
 tap(primary(screen()));assert.match(screen(),/Stunned/);
 assert.equal(JSON.stringify(scout.rules),before);
 const teach=primary(screen());assert.equal(teach,'A:scout:teach');
 tap(teach);tap(teach);assert.deepEqual(scout.rules[0],[7,5,0]);
 assert.equal(JSON.stringify(scout.rules.slice(1)),before);
 assert.doesNotMatch(show('B:book'),/Tansy’s lesson · Ambush/);
 const add=primary(screen());
 assert.equal(add,'A:bring:0:'+crew().serial);
 tap(add);tap(add);assert.deepEqual(crew().units.map(u=>u.id),[0,1,2]);
 assert.ok(crew().skipped);assert.equal(crew().w,6);
 A.offline(600);tap('A:path:0:1');A.offline(600);
 assert.equal(crew().pause,'boss');tap('A:bossfight:0:2');A.offline(600);
 assert.equal(S.a.ambushFirst.w,6);assert.equal(S.a.ambushFirst.k,5);
 assert.match(screen(),/Tansy used Ambush → Volley/);
 assert.equal(crew().done,'Victory');assert.ok(S.flags.bell);
 assert.match(screen(),/Ferry bell recovered/);assert.equal(primary(screen()),'go:cross');
 assert.match(show('B:book'),/Destinations/);assert.doesNotMatch(show('B:book'),/Gulls/);
 assert.equal(validate().a.list[0].serial,3)
}
{
 // Completing the cliffs before visiting the forge used to open a locked
 // editor. Test the lesson against the actual gulls in the practice example.
 for(const teach of [false,true]){
  const {S,A,tap,show,validate}=guild();
  for(const cmd of ['A:turn:0:0','A:turn:0:0','A:turn:0:1','A:teach:0:2'])tap(cmd);
  A.offline(600);tap('A:pair:0:1');A.offline(600);tap('A:path:0:1');A.offline(600);
  const scout=S.heroes.find(h=>h.id===2),rules=JSON.stringify(scout.rules);
  assert.ok(!S.built.includes('yard'));
  for(const coach of [1,2]){
   S.coach=coach;
   assert.match(show('A:fight:0'),/Tansy’s lesson · Ambush/);
   assert.doesNotMatch(show('A:fight:0'),/A:scout:try/);
  }
  S.coach=0;
  assert.equal(primary(show('A:fight:0')),'A:scout:try');
  tap('A:scout:try');A.migrate();assert.ok(validate().a.ambushTrial);
  tap(teach?'A:scout:teach':'A:scout:keep');
  assert.equal(primary(show('A:fight:0')),'A:bring:0:2');
  assert.doesNotMatch(show('B:book'),/Tansy’s lesson · Ambush/);
  if(!teach)assert.equal(JSON.stringify(scout.rules),rules);
  tap('A:retryCamp:0:2');tap('A:join:0:2:1');tap('A:launch:0');tap('A:path:0:1');
  A.offline(3.15);
  const p=S.a.list[0];
  assert.equal(p.turns,2);
  assert.equal(p.damage,teach?0:4);
  assert.match(p.log.join(' '),teach?/Tansy · Ambush → Volley/:/Tansy · Guard/);
  if(!teach){
   // An older save that missed the invitation and replaced the rescue trip.
   delete S.a.ambushKept;A.migrate();A.migrate();
   assert.match(show('B:book'),/Tansy’s lesson · Ambush/);
   assert.match(show('A:rules:2'),/Try Volley/);
   assert.equal(JSON.stringify(scout.rules),rules);
   tap('A:scout:try');tap('A:scout:teach');tap('A:undo');
   assert.equal(JSON.stringify(scout.rules),rules);
   // The old preview inserted Volley below Guard. Moving it is optional.
   tap('rekindle');scout.rules.splice(2,0,[7,5,0]);
   assert.match(show('A:rules:2'),/A:volleyFirst:2/);
   tap('A:volleyFirst:2');tap('A:volleyFirst:2');
   assert.deepEqual(scout.rules[0],[7,5,0]);
   assert.equal(JSON.stringify(scout.rules.slice(1)),rules);
   tap('A:undo');assert.deepEqual(scout.rules[2],[7,5,0])
  }
 }
}
{
 const {S,A,tap,show,finish,validate}=start();
 let p;
 for(const n of [0,1,3,4,5,7,8,9,11]){
  tap('A:road:0:'+n+':0');tap('A:launch:0');p=finish();if(p.failure)break
 }
 const fix=A.recovery(p),go=primary(show('A:fight:0'));
 assert.match(fix.to,/^A:rescue:/);assert.equal(go,'A:amend:0:'+p.serial+':'+fix.to);
 const gold=S.gold,recipes=()=>JSON.stringify(S.heroes.map(h=>h.rules)),before=recipes();
 for(const mode of [1,2]){
  tap('B:choose:'+mode);assert.equal(S.coach,mode);
  const camp=show('A:fight:0');
  assert.doesNotMatch(camp,/A:amend|A:rescue/);
  assert.doesNotMatch(show('A:details:0'),/Next attempt|A:rescue/);
  assert.equal(primary(camp),'A:again:0:'+p.serial)
 }
 tap('B:choose:0');assert.equal(recipes(),before);
 const stock=S.potions;
 tap('A:limit:0:2');S.potions=0;
 const quote=primary(show('A:fight:0'));
 assert.equal(quote,'A:supply:0:'+p.serial+':2');
 S.potions=1;tap(quote);
 assert.equal(S.gold,gold,'A stale refill price never charges the player');
 assert.equal(S.a.list[0],p);
 S.potions=stock;tap('A:limit:0:0');
 tap(primary(show('A:fight:0')));tap(go);
 const next=S.a.list[0];
 assert.equal(next.serial,p.serial+1);assert.equal(next.w,6);assert.equal(next.road,p.road);
 assert.equal(S.gold,gold);assert.notEqual(recipes(),before);
 assert.equal(validate().a.list[0].serial,next.serial);
 tap('A:undo');assert.equal(recipes(),before)
}
console.log('Campfire passed · Guard, Ambush, missed lessons, one-tap recruits, cast resume, first bell, three coaching levels, retry from camp and undo.');
