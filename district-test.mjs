import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const src=[...read('index.html').matchAll(/<script src="([a-z]+\.js)">/g)].map(m=>read(m[1])).join('\n').split('try{boot();resume()')[0];
const test=Function(`
 const dialog={close(){},classList:{remove(){},toggle(){},add(){}},querySelector(){},innerHTML:''};
 const document={querySelector:()=>dialog,addEventListener(){}},addEventListener=()=>{},setTimeout=()=>{};
 ${src}
 toast=chrome=render=()=>{};
 return assert=>{
   fresh();S.sound=false;action('start');
   const play=(...cmds)=>cmds.forEach(action);
   const load=()=>validateSave(JSON.stringify({type:key,data:S})),d=S.d;
   play('A:turn:0:0','A:turn:0:0','A:turn:0:1','A:teach:0:2');G.offline(1000);
   assert.equal(S.heroes.length,2);assert.ok(S.flags.outing);
   const plan=S.a.plans[0];S.gold=S.wood=S.ore=500000;
   play('construct:smith','construct:yard','A:buy:0:2','A:hire','A:hire');
   assert.ok(S.p.trades.smith.xp);
   play('D:build:1:0','D:build:1:1');
   assert.equal(d.levels[1],1,'Need more seals');
   const reserve=S.gold;play('D:study:1:480:0','D:study:0:15:1');
   assert.equal(S.gold,reserve-100);assert.equal(d.lessons.length,1);
   assert.equal(A.locate(S.heroes[1]),'D:study');
   assert.equal(load().d.lessons[0].left,28800);
   S.freeze=true;G.offline(28800);assert.equal(d.lessons[0].left,28800);S.freeze=false;
   G.offline(14400);assert.equal(d.lessons[0].left,14400);
   G.offline(14400);assert.equal(S.heroes[1].away,'');
   assert.equal(District.bonus('xp'),1);assert.ok(S.heroes[1].lv>1);
   G.offline(1000);assert.equal(d.graduates[1],1);
   for(const h of S.heroes)h.lv=150;
   S.a.stats[0].win=1;plan.mode=2;plan.campOrder=2;play('A:limit:0:0');assert.equal(plan.potions,0);
   play('A:launch:0');G.offline(28800);assert.equal(S.a.list[0].done,'Victory');
   const serial=S.a.serial;S.lunch=99;
   play('D:dispatch:0:0');
   assert.equal(S.a.serial,serial+1);assert.equal(load().d.orders[0].left,2,'export live order');
   District.suspend();G.offline(28800);District.tick(4);
   assert.equal(S.a.serial,serial+1,'No new expedition after closing the game');
   assert.equal(d.orders[0],null);
   play('D:dispatch:0:0');
   const before=S.lunch;
   for(let j=0;j<600;j++){A.tick(2);District.tick(2)}
   assert.equal(S.a.serial,serial+4);assert.equal(S.lunch,before-2);
   assert.equal(d.orders[0],null);assert.match(d.logs[0],/3 repeat wins/);
   plan.potions=1;play('D:dispatch:0:1');assert.equal(d.orders[0],null);
   plan.potions=0;play('D:dispatch:0:0');plan.campOrder=1;District.tick(1);
   assert.equal(d.orders[0],null,'Order change stops the next launch');G.offline(28800);
   // Give a developed town the seals to improve buildings, then exercise
   // the actual expedition, teaching and reward code.
   for(let i=0;i<108;i++)for(let j=0;j<3;j++)Atlas.record(i,j).win=1;
   for(let i=0;i<7;i++)for(let j=0;j<5;j++)action('D:build:'+i+':'+j);
   assert.deepEqual(d.levels,[5,5,5,5,5,5,5]);assert.equal(District.bonus('xp'),6);
   play('D:study:1:1440:1','D:study:3:1440:2');G.offline(43200);assert.equal(d.lessons.length,2);
   G.offline(43200);assert.equal(d.lessons.length,0);
   const shards=S.kit.shards,meals=S.lunch;
   play('A:chart:0:2:0','A:escort:0','A:launch:0');G.offline(28800);
   assert.equal(S.a.list[0].done,'Victory');assert.equal(d.books[0],1);assert.ok(S.kit.shards>=shards+15);
   assert.equal(S.lunch,meals+4);
   assert.equal(load().d.books[0],1);
   for(let r=0;r<12;r++){
    const match=(j,skip=false)=>({chart:r*9+2+j*3,rank:j,skipped:skip,escort:true,links:1,path:(r+2*j)%6===2?'sand':'cliff',units:[{},{}],casts:[2,3],loot:[]});
    District.record(match(1,true));assert.ok(!d.books[r]||d.books[r]===1);
    for(let j=0;j<3;j++)District.record(match(j));
    assert.equal(d.books[r],3)
   }
   assert.equal(District.bonus('gold'),12);assert.equal(G.bonus('gold'),1,'No fishing income change');
   for(const k of ['home','orders:0','build','pages','study','course:1','houses']){
    page='D:'+k;assert.doesNotMatch(District.view(),/undefined|NaN/)
   }
   S.a.stats.forEach(r=>r.win=1);G.sync();const vet=G.heroes(3);
   assert.ok(G.retire(3,1,1,vet.learned[0]));assert.equal(District.bonus('xp'),10);
   play('D:assign:3:0');assert.equal(load().d.patrons[3],0);
   d.levels[5]=6;assert.throws(load);
 }
`)();
test(assert);
console.log('Quay, apprentices, generational teaching, 36 page challenges and finite foreground dispatches passed.');
