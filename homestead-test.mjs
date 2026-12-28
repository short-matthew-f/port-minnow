import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const src=[...read('index.html').matchAll(/<script src="([a-z]+\.js)">/g)].map(m=>read(m[1])).join('\n').split('try{boot();resume()')[0];
const game=Function(`
const dialog={close(){this.open=false},showModal(){this.open=true},querySelector(){return {scrollTop:0}},classList:{toggle(){},add(){},remove(){}}};
const document={querySelector:()=>dialog,addEventListener(){}},addEventListener=()=>{},setTimeout=()=>{};
${src}
render=toast=chrome=()=>{};
fresh();S.sound=false;action('start');
return {S,Homestead,P,G,go,action,HarborLife,document,dialog,Borough,where:()=>page,check:()=>validateSave(JSON.stringify({type:key,data:S})),old:()=>validateSave(JSON.stringify({type:key,data:{...S,farm:undefined}}))}
`)();
const {S,Homestead:h,P,G,go,action,check,old}=game;
const f=S.farm,play=(...cmds)=>cmds.forEach(c=>action('F:'+c));
const show=p=>{go('F:'+p);const html=h.view();assert.ok(html.length>200&&!/(undefined|NaN|\[object Object\])/.test(html),p);return html};
const stock=()=>{for(const k of 'grain herb nectar silk crystal fossil amber feed tonic prism oil ink'.split(' '))f[k]=20000;for(const k of 'gold fish rare ore wood lunch potions shells'.split(' '))S[k]=20000};
const spin=x=>((x<<1)&15)+(x>>3);
const victory=(r,opt={})=>{const p={r,chart:-1,road:-1,done:'Victory',loot:[],...opt};h.finish(p);return p.loot};
assert.equal(old().farm.kin[0],1);
assert.equal(h.sky(),'Spring');
for(const cmd of ['A:turn:0:0','A:turn:0:0','A:turn:0:1','A:teach:0:2'])action(cmd);
G.offline(1000);
assert.ok(S.flags.outing);
for(const p of ['home','ranch','farm','seeds','mine','dig','work','hire:0','kitchen','pet:0','breed','neighbors','calendar','canal']){
 const html=show(p);
 const nav=html.indexOf('class="rooms hs-nav"');
 if(['dig','canal'].includes(p)){
  assert.equal(nav,-1);assert.match(html,/data-do="B:road"/);
  continue
 }
 assert.ok(nav>=0&&nav<html.indexOf('class="scroll"'));
 assert.equal(html.match(/data-do="tab:F:(home|farm|mine|kitchen|ranch)"/g).length,5);
 assert.doesNotMatch(html,/data-do="go:X:home"/)
}
go('town');go('F:home');go('F:farm');action('tab:F:kitchen');go('F:pet:0');action('tab:F:home');
h.mounted();action('back');assert.equal(game.where(),'town');
assert.match(show('home'),/Your first harvest/);
assert.match(show('kitchen'),/Costs 2 grain/);
play('gather');
assert.match(show('farm'),/Bake feed/);
assert.match(show('home'),/Bake Nest crumble/);
play('seed:1','plant','water');assert.ok(f.water);
assert.deepEqual(check().farm.water,f.water);
for(let n=0;n<50;n++){
 const q=f.water;show('canal');
 for(let i=0;i<9&&f.water;i++){
  let guard=4;while(q.answer[i]!==q.tiles[i]&&f.water){assert.ok(guard-->0);assert.equal(spin(q.tiles[i])>0,true);play('pipe:'+i)}
 }
 assert.equal(f.water,null);
 play('gather','seed:'+n%4,'plant','water')
}
for(let k=0;f.water&&k<10;k++)play('assist');
assert.equal(f.water,null);
assert.ok(f.plants.every((n,i)=>i>=4||n>=4));
play('gather','seed:4','plant');
S.freeze=true;G.offline(1e4);assert.ok(f.beds[0].left>0);S.freeze=false;
G.offline(1e4);assert.equal(f.beds[0].left,0);
assert.ok(show('seeds').includes('Moon rice'));
play('gather');
play('enter');assert.deepEqual(check().farm.shaft,f.shaft);
// Verify the guaranteed, no-equipment route on different random layouts.
for(let n=0;n<100;n++){
 const m=f.shaft;
 if(n===0)show('mine');
 const goTile=i=>{assert.notEqual(m.map[i],4);assert.notEqual(m.map[i],5);play('dig:'+i)};
 const seals=m.map.map((v,i)=>v===7?i:-1).filter(i=>i>0);assert.equal(seals.length,2);
 for(const target of [...seals,22]){
  let guard=9;
  while(Math.floor(m.at/5)<Math.floor(target/5)){assert.ok(guard-->0);goTile(m.at+5)}
  while(m.at!==target){assert.ok(guard-->0);goTile(m.at+Math.sign(target-m.at))}
 }
 assert.equal(f.shaft,null);
 if(n<99)play('enter')
}
assert.equal(f.depth,100);assert.ok(P.rank('smith')>0);
for(let i=0;i<20;i++){
 play('restore');assert.ok(f.table);play('press:2','press:1');
 if(!i){show('dig');assert.deepEqual(check().farm.table,f.table)}
 for(let n=0;f.table&&n<10;n++)play('guide');assert.equal(f.table,null)
}
assert.equal(f.exhibits,20);
stock();
for(let n=0;n<12;n++){
 const before=f.recipes[n];
 play('cook:'+n);const q=f.bench;assert.ok(q);assert.equal(q.left,3);
 show('kitchen');assert.deepEqual(check().farm.bench,q);
 play('heat:0','heat:1');
 if(f.bench)play('heat:'+q.steps.indexOf(q.target-q.heat));
 assert.equal(f.bench,null);assert.equal(f.recipes[n],before+1);
 play('quick:'+n);assert.equal(f.recipes[n],before+2);
}
const firstBatch=f.recipes[0];
play('batch:0');assert.equal(f.recipes[0],firstBatch);
for(let n=firstBatch;n<12;n++)play('quick:0');
play('batch:0');assert.equal(f.recipes[0],17);show('kitchen');
play('travel:0:0');assert.equal(h.boost().hp,6);
const travel=h.companion();play('travel:0:2');
let fish=S.fish;
victory(1,{familiar:travel});assert.equal(S.fish,fish);assert.equal(f.kin[4],1);
victory(1);assert.equal(S.fish,fish+1);
play('travel:0:1');for(let i=0;i<4;i++)victory(0);
assert.deepEqual(f.kin.slice(0,4),[1,1,1,1]);
h.egg();show('ranch');play('egg:2');assert.equal(f.kin[38],1);
play('parent:0:38','parent:1:0','hatch');assert.equal(f.kin[36],1);
const t=f.tonic;play('hatch');assert.equal(f.tonic,t);
play('shift','hatch');assert.equal(f.kin[37],1);show('breed');
play('stay','assign:0:0');const first=f.crew[0];
play('travel:0:1','assign:0:2');assert.equal(f.pet,-1);assert.equal(f.crew.length,1);
show('work');G.offline(first.period+10);
assert.equal(first.done,1);const bank=S.fish;check();
G.offline(8000);assert.equal(first.done,first.total);assert.equal(S.fish,bank);
play('collect:0','collect:0');assert.equal(S.fish,bank+first.total*first.pay.fish);
for(let i=0;i<8;i++)for(let j=0;j<5;j++)play('gift:'+i);
assert.ok(f.favors.every(n=>n===5));
for(let i=0;i<4;i++){
 S.day=1+i*5;
 const prev=f.stamps[i];play('parade');show('parade');
 const q=f.parade;
 assert.deepEqual(check().farm.parade,q);
 const families=q.deck.map(n=>Math.floor(n%48/4));
 for(const family of new Set(families))play('card:'+families.indexOf(family),'card:'+families.lastIndexOf(family));
 assert.equal(f.parade,null);assert.equal(f.stamps[i],prev+16);
 for(let n=0;n<30;n++)play('offer');
 for(let n=0;n<5;n++)play('ribbon:'+i);
 assert.equal(f.fest[i],5);
 for(let r=0;r<6;r++)victory(r);
 for(const road of [0,14,29])victory(4,{road})
}
assert.ok(f.kin[44+3]);
for(let n=0;n<12;n++){
 const family=f.kin.findIndex((v,i)=>v&&Math.floor(i/4)===n);assert.ok(family>=0);
 if(f.prismatic)play('shift');
 for(let c=0;c<4;c++){
  const id=n*4+c;
  if(!f.kin[id])play('parent:0:'+family,'parent:1:'+c,'hatch');
  assert.ok(f.kin[id]);for(let j=0;j<4;j++){
   play('full:'+id);if(f.bonds[id]<[1,4,10,22][j])play('feed:'+id);
   play('evolve:'+id)
  }
  assert.equal(f.kin[id],5);show('pet:'+id)
 }
}
assert.equal(f.kin.reduce((a,b)=>a+b),240);show('breed');show('ranch');show('journal');
assert.deepEqual(check().farm.kin,f.kin);
const invalid=(obj,key,value)=>{const saved=obj[key];obj[key]=value;assert.throws(check);obj[key]=saved};
invalid(f,'egg',-1);invalid(f,'kin',[0]);invalid(f,'herb',0.5);
invalid(f,'crew',[{i:4,k:1,pay:{gold:9999},period:100,total:2,done:1,progress:0}]);
// An outrider stays on the job until the player accepts the lost haul.
const {HarborLife:life,Borough:borough,document,dialog}=game;
go('X:crew');
const worker=S.heroes.find(h=>!h.away&&!h.retired);
assert.match(borough.view('site',0),/Restore · 28 gold · 4 wood · 1 ore/);
action('X:out:'+worker.id);
action('X:recall:'+worker.id);
assert.ok(dialog.open);assert.match(dialog.innerHTML,/Returning early gives up/);
action('close');assert.equal(worker.away,'Outrider');
action('X:recall:'+worker.id);action('X:return:'+worker.id);assert.equal(worker.away,'');

// The quay works with the regular roster and saved achievements. A tiny
// recording canvas checks the frame budget without starting a browser.
let draws=0;
const context={fillRect(){},clearRect(){},scale(){},translate(){},save(){},restore(){},drawImage(){draws++}};
const canvas={getContext:()=>context};
document.querySelector=s=>s==='.harbor-life'?{clientWidth:390,clientHeight:690,querySelector:()=>canvas}:dialog;
document.createElement=()=>canvas;
S.a.list=[null,null];S.day++;S.clock=0;
const [pip,nell]=S.heroes;
pip.away='Mentor';pip.retired={student:nell.id};nell.away='';
f.pet=3;S.g.bells=['a','b','c'];
life.finish({done:'Victory',units:[{id:nell.id}]});go('town');life.mount();
assert.match(life.html(),/Nell is home/);assert.ok(life.busy(nell.id));
const before=draws;life.tick(.1);assert.equal(draws,before);
life.tick(.04);assert.ok(draws>before);
S.reduce=true;const quiet=draws;life.tick(8);assert.equal(draws,quiet);
assert.match(life.news(),/Pip fishes before breakfast/);
S.clock=60;life.mount();assert.ok(life.busy(pip.id)&&life.busy(nell.id));
assert.match(life.news(),/Pip shows Nell when to Guard/);
assert.match(life.news(),/3 pilgrims/);
assert.equal(h.visitor(),3);
S.a.list[0]={units:[{id:nell.id}],familiar:{i:3}};
nell.away='Gull Beach';
assert.notEqual(h.visitor(),3);assert.doesNotMatch(life.news(),/shows Nell/);
S.clock=155;assert.match(life.news(),/supper/);
S.clock=220;assert.match(life.html(),/curls up/);
S.reduce=false;
for(let i=0;i<=4;i++){S.x.borough.decor=i;life.mount();life.tick(.15)}
console.log('Harbor passed · town services, recall, mentor lessons, scheduled visits, expedition returns, frame limits and reduced motion.');
console.log('Willowbank passed · 50 water boards, 100 mines, 20 exhibits, all recipes, contracts, four festival games, residents, 240 forms, migration and import validation.');
