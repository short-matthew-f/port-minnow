// Repeatable balance runs through the Bell Roads. Only earned money, XP and drops.
// Advance the battle clock between decisions. No simulated outside income.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const source=[...read('index.html').matchAll(/<script src="([a-z]+\.js)">/g)].map(m=>read(m[1])).join('\n').split('try{boot();resume()')[0];
export function guild(){
 return Function(`
  const node={open:false,close(){this.open=false},showModal(){this.open=true},classList:{remove(){},toggle(){},add(){}},querySelector(){return this},innerHTML:''};
  const document={querySelector:p=>p==='#guide'?null:node,addEventListener(){}},addEventListener=()=>{},setTimeout=()=>{};
  ${source}
  render=toast=chrome=()=>{};
  fresh();S.flags.started=true;S.sound=false;S.plots[0]={key:'guild',dir:0};page='town';A.start();
  return {A,S,Kit,G,Places,R:Roads,World,Horizons,Saga,tap:action,get page(){return page},node,show:p=>{page=p;return moduleFor().view()},validate:()=>validateSave(JSON.stringify({data:S,type:key}))}
 `)()
}
export function start(){
 const g=guild(),{S,A,tap}=g,q=S.a.plans[0];
 function finish(){
  const p=S.a.list[0];
  for(let j=0;j<900&&!p.done;j++){
   if(p.pause==='night')tap('A:ring:0:2');
   if(p.pause==='boss')tap('A:bossfight:0:2');
   if(p.pause==='camp')tap('A:path:0:1');
   A.tick(1.6)
  }
  assert.ok(p.done,'Stopped at '+p.pause+' wave '+p.w);
  return p
 }
 for(const cmd of ['A:turn:0:0','A:turn:0:0','A:turn:0:1','A:teach:0:2'])tap(cmd);
 finish();
 for(const cmd of ['construct:smith','construct:yard','A:route:0:0','A:join:0:1:1','A:limit:0:0'])tap(cmd);
 for(let j=0;j<12;j++){
  if(S.heroes[2]&&!q.ids.includes(2))tap('A:join:0:2:2');
  tap('A:launch:0');finish();
  if(S.flags.bell&&S.wood>=32&&S.gold>=90&&q.ids.length===3)break
 }
 tap('T:cross');tap('T:reveal');assert.ok(S.flags.hill);
 return Object.assign(g,{finish,q})
}
const primary=html=>html.match(/data-do="([^"]+)" class="[^"]*\bprimary\b[^"]*"(?![^>]*aria-disabled)/)?.[1];
export function profile(style='guided',side=1,camp=2,potions=3){
 const {S,A,Kit,R,tap,show,finish,q,node}=start();
 q.campOrder=camp;tap('A:limit:0:'+potions);
 const rows=[];
 const shopping=style!=='guided',careful=style==='prepared';
 function buy(cmd){
  assert.match(cmd,/^A:(?:quote|refit):/);tap(cmd);
  const order=primary(node.innerHTML);assert.match(order,/^A:order:/);const gold=S.gold;tap(order);assert.ok(S.gold<gold);tap('close')
 }
 function prep(){
  if(style!=='guided')tap('A:restock:0');
  for(const h of S.heroes){
   if(careful)for(let j=0;j<8;j++)if(!h.talents[j])tap('A:talent:'+h.id+':'+j+':1');
   if(shopping)for(let j=0;j<4;j++){
    const offer=primary(show('A:forge:'+h.id));
    if(!offer)break;
    buy(offer)
   }
  }
  if(careful)for(const piece of S.kit.bag)if(piece.owner<0){
   const h=S.heroes.find(h=>!S.kit.bag.some(v=>v.owner===h.id&&v.slot===piece.slot));
   if(h)tap('K:wear:'+piece.id+':'+h.id)
  }
 }
 for(let r=2;r<=4;r++)for(let offset=0;offset<=12;offset++){
  if(offset%4===3-side)continue;
  const n=offset===12?-1:12*(r-2)+offset,goal=n>=0?'A:road:0:'+n+':0':'A:route:0:'+r;
  let cmd=goal,losses=0,turns=0,train=0,actions=[],hp=[],moves={};
  const level=S.heroes[0].lv,name=n<0?A.routes[r]:R.name(n);
  for(;losses<60&&train<60;){
   prep();
   tap(cmd);
   if(!A.status(0).busy&&!shopping&&primary(show('A:plan:0'))==='A:restock:0')tap('A:restock:0');
   if(!A.status(0).busy)tap('A:launch:0');
   const p=finish();
   if(p.road!==n||p.r!==r){train++;cmd=goal;continue}
   turns+=p.turns;
   for(const move of p.check?.moves||[])moves[move.k]=(moves[move.k]||0)+1;
   if(p.done==='Victory'){hp.push(Math.round(p.units.reduce((t,u)=>t+u.hp,0)));break}
   losses++;hp.push(-Math.ceil(p.foes.reduce((t,f)=>t+f.hp,0)));
   if(shopping){cmd=p.w>5?'A:retryCamp:0:'+p.serial:goal;continue}
   const fix=A.recovery(p);
   cmd=primary(show('A:fight:0'));
   if(/^A:(?:again|amend|supply):/.test(cmd)){
    if(cmd.startsWith('A:amend'))assert.ok(cmd.endsWith(':'+fix.to));
    actions.push(cmd);continue
   }
   assert.equal(cmd,fix.to);
   actions.push(cmd);
   if(cmd.startsWith('go:A:forge:'))buy(primary(show(cmd.slice(3))));
   else if(cmd.startsWith('A:refit:'))buy(cmd);
   else if(/^(?:K:|A:rescue:|A:limit:|A:learn:)/.test(cmd))tap(cmd);
   else continue;
   cmd=primary(show('A:fight:0'));
   if(!/^A:(?:again|amend|supply|retryCamp|road|route):/.test(cmd))cmd=goal
  }
  rows.push({name,level,losses,train,turns,hp,actions,moves});
  if(losses===60||train===60)break
 }
 return rows
}
if(process.argv[1]?.endsWith('pacing.mjs')){
 for(const style of process.argv[2]?[process.argv[2]]:['guided','shop','prepared']){
  for(const side of [1,2])for(const camp of [1,2]){
   const rows=profile(style,side,camp);
   const total=k=>rows.reduce((t,r)=>t+r[k],0);
   console.log(style,side,camp,'roads',rows.length,'losses',total('losses'),'training',total('train'),'turns',total('turns'),rows.filter(r=>r.losses).map(r=>r.name+' '+r.losses+(r.train?'+'+r.train:'')).join(', '));
   if(process.env.DETAIL)console.log(JSON.stringify(rows))
  }
 }
}
