// Play from the tutorial on earned resources, using the same commands as the UI.
// Advance only the battle clock between decisions. No real-time waits in CI.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const source=[...read('index.html').matchAll(/<script src="([a-z]+\.js)">/g)].map(m=>read(m[1])).join('\n').split('try{boot();resume()')[0];
const {S,A,R,tap,show,restore}=Function(`
 const stub={open:false,close(){},classList:{remove(){},toggle(){},add(){}},querySelector(){},innerHTML:''};
 const document={querySelector:()=>stub,addEventListener(){}},addEventListener=()=>{},setTimeout=()=>{};
 ${source}
 render=toast=chrome=()=>{};
 fresh();S.flags.started=true;S.sound=false;S.plots[0]={key:'guild',dir:0};page='town';A.start();
 return {S,A,R:Roads,tap:action,show:x=>{page=x;return moduleFor().view()},
  restore:d=>validateSave(JSON.stringify({type:key,data:d}))}
`)();
const plan=S.a.plans[0],crew=()=>S.a.list[0];
function finish(){
 const p=crew();
 for(let j=0;j<360&&!p.done;j++){
  if(p.pause==='night'){
   assert.match(show('A:fight:0'),/Drowned bell/);
   assert.equal(restore(S).a.list[0].pause,'night');
   tap('A:ring:0:2');assert.equal(p.night,3)
  }
  if(p.pause==='boss')tap('A:bossfight:0:2');
  if(p.pause==='camp')tap('A:path:0:1');
  A.tick(1.6)
 }
 assert.ok(p.done,'Stopped at '+p.pause+' on road '+p.road);
 return p
}
for(const cmd of ['A:turn:0:0','A:turn:0:0','A:turn:0:1','A:teach:0:2'])tap(cmd);
finish();
for(const cmd of ['construct:smith','construct:yard','A:route:0:0','A:join:0:1:1','A:limit:0:0'])tap(cmd);
for(let j=0;j<9;j++){
 if(S.heroes[2]&&!plan.ids.includes(2))tap('A:join:0:2:2');
 tap('A:launch:0');finish();
 if(S.flags.bell&&S.wood>=32&&S.gold>=90&&plan.ids.length===3)break
}
tap('T:cross');tap('T:reveal');assert.ok(S.flags.hill);
assert.equal(R.next(2),0);assert.equal(R.open(1),false);assert.equal(R.open(12),false);
assert.match(show('A:roads:0'),/walking back uphill/);
const older=structuredClone(S);
delete older.roads;older.a.stats[2].far=6;
const kept=restore(older);
assert.deepEqual(kept.roads.prior,[true,false,false]);
assert.equal(kept.roads.stars[0],0);
assert.equal(kept.a.plans[0].potions,0);
const invalid=structuredClone(S);invalid.roads.stars[1]=4;
assert.throws(()=>restore(invalid));
plan.campOrder=2;tap('A:limit:0:3');
function kit(){
 const gold=S.gold,pots=S.potions;
 tap('A:restock:0');assert.equal(gold-S.gold,8*(S.potions-pots));
 for(const h of S.heroes){
  for(let j=0;j<8;j++)if(!h.talents[j])tap('A:talent:'+h.id+':'+j+':1');
  for(const j of [2,17,7,16,19,6,18,20])if(!h.bag.includes(j))tap('A:buy:'+h.id+':'+j)
 }
 for(const item of S.kit.bag)if(item.owner<0){
  const target=S.heroes.find(h=>!S.kit.bag.some(b=>b.owner===h.id&&b.slot===item.slot));
  if(target)tap('K:wear:'+item.id+':'+target.id)
 }
}
function clear(r,n,g=0){
 for(let i=0;i<20;i++){
  kit();
  if(n===1&&!g&&!i){
   const prev=crew();tap('A:onward:0:3');assert.equal(crew(),prev,'Cannot jump to the keeper');
   const fork=show('A:fight:0');
   assert.match(fork,/go:A:roads:0/);
   assert.match(fork,/A:onward:0:1/);assert.match(fork,/A:onward:0:2/);
   tap('A:onward:0:1')
  }else{
   tap(n<0||n===0&&!g?'A:route:0:'+r:'A:road:0:'+n+':'+g);
   assert.doesNotMatch(show('A:plan:0'),/NaN|undefined/);
   tap('A:launch:0')
  }
  const p=crew();assert.equal(p.road,n);assert.equal(p.r,r);assert.ok(!p.done);
  if(n===0)assert.equal(restore(S).a.list[0].road,n);
  finish();
  assert.doesNotMatch(show('A:fight:0'),/NaN|undefined/);
  if(p.done==='Victory')return p;
  if(p.w>=6){
   tap('A:retryCamp:0:'+p.serial);
   assert.equal(plan.checkpoint,true);assert.equal(plan.road,n);assert.equal(plan.grade,g)
  }
 }
 assert.fail('Unable to finish '+r+' road '+n+' rank '+g)
}
const extras=Array(9).fill(0);
for(let r=2;r<=4;r++){
 for(let n=(r-2)*12;n<(r-1)*12;n++){
  // Take the optional detour before the keeper in this full-collection run.
  assert.equal(R.next(r),n%4===2?n+1:n);assert.ok(!R.open(n,1));
  const p=clear(r,n);
  if(p.favor)extras[R.zone(n)]++;
  assert.equal(S.a.stats[r].win,0);assert.ok(R.open(n,1));
  if(n%4===0){
   assert.ok(R.branch(n));
   assert.match(show('A:fight:0'),/Win either to face the keeper/);
   assert.ok(R.open(n+1)&&R.open(n+2));assert.ok(!R.open(n+3))
  }
  if(n%4===1){
   assert.ok(!R.branch(n-1));
   assert.ok(R.open(n+2));assert.equal(R.next(r),n+2);
   assert.match(show('A:fight:0'),new RegExp('Optional · '+R.name(n+1)));
   assert.match(show('A:roads:'+R.zone(n)),new RegExp('Optional · '+R.name(n+1)))
  }
  if(n%4===3){
   const z=R.zone(n);assert.equal(S.roads.stars[z],1);assert.equal(S.roads.thread[z],12+extras[z]);
   assert.equal(p.pagePrize,R.land(n)[7]);assert.equal(restore(S).roads.stars[z],1);
   if(!z){
    assert.deepEqual(S.a.plans.map(q=>q.flag),[0,0]);
    S.a.plans[1].flag=-1;
    assert.match(R.banner(S.a.plans[1]),/No banner packed/)
   }else assert.equal(S.a.plans[1].flag,-1,'Leave a deliberate empty banner slot alone');
   if(extras[z]<2){tap('A:weave:'+z);assert.equal(S.roads.stars[z],1)}
  }
 }
 assert.equal(R.next(r),-1);
 const final=clear(r,-1);assert.equal(S.a.stats[r].win,1);if(r===4)assert.equal(final.night,3)
}
tap('A:route:0:4');assert.match(show('A:plan:0'),/Nightfall · Off/);
tap('A:encore:0');assert.match(show('A:plan:0'),/Nightfall · On/);tap('A:encore:0');
const coins=S.gold,stock=S.potions;tap('buy:potions:10');
assert.equal(S.gold,coins-80);assert.equal(S.potions,stock+10);
assert.ok(extras.some(v=>v>0)&&extras.some(v=>v<2));
for(let g=1;g<=2;g++)for(let n=0;n<4;n++)if(clear(2,n,g).favor)extras[0]++;
assert.equal(S.roads.thread[0],48+extras[0]);
tap('A:weave:0');tap('A:weave:0');tap('A:weave:0');
assert.equal(S.roads.stars[0],3);assert.equal(S.roads.thread[0],2+extras[0]);
tap('A:road:0:0:0');tap('A:camp:0');tap('A:launch:0');
assert.equal(crew().w,6);assert.equal(crew().endurance,1);assert.equal(crew().keen,1);
assert.equal(crew().stitch,3);assert.equal(restore(S).a.list[0].stitch,3);
console.log('Tutorial through Starfall, legacy routes, branching gates, retries, banners and rematch rewards passed.');
