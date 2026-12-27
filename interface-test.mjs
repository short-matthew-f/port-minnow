// Moving around, undo, labels and setting up a party. Runs the real modules with
// a small stand-in for the page, so it checks what a tap does, not how it looks.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const src=[...read('index.html').matchAll(/<script src="([a-z]+\.js)">/g)].map(m=>read(m[1])).join('\n').split('try{boot();resume()')[0];
const run=Function(`
 const node=()=>({classes:new Set(),innerHTML:'',textContent:'',style:{setProperty(){}},scrollTop:0,open:false,
  classList:{add(){},remove(){},toggle(){}},close(){this.open=false},showModal(){this.open=true},
  addEventListener(){},querySelector(){return null},querySelectorAll(){return []}});
 const parts={};
 // Replacing a page always starts its scroller at the top, as a browser does.
 let scroller={scrollTop:0};
 const stage=node();let html='';
 Object.defineProperty(stage,'innerHTML',{get:()=>html,set(v){html=v;scroller={scrollTop:0}}});
 stage.querySelector=q=>q==='.scroll'&&html.includes('class="scroll"')?scroller:null;
 const document={querySelector:q=>q==='#view'?stage:['#modal','#app','#toast','#hud','#teams','#tabs'].includes(q)?parts[q]??=node():null,querySelectorAll:()=>[],addEventListener(){},hidden:false,documentElement:{dataset:{}}};
 const addEventListener=()=>{},setTimeout=()=>0,clearTimeout=()=>{};
 ${src}
 Juice.before=Juice.mounted=()=>{};
 for(const m of [World,A,W,T,Chronicle,P,Kit,District])m.mounted=()=>{};
 return assert=>{
  const notes=[];const say=toast;toast=(...a)=>{notes.push(a);say(...a)};
  const actions=()=>[...html.matchAll(/<button[^>]*data-do="([^"]+)"([^>]*)>/g)].filter(m=>!/ disabled/.test(m[0])).map(m=>m[1]);
  fresh();S.sound=false;
  assert.equal(S.labels,true,'New games start with names under their icons');
  page='intro';action('start');
  for(const c of ['A:turn:0:0','A:turn:0:0','A:turn:0:1','A:teach:0:2'])action(c);G.offline(1000);
  S.gold=S.wood=S.ore=9999;action('construct:smith');action('construct:yard');action('A:hire');action('A:hire');

  // Before Starfall Peak no page or shortcut offers the atlas. Winning there opens it.
  const everywhere=()=>{
   const seen=new Set(['town','map','more','help','bag','A:guild','A:heroes']),found=[];
   for(const p of seen){page=p;render();for(const x of actions()){if(!x.startsWith('go:'))continue;const to=x.slice(3);if(/^A:(atlas|trail)/.test(to))found.push(p);else if(seen.size<220)seen.add(to)}}
   page='town';render();return found
  };
  assert.deepEqual(everywhere(),[]);assert.equal(canPin('A:atlas'),false);
  S.a.stats[4].win=1;
  const now=everywhere();for(const p of ['town','map','more','guild'])assert.ok(now.includes(p==='guild'?'A:guild':p),p+' offers the atlas');
  assert.equal(canPin('A:atlas'),true);S.a.stats[4].win=0;

  // An older save gets labels once. Turning them off afterwards sticks.
  delete S.labelsSet;S.labels=false;upgrade();assert.equal(S.labels,true);
  S.labels=false;upgrade();assert.equal(S.labels,false);S.labels=true;

  // Back returns to the same place on the page. New visits start at the top.
  go('town');go('reports');scroller.scrollTop=480;go('bag');assert.equal(scroller.scrollTop,0);
  back();assert.equal(page,'reports');assert.equal(scroller.scrollTop,480);
  scroller.scrollTop=350;render();assert.equal(scroller.scrollTop,350,'A redraw keeps its place');
  go('A:smith');go('reports');assert.equal(scroller.scrollTop,350,'Opening the previous page again counts as going back');
  go('town');go('reports');assert.equal(scroller.scrollTop,0);

  // Every change that throws rules away can be taken back.
  const rules=n=>JSON.stringify(S.heroes[n].rules);
  const undoes=(cmd,heroes)=>{
   const was=heroes.map(rules);action(cmd);
   assert.notDeepEqual(heroes.map(rules),was,cmd);
   assert.equal(notes.at(-1)[1],'A:undo',cmd+' offers Undo');
   action('A:undo');assert.deepEqual(heroes.map(rules),was,cmd+' comes back');
  };
  S.heroes[0].rules=[[1,1,0],[3,3,0],[8,0,0]];S.heroes[1].rules=[[8,0,0]];S.heroes[2].rules=[[8,0,2]];
  S.a.preset=[[4,2,0],[8,0,0]];S.a.plans[0].ids=S.heroes.slice(0,3).map(h=>h.id);
  const [a,b2,c2]=S.heroes.map(h=>h.id);
  undoes('A:cut:'+a+':1',[0]);undoes('A:copy:'+b2,[1]);undoes('A:paste:'+b2,[1]);undoes('A:teachYes:'+a,[1,2]);
  // Undo never overwrites work done after the change it describes.
  action('A:cut:'+a+':2');action('A:up:'+a+':1');const newer=rules(0);
  action('A:undo');assert.equal(rules(0),newer);
  assert.ok(!JSON.stringify(S).includes('"before"'),'Undo stays out of the save');

  // Party setup: fill, swap in place, leave home, and never the same hero twice.
  const plan=S.a.plans[0];plan.ids=[];
  action('A:join:0:'+a+':0');action('A:join:0:'+b2+':1');assert.deepEqual(plan.ids,[a,b2]);
  action('A:join:0:'+c2+':0');assert.deepEqual(plan.ids,[c2,b2],'Takes the leader’s seat');
  action('A:join:0:'+b2+':0');action('A:join:0:'+a+':2');action('A:join:0:'+a+':1');assert.deepEqual(plan.ids,[c2,b2,a]);
  action('A:member:0:'+c2);assert.deepEqual(plan.ids,[b2,a]);
  S.heroes[2].away='Jobs';action('A:join:0:'+c2+':2');assert.deepEqual(plan.ids,[b2,a]);S.heroes[2].away='';
  go('A:plan:0');{
   const at=['A:seat:0:0','A:launch:0'].map(x=>actions().indexOf(x));
   assert.ok(at[0]>=0&&at[1]>at[0]);assert.ok(html.indexOf('A:launch:0')<html.indexOf('data-a="mode"'),'Who, then Depart, then the finer orders');
  }
  S.lunch=1;render();assert.match(html,/1 lunch(?!es)/);
  assert.notEqual(A.status(0).label,'Port','A party no longer shares the town’s name');

  // Each living foe shows its own next move, and twins can be told apart.
  plan.route=0;plan.mode=0;action('A:launch:0');const p=S.a.list[0];
  const foe=p.foes[0];p.foes=[foe,{...foe},{...foe}];page='A:fight:0';render();
  const cards=[...html.matchAll(/class="a-foe[^"]*"[^>]*aria-label="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(cards.length,3);assert.equal(new Set(cards.map(t=>t.split(' with')[0])).size,3);
  assert.ok(cards.every(t=>/→/.test(t)));
  p.foes[0].hp=0;render();assert.match(html,/Target [^"]* B with/);assert.doesNotMatch(html,/Target [^"]* A with/,'Letters stay with their owner');
  for(const u of p.units)assert.ok(html.includes('>'+Math.ceil(u.hp)+'</span>'),'Every ally shows health as a number');

  // A tap lands where you touch. A drag clears the fingertip, never jumps, and
  // still reaches the bottom, where holding the edge goes deeper.
  const {liftFor,aim}=W;
  assert.equal(aim(150,liftFor(0)),150);assert.ok(150-aim(150,liftFor(60))>=50);
  assert.equal(aim(300,liftFor(60)),300);
  let prev=-Infinity;for(let y=0;y<=322;y+=2){const at=aim(y,64);assert.ok(at>prev);prev=at}
 }
`)();
run(assert);
console.log('Atlas lock, back and scroll, labels, undo, party seats, enemy moves and the raised fishing hook passed.');
