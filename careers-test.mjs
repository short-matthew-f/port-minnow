// Real saves and combat, with browser and audio stubs.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const read=file=>readFileSync(new URL(file,import.meta.url),'utf8');
const source=[...read('index.html').matchAll(/<script src="([a-z]+\.js)">/g)].map(m=>read(m[1])).join('\n').split('try{boot();resume()')[0]
 .replace('return {attention,availableParty,','return {create,launch,first,turn,snapshot,retry,attention,availableParty,')
 .replace('return {schools,track,request,study,migrate,validate,view,act,finish,stats,strike,block,salvage}','return {schools,track,request,study,cost,paths,diaries,entry,skillGate,stars,mastered,migrate,validate,view,act,finish,stats,strike,block,salvage}');
const game=Function([
 'const no=()=>{},node={querySelector:()=>null,querySelectorAll:()=>[],addEventListener:no,classList:{toggle:no,add:no,remove:no},style:{}};',
 'const document={...node,querySelector:()=>node,documentElement:{dataset:{}}};',
 'const addEventListener=no,setTimeout=no,clearTimeout=no;',
 source,
 'let prompt=""; render=chrome=sound=toast=closePop=no; pop=(title,body)=>{prompt=title+" "+body};',
 'fresh();S.sound=false;S.flags.started=true;S.flags.outing=true;S.a.lesson=true;',
 'return {S,C:Careers,A,Kit,G,Saga,get prompt(){return prompt},screen:p=>{page="C:"+p;return Careers.view()},roundTrip:()=>validateSave(JSON.stringify({type:key,data:S}))}'
].join('\n'))();
const {S,C,A,Kit,Saga,screen,roundTrip}=game;
const run=(...list)=>list.forEach(s=>C.act('C:'+s));
const q=i=>S.careers.book[i];
const [pip]=S.heroes;
const nell=A.create(1),tansy=A.create(2),orris=A.create(3);
S.heroes.push(nell,tansy,orris);
const serial=()=>S.a.serial=(S.a.serial||0)+1;
const trip=(ids,opts={})=>{
 const p={serial:serial(),i:0,done:'Victory',r:1,w:10,blocks:3,links:1,usedLink:true,path:'cliff',pots:0,
  units:ids.map(id=>({id,hp:20,lunch:6})),casts:[2,4],loot:[],log:[],...opts};
 C.finish(p);S.a.history.unshift(p);S.a.history.length=Math.min(S.a.history.length,12);
 return p
};
const equip=(h,r=3)=>{
 const p={serial:serial(),i:0,done:'Victory',r,w:10,loot:[],turns:10};Kit.loot(p);
 Kit.act('K:wear:'+p.findId+':'+h.id);
 const a=S.kit.bag.find(a=>a.id===p.findId);assert.equal(a.owner,h.id);return a
};
assert.equal(C.paths.length,48);
assert.equal(new Set(C.paths.map(x=>x.name)).size,48);
assert.equal(new Set(C.diaries.map(d=>d[1])).size,45);
assert.match(screen('home'),/guild register/);
assert.match(screen('hero:0'),/wooden shields/);
assert.match(screen('gear:0'),/Equip a find/);
assert.match(screen('study:0'),/30 mastery/);
run('train:0:1','answer:0:0:yes');
assert.equal(q(0).track,-1);assert.equal(q(0).choice,-1);
assert.deepEqual(C.stats(pip,Kit.stats(pip)),Kit.stats(pip),'No buffs before opting in');
trip([0],{done:'Recalled',w:8,mission:{waves:3},horizon:2});
assert.equal(q(0).waves,0,'No XP from recalling at mission start');
const lost=trip([0],{done:'Party fell',w:7,skipped:true});
assert.equal(q(0).waves,1);C.finish(lost);assert.equal(q(0).waves,1);
trip([0],{done:'Returned at camp',w:5});assert.equal(q(0).waves,6);
trip([0],{path:'sand'});assert.equal(q(0).waves,15);
trip([0],{boon:{trail:true}});assert.equal(q(0).waves,24,'A map bypasses wave 3');
for(const h of S.heroes)h.mastery=Object.fromEntries(Array.from({length:6},(_,j)=>[j,150]));
run('train:0:0','train:1:6','friend:0:1','answer:0:1');
assert.match(game.prompt,/permanently/);assert.equal(q(0).choice,-1);
run('answer:0:1:yes','answer:0:0:yes');assert.equal(q(0).choice,1);
assert.match(screen("hero:0"),/Win with everyone standing/);
for(let j=0;j<4;j++)trip([0,1]);
assert.equal(q(0).trust,40);assert.equal(q(0).work,4);assert.equal(q(0).xp[0],45);
run('house:0:1:yes','train:0:2','echo:0:0');
assert.equal(q(0).house,1);assert.equal(q(0).echo,0);
assert.match(screen('hero:0'),/House of Beacon/);
run('friend:0:2','friend:0:1');assert.equal(q(0).trust,40);
trip([1],{i:1});run('train:1:8');const lessons=q(1).lessons;
trip([0]);assert.equal(q(1).lessons-lessons,5);assert.equal(q(0).trust,60);
run('train:0:5');assert.equal(q(0).track,2,'Hidden paths still locked');
for(let j=0;j<3;j++)trip([0],{i:1});
for(let j=0;j<3;j++)trip([0]);
for(const r of [0,1,2,3,4,5])for(let s=0;s<8;s++){
 const id=6*s+r;
 run('train:0:'+id);
 assert.equal(q(0).track,id,'Cannot reach '+C.paths[id].name+' · '+C.skillGate(pip,q(0),id));
 for(let k=0;!C.mastered(q(0),id)&&k<20;k++)trip([0]);
 assert.equal(q(0).xp[id],C.cost(id));
 assert.ok(screen('study:0:'+s).includes(C.paths[id].name));
}
assert.equal(C.stars(q(0)).length,48);
for(let i=0;i<3;i++)trip([0,1]);
run('pact:0:0');
assert.match(screen('kin:0'),/Sworn siblings/);
const sibling={hp:3,max:42,id:1},healer={hp:20,max:20,id:0};
const board={w:1,round:1,foes:[],units:[healer,sibling],link:0};
const pactSheet={career:{roles:[],relics:[],links:[],pact:C.stats(pip).career.pact,friend:1,trust:400}};
C.block(board,healer,{hp:20},pactSheet,3);assert.equal(sibling.hp,21);
const before=JSON.stringify(S);
for(let role=0;role<48;role++){
 const sheet={career:{roles:[role],relics:[],links:[],friend:-1,evo:-1}};
 const v={hp:15.67,max:45,mana:20,mp:7,id:1,lunch:6},f={hp:530,max:1000,heavy:true,target:1};
 const p={units:[v,{hp:0,id:2,max:80,mp:0,mana:7}],foes:[f],w:10,log:[],link:0};
 for(let n=1;n<=7;n++){
  p.round=n;const k=[0,2,4,5,7,0,0][n-1];
  const dmg=C.strike(p,v,f,k,sheet,25.12);
  assert.ok(Number.isFinite(dmg)&&dmg>=25.12);
  assert.equal(+dmg.toFixed(2),dmg);
  C.block(p,v,f,sheet,11.13);
  assert.ok(f.hp>=0&&v.hp<=v.max&&v.mp<=v.mana&&p.link<=100);
 }
}
assert.equal(JSON.stringify(S),before,'A practice battle must leave all saves untouched');
const a=equip(pip),id=a.id;
S.kit.shards=500;run('pick:0:'+id);assert.match(game.prompt,/salvage/);
run('wake:0:'+id,'wake:0:'+id);
assert.equal(S.kit.shards,494);assert.ok(a.locked);
const z=S.careers.items[id];
const set=(what,slot,value)=>run('set:0:'+id+':'+what+':'+slot+':'+value);
set('relic',0,3);set('rune',2,3);assert.equal(z.relics.length,0);assert.equal(z.runes.length,0);
set('rune',0,1);assert.equal(S.kit.shards,490);
assert.match(screen('gear:0'),/Oak/);assert.match(screen('gear:0'),/Earn 50/);
for(let j=0;j<47;j++)trip([0]);
set('rune',1,0);set('rune',2,5);set('evo',0,2);
assert.match(screen('gear:0'),/Wildfire/);assert.match(screen('gear:0'),/Daybreak/);
set('relic',0,2);set('relic',1,4);
assert.deepEqual(z.relics,[2,4]);
const stock=S.kit.shards;set('relic',1,2);set('rune',2,5);set('rune',2,0);
assert.equal(S.kit.shards,stock);assert.deepEqual(z.runes,[1,0,5]);
const spare={...a,id:S.kit.next++,owner:-1,tier:0,slot:0,locked:true,rank:0,mods:[],enchant:-1,stones:[],history:[]};
S.kit.bag.push(spare);
const consume='consume:0:'+id+':'+spare.id;
run(consume+':yes');assert.equal(z.fed,0);
spare.locked=false;run(consume);assert.equal(z.fed,0);assert.match(game.prompt,/Permanently destroy/);
run(consume+':yes',consume+':yes');assert.equal(z.fed,3);assert.ok(!S.kit.bag.includes(spare));
set('relic',0,0);set('relic',1,7);
run('train:0:0','echo:0:-1');
const sheet=C.stats(pip,Kit.stats(pip));
assert.deepEqual(sheet.career.roles,[0]);
assert.equal(sheet.hp-Kit.stats(pip).hp,36,'Wing doubles Oak');
assert.equal(sheet.atk-Kit.stats(pip).atk,12,'Double Flint, family gift and answer');
assert.equal(S.kit.shards,stock,'Swapping unlocked powers is free');
S.lunch=1;S.a.plans[0].ids=[0];assert.ok(A.start());
const live=S.a.list[0],u=live.units[0],foe=live.foes[0];
assert.equal(u.lunch,12,'Everything Bagel is applied by the actual launch function');
foe.max=foe.hp=999;foe.arm=0;foe.dmg=9;
A.turn(live,0);
const gear=A.snapshot(live).kits[0];
assert.deepEqual(gear,sheet);
assert.equal(foe.hp,999-((4+sheet.atk)*1.5+3),'Daybreak and Scout both reach combat');
foe.heavy=true;foe.target=0;const oldHP=foe.hp;
A.turn(live,1);
assert.ok(live.blocks>0);assert.ok(foe.hp<oldHP&&live.log.some(l=>l.includes('Mirrorplate')));
const sample=A.snapshot(live),initial=JSON.stringify(S);
A.retry(sample);assert.equal(JSON.stringify(S),initial);
const old=q(0).track;run('train:0:5');assert.equal(q(0).track,old);
set('relic',0,3);assert.equal(z.relics[0],0,'No swapping mid-battle');
assert.ok(roundTrip().careers);
pip.away='';S.a.list[0]=null;
const tuning=gear.career;
const unit={hp:32,max:60,id:0,mp:2,mana:14},enemy={hp:999,max:999},side={hp:12,max:12};
const field={w:2,foes:[enemy,side],units:[unit],link:0,log:[]};
Object.assign(tuning,{roles:[],relics:[3],links:[],evo:2});
for(let i=1;i<=5;i++){
 field.round=i;
 assert.equal(C.strike(field,unit,enemy,0,gear,50),i===5?100:50);
}
assert.equal(side.hp,0,'Lightning splashes and clamps at zero');
field.round++;side.hp=12;
C.strike(field,unit,enemy,2,gear,20);C.strike(field,unit,side,2,gear,20);
assert.equal(unit.moves,6,'AoE counts as a single move');assert.equal(field.link,24);
field.units.push({id:1,hp:0});tuning.relics=[1,4];field.round++;
assert.equal(C.strike(field,unit,enemy,0,gear,100),247.5,'Bell and Last Stand multiply');
const b=equip(nell);run('wake:1:'+b.id);S.careers.items[b.id].relics=[3];
set('relic',0,6);assert.deepEqual(C.stats(pip,{}).career.relics,[6,7,3]);
for(const cmd of ['off:'+b.id,'lock:'+b.id,'break:'+b.id,'scrap:0'])Kit.act('K:'+cmd);
assert.equal(S.careers.items[b.id],undefined);assert.equal(q(1).anchor,0);
assert.deepEqual(C.stats(pip,{}).career.relics,[6,7]);
pip.retired={student:2,day:1,role:0};tansy.mentor=0;
Kit.pass(pip,tansy);assert.equal(a.owner,2);
assert.equal(C.stats(tansy,{}).career.evo,2);
run('study:2','train:2:5','echo:2:35');
assert.equal(q(2).track,5,'Retirement shares hidden paths');
assert.equal(q(2).echo,35);assert.match(screen('kin:2'),/Pip/);
trip([2]);assert.equal(q(2).xp[5],26,'Mentorship doubles career training');
assert.equal(C.stats(tansy,{}).atk,8,'Inherited Beacon gift and double Flint');
C.validate();Saga.validate();Kit.validate();
const save=JSON.stringify(S.careers);
delete S.careers;C.migrate();assert.deepEqual(S.careers.book,{});
S.careers=JSON.parse(save);C.migrate();C.validate();
const guard=mutate=>{mutate();assert.throws(C.validate);S.careers=JSON.parse(save)};
guard(()=>q(2).track=48);guard(()=>q(2).xp[5]=1e10);guard(()=>S.careers.items[id].runes=[0,0]);
guard(()=>q(1).friend=1);
guard(()=>q(0).pacts[1]=8);
for(let i=4;i<45;i++)S.heroes.push(A.create(i));
for(let i=0;i<45;i++)for(const room of ['hero','study','gear','kin']){
 const html=screen(room+':'+i);assert.doesNotMatch(html,/\bundefined\b|NaN|\[object Object\]/);
}
// A second journey tests both outcomes of every personal story.
delete pip.retired;delete tansy.mentor;
for(let branch=0;branch<2;branch++){
 delete S.careers;C.migrate();
 for(const h of S.heroes){
  const i=h.id,j=i?0:1;h.mastery={0:50};
  run('answer:'+i+':'+branch+':yes','friend:'+i+':'+j);
  assert.doesNotMatch(screen('hero:'+i),/undefined/);
  for(let n=0;n<5;n++)trip([i,j]);
  assert.match(screen('hero:'+i),/Choose a house/);
  run('house:'+i+':0:yes');
  assert.equal(q(i).house,0);assert.doesNotMatch(screen('hero:'+i),/undefined/);
 }
 C.validate()
}
console.log('45 requests, 48 paths, cross-crew training, item progression, real combat, replays, family gifts, saves and invalid commands passed.');
