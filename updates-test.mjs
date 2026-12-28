// Simulate an installed page receiving versions from its controlling worker.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const code=readFileSync(new URL('updates.js',import.meta.url),'utf8');
const start=Function('env',`
 let page='town',updateNotice,saveFailed=false;
 const {document,location,navigator,root,modal,S,performance,$,setTimeout}=env;
 const busy=()=>page!=='town'||modal.open;
 const Hearth={hands:()=>env.playing},paused=()=>env.paused,toast=()=>{};
 function flush(){env.saves++;saveFailed=env.full}
 ${code}
 return (next=page)=>{page=next;updateNotice()}
`);
function game(){
 const node=()=>({addEventListener(type,fn){this[type]=fn}});
 const workers={...node(),controller:{},getRegistration:()=>new Promise(()=>{})};
 const parts={},$=id=>parts[id]??=node(),banner=$('#update');
 banner.hidden=true;
 let clock=0;
 const g={
  $,banner,document:{...node(),documentElement:{dataset:{release:'one'}}},
  navigator:{serviceWorker:workers},root:{classList:{toggle(){}}},modal:{},
  performance:{now:()=>clock},setTimeout:fn=>{g.timeout=fn},
  S:{d:{orders:[]},a:{list:[]}},paused:[],saves:0,reloads:0,
  location:{href:'https://example.org/game/',reload:()=>g.reloads++},
  receive:(portMinnow,source=workers.controller)=>workers.message({source,data:{portMinnow}}),
  advance:ms=>{clock+=ms;g.visit()}
 };
 g.visit=start(g);
 return g
}
{
 const g=game(),{document,banner,receive,visit,$}=g;
 receive('two',{});receive('one');assert.ok(banner.hidden);
 g.S.a.list[0]={};visit('A:fight:0');receive('two');assert.ok(banner.hidden);
 g.playing=true;visit('W:pier');assert.ok(banner.hidden);
 g.playing=false;g.modal.open=true;visit('town');assert.ok(banner.hidden);
 g.modal.open=false;document.pointerdown({pointerId:1});visit();assert.ok(banner.hidden);
 document.pointerup({pointerId:1});visit();assert.ok(!banner.hidden);
 $('#update-later').click();receive('two');g.advance(60000);
 assert.ok(banner.hidden);assert.equal(g.reloads,0);
 visit('settings');assert.ok(!banner.hidden&&$('#update-later').hidden);
 g.full=true;$('#update-now').click();assert.equal($('#update-title').textContent,'Save failed');
 assert.equal(g.reloads,0);
 g.full=false;$('#update-now').click();$('#update-now').click();
 assert.equal(g.saves,2);assert.equal(g.reloads,1);
 g.timeout();assert.ok(!$('#update-now').disabled);
 $('#update-now').click();assert.equal(g.reloads,2)
}
{
 const g=game(),{advance,document,receive,$}=g;
 receive('two');$('#update-later').click();advance(60000);assert.equal(g.reloads,0);
 receive('three');assert.ok(!g.banner.hidden);
 g.S.d.orders[0]={};advance(60000);assert.ok(g.banner.hidden);
 g.S.d.orders=[];g.S.a.list=[{}];advance(60000);advance(60000);
 g.S.a.list[0].done='Victory';g.paused=['W:pier'];advance(60000);advance(60000);
 g.paused=[];advance(0);advance(29000);document.keydown();advance(5000);
 document.hidden=true;document.visibilitychange();advance(60000);
 document.hidden=false;document.visibilitychange();advance(29000);
 document.pointerdown({pointerId:2});advance(60000);document.pointercancel({pointerId:2});
 advance(0);advance(29999);assert.equal(g.saves,0);
 advance(1);assert.equal(g.saves,1);assert.equal(g.reloads,1)
}
