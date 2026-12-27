import './guild-test.mjs';
import './adventure-test.mjs';
import './water-test.mjs';
import './trade-test.mjs';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const source=path=>readFileSync(new URL(path,import.meta.url),'utf8');
const code=['core','villages','world','adventure','water','trade','guild','scenes','chronicle','game'].map(p=>source(p+'.js')).join('\n').split('try{boot();resume()')[0];
const test=Function(`const modalStub={close(){},classList:{remove(){},toggle(){},add(){}},querySelector(){},innerHTML:''};
const document={querySelector:()=>modalStub,addEventListener(){}},addEventListener=()=>{},setTimeout=()=>{};
${code}
return (assert)=>{
 fresh();S.sound=false;S.flags.started=true;
 S.plots[0]={key:'guild',dir:0};
 render=()=>{};toast=()=>{};
 assert.equal(S.heroes.length,1);
 A.start();A.act('A:turn:0:0');A.act('A:turn:0:0');A.act('A:turn:0:1');A.act('A:teach:0:2');
 page='W:pier';W.act('W:cast');let line=S.w.cast.line;
 page='town';for(let j=0;j<160;j++){A.tick(1);W.tick(1/30)}
 assert.ok(S.flags.outing);assert.equal(S.heroes.length,2);assert.equal(line,S.w.cast.line);
 World.act('construct:smith');World.act('construct:yard');
 const cash=S.gold;World.act('lot:pier:3');assert.equal(S.gold,cash);
 S.gold+=100;S.wood+=20;World.act('lot:smoker:3');assert.equal(S.smokeLocation,'dock');
 World.act('lot:smoker:6');assert.equal(S.smokeLocation,'inn');
 World.act('rotate:smoker');assert.equal(S.plots[6].dir,1);
 S.flags.bell=true;
 for(const method of ['pass','trade','fishing','defense'])cross(method);
 assert.equal(S.flags.arrival,'pass');assert.equal(S.crossings.length,4);
 for(let j=0;j<730;j++)World.tick(1);
 assert.equal(S.day,3);assert.equal(S.festival,1);assert.ok(S.weathers.includes('Storm'));
 const raw=JSON.stringify({type:key,data:S});
 assert.equal(validateSave(raw).gold,S.gold);
 assert.throws(()=>validateSave(raw.replace('Pip','<bad>')));
}`);
test(assert);
console.log('Town, parallel play, materials, weather, crossings and backup checks passed.');
