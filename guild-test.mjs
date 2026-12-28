// Exercise the actual cross-module APIs with only the DOM and clock mocked.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const load=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const code=[...load('index.html').matchAll(/<script src="([a-z]+\.js)">/g)]
 .map(m=>load(m[1])).join('\n').split('try{boot();resume()')[0];
const shell=Function(`
 const modalStub={close(){},classList:{remove(){},toggle(){},add(){}},querySelector(){},innerHTML:''};
 const document={querySelector:()=>modalStub,addEventListener(){}},addEventListener=()=>{},setTimeout=()=>{};
 ${code}
 render=toast=chrome=()=>{};
 return {G,A,action,Chronicle,key,get state(){return S},
  start(){fresh();S.flags.started=true;S.sound=false;S.plots[0]={key:'guild',dir:0};A.start()},
  restore(raw){S=validateSave(raw)},upgrade,
  view(dest){page=dest;return moduleFor().view()},
  ready:()=>Atlas.ready(),
  rooms(dest){page=dest;return [...Places.strip().matchAll(/data-do="tab:([^"]+)"/g)].map(m=>m[1])}
 }
`)();
const {G,A}=shell;
const tap=(...xs)=>xs.forEach(x=>shell.action(x));
const packed=()=>JSON.stringify({data:shell.state,type:shell.key});

shell.start();
tap('A:turn:0:0','A:turn:0:0','A:turn:0:1','A:teach:0:2');
G.offline(400);
let s=shell.state;
assert.equal(s.heroes.length,2);
assert.ok(s.g.morning.events.some(x=>x.title.includes('Gull Beach')));
// Rooms appear in their own building as the guild grows. Nothing offers a page early.
assert.match(shell.view('reports'),/go:G:morning/);
const morning=s.g.morning;delete s.g.morning;
for(const dest of ['town','G:home','reports'])assert.doesNotMatch(shell.view(dest),/(go|tab):G:(?!home)/);
assert.deepEqual(shell.rooms('A:smith'),[]);
tap('construct:smith');
assert.deepEqual(shell.rooms('A:smith'),['A:smith','G:workshop']);
assert.ok(!shell.rooms('A:yard').includes('G:training'));
tap('construct:yard');
assert.deepEqual(shell.rooms('A:yard'),['A:yard','G:training','D:study']);
s.g.morning=morning;
assert.equal(s.a.list[0].done,'Party fell');
const idle=packed();G.offline(60*60);assert.equal(packed(),idle,'No unattended relaunches');

// Simulate an old, partial collection. Retroactive awards and migration are idempotent.
delete s.g;
s.flags.bell=s.flags.hill=s.flags.race=true;s.flags.arrival='pass';
s.a.stats[0].win=1;
s.w.ribbons=G.treasures.slice(0,7).map(t=>t.key);
s.w.medals=[3,3,3,3];s.w.expert=[3,3,3,3];s.t.wins.fill(3);
shell.restore(packed());s=shell.state;
assert.equal(Object.keys(s.g.shelf).length,20);
const first=packed();shell.upgrade();assert.equal(packed(),first);
for(const t of G.treasures.slice(20)){
 assert.equal(G.earned(t.key,'A test record'),true);
 assert.equal(G.earned(t.key),false)
}
assert.deepEqual(Object.keys(G.labels).map(G.bonus),[1.08,1.08,1.06,1.06,1.06,1.06]);
assert.equal(Object.keys(s.g.shelf).length,28);
s.gold=s.ore=s.wood=s.shells=s.fish=s.lunch=100000;
const headstart=G.rank()*6;
tap('A:hire','A:hire','A:hire');
assert.equal(A.jobXP(G.heroes(4)),headstart);
tap('A:study:4:0');assert.deepEqual(G.heroes(4).rules[0],G.heroes(0).rules[0]);
for(const h of s.heroes)h.lv=99;
G.rep(400);
for(let i=0;i<4;i++)for(let n=0;n<5;n++)tap('G:invest:'+i);
assert.deepEqual(s.g.projects,[4,4,4,4]);
assert.equal(G.known('sky'),false);
assert.equal(G.open(0),false);
G.temper(0);assert.equal(s.heroes[0].temper,undefined);
G.ring('ferry');
const plans=s.a.plans;
plans[0].mode=2;plans[0].ids=[0,1];plans[0].boss=false;
tap('A:launch:0');
const trip=s.a.list[0];assert.deepEqual(trip.hazards,['frost']);
G.ring('ferry');assert.deepEqual(G.tide(),[]);
G.offline(86400);assert.equal(trip.pause,'camp');
tap('A:path:0:1');G.offline(3600);
assert.equal(trip.done,'Victory');
assert.equal(s.g.tickets,1);
assert.equal(s.g.honors[0].crew.length,2);
assert.ok(G.tale(s.heroes[0]).met);
const balance=s.gold;G.resolve(0);G.resolve(0);assert.equal(s.gold,balance+55);

for(const rec of s.a.stats)rec.win=1;
s.w.counts[14]=1;G.sync();assert.equal(s.g.bells.length,5);
G.ring('sky');G.ring('hedge');G.ring('drowned');
assert.deepEqual(G.tide(),['hedge','drowned']);
tap('G:anchor:0','G:sail:0:1');
assert.equal(G.island().name,'Marigold Cay');
assert.equal(G.voyage(1).id,0);
tap('G:anchor');assert.equal(G.island(),null);assert.equal(G.voyage(1).id,0);
for(let i=0;i<6;i++){
 assert.ok(G.open(i));assert.ok(!G.open(i+1));
 G.victory({i:1,r:5,units:[{id:1}],voyage:{id:i},loot:[]});
 assert.ok(G.blueprintKnown(i));
 assert.equal(G.voyage(1),null);
 G.settle(i);G.catchFish(i);G.watch(i);
 assert.equal(s.g.ports[i].home,true);
 assert.equal(s.g.ports[i].fish,1);
 assert.equal(s.g.ports[i].watch,1)
}
assert.equal(G.links(),6);
assert.deepEqual(shell.rooms('map'),[],'The map no longer has a wall of tabs');
assert.match(shell.view('map'),/go:B:worlds/);
function destinations(){
 const chart=shell.view('B:worlds');
 for(const id of ['map','G:bells','H:well','H:home','G:sea','A:atlas'])assert.ok(chart.includes('go:'+id),id);
 for(const id of ['G:home','G:shelf','G:tales','P:home','reports','bag','B:work'])assert.ok(shell.view('B:book').includes('go:'+id),id)
}
destinations();
const rooms=()=>['map','G:home','A:heroes','A:smith','build'].map(p=>shell.rooms(p).length);
assert.deepEqual(rooms(),[0,0,0,3,0]);
assert.match(shell.view('G:home'),/Tide challenges/);
const previous=JSON.parse(packed());delete previous.data.g.visited;
shell.restore(JSON.stringify(previous));s=shell.state;
assert.deepEqual(rooms(),[0,0,0,3,0],'A save from before room marks uses the new navigation');
destinations();
tap('G:freight','G:craft:10','G:craft:10','G:train:4:1');
assert.equal(s.g.works.length,1);
assert.equal(s.g.study.length,1);
assert.equal(G.heroes(4).away,'Training');
const snapshot=packed(),coins=s.gold;
s.freeze=true;G.offline(600);delete s.freeze;assert.equal(packed(),snapshot);
shell.restore(snapshot);s=shell.state;
G.offline(600);
assert.equal(G.heroes(4).away,'');
assert.equal(A.jobXP(G.heroes(4)),headstart+24);
assert.deepEqual(s.g.gear,[0]);assert.equal(s.g.freight,null);
assert.equal(s.gold,coins+450);
const paid=packed();G.offline(600);assert.equal(packed(),paid);
tap('G:equip:3:0','G:equip:1:0');assert.equal(G.gear(G.heroes(3)),0);assert.equal(G.gear(G.heroes(1)),-1);
for(let i=0;i<4;i++)G.temper(1);
assert.equal(G.heroes(1).temper,3);
assert.ok(G.retire(3,1,1,G.heroes(3).learned[0]));
assert.equal(G.heroes(3).away,'Captain');
assert.equal(G.gear(G.heroes(3)),-1);
assert.ok(G.hasRole(1));assert.equal(G.heroes(1).gen,2);
assert.ok(!G.retire(3,1,1,G.heroes(3).learned[0]));
for(const page of ['home','bells','bell:1','shelf','item:4','training','workshop','invest','temper','orders','sea','port:5','tales','crew','morning']){
 const html=shell.view('G:'+page);
 assert.ok(html.includes('class="panel"')&&!/NaN|undefined/.test(html),page)
}
shell.restore(packed());
console.log('Charter, old trophies, all 28 bonuses, two tides, fleet, workshop, away reports, letters and succession passed.');

// Use the same party and route seeds to measure the complete shelf against
// empty shelves. A three-person group can finish the story either way.
const campaign=s=>{let turns=0;
 const p=s.a.plans[0];
 p.ids=[0,1,4];p.mode=2;p.boss=false;p.route=0;p.checkpoint=false;
 s.g.ring=[];
 for(const id of p.ids){
  const h=G.heroes(id);
  h.job='Ranger';h.spd=7;h.rules=[[9,9,0],[3,1,0],[5,5,0],[8,0,0]];
  h.blade=6;h.mail=7;h.shield=2;
  A.master(h,150);tap('A:special:'+id+':6')
 }
 for(let r=0;r<6;r++){
  tap('A:route:0:'+r,'A:launch:0');
  const fight=s.a.list[0];
  for(let i=0;i<4&&!fight.done;i++){
   if(fight.pause==='camp')tap('A:path:0:1');
   if(fight.pause==='boss')tap('A:bossfight:0:2');
   G.offline(1000)
  }
  assert.equal(fight.done,'Victory',A.routes[r]);
  turns+=fight.turns
 }
 return turns
};
const start=packed(),boosted=campaign(shell.state);
const plain=JSON.parse(start);
plain.data.g.shelf={};Object.assign(plain.data.w,{ribbons:[],medals:[0,0,0,0],expert:[0,0,0,0]});plain.data.t.wins.fill(0);
shell.restore(JSON.stringify(plain));
assert.equal(G.bonus('damage'),1);
const base=campaign(shell.state);
assert.ok(boosted<base);
console.log('Six expeditions with the full shelf took '+boosted+' turns, down from '+base+'.');
