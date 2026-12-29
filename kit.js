// Expedition equipment is distinct from each hero's smithy purchases and
// crafted artifact. Only the kit contributes to these additional bonuses.
'use strict';
const Kit=(()=>{
 const tiers=['Common','Uncommon','Rare','Epic','Legendary','Mythic','Heirloom'];
 const colors=['#bfccd9','#6be49a','#70bcff','#cc94ff','#ffc45a','#ff7997','#75ffef'];
 const slotNames=['Weapon','Offhand','Helm','Body','Boots','Gloves','Ring','Amulet','Relic'];
 const pieces=['Longsword','Shield','Helm','Coat','Boots','Gauntlets','Signet','Pendant','Compass'];
 const sources=['Gull Beach','Old Pass','Briar Wood','Sunken Keep','Starfall Peak','Endless Reef'];
 const names=['Saltwind','Cliffguard','Briarheart','Tidemark','Sunflare','Moonreef'];
 const legends=['Daybreak','Passkeeper','Rose Thorn','The Undertow','Sun Eater','North Star'];
 const labels={atk:'ATK',def:'DEF',hp:'HP',mp:'MP',heal:'healing received',counter:'counter damage',link:'Link damage'};
 const sets=[
  [['hp',4],['def',1],['counter',8]], [['counter',5],['hp',8],['def',2]],
  [['heal',5],['mp',4],['hp',12]], [['mp',2],['counter',8],['atk',3]],
  [['link',5],['atk',2],['link',12]], [['hp',5],['heal',8],['mp',8]]
 ];
 const base=[
  ['atk',1,2,3,4,8,11,14],['def',1,1,1,2,2,3,3],['mp',1,2,2,3,4,5,6],
  ['hp',2,3,5,7,10,13,16],['hp',1,1,2,3,4,6,8],['counter',1,2,3,4,6,8,10],
  ['link',1,2,3,4,6,8,10],['heal',1,2,3,4,6,8,10],['mp',1,1,2,2,3,4,5]
 ];
 const affixes=[['Stout','hp',2],['Clear','mp',1],['Kind','heal',2],['Barbed','counter',2],['Twinned','link',2]];
 const gems=[['Garnet','hp',3,'#ff8582'],['Sapphire','mp',2,'#6dc4ff'],['Jade','heal',3,'#60dca1'],
  ['Amber','counter',3,'#ffca77'],['Pearl','link',3,'#d8bfff']];
 const enchants=[['Wellspring','hp',3],['Clarity','mp',2],['Solace','heal',3],['Riposte','counter',3],['Duet','link',3]];
 const state=()=>S.kit;
 const hero=id=>S.heroes.find(h=>h.id===+id);
 const item=id=>state().bag.find(a=>a.id===+id);
 const canEdit=h=>h&&!h.away&&!h.retired;
 const editable=a=>a&&(a.owner<0||canEdit(hero(a.owner)));
 const worn=h=>h&&state()?state().bag.filter(a=>a.owner===h.id):[];
 const undertow=a=>a.set===3&&!a.slot&&a.tier>=4;
 const named=a=>!a.slot&&a.tier>=4;
 const name=a=>named(a)?legends[a.set]:names[a.set]+' '+pieces[a.slot];
 const extractable=a=>a.owner<0&&!a.locked&&a.tier<6;
 const value=a=>[1,2,4,8,15,26,0][a.tier]+a.rank;
 const sockets=a=>a.tier>=5?2:a.tier>=2?1:0;
 const cap=a=>a.slot===1?1:3;
 const cue=kind=>{if(typeof Juice!=='undefined')Juice.cue(kind);else sound('coin')};
 const smith=n=>{if(typeof P!=='undefined')P.gain('smith',n);cue('forge')};
 const zeros=()=>({atk:0,def:0,hp:0,mp:0,heal:0,counter:0,link:0,echo:false});
 let pending=false;
 function migrate(){
  S.kit??={};
  const k=state();
  const defaults={bag:[],next:1,shards:0,gems:gems.map(()=>0),auto:-1,target:null,
   wins:names.map(()=>0),last:[0,0],heirs:{},latest:null};
  for(const key in defaults)k[key]??=defaults[key];
  for(const a of k.bag)a.history??=[];
  for(const p of S.a?.list||[])if(p)p.findId??=null;
  pending=false
 }
 function init(){S.kit={};migrate()}
 function validate(){
  const k=state(),ids=new Set(),used=new Set();
  const valid=(n,m=1e9)=>Number.isInteger(n)&&n>=0&&n<=m;
  const check=ok=>{if(!ok)throw Error('Invalid equipment in save')};
  check(Array.isArray(k.bag)&&valid(k.next)&&valid(k.shards)&&valid(k.auto+1,3));
  check(k.gems.length===gems.length&&k.gems.every(n=>valid(n))&&k.wins.length===6&&k.wins.every(n=>valid(n)));
  check(!k.target||valid(k.target.slot,8)&&valid(k.target.set,5));
  for(const a of k.bag){
   check(valid(a.id,k.next-1)&&!ids.has(a.id)&&valid(a.tier,6)&&valid(a.slot,8)&&valid(a.set,5));
   ids.add(a.id);
   check(valid(a.rank,cap(a))&&valid(a.enchant+1,enchants.length)&&valid(a.rolls));
   check(Array.isArray(a.mods)&&a.mods.length<=3&&a.mods.every(([v,n])=>valid(v,4)&&valid(n,9)));
   check(Array.isArray(a.stones)&&a.stones.length===sockets(a)&&a.stones.every(n=>valid(n+1,gems.length)));
   check(Array.isArray(a.history)&&a.history.every(id=>Number.isInteger(id)&&hero(id)));
   if(a.owner!==-1){
    const key=a.owner+':'+a.slot;
    check(hero(a.owner)&&!hero(a.owner).retired&&!used.has(key));used.add(key)
   }
  }
  return true
 }
 function main(a){
  const [key,...values]=base[a.slot];
  const n=undertow(a)?[18,21,24][a.tier-4]:values[a.tier];
  return [key,n+a.rank*(key==='hp'?2:1)]
 }
 function bonuses(a){
  const stats=[main(a)];
  if(undertow(a))stats.push(['counter',12],['heal',8]);
  for(const [type,n] of a.mods)stats.push([affixes[type][1],n]);
  if(a.enchant>=0)stats.push(enchants[a.enchant].slice(1));
  for(const gem of a.stones)if(gem>=0)stats.push(gems[gem].slice(1,3));
  return stats
 }
 function aggregate(list){
  const z=zeros(),counts=names.map(()=>0);
  for(const a of list){
   for(const [key,n] of bonuses(a))z[key]+=n;
   if(undertow(a))z.echo=true;
   const n=++counts[a.set];
   if(n%2===0&&n<=6){const [key,value]=sets[a.set][n/2-1];z[key]+=value}
  }
  return z
 }
 const stats=h=>aggregate(worn(h));
 const best=list=>list.slice().sort((a,b)=>b.tier-a.tier||b.rank-a.rank||a.slot-b.slot)[0];
 function equipName(h,slot){
  const list=worn(typeof h==='object'?h:hero(h));
  const a=slot==null?best(list):list.find(item=>item.slot===slot);
  return a?{name:name(a),color:colors[a.tier],slot:a.slot}:null
 }
 // Stable rolls use cleared outings only. Opening a panel or watching a replay
 // never consumes a roll or changes the reward.
 function roll(n){
  n=Math.imul(n^(n>>>16),0x45d9f3b);
  n=Math.imul(n^(n>>>16),0x45d9f3b);
  return (n^(n>>>16))>>>0
 }
 function newAffix(a,n){
  const free=affixes.map((_,i)=>i).filter(i=>!a.mods.some(([type])=>type===i));
  const type=free[roll(n)%free.length];
  return [type,affixes[type][2]+(a.tier>=4?1:0)]
 }
 function create(set,slot,tier){
  const a={id:state().next++,slot,set,tier,owner:-1,rank:0,locked:tier>=4,
   enchant:-1,mods:[],stones:[],rolls:0,history:[]};
  a.stones=Array(sockets(a)).fill(-1);
  if(!undertow(a)){
   const count=[0,1,1,2,2,3][tier];
   for(let j=0;j<count;j++)a.mods.push(newAffix(a,a.id*37+j))
  }
  return a
 }
 function salvage(a){
  if(!extractable(a))return;
  const k=state();
  k.shards+=value(a);
  for(const n of a.stones)if(n>=0)k.gems[n]++;
  if(typeof Careers!=='undefined')Careers.salvage(a);
  k.bag.splice(k.bag.indexOf(a),1);
  if(k.latest===a.id)k.latest=null
 }
 function loot(p){
  const k=state();
  if(!k||!p?.done||!Number.isInteger(p.serial)||p.serial<=k.last[p.i])return;
  k.last[p.i]=p.serial;
  const won=p.done==='Victory';
  if(!won&&!['Party fell','An ally fell'].includes(p.done))return;
  if(!won&&((p.mission?p.w+p.mission.waves-10:p.w)<3||p.turns<2))return;
  const set=p.mission?Math.min(5,Math.max(0,Math.floor((40+p.mission.power)/10))):p.voyage?.id??p.r;
  if(!sets[set])return;
  const count=won?++k.wins[set]:k.wins[set],id=k.next;
  const seed=roll(id*53+set*13+count);
  const bonus=Math.min(18,set*2+(p.voyage?4:0)+(p.chart>=0?(p.rank||0)*3:0));
  const rollTier=seed%100+bonus;
  let tier=won?(rollTier>=100?4:rollTier>=85?3:rollTier>=60?2:rollTier>=32?1:0):0;
  if(won&&count%6===0)tier=count%18===0?5:4;
  const targeted=won&&k.target?.set===set&&(count%2===0||tier>=4);
  const slot=targeted?k.target.slot:roll(seed)%9;
  const a=create(set,slot,tier);
  let bonusText='';
  if(won){
   const gem=roll(seed+1)%gems.length;
   const shards=2+(S.d?.levels?.[1]||0);
   k.gems[gem]++;k.shards+=shards;
   bonusText=' · '+shards+' shards + '+gems[gem][0]
  }
  k.bag.push(a);
  const recycled=tier<=k.auto;
  if(recycled)salvage(a);else p.findId=k.latest=a.id;
  const text=tiers[tier]+' · '+name(a)+(recycled?' salvaged for '+value(a)+' shards':'')+bonusText;
  p.loot.push(text);
  report(recycled?'Auto-salvage':'Equipment found',text,recycled?'K:bag':'K:item:'+a.id);
  pending=true
 }
 function pass(h,student){
  const k=state(),list=worn(h);
  if(!list.length)return;
  const a=list.find(v=>v.id===k.heirs[h.id])||best(list);
  for(const v of list)v.owner=-1;
  delete k.heirs[h.id];
  if(a.history.at(-1)!==h.id)a.history.push(h.id);
  a.history.push(student.id);
  a.tier=6;a.locked=true;
  while(a.stones.length<sockets(a))a.stones.push(-1);
  if(!worn(student).some(v=>v.slot===a.slot))a.owner=student.id;
  k.latest=a.id;
  report('Heirloom · '+name(a),h.name+' passed this on to '+student.name+'. '+(a.owner<0?'Their slot was full. It is locked in the armory.':'Equipped and locked.'),'K:item:'+a.id+':'+student.id);
  pending=true
 }
 // Tiny sprites are painted from large silhouette to polished metal and gems.
 const patterns=[
  ['M2 14h2v-2H3v-2h2V9h2V7h2V5h2V3h2V1h4v4h-2v2h-2v2h-2v2H9v2H8v2H6v2H2z','M5 10h2V8h2V6h2V4h2V2h3v2h-2v2h-2v2h-2v2H8v2H6z','M2 9h3v2h2v2h2v3H7v-2H5v-2H2zM2 14h2v2H2z'],
  ['M2 3h4V2h6v1h4v8h-2v2h-2v2h-2v2H8v-2H6v-2H4v-2H2z','M4 5h3V4h4v1h3v5h-2v2h-2v2H8v-2H6v-2H4z','M8 4h2v3h4v2h-4v5H8V9H4V7h4z'],
  ['M2 7h1V5h2V3h3V1h2v2h3v2h2v2h1v9h-4v-3H6v3H2z','M4 7h2V5h6v2h2v2H4zM3 11h2v4H3zM13 11h2v4h-2z','M8 2h2v11H8zM2 9h14v1H2z'],
  ['M1 4h3V2h3v2h4V2h3v2h3v5h-3v7H4V9H1z','M2 5h3V4h1v3H2zM12 4h1v1h3v2h-4zM5 8h8v6H5z','M5 5h2v2h4V5h2v3h-3v5H8V8H5zM5 13h8v2H5z'],
  ['M3 3h9v6h2v2h2v2h1v3H2v-4h2V7H3z','M5 5h5v5h2v2h3v2H4v-2h2V8H5z','M3 4h9v2H3zM5 9h6v2H5zM3 14h13v1H3z'],
  ['M3 4h2V2h2v2h1V1h2v3h1V2h2v3h2v6h-2v5H5v-4H3v-2H1V7h2z','M4 6h2V4h6v2h2v4h-2v4H6v-3H4z','M5 7h8v2H5zM5 12h8v2H5z'],
  ['M5 3h2V1h4v2h2v3h2v7h-2v2h-2v2H7v-2H5v-2H3V6h2z','M7 8h4v1h2v3h-2v2H7v-2H5V9h2z','M5 7h2v1H5v5H4V8h1zM6 2h6v4H6zM7 14h4v2H7z'],
  ['M2 1h2v5h2v2h6V6h2V1h2v6h-2v3h-1v4h-2v3H7v-3H5v-4H4V7H2z','M7 10h4v4H7z','M3 2h1v4H3zM14 2h1v4h-1zM5 7h8v3H5zM7 14h4v2H7z'],
  ['M7 1h4v2h3v2h2v9h-2v2H4v-2H2V5h2V3h3z','M5 5h8v2h1v5h-2v2H6v-2H4V7h1z','M8 1h2v3H8zM5 9h3V6h2v3h3v1h-3v3H8v-3H5z']
 ];
 const jewels=['#72d6ff','#ffb44d','#75f8a6','#54fff0','#ff7a5c','#e9a3ff'];
 function icon(slot,a){
  if(typeof PaperArt!=='undefined'&&PaperArt.live)return PaperArt.gear(slot,a,a&&jewels[a.set]);
  const [edge,plate,trim]=patterns[slot];
  const [x,y]=[[5,11],[8,7],[8,7],[8,7],[6,9],[8,7],[8,3],[8,11],[8,8]][slot];
  const color=a?colors[a.tier]:'#728eab';
  return '<svg aria-hidden="true" class="kitIcon" viewBox="0 0 18 18" shape-rendering="crispEdges">'+
   '<path fill="'+color+'" stroke="#070f25" stroke-width="1.3" d="'+edge+'"/>'+
   '<path fill="#14233b" fill-opacity=".4" d="'+edge+'"/><path fill="'+color+'" d="'+plate+'"/>'+
   '<path fill="'+(a?'#ffdc77':'#91a6c0')+'" d="'+trim+'"/>'+
   '<rect x="'+x+'" y="'+y+'" width="2" height="2" fill="'+(a?jewels[a.set]:'#c8d9ed')+'"/>'+
   '<rect x="'+x+'" y="'+y+'" width="1" height="1" fill="white"/></svg>'
 }
 const btn=(cmd,text,n=-1,cls='',off=false)=>b('K:'+cmd,text,n,cls,off);
 const link=(to,text,n=-1,cls='')=>b('go:K:'+to,text,n,cls);
 const card=body=>'<div class="card">'+body+'</div>';
 const row=body=>'<div class="row">'+body+'</div>';
 const grid=body=>'<div class="grid">'+body+'</div>';
 const grow=body=>'<span class="grow">'+body+'</span>';
 const small=text=>'<small class="muted">'+text+'</small>';
 const note=text=>'<p class="muted">'+text+'</p>';
 const title=text=>'<h3 class="gold">'+text+'</h3>';
 const paint=(text,a)=>'<b style="color:'+colors[a.tier]+'">'+text+'</b>';
 const attr=(key,n)=>(n>0?'+':'')+n+(['atk','def','hp','mp'].includes(key)?'':'%')+' '+labels[key];
 const listStats=z=>Object.keys(labels).filter(k=>z[k]).map(k=>attr(k,z[k])).join(' · ');
 const part=(a,slot=a.slot)=>'<span class="kitPart '+(a?'':'kitGhost')+'" style="--kit:'+colors[a?.tier||0]+'">'+icon(slot,a)+'</span>';
 const rank=a=>a.rank?' +'+a.rank:'';
 const desc=a=>paint(name(a)+rank(a),a)+'<br>'+small(tiers[a.tier]+' · '+attr(...main(a))+(a.locked?' · Locked':''));
 const alive=()=>S.heroes.filter(h=>!h.retired);
 const members=to=>alive().map(h=>link(to+h.id,face(h.face,37)+grow('<b>'+h.name+'</b><br>'+small((h.away||h.job)+' · '+worn(h).length+'/9'))+'›',-1,'wide kitLeft')).join('');
 const funds=()=>'<div class="kitFunds">'+ico(19,18)+num(S.gold)+'g '+ico(17,19)+S.ore+' ore '+ico(23,18)+state().shards+' shards</div>'+note('Salvage spare finds for shards. Spend them to improve a piece at the forge.');
 function setNote(i,n){
  return '<div class="kitSet"><b>'+names[i]+(n===null?' · Set bonuses':' · '+n+(n===1?' piece':' pieces'))+'</b>'+
   sets[i].map(([key,b],j)=>'<span class="'+(n>=(j+1)*2?'kitPlus':'muted')+'">'+(j+1)*2+' · '+attr(key,b)+'</span>').join('')+'</div>'
 }
 // The three smithy pieces sit with the nine found ones: one page for what a
 // hero wears.
 function forged(h,i){
  if(typeof A==='undefined')return;
  if(i===0)return A.weapons[h.blade||0];
  if(i===1)return h.shield?A.weapons[h.shield]:['Wood shield',0,'Guard blocks a pounce.'];
  if(i===3)return h.mail?A.weapons[h.mail]:['No armor',0,'Visit the smith to buy armor.']
 }
 function smithy(h){
  if(typeof G==='undefined'||typeof A==='undefined')return '';
  const relic=G.artifacts[G.gear(h)];
  return (relic?'<p class="gold">'+relic.name+' · '+relic.effect+'</p>':'')+
   grid(b('go:A:forge:'+h.id,'Smithy'+(h.temper?' · Temper '+h.temper+'/3':''),6)+
    (typeof Careers!=='undefined'&&Hearth.openSea()?b('go:C:gear:'+h.id,'Relics & runes',4):link('hunt','Find gear',1)))
 }
 function heroView(h){
  const list=worn(h),wear=aggregate(list),legacy=state().heirs[h.id];
  const banner=row(face(h.face,52)+grow('<b class="gold">'+h.name+' · Lv '+h.lv+'</b><br>'+small((h.away||h.job)+' · Finds '+list.length+'/9 worn')));
  const spare=slotNames.map((_,i)=>state().bag.some(a=>a.slot===i&&a.owner<0)&&!list.some(a=>a.slot===i));
  return card(banner+(typeof A!=='undefined'&&A.totals?'<p class="gold">'+A.totals(h)+'</p>':'')+note(listStats(wear)?'From finds · '+listStats(wear):'Find extra equipment on expeditions.'))+
   smithy(h)+note('Finds add bonuses to your gear. Tap a slot to compare.')+
   '<div class="kitSlots">'+slotNames.map((label,i)=>{
    const a=list.find(x=>x.slot===i),base=forged(h,i);
    return link('slot:'+h.id+':'+i,part(a,i)+'<span>'+label+'</span>'+(base?'<b>'+base[0]+'</b>':'')+'<small>'+(a?paint((legacy===a.id?'★ ':'')+attr(...main(a)),a):spare[i]?'<b class="gold">Spare ready</b>':'No bonus')+'</small>',-1,'kitTile')
   }).join('')+'</div>'+
   (list.length?title('Set bonuses')+[...new Set(list.map(a=>a.set))].map(i=>setNote(i,list.filter(a=>a.set===i).length)).join('')+
    note('On retirement, '+name(list.find(a=>a.id===legacy)||best(list))+' will become a locked Heirloom for the successor. Choose a different piece from its details.'):'')
 }
 function compare(h,a){
  const current=worn(h);
  return delta(current,[...current.filter(x=>x.slot!==a.slot),a])
 }
 function delta(current,next){
  const before=aggregate(current),after=aggregate(next);
  const diff=Object.keys(labels).map(k=>after[k]===before[k]?'':'<b class="'+(after[k]>before[k]?'kitPlus':'kitMinus')+'">'+attr(k,after[k]-before[k])+'</b>').filter(Boolean);
  if(before.echo!==after.echo)diff.push(after.echo?'Gains Returning Tide':'Loses Returning Tide');
  return diff.join(' · ')||'Same bonuses'
 }
 // Freeze the items shown in the fitting room, including slots being replaced.
 // An expedition finishing behind the dialog must never change this selection.
 let fitting=null;
 function preview(set){
  if(!sets[set])return;
  const spares=state().bag.filter(a=>a.owner<0&&a.set===set);
  const items=slotNames.map((_,i)=>best(spares.filter(a=>a.slot===i))).filter(Boolean);
  fitting=new Map();
  const rows=alive().filter(canEdit).map(h=>{
   const current=worn(h),replaced=[],add=[];
   for(const a of items){
    const old=current.find(v=>v.slot===a.slot);
    if(old&&(old.locked||state().heirs[h.id]===old.id||old.set===set))continue;
    if(old)replaced.push(old);
    add.push(a)
   }
   if(!add.length)return '';
   const after=current.filter(v=>!replaced.includes(v)).concat(add);
   fitting.set(h.id,{add,replaced,old:current});
   const n=after.filter(a=>a.set===set).length;
   return card(row(face(h.face)+grow('<b>'+h.name+' · '+n+' / 9</b><br>'+delta(current,after)))+
    '<p>'+small('Equip '+add.map(a=>name(a)+rank(a)).join(', '))+'</p>'+
    (replaced.length?'<p>'+small('Return to Bag · '+replaced.map(name).join(', '))+'</p>':'')+
    btn('outfit:'+set+':'+h.id,'Equip '+add.length+' on '+h.name,2,'wide good'))
  }).join('');
  pop(names[set]+' set',setNote(set,null)+note('Uses the highest rarity spares. Keeps matching, locked and inheritance pieces. Changes include all set bonuses.')+(rows||note('No open slots on heroes at home.')))
 }
 const ensemble=a=>btn('fit:'+a.set,names[a.set]+' set · Compare & equip',22,'wide mini');
 function slotView(h,slot){
  const current=worn(h).find(a=>a.slot===slot);
  const available=state().bag.filter(a=>a.slot===slot&&a.owner<0).sort((a,b)=>b.tier-a.tier||b.id-a.id);
  const base=forged(h,slot);
  return (base?card(title(base[0])+note(base[2])+b('go:A:forge:'+h.id,'Change at the smithy',6,'wide')):'')+
   (current?card(title('Worn by '+h.name)+link('item:'+current.id+':'+h.id,part(current)+grow(desc(current)),-1,'wide kitLeft')):note(h.name+' has no extra '+slotNames[slot].toLowerCase()+' bonus yet.'))+
   link('hunt:'+slot,'Find this slot',1,'wide')+
   (available.length?title('Compare including sets')+available.map(a=>row(link('item:'+a.id+':'+h.id,part(a)+grow(desc(a)+'<br><small>'+compare(h,a)+'</small>'),-1,'grow kitLeft')+btn('wear:'+a.id+':'+h.id,'Equip',2,'good',!canEdit(h)&&unavailable(h)))).join(''):
    note('No spare pieces here. Target this slot for an expedition or unequip a piece from another hero.'))
 }
 function search(set,slot){
  const focus=state().target;
  set=Number.isInteger(set)?set:focus?.set??0;
  slot=Number.isInteger(slot)?slot:focus?.slot??0;
  const k=state(),n=k.wins[set],remaining=6-n%6,selected=focus?.set===set&&focus.slot===slot;
  const example={set,slot,tier:4,rank:0};
  return card('<b>Choose a hunting ground</b>'+note('Each pair of wins here guarantees your selected slot. Every sixth win guarantees Legendary or better. Every 18th guarantees Mythic.')+
   '<div class="kitChoice">'+sources.map((v,i)=>btn('browse:hunt:'+slot+':'+i,v,-1,set===i?'on':'')).join('')+'</div>')+
   '<div class="kitChoice">'+slotNames.map((s,i)=>btn('browse:hunt:'+i+':'+set,s,-1,i===slot?'on':'')).join('')+'</div>'+
   card(row(part(example)+grow(paint(name(example),example)+'<br>'+small('Legendary · '+attr(...main(example)))))+
    (undertow(example)?note('Returning Tide · Every third counter echoes an ally’s last offensive spell.'):'')+
    '<p>'+sources[set]+' · '+n+' wins</p>'+bar(n%6,6,'#ffc963')+
    note((2-n%2)+' to a targeted drop · '+remaining+' to Legendary or better · '+(18-n%18)+' to Mythic.')+
    btn('focus:'+set+':'+slot,selected?'Stop targeting':'Target '+slotNames[slot],1,'wide '+(selected?'on':'primary'))+
    b('go:A:route:'+set,'Visit '+sources[set],2,'wide'))+
    setNote(set,0)+note('Island victories count toward the matching set in island order. Changing your target keeps all route progress.')
 }
 function armory(slot,index=0){
  const k=state(),all=k.bag.filter(a=>!(slot>=0)||slot===a.slot).sort((a,b)=>b.id-a.id);
  const count=Math.ceil(all.length/16),pos=Math.max(0,Math.min(count-1,index));
  return funds()+link('salvage','Salvage spares',6,'wide')+
   '<div class="kitChoice kitFilter">'+['All',...slotNames].map((s,i)=>btn('browse:bag:'+(i-1),s,-1,(slot??-1)===i-1?'on':'')).join('')+'</div>'+
   (all.length?title(all.length+' pieces')+all.slice(pos*16,pos*16+16).map(a=>link('item:'+a.id,part(a)+grow(desc(a))+small(hero(a.owner)?.name||'Spare'),-1,'wide kitLeft')).join(''):
    note('No drops for this filter yet. Take a party out and finish at least two waves.'))+
   (count>1?grid((pos?btn('browse:bag:'+(slot??-1)+':'+(pos-1),'Previous'):'')+(pos<count-1?btn('browse:bag:'+(slot??-1)+':'+(pos+1),'Next'):'')):'')
 }
 function header(a){
  const [key,n]=main(a);
  return '<div class="kitShow" style="--kit:'+colors[a.tier]+'">'+part(a)+grow('<small>'+tiers[a.tier]+' · '+(named(a)?'Longsword':slotNames[a.slot])+'</small><h2>'+name(a)+rank(a)+'</h2><b>'+attr(key,n)+'</b>')+'</div>'
 }
 const affix=([type,n])=>affixes[type][0]+' · '+attr(affixes[type][1],n);
 function detail(a,h){
  h=hero(a.owner)||h;
  const owner=a.owner>=0;
  const away=h?.away&&!h.retired?card('<b class="gold">'+h.name+' · '+h.away+'</b><p>Equipment changes are available when '+h.name+' returns home.</p>'+b('go:'+A.locate(h),'View assignment',1,'wide')):'';
  const party=alive().filter(canEdit).sort((left,right)=>Number(S.a?.plans?.[0].ids.includes(right.id))-Number(S.a?.plans?.[0].ids.includes(left.id)));
  const shortcuts=!h&&party.length?quick(a.id,party.slice(0,3),false):'';
  return header(a)+away+shortcuts+card(
   (undertow(a)?'<b class="gold">Returning Tide</b><p>+12% counter damage · +8% healing received</p>'+note('Every third counterattack repeats the last offensive spell cast by an ally.'):'')+
   a.mods.map(mod=>'<p>'+affix(mod)+'</p>').join('')+
   (a.history.length?note('Heirloom · '+a.history.map(id=>hero(id).name).join(' → ')):'')+
   (a.enchant<0?'':note('Enchanted · '+enchants[a.enchant][0]+' · '+attr(...enchants[a.enchant].slice(1))))+
   (a.stones.length?row(a.stones.map(i=>i<0?small('◇ Empty'):'<b style="color:'+gems[i][3]+'">◆ '+gems[i][0]+' '+attr(...gems[i].slice(1,3))+'</b>').join('')):'')+
   (h?owner?row(face(h.face)+grow(h.name+' · '+(h.away||h.job))+btn('off:'+a.id,'Unequip',-1,'',!canEdit(h)&&unavailable(h))):
    note('Change for '+h.name+' · '+compare(h,a))+btn('wear:'+a.id+':'+h.id,'Equip '+h.name,2,'wide primary',!canEdit(h)&&unavailable(h)):(shortcuts&&party.length<=3?'':link('choose:'+a.id,shortcuts?'Other heroes':'Choose a hero',2,shortcuts?'wide':'wide primary')))+
   grid(link('bench:'+a.id,'Forge',6)+btn('lock:'+a.id,a.locked?'Unlock':'Lock',-1,a.locked?'on':'',a.tier===6&&'This unique item is always protected.'))+
   (owner?btn('legacy:'+a.id,state().heirs[h.id]===a.id?'★ Selected for inheritance':'Pass down on retirement',4,'wide',!canEdit(h)&&unavailable(h)):
    btn('break:'+a.id,'Salvage · '+value(a)+' shards',-1,'wide',!extractable(a)&&(a.owner>=0?'Unequip before salvaging.':a.tier===6?'Unique items cannot be salvaged.':'Unlock the item first.'))))+
   setNote(a.set,h?worn(h).filter(v=>v.set===a.set).length:0)+ensemble(a)+
   link('hunt:'+a.slot+':'+a.set,'Find more of this set',1,'wide')
 }
 function terms(a){
  const m=a.rank+1;
  return {gold:m*(16+8*a.tier),ore:m,shards:m+1}
 }
 const afford=cost=>S.gold>=cost.gold&&S.ore>=cost.ore&&state().shards>=cost.shards;
 const spend=cost=>{S.gold-=cost.gold;S.ore-=cost.ore;state().shards-=cost.shards};
 const reroll=(a,n)=>newAffix(a,a.id*41+n+97*a.rolls);
 function bench(a){
  if(!S.built.includes('smith'))return header(a)+note('Restore the smithy to refine, enchant and socket gear.')+b('go:build','Town works',12,'primary wide');
  const k=state(),cost=terms(a),held=!editable(a);
  return header(a)+funds()+(held?note('This piece is being used. Wait for its owner to return.'):'')+
   card(title('Refine · '+a.rank+'/'+cap(a))+(a.rank>=cap(a)?note('Fully refined.'):
    btn('refine:'+a.id,'<span>Refine to '+attr(...main({...a,rank:a.rank+1}))+'<br>'+cost.gold+'g · '+cost.ore+' ore · '+cost.shards+' shards</span>',6,'wide primary',(held||!afford(cost))&&(held?'Wait for the owner to return.':shortfall(cost,{gold:S.gold,ore:S.ore,shards:k.shards})))))+
   card(title('Reforge a bonus')+(a.mods.length?note('Spend 3 shards to replace one bonus. The other bonuses stay.')+
    a.mods.map((mod,i)=>btn('roll:'+a.id+':'+i,'<span>'+affix(mod)+'<br><span class="kitPlus">→ '+affix(reroll(a,i))+'</span></span>',-1,'wide',(held||k.shards<3)&&(held?'Wait for the owner to return.':'Reforging costs 3 shards.'))).join(''):
    note(undertow(a)?'The Undertow’s two bonuses stay with the sword.':'This piece has no rolled bonuses.')))+
   card(title('Enchant · 4 shards')+note('Choose one enchantment. A new one replaces the last.')+
    grid(enchants.map(([name,key,n],i)=>btn('enchant:'+a.id+':'+i,'<span>'+name+'<br>'+attr(key,n)+'</span>',-1,i===a.enchant?'on':'',(held||k.shards<4||a.enchant===i)&&(held?'Wait for the owner to return.':a.enchant===i?'Already enchanted. Choose a different effect.':'Enchanting costs 4 shards.'))).join('')))+
   card(title('Gem sockets')+(a.stones.length?note('Insert and recover gems freely. Each fills one socket.')+
    a.stones.map((n,i)=>n<0?'':btn('remove:'+a.id+':'+i,'Remove '+gems[n][0],-1,'wide',held&&'Wait for the owner to return.')).join('')+
    grid(gems.map(([name,key,n,c],i)=>btn('gem:'+a.id+':'+i,'<span><b style="color:'+c+'">◆ '+name+' ×'+k.gems[i]+'</b><br>'+attr(key,n)+'</span>',-1,'',(held||k.gems[i]<1||!a.stones.includes(-1))&&(held?'Wait for the owner to return.':!k.gems[i]?'Find this gem on an expedition.':'Remove a gem to free a socket.'))).join('')):
    note('Rare and better items have one socket. Mythic and Heirloom items have two.')))
 }
 function recyclePage(){
  const k=state();
  return funds()+card(title('Auto-salvage')+note('Future drops up through the selected rarity turn into shards. Equipped pieces, locks and Heirlooms are always safe.')+
    grid(['Off',...tiers.slice(0,3)].map((name,i)=>btn('auto:'+(i-1),name,-1,k.auto===i-1?'on':'')).join('')))+
    card(title('Salvage spare pieces')+note('Gems come back. Refinements and enchantments do not.')+
    tiers.slice(0,4).map((rarity,i)=>{
     const n=k.bag.filter(a=>extractable(a)&&a.tier===i).length;
     return btn('batch:'+i,rarity+' · '+n+' spare',-1,'wide',!n&&'No eligible items. Unequip and unlock gear first.')
    }).join(''))
 }
 function view(){
  const [,route,x,y]=page.split(':'),id=+x,i=y==null?undefined:+y;
  const h=hero(id),a=item(id);
  const renderPanel=(title,html)=>panel(title,'<div class="kitView">'+html+'</div>',22);
  if(route==='hero'&&h&&!h.retired)return renderPanel(h.name+' · Equipment',heroView(h));
  if(route==='slot'&&h&&!h.retired&&slotNames[i])return renderPanel(h.name+' · '+slotNames[i],slotView(h,i));
  if(route==='hunt')return renderPanel('Target a drop',search(i,id));
  if(route==='bag')return renderPanel('Equipment',armory(x==null?-1:id,i));
  if(route==='salvage')return renderPanel('Salvage',recyclePage());
  if(['item','bench','choose'].includes(route)&&!a)return renderPanel('Equipment',note('This piece has already been salvaged.')+link('bag','Equipment',22,'wide'));
  if(route==='item')return renderPanel('Item details',detail(a,hero(i)));
  if(route==='bench')return renderPanel('Equipment forge',bench(a));
  if(route==='choose')return renderPanel('Compare · '+slotNames[a.slot],header(a)+alive().map(h=>link('item:'+id+':'+h.id,face(h.face,35)+grow(h.name+' · '+(h.away?h.away+' · Equip after return':h.job)+'<br><small>'+compare(h,a)+'</small>'),-1,'wide kitLeft')).join(''));
  return renderPanel('Equipment',armory(-1))
 }
 // Freeze the selection in the confirmation. An auto expedition can finish
 // while the player decides, and its new drops should never be swept in.
 let batch=null;
 function confirmSalvage(list,single){
  if(!list.length)return;
  batch=list;
  const n=list.reduce((total,a)=>total+value(a),0);
  pop('Salvage permanently?',note((single?name(list[0]):list.length+' '+tiers[list[0].tier]+' pieces')+' → '+n+' shards. Socketed gems will be returned.')+
   grid(b('close','Cancel')+btn('scrap:'+(single?1:0),'Salvage',-1,'bad')))
 }
 function act(cmd){
  const [,verb,x,y]=cmd.split(':'),i=+x,j=+y,k=state(),a=item(i),h=hero(j);
  switch(verb){
   case 'crew':{
    const p=S.a.list[i];
    if(!p?.failure||p.serial!==j)return;
    const pick=fitCrew(p);
    if(!pick||pick.to!==cmd)return toast('Your gear changed. Check the new suggestion.');
    for(const a of pick.chosen)item(a.id).owner=a.owner;
    cue('shield');toast('Equipped '+pick.chosen.length+' pieces · no gear replaced.');break
   }
   case 'fit':return preview(i);
   case 'outfit':{
    const plan=fitting?.get(j);
    if(!plan||!canEdit(h))return;
    fitting=null;closePop();
    const current=worn(h);
    if(current.length!==plan.old.length||current.some(v=>!plan.old.includes(v))||
     plan.replaced.some(v=>v.locked||k.heirs[j]===v.id)||
     plan.add.some(v=>item(v.id)!==v||v.set!==i||v.owner>=0))return toast('Equipment changed. Compare again.');
    for(const v of plan.replaced)v.owner=-1;
    for(const v of plan.add)v.owner=j;
    cue('shield');toast(h.name+' · '+plan.add.length+' equipped');break
   }
   case 'browse':{
    const section=cmd.split(':')[2];
    if(section!=='bag'&&section!=='hunt')return;
    // Changing filters replaces this view without adding to the back stack.
    page='K:'+cmd.split(':').slice(2).join(':');break
   }
   case 'focus':
    if(!names[i]||!slotNames[j])return;
    k.target=k.target?.set===i&&k.target.slot===j?null:{set:i,slot:j};cue('step');break;
   case 'auto':if(i>=-1&&i<=2)k.auto=i;break;
   case 'batch':if(i>=0&&i<=3)return confirmSalvage(k.bag.filter(v=>v.tier===i&&extractable(v)),false);return;
   case 'break':if(a&&extractable(a))return confirmSalvage([a],true);return;
   case 'scrap':{
    if(!batch)return;
    const safe=batch.filter(v=>k.bag.includes(v)&&extractable(v));
    batch=null;closePop();
    for(const v of safe)salvage(v);
    if(safe.length)smith(Math.min(10,safe.length*2));
    if(i)return back();
    break
   }
   default:{
    if(!a)return;
    if(verb==='lock'&&a.tier<6){a.locked=!a.locked;break}
    if(!editable(a))return;
    if(['refine','roll','enchant','gem','remove'].includes(verb)&&!S.built.includes('smith'))return;
    const owner=hero(a.owner);
    const unequip=v=>{if(k.heirs[v.owner]===v.id)delete k.heirs[v.owner];v.owner=-1};
    switch(verb){
     case 'fitone':
      if(a.owner>=0||!canEdit(h)||worn(h).some(v=>v.slot===a.slot))return;
      a.owner=h.id;cue('shield');toast(h.name+' equipped '+name(a));break;
     case 'wear':
      if(a.owner>=0||!canEdit(h))return;
      for(const v of worn(h))if(v.slot===a.slot)unequip(v);
      a.owner=h.id;cue('shield');break;
     case 'off':if(owner)unequip(a);break;
     case 'legacy':if(owner)k.heirs[owner.id]=a.id;break;
     case 'refine':{
      const cost=terms(a);
      if(!S.built.includes('smith')||a.rank>=cap(a)||!afford(cost))return;
      spend(cost);a.rank++;smith(10);break
     }
     case 'roll':if(k.shards>=3&&a.mods[j]){k.shards-=3;a.mods[j]=reroll(a,j);a.rolls++;smith(6)}break;
     case 'enchant':if(k.shards>=4&&enchants[j]&&a.enchant!==j){k.shards-=4;a.enchant=j;smith(10)}break;
     case 'gem':if(k.gems[j]>0&&a.stones.includes(-1)){a.stones[a.stones.indexOf(-1)]=j;k.gems[j]--;cue('magic')}break;
     case 'remove':if(a.stones[j]>=0){k.gems[a.stones[j]]++;a.stones[j]=-1;cue('pop')}break
    }
   }
  }
  render()
 }
 function mounted(){pending=false}
 function tick(){
  if(pending&&page.startsWith('K:')&&!modal.open)render()
 }
 function find(id=state()?.latest){
  const a=state()&&item(id);
  return a?{id:a.id,slot:a.slot,name:name(a),rarity:tiers[a.tier],tier:a.tier,color:colors[a.tier]}:null
 }
 // A one-tap fit can only fill an empty slot. Include set bonuses when
 // comparing free improvements. Swaps stay in the comparison screen.
 function suggest(team,fallen,chosen=[]){
  let pick;
  for(const h of team.filter(canEdit)){
   const list=worn(h).concat(chosen.filter(a=>a.owner===h.id)),before=aggregate(list);
   for(const a of state()?.bag||[]){
    if(a.owner>=0||chosen.some(v=>v.id===a.id)||list.some(v=>v.slot===a.slot))continue;
    const after=aggregate([...list,a]),g=k=>after[k]-before[k];
    const impact=g('def')*7+g('atk')*3+g('hp')*.55+g('mp')*.35+(g('heal')+g('counter')+g('link'))*.1+(h.id===fallen&&g('def')+g('hp')>0?1:0);
    if(pick&&pick.impact>=impact)continue;
    pick={impact,item:a.id,hero:h.id,title:name(a)+' for '+h.name,text:'Free · '+Object.keys(labels).filter(k=>g(k)).map(k=>attr(k,g(k))).join(' · '),verb:'Equip',icon:22,to:'K:fitone:'+a.id+':'+h.id}
   }
  }
  return pick
 }
 function fitCrew(p){
  const team=S.a.plans[p.i].ids.map(hero),chosen=[],names=[];let impact=0;
  // One new piece per person. Never remove a worn item or break a set.
  while(team.length){
   const choice=suggest(team,p.lastFall?.id,chosen);
   if(!choice)break;
   chosen.push({...item(choice.item),owner:choice.hero});
   names.push(choice.title);impact+=choice.impact;
   team.splice(team.findIndex(h=>h?.id===choice.hero),1)
  }
  if(chosen.length<2)return;
  return {chosen,impact,title:'Equip '+chosen.length+' free finds',text:names.join(' · ')+'. Open slots only.',to:'K:crew:'+p.i+':'+p.serial+':'+chosen.map(a=>a.id+'-'+a.owner).join('_'),verb:'Equip',icon:22}
 }
 function quick(id,units,offerSet=true){
  const a=item(id);
  if(!a)return '';
  const offer=offerSet?ensemble(a):'';
  if(a.owner>=0)return note('Equipped by '+hero(a.owner).name)+offer;
  const choices=units.map(u=>hero(u.id)).filter(canEdit);
  if(!choices.length)return '';
  return '<div class="a-wear">'+choices.map(h=>{
   const list=worn(h),old=list.find(v=>v.slot===a.slot);
   const pieces=1+list.filter(v=>v.set===a.set&&v!==old).length;
   const bonus=pieces%2===0&&pieces<=6&&old?.set!==a.set?'<br>★ Set of '+pieces:'';
   return btn('wear:'+id+':'+h.id,'<span>Equip '+h.name+'<br><small>'+compare(h,a)+bonus+(old?'<br>Replaces '+name(old):'')+'</small></span>',-1,'grow mini')
  }).join('')+'</div>'+offer
 }
 function camp(id,units){
  const a=item(id);if(!a)return '';
  const target=units.map(u=>hero(u.id)).filter(canEdit).find(h=>!worn(h).some(v=>v.slot===a.slot));
  const action=a.owner>=0?small('Worn by '+hero(a.owner).name):target?
   btn('wear:'+a.id+':'+target.id,'<span>Equip '+target.name+'<small>'+compare(target,a)+'</small></span>',-1,'good mini'):
   link('choose:'+a.id,'Compare',-1,'mini');
  return '<div class="camp-find">'+link('item:'+id,part(a)+grow(name(a)),-1,'grow clear')+action+'</div>'
 }
 function sprite(id){const a=item(id);return a?part(a):''}
 const ready=()=>({'K:bag':state().bag.length?['k'+state().bag.at(-1).id]:[]});
 return {ready,init,migrate,validate,view,mounted,act,tick,stats,loot,pass,camp,equipName,find,sprite,quick,suggest,fitCrew}
})();
