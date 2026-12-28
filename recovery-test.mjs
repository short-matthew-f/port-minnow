import assert from 'node:assert/strict';
import {start,profile} from './pacing.mjs';

const primary=html=>html.match(/data-do="([^"]+)" class="[^"]*\bprimary\b[^"]*"(?![^>]*aria-disabled)/)?.[1];
{
 const {S,A,Places,tap,q,node,show,validate,finish}=start();
 S.flags.letter=true;
 assert.equal(Places.alias('X:home'),'map');
 for(const [tab,dests] of Object.entries({map:['H:site:0','H:well','X:cellar','X:area:2'],town:['X:crew','F:home','X:furnish:2'],'A:heroes':['C:home','C:study:0','C:kin:2']}))
  for(const p of dests)assert.equal(Places.find(p).place.tab,tab);
 const gate=show('X:area:5');
 assert.match(gate,/Finish Briar Wood to open Sunken Keep/);
 assert.equal(primary(gate),'go:A:roads:0');
 assert.doesNotMatch(gate,/Find the crossing/);
 const hero=S.heroes[0];
 assert.match(show('A:hero:0'),/tab:A:mastery:0/);
 assert.doesNotMatch(show('A:hero:0'),/\d+\.\d+ ATK/);
 const classes=show('A:mastery:0');
 for(const name of ['Signature move','Advanced training','A:special:','A:calling:','C:train:'])
  if(name!=='A:special:'||A.jobXP(hero)>=30)assert.ok(classes.includes(name),name);
 assert.doesNotMatch(classes,/tab:A:calling|>Callings<|>Careers</);
 assert.match(show('C:study:0:3'),/Ranger · Volley/);
 assert.ok(show('F:home').includes('rooms'));
 const hire=structuredClone(S.a.hire);
 tap('A:seek:-1');assert.notEqual(S.a.hire.job,hire.job);
 tap('A:seek:1');assert.deepEqual(S.a.hire,hire);
 const before=S.gold;
 tap('A:limit:0:2');S.potions=0;
 assert.equal(primary(show('A:plan:0')),'A:restock:0');
 tap('A:restock:0');tap('A:restock:0');assert.equal(S.gold,before-16);assert.equal(S.potions,2);
 assert.equal(primary(show('A:plan:0')),'A:launch:0');
 tap('A:limit:0:0');
 let p;
 for(const n of [0,1,3,4,5,7,8,9,11]){
  tap('A:road:0:'+n+':0');tap('A:launch:0');p=finish();
  if(p.failure)break
 }
 assert.ok(p.failure&&p.w>=6);
 assert.equal(p.cap,0);
 tap('A:read:0');
 const rescue=A.recovery(p);
 assert.match(rescue.to,/^A:rescue:/,'A demonstrated rescue comes before changing the potion limit');
 assert.equal(primary(show('A:fight:0')),'A:amend:0:'+p.serial+':'+rescue.to);
 assert.match(show('A:fight:0'),/With this rule/);
 delete p.check;
 assert.equal(A.recovery(p).to,'A:limit:0:2');
 assert.equal(Places.next().to,A.recovery(p).to);
 tap(A.recovery(p).to);
 assert.match(A.recovery(p).to,/^A:retryCamp:/);
 // A saved camp defeat with no spare gear or recorded round. The smith
 // must show the exact item we were sent for. Double taps are idempotent.
 p.cap=q.potions;delete p.check;S.kit.bag.length=0;
 const fix=A.recovery(p);
 assert.equal(fix.verb,'Smithy');
 assert.equal(Places.next().to,fix.to);
 assert.equal(primary(show('A:fight:0')),fix.to);
 const html=show(fix.to.slice(3)),quote=primary(html),gold=S.gold;
 assert.ok(html.includes('Recommended · '+fix.title.split(' for ')[0]));
 assert.match(quote,/^A:quote:/);
 tap(quote);tap('close');assert.equal(S.gold,gold);
 tap(quote);const order=primary(node.innerHTML);
 assert.equal(S.gold,gold);assert.match(order,/^A:order:/);
 tap(order);const paid=S.gold;assert.equal(gold-paid,+order.split(':').at(-1));
 tap(order);assert.equal(S.gold,paid);
 const replay=primary(node.innerHTML);
 assert.equal(replay,'A:again:0:'+p.serial);
 tap('close');assert.equal(primary(show('A:fight:0')),'A:again:0:'+p.serial);
 assert.equal(Places.next().to,'A:retryCamp:0:'+p.serial);
 tap(replay);assert.equal(S.a.list[0].w,6);assert.equal(q.road,p.road);
 assert.equal(validate().a.list[0].serial,p.serial+1)
}
for(const gift of [0,1,2]){
 const {S,tap,finish,show,validate,Saga}=start();
 tap('A:road:0:0:0');tap('A:launch:0');assert.equal(finish().done,'Victory');
 tap('go:X:area:0');tap('X:lead:'+gift);const mill=S.x.mill;
 assert.deepEqual(mill.order,[gift,0]);assert.match(show('inn'),/Nib’s first order/);
 const trip=()=>{const p={i:0,link:0};Saga.embark(p);return p};
 const upgraded=()=>[trip().boon.extraPie,trip().boon.extraRope,trip().link===20][gift];
 assert.ok(!upgraded());
 for(let j=0;j<3;j++){
  tap('A:route:0:0');tap('A:launch:0');assert.equal(finish().done,'Victory');
  assert.deepEqual(validate().x.mill.order,[gift,j+1])
 }
 assert.ok(upgraded());
 const note=S.log.filter(o=>o.title==='A parcel from Nib');assert.equal(note.length,1);
 assert.ok(show('inn').includes(note[0].text.split('.')[0]));
 mill.order=[4,3];assert.throws(validate)
}
// Both routes and both camp orders, with potions initially disabled or enabled.
// Use the actual retry command after a purchase. A full trip would add extra XP.
let peak=0;
for(const n of [0,3])for(const fork of [1,2])for(const camp of [1,2]){
 const route=profile('guided',fork,camp,n);
 assert.equal(route.length,30);assert.equal(route.at(-1).name,'Starfall Peak');
 if(!n&&fork===1&&camp===2)assert.ok(route.some(r=>r.actions.some(a=>a.startsWith('A:refit:'))));
 for(const r of route){
  peak=Math.max(peak,r.losses);
  assert.ok(r.losses<=5&&r.train<10,JSON.stringify({n,fork,camp,...r}))
 }
}
console.log('Eight guided routes reached Starfall Peak. Most defeats at one destination:',peak);
console.log('Loss advice, camp return, loadout, smithy previews, class tree, kitchen memories and a guided old-save route passed.');
