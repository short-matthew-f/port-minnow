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
 parts['#modal']=Object.assign(node(),{querySelector:()=>({scrollTop:0})});
 const document={querySelector:q=>q==='#view'?stage:['#modal','#app','#toast','#hud','#teams','#tabs'].includes(q)?parts[q]??=node():null,querySelectorAll:()=>[],addEventListener(){},hidden:false,documentElement:{dataset:{}}};
 const addEventListener=()=>{},setTimeout=()=>0,clearTimeout=()=>{};
 ${src}
 Juice.before=Juice.mounted=()=>{};
 for(const m of [World,A,W,T,Chronicle,P,Kit,District])m.mounted=()=>{};
 return assert=>{
  const notes=[];const say=toast;toast=(...a)=>{notes.push(a);say(...a)};
  const actions=()=>[...html.matchAll(/<button[^>]*data-do="([^"]+)"([^>]*)>/g)].filter(m=>!/ disabled|aria-disabled="true"/.test(m[0])).map(m=>m[1]);
  fresh();S.sound=false;
  assert.equal(S.labels,true,'New games start with names under their icons');
  page='intro';render();action('start');
  for(const c of ['A:turn:0:0','A:turn:0:0','A:turn:0:1','A:teach:0:2'])action(c);
  G.offline(1000);render();action('A:pair:0:1');action('B:harbor');
  assert.equal(page,'town','The title screen cannot become a saved Harbor destination');
  assert.ok(actions().includes('go:build'));
  fresh();S.sound=false;page='intro';trail=[];render();action('start');
  for(const c of ['A:turn:0:0','A:turn:0:0','A:turn:0:1','A:teach:0:2'])action(c);G.offline(1000);
  // A background loss must survive page repaints and side trips.
  assert.ok(S.a.list[0].unread);
  go('W:pier');assert.match(parts['#tabs'].innerHTML,/Party fell · Nell joined/);
  assert.equal(Places.next().to,'party:0');
  go('A:fight:0');render();assert.ok(S.a.list[0].unread,'Rendering a result is not acknowledgement');
  assert.match(html,/Nell joined · Wave/);assert.ok(actions().some(s=>s.startsWith('A:pair:')));assert.ok(actions().includes('go:A:details:0'));
  action('root:town');assert.match(html,/Nell joined/);
  action(Places.next().to);assert.equal(S.a.list[0].unread,false);
  action('root:town');assert.equal(Places.next().title,'Restore the smithy');
  S.gold=S.wood=S.ore=9999;action('construct:smith');action('construct:yard');action('A:hire');action('A:hire');

  // The first defeat can be rehearsed with no changes to the live battle.
  go('A:fight:0');action('go:A:details:0');
  const last=S.a.list[0],unchanged=JSON.stringify(last);
  assert.ok(html.includes(' HP</b>'));assert.match(html,/Kept/);
  const suggestion=actions().find(k=>k.startsWith('A:rescue:'));
  assert.ok(suggestion,'A simulated change rescues Pip in the last round');
  const beforeRules=JSON.stringify(S.heroes[0].rules);
  action(suggestion);assert.match(html,/survived that round/);
  assert.equal(JSON.stringify(last),unchanged);
  action('A:undo');assert.equal(JSON.stringify(S.heroes[0].rules),beforeRules);
  go('town');

  // Discovery notices have their own acknowledgement, separate from the log count.
  const count=S.unread;
  report('Weather','Rain at the pier.','W:pier');assert.equal(S.unread,count,'Routine activity stays quiet');
  const news=S.log.find(o=>o.pin);
  assert.ok(news);action('root:G:home');
  assert.doesNotMatch(html,/class="badge"/,'Quiet news stays in the log');
  action('tab:reports');assert.equal(S.unread,0);assert.ok(news.pin);
  action('news:'+news.id);assert.equal(page,news.link);assert.ok(!news.pin);
  action('news:all');assert.ok(!S.log.some(o=>o.pin));
  report('First find','Read about it.','W:guide',true);
  assert.equal(S.unread,1);action('news:'+S.log[0].id);assert.equal(S.unread,0);
  go('town');

  // Walk every page a player can tap to, from every tab.
  const to=x=>/^(go|tab|root):/.test(x)?Places.alias(x.replace(/^[a-z]+:/,'')):null;
  const crawl=(limit=260)=>{
   const seen=new Set(['town','map','A:heroes','bag','G:home','help','settings']),golds=[],offers={};
   for(const p of seen){
    page=p;render();const list=actions();
    for(const item of html.matchAll(/aria-disabled="true"([^>]*)>/g)){
     assert.match(item[1],/data-reason="[^"]+"/,p);
     assert.doesNotMatch(item[1],/data-reason="(true|false|undefined|[0-9]+)"/,p);
    }
    if([...html.matchAll(/<button[^>]*class="(?:[^"]* )?primary[^>]*()>/g)].filter(m=>!/ disabled|aria-disabled="true"/.test(m[0])).length>1)golds.push(p);
    for(const x of list){const d=to(x);if(!d)continue;(offers[d]??=new Set()).add(p);if(seen.size<limit)seen.add(d)}
   }
   page='town';trail=[];render();return {seen,golds,offers}
  };

  // Before Starfall Peak no page or shortcut offers the atlas. Winning there opens it.
  const atlas=o=>Object.keys(o).filter(p=>/^A:(atlas|trail)/.test(p));
  assert.deepEqual(atlas(crawl().offers),[]);assert.equal(canPin('A:atlas'),false);
  S.a.stats[4].win=1;
  assert.ok(crawl().offers['A:atlas'].has('B:worlds'),'Destinations gains the Atlas');
  assert.equal(canPin('A:atlas'),true);S.a.stats[4].win=0;

  // One home per page, no dead ends and one gold button at most.
  const roots=Places.places.flatMap(p=>p.rooms.map(r=>r[0]));assert.equal(new Set(roots).size,roots.length);
  const lost=()=>[...crawl().seen].filter(p=>!Places.find(p)&&!['town','help','settings'].includes(p));
  assert.deepEqual(lost(),[]);assert.deepEqual(crawl().golds,[]);
  for(const [old,now] of Object.entries({more:'G:home','A:guild':'A:heroes','K:home':'K:bag','D:home':'D:build','A:bonds:0':'A:hero:0'})){go(old);assert.equal(page,now)}
  // Filters share the same navigation row as their parent room.
  for(const room of ['bag','hunt']){
   go('K:'+room);
   const tabs=Places.strip();
   assert.ok(tabs.includes('tab:K:bag'));
   action('K:browse:'+room+':1:0');
   assert.equal(Places.strip(),tabs);
   back()
  }
  // Changing rooms leaves Back alone. A tab along the bottom starts over.
  go('town');go('A:smith');action('tab:G:workshop');action('tab:A:smith');back();assert.equal(page,'town');
  go('A:hero:0');go('W:pier');action('root:bag');back();assert.equal(page,'town');

  // The next step always names a real page with something to do on it.
  const steps=[];
  const step=()=>{
   const n=Places.next();steps.push(n.title);assert.ok(n.title&&n.text&&n.verb);
   go('town');assert.ok(html.includes(n.title),'Town shows '+n.title);
   action(n.to);assert.notEqual(page,'town',n.title);
   assert.ok(actions().some(x=>!/^(back|root|tab|go:town)/.test(x)),n.title+' leads to a page you can use');go('town')
  };
  const flags={...S.flags},wins=S.a.stats.map(s=>s.win);S.flags.grant=S.flags.bell=S.flags.hill=S.flags.letter=false;step();
  S.flags.grant=true;step();S.a.stats[0].win=1;S.flags.bell=true;step();S.flags.hill=true;step();S.flags.letter=S.flags.race=true;
  for(const r of [2,3,4]){S.a.stats[1].win=1;step();S.a.stats[r].win=1}
  S.g.finaleSeen=true;G.sync();step();S.g.ports.forEach(p=>{p.wins=1;p.home=true});step();
  assert.equal(new Set(steps).size,steps.length,'Every step differs: '+steps);
  // The late game has the same rules.
  S.d.lessons=[];assert.deepEqual(lost(),[]);assert.deepEqual(crawl().golds,[]);
  S.a.stats.forEach((s,i)=>s.win=wins[i]);S.flags=flags;S.g.ports.forEach(p=>{p.wins=0;p.home=false});S.g.finaleSeen=false;

  // Before the first bell, or after a loss, the next step coaches the party: fill
  // the seats, teach Guard, then buy something better. Then it says go.
  {
   const keep=[S.flags.bell,S.a.plans.map(p=>p.ids),S.heroes.map(h=>h.rules),S.a.history];
   S.flags.bell=false;S.flags.grant=true;S.a.list=[null,null];S.heroes.forEach(h=>h.away='');
   const [x,y,z]=S.heroes;S.a.plans[0].route=1;S.a.plans[0].ids=[x.id];
   assert.equal(Places.next().to,'A:enlist:0:0');action(Places.next().to);assert.equal(page,'A:plan:0');assert.ok(modal.open);
   action('A:join:0:'+y.id+':1');action('A:join:0:'+z.id+':2');
   S.a.book[0]=true;x.rules=[[1,1,0],[8,0,0]];z.rules=[[1,1,0],[8,0,0]];y.rules=[[8,0,0]];
   const teach=Places.next();assert.match(teach.title,/^Teach /);action(teach.to);assert.ok(y.rules.some(r=>r[1]===1));
   S.a.history=[];assert.match(Places.next().to,/^A:route:/);
   S.a.history=[{r:0,done:'Party fell',chart:-1}];assert.match(Places.next().to,/^go:A:forge:/);
   S.gold=0;assert.match(Places.next().to,/^A:route:/,'Nothing to buy, so set out');S.gold=9999;
   S.flags.bell=keep[0];S.a.plans.forEach((p,i)=>p.ids=keep[1][i]);S.heroes.forEach((h,i)=>h.rules=keep[2][i]);S.a.history=keep[3];closePop();go('town')
  }

  // Marks show news once. A price notice never repeats.
  go('town');delete S.nav;Places.survey();assert.equal(Places.tabNew('bag'),false,'Nothing is new on the first look');
  S.gold=0;S.built.splice(S.built.indexOf('yard'),1);S.nav={seen:{}};Places.survey();
  assert.ok(!('W:tackle' in S.nav.seen));S.gold=100;Places.survey();assert.equal(Places.siteNew('pier'),true);
  go('W:tackle');Places.survey();go('town');Places.survey();S.nav.seen['W:pier']??=[];
  S.gold=0;Places.survey();S.gold=100;Places.survey();
  assert.ok(!Object.entries(S.nav.seen).some(([p,l])=>p==='W:tackle'&&!l.length));go('W:pier');assert.ok(!/tab:W:tackle[^>]*something new/.test(html),'The same price is not news twice');
  S.built.push('yard');S.gold=9999;delete S.nav;Places.survey();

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
  const plan=S.a.plans[0];Object.assign(plan,{ids:[],route:0,chart:-1});
  action('A:join:0:'+a+':0');action('A:join:0:'+b2+':1');assert.deepEqual(plan.ids,[a,b2]);
  action('A:join:0:'+c2+':0');assert.deepEqual(plan.ids,[c2,b2],'Takes the leader’s seat');
  action('A:join:0:'+b2+':0');action('A:join:0:'+a+':2');action('A:join:0:'+a+':1');assert.deepEqual(plan.ids,[c2,b2,a]);
  action('A:member:0:'+c2);assert.deepEqual(plan.ids,[b2,a]);
  S.heroes[2].away='Jobs';action('A:join:0:'+c2+':2');assert.deepEqual(plan.ids,[b2,a]);S.heroes[2].away='';
  go('A:plan:0');{
   const at=['A:seat:0:0','A:launch:0'].map(x=>actions().indexOf(x));
   assert.ok(at[0]>=0&&at[1]>at[0]);assert.ok(html.indexOf('class="foot"')<html.indexOf('A:launch:0'),'Depart stays in view under the orders');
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

  // A manual or suggested move takes precedence over fishing, even after reload.
  S.flags.grant=true;S.flags.bell=false;
  action('root:town');
  for(const mode of [0,1]){
   p.mode=mode;assert.match(Places.next().title,/Resume Gull Beach/);assert.equal(Places.next().to,'party:0');
   assert.equal(World.nextGoal()[2],'party:0')
  }
  action('go:A:fight:0');assert.match(html,/Run info/);
  p.mode=2;assert.equal(Places.story().to,'go:W:pier');
  p.pause='camp';assert.match(Places.next().title,/Choose a path/);
  p.pause='boss';assert.match(Places.next().title,/Meet Bell Jelly/);
  p.pause='';go('A:route:0');assert.match(html,/See Terns/);
  const extra=A.freeHeroes();extra.forEach(h=>h.away='Jobs');
  assert.equal(A.availableParty(),undefined);
  render();assert.doesNotMatch(html,/Send Gulls/);extra.forEach(h=>h.away='');
  const piece=S.kit.bag[0];
  const away=S.heroes.find(h=>h.away);go('K:item:'+piece.id+':'+away.id);assert.ok(html.includes('when '+away.name+' returns home'));
  assert.match(html,/aria-disabled="true" data-reason="[A-Za-z]+ is at Gull Beach/);
  action('A:recall:0');action('party:0');
  S.flags.scout=true;go('A:route:0');assert.doesNotMatch(html,/scout is stranded|Rescue Tansy/);
  go('A:rules:0');assert.match(html,/Preview Ambush rule/);
  // Coach the current hero, not a spell the player cannot cast.
  const saved=S.a.list[0],trial=JSON.parse(JSON.stringify(saved));
  Object.assign(trial,{done:'',pause:'',w:10,r:0,chart:-1,a:0,link:0,tide:0,target:null});
  trial.units[0].id=0;trial.units[0].mp=0;
  trial.foes=[{...trial.foes[0],target:0,heavy:true,steady:false,stun:false,hp:10,max:10}];
  S.a.list[0]=trial;go('A:fight:0');
  assert.match(html,/Guard to block the pounce/);
  trial.units[0].mp=10;render();assert.match(html,/Arc stuns this pounce/);
  S.a.list[0]=saved;
  // Island victories clear the temporary pick. Both live and archived
  // replays must restore it instead of following the shared Reef route.
  S.flags.bell=S.flags.hill=S.flags.letter=true;
  for(let r=0;r<=4;r++)S.a.stats[r].win=1;G.sync();S.g.finaleSeen=true;
  const island=G.islands[0];S.g.ports[0].wins=0;S.g.ports[0].home=false;
  assert.equal(Places.story().to,'go:G:port:0');
  if(!S.built.includes('pier'))S.built.push('pier');
  go('cross');assert.match(html,/Sounder · 36 gold/);assert.ok(actions().includes('go:W:tackle'));
  action('W:buy:3');go('W:pier');assert.doesNotMatch(html,/Buy the sounder/);
  assert.match(html,/52 m on the left/);S.w.markers=1;render();assert.match(html,/72 m on the right/);
  action('G:sail:0:0');plan.mode=2;plan.campOrder=2;
  action('A:launch:0');const boat=S.a.list[0];
  assert.equal(boat.voyage.id,0);go('town');
  for(let i=0;!boat.done&&i<150;i++){
   if(boat.pause==='boss')action('A:bossfight:0:2');
   boat.units.forEach(u=>u.hp=u.max=10000);
   boat.foes.forEach(f=>{if(f.hp)f.hp=1});
   A.tick(2)
  }
  assert.equal(boat.done,'Victory');assert.equal(G.voyage(0),null);
  S.fish=0;assert.equal(Places.story().to,'go:W:pier');
  S.fish=30;assert.equal(Places.story().verb,'Supply');
  action('party:0');assert.match(html,/Visit port/);
  assert.ok(actions().includes('G:sail:0:0'));assert.match(html,/Replay Marigold Cay/);
  go('A:logbook:'+boat.serial);assert.ok(actions().includes('G:sail:0:0'));
  action('G:sail:0:0');assert.equal(G.voyage(0).name,island.name);
  assert.doesNotMatch(html,/value="5" selected>Endless Reef/);
  action('A:route:0:5');assert.equal(G.voyage(0),null,'An explicit Reef selection leaves the island');
  // A tap lands where you touch. A drag clears the fingertip, never jumps, and
  // still reaches the bottom, where holding the edge goes deeper.
  const {liftFor,aim}=W;
  assert.equal(aim(150,liftFor(0)),150);assert.ok(150-aim(150,liftFor(120))>=50);
  for(let dy=1;dy<160;dy++)assert.ok(aim(100+dy,liftFor(dy))>aim(99+dy,liftFor(dy-1)),'Downward drags never rise');
  assert.equal(aim(300,liftFor(60)),300);
  let prev=-Infinity;for(let y=0;y<=322;y+=2){const at=aim(y,64);assert.ok(at>prev);prev=at}
 }
`)();
run(assert);
console.log('One home per page, next steps, party coaching, marks, atlas lock, back and scroll, labels, undo, party seats, enemy moves and the raised fishing hook passed.');
