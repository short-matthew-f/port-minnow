// Willowbank. The garden grows in real time, but a player who stays here can
// water each crop by hand. No project, festival or egg can expire.
const Homestead=(()=>{
 const f=()=>S.farm, times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)), zeros=n=>times(n,()=>0);
 const div=(n,d)=>Math.floor(n/d), inRange=(i,n)=>Number.isInteger(i)&&i>=0&&i<n;
 const season=()=>div(S.day-1,5)%4, seasons=['Spring','Summer','Autumn','Winter'], sky=()=>seasons[season()];
 const trades=['fish','watch','race','smith','trade','alchemy','cook','explore'];
 const skills=['Angling','Harbor watch','Racing','Smithing','Merchant','Alchemy','Cooking','Exploration'];
 const rank=i=>P.rank(trades[i]), gain=(i,n)=>P.gain(trades[i],n);
 const building=i=>typeof Saga==='undefined'?0:Saga.level(i), sum=a=>a.reduce((u,v)=>u+v,0);
 const has=k=>supplies.includes(k), amount=k=>has(k)?f()[k]:S[k];
 const supplies=['grain','herb','nectar','silk','crystal','fossil','amber','feed','tonic','prism','oil','ink'];
 const label=(k,n)=>n+' '+({lunch:'lunch',potions:'potions',shells:'shells',wood:'wood'}[k]||k);
 const list=o=>Object.entries(o).map(([k,n])=>label(k,n)).join(' + ');
 const need=o=>{const low=Object.entries(o).filter(([k,n])=>amount(k)<n).map(([k,n])=>label(k,n-amount(k)));return low.length?'Need '+low.join(' and ')+'.':''};
 const add=(o,scale=1)=>{for(const [k,n] of Object.entries(o))(has(k)?f():S)[k]+=n*scale};
 const buy=o=>{if(need(o))return false;add(o,-1);return true};
 const cmd=(a,x,cl='',why='',alt='')=>b('F:'+a,x,-1,cl,why,alt);
 const link=(a,x,i=-1,cl='')=>b('go:F:'+a,x,i,cl);
 const note=t=>'<p class="muted">'+t+'</p>', box=x=>'<div class="card">'+x+'</div>';
 const row=x=>'<div class="row">'+x+'</div>', title=t=>'<h3>'+t+'</h3>';
 const stock=keys=>'<div class="hs-stock">'+keys.split(' ').map(k=>'<span><b>'+amount(k)+'</b> '+k+'</span>').join('')+'</div>';
 const win=t=>{sound('win');toast(t)};
 function migrate(){
  if(S.farm!=null)return;
  S.farm={...Object.fromEntries(supplies.map(k=>[k,0])),grain:3,herb:2,feed:2,
   beds:[{seed:0,left:0},{seed:1,left:25},...Array(7).fill(null)],seed:0,plants:zeros(12),water:null,turns:0,
   depth:0,shaft:null,excavations:0,table:null,exhibits:0,recipes:zeros(recipes.length),bench:null,
   kin:zeros(48),bonds:zeros(48),pet:-1,role:0,egg:0,sire:-1,dam:-1,prismatic:false,
   crew:[],tasks:zeros(jobs.length),favors:zeros(8),stamps:zeros(4),fest:zeros(4),parade:null,parades:zeros(4)};
  f().kin[0]=1
 }
 // Pixel sprites are assembled from family silhouettes, seasonal pigment and
 // growth-stage adornments. The same sprite follows its keeper across rooms.
 const pigments=[
  ['#338977','#66d79f','#cbffa8','#ffb2cc','Moss'],
  ['#b14a4c','#ff8550','#ffdd75','#9cfcf2','Cinder'],
  ['#986434','#ecad49','#fff2b1','#ef7273','Honey'],
  ['#4864ac','#75bdda','#dcffff','#c6a8ff','Rime']
 ];
 // Family, work specialty, forage and field guide note.
 const families=[
  ['Pipfin',0,'fish','Follows fishing boats to steal their shadows.'],
  ['Burrbit',2,'grain','Plants a carrot wherever it falls asleep.'],
  ['Crablet',1,'shells','Carries spare keys for shipwrecks.'],
  ['Mowl',7,'herb','Finds the stars by listening.'],
  ['Kindlefox',6,'nectar','Warms bread with the tip of its tail.'],
  ['Axolume',5,'crystal','Counts every echo in its pond.'],
  ['Cobbler',3,'ore','Chips its shed scales into little shoes.'],
  ['Kitecat',4,'silk','Sells the wind to sailors in paper bags.'],
  ['Spriggan',6,'wood','Grows a ring of violets around lost children.'],
  ['Wisp',5,'amber','Calls to the lanterns of Hollow Orchard.'],
  ['Dredge',3,'fossil','Snores in the rhythm of the oldest bells.'],
  ['Cloudray',7,'ink','Floats through ceilings and dreams.']
 ];
 const ears=[
  'M3 9V6H1V5H5V7H7V9Z','M4 8V2H6V1H7V8Z','M4 10H1V6H2V8H3V5H5V10Z',
  'M4 9V5H6V6H8V9Z','M3 10V4H5V5H6V6H7V7H8V10Z','M5 11H1V10H4V9H1V7H4V6H2V4H5Z',
  'M2 10V7H4V5H6V6H7V10Z','M4 9V4H5V5H6V6H7V7H8V9Z','M8 8V6H5V5H3V2H6V3H8V5H9V8Z',
  'M4 10V6H5V4H6V5H7V2H8V3H9V9Z','M4 9H1V7H2V5H4V3H5V7H7V9Z','M5 13H3V11H1V6H2V7H5V8H7V13Z'
 ];
 const family=i=>div(i,4), color=i=>i%4, name=i=>pigments[color(i)][4]+' '+families[family(i)][0];
 const stages=['Hatchling','Yearling','Keeper','Elder','Sovereign'];
 const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>';
 const path=(d,c)=>'<path d="'+d+'" fill="'+c+'"/>';
 const svg=(x,w,h,cl='')=>'<svg class="'+cl+'" aria-hidden="true" viewBox="0 0 '+w+' '+h+'" shape-rendering="crispEdges">'+x+'</svg>';
 const mirror=x=>x+'<g transform="translate(20 0) scale(-1 1)">'+x+'</g>';
 function sprite(i,t=f().kin[i],size=54,asleep=false){
  if(PaperArt.live)return '<span class="hs-sprite" style="width:'+size+'px">'+PaperArt.kin(family(i),color(i),t||1,asleep)+'</span>';
  const n=family(i),[shade,body,light,accent]=pigments[color(i)],ink='#15203c',e=ears[n];
  const wing='M5 15H2V13H1V10H0V8H2V9H4V10H6Z';
  let art=rect(4,18,12,1,'#14243a66');
  if(t>=3||[3,7].includes(n))art+=mirror(path(wing,t>=4?accent:shade)+rect(2,10,2,2,light));
  if(n===2||n===10)art+=mirror(rect(2,14,3,1,body)+rect(1,16,4,1,light));
  if(n===6||n===10)art+=path('M2 14V8H4V6H6V4H14V6H16V8H18V14Z',n===6?'#705558':'#305779');
  if(n===11)art+=mirror(path('M6 15H3V13H1V5H3V7H5V9H7Z',light)+rect(2,9,3,2,accent));
  if([1,4,7].includes(n))art+=path('M14 16H18V14H20V10H18V11H17V13H14Z',light);
  art+=mirror(path(e,n===8?'#58b974':body)+rect(5,14,3,4,shade)+rect(5,17,2,1,light));
  art+=path('M4 9H5V7H7V6H13V7H15V9H16V14H15V16H13V17H7V16H5V14H4Z',shade);
  art+=path('M4 9H5V7H7V6H13V7H15V9H16V13H14V15H6V13H4Z',body);
  art+=rect(7,13,6,3,light)+rect(8,12,4,1,light)+rect(9,12,2,1,ink);
  const mask=[2,3,6,10].includes(n);
  art+=mirror((mask?rect(5,9,4,4,light):'')+(asleep?rect(5,11,3,1,ink):rect(6,10,2,3,ink)+rect(6,10,1,1,'white'))+rect(5,13,2,1,accent));
  if([0,2,3,11].includes(n))art+=rect(9,12,2,2,'#ffad48');
  if(n===1)art+=mirror(rect(5,3,1,4,accent))+rect(9,13,2,2,'white')+rect(9,12,2,1,'#ed9293');
  if(n===3)art+=mirror(rect(5,8,4,1,shade)+rect(5,9,1,3,light));
  if(n===4||n===7)art+=mirror(rect(2,12,3,1,light)+rect(3,14,3,1,light))+rect(9,12,2,1,'#f57588');
  if(n===5)art+=mirror(rect(2,4,2,2,accent)+rect(1,7,2,2,accent)+rect(1,10,2,1,accent));
  if(n===8)art+=rect(8,4,5,1,'#fef9d5')+rect(10,2,1,5,'#fef9d5')+rect(10,4,1,1,'#ffc149');
  if(n===9)art+=rect(8,2,2,3,'#ffad48')+rect(9,3,2,3,'#ffffae')+mirror(rect(1,11,2,2,accent));
  if([4,7,8,10].includes(n))art+=mirror(rect(7,7,1,2,shade));
  if(t>=2)art+=rect(6,15,8,1,accent)+rect(9,15,2,2,'#ffe466');
  if(t>=3)art+=rect(9,7,2,2,accent)+rect(9,7,1,1,light);
  if(t>=4&&![1,4,7,8].includes(n))art+=mirror(path('M7 7H5V5H4V2H5V4H6V5H8Z',light));
  if(t>=5)art+=path('M7 6V2H8V3H9V1H11V3H12V2H13V6Z','#ffcb4d')+rect(8,5,4,1,'#fff6bf')+rect(9,3,2,2,shade);
  if(t>=3){
   const mark=[rect(2,4,2,1,light)+rect(1,5,2,1,body),rect(1,4,1,3,'#ffe7a5')+rect(2,5,1,2,body),rect(1,5,2,2,'#fff2a0'),rect(1,6,3,1,'white')+rect(2,5,1,3,'white')][color(i)];
   art+=mirror(mark);
   // Each family keeps its own crest as it grows into the ceremonial regalia.
   if(n===0||n===11)art+=mirror(rect(3,7,2,2,light));
   if(n===2)art+=mirror(rect(1,4,2,2,body)+rect(1,3,1,1,light)+rect(3,3,1,2,light));
   if(n===6)art+=mirror(rect(3,5,3,2,shade)+rect(3,5,1,2,light));
   if(n===7)art+=mirror(rect(3,4,2,4,body)+rect(4,5,1,2,accent));
   if(n===10)art+=mirror(rect(1,8,3,1,accent)+rect(1,12,2,2,body))
  }
  if(t>=4)art+=mirror(rect(4,15,2,1,accent)+rect(3,14,1,3,light));
  if(t>=5)art+=mirror(rect(1,2,3,1,'#fff19d')+rect(2,1,1,3,'#fff6da'))+rect(9,15,2,2,light);
  if(t>=3&&n===1)art+=mirror(rect(4,0,2,7,body)+rect(4,1,1,4,light));
  if(t>=4&&n===8)art+=mirror(rect(3,3,3,4,'#76d359')+rect(4,4,1,2,'#dcffa6'));
  return '<span class="hs-sprite" style="width:'+size+'px">'+svg(art,20,20)+'</span>'
 }
 function vista(){
  if(PaperArt.live)return PaperArt.vista(season(),sprite(Math.max(0,f().pet))+(count()===240?'<div class="hs-award">★ Keeper of all 240</div>':''));
  const i=season(),trees=['#ffa9ba','#72cf66','#ed923b','#d6fbf9'][i],grass=['#81c86c','#a5d361','#d4ad54','#bee6fa'][i];
  let s=rect(0,0,144,47,['#65bde5','#4baddc','#efa77c','#7186be'][i])+rect(106,5,12,11,'#fff2a7')+rect(104,7,16,7,'#fff2a7');
  s+=path('M0 24L25 8L55 25L83 11L120 23L144 12V34H0Z','#6888a0')+rect(0,24,144,7,'#64c6cf')+rect(0,30,144,17,grass);
  for(const [x,y] of [[1,5],[65,9],[122,3]])s+=rect(x,y,14,2,'#fff7e5')+rect(x+4,y-2,7,3,'#fff7e5')+rect(x+13,y+1,5,1,'#fff7e5');
  for(let j=0;j<12;j++)s+=rect((j*23)%141,25+j%5,3,1,'#bee9ed');
  for(let x=0;x<146;x+=13)s+=rect(x,32,2,5,'#875347')+rect(x,33,13,1,'#fff2be');
  for(const x of [9,18,95,128,139])s+=rect(x,22,2,14,'#875347')+rect(x-5,17,12,11,'#2d736b')+rect(x-4,14,10,12,trees)+rect(x-2,12,6,4,trees);
  s+=path('M28 47L42 34H51L47 47Z','#f6d494')+rect(28,20,33,16,'#994b47')+rect(30,22,29,13,'#efad65')+rect(53,9,4,10,'#803f49')+
   path('M24 22L33 11H55L65 22Z','#8b3942')+path('M25 20L33 10H56L64 20Z','#db5a41')+rect(40,24,10,12,'#63384a')+rect(41,25,8,11,'#87464b')+rect(45,25,1,11,'#63384a')+rect(32,25,5,5,'#fff4bd')+rect(53,25,5,5,'#fff4bd');
  for(let j=0;j<4;j++)s+=rect(33-2*j,12+j*2,23+4*j,1,'#ac403c')+rect(35+6*j,10+j*2,2,1,'#ff9169');
  s+=rect(53,7,4,3,'#824146')+rect(52,6,6,2,'#693641')+rect(34,25,1,5,'#995444')+rect(55,25,1,5,'#995444')+rect(43,30,1,1,'#ffdaa8')+rect(47,30,1,1,'#ffdaa8');
  for(let a=0;a<40;a++)s+=rect(a*47%144,38+(a*5%9),2,1,a%3?trees:'#fff6b1');
  const ribbon=count()===240?'<div class="hs-award">★ Keeper of all 240</div>':'';
  return '<div class="hs-vista">'+svg(s,144,47)+sprite(Math.max(0,f().pet))+ribbon+'</div>'
 }
 const newcomers=new WeakMap();
 const owned=()=>times(48,i=>i).filter(i=>f().kin[i]),count=()=>sum(f().kin);
 function discover(i){
  if(!f().kin[i]){f().kin[i]=1;newcomers.set(f(),{day:S.day,i});return true}
  return false
 }
 // A working companion cannot simultaneously turn up at the inn.
 function visitor(){
  const g=f(),free=owned().filter(i=>!busy(i)&&!S.a.list.some(p=>p&&!p.done&&p.familiar?.i===i));
  const found=newcomers.get(g);
  if(found?.day===S.day&&free.includes(found.i))return found.i;
  if(free.includes(g.pet))return g.pet;
  return free.length?free[(S.day-1)%free.length]:-1
 }
 const fruits=['grain','herb','nectar','silk'];

 function egg(){f().egg++;report('A lantern egg','Choose its season at Willowbank.','F:ranch',true)}
 const companion=()=>({i:f().pet,role:f().role,t:f().kin[f().pet]||0});
 function boost(){
  return stats(companion())
 }
 function stats({i,role,t}){
  const v={hp:0,mp:0,atk:0,def:0};
  if(i>=0&&role===0){
   const k=['hp','atk','def','mp'][color(i)];
   v.hp=t*2;v[k]+=k==='hp'?4*t:k==='mp'?2*t:Math.ceil(t/2);
   if(t===5)v[['def','atk','mp','hp'][family(i)%4]]++
  }
  return v
 }
 function finish(p){
  const g=f(),v=p.familiar||companion();
  if(p.done!=='Victory')return;
  const n=p.mission?6+p.mission.zone%3:inRange(p.chart,108)?6+(p.chart%3):inRange(p.road,36)?6+div(p.road,12):p.r;
  const fam=Math.min(8,n),first=fam*4+season(),i=v.i;
  const found=v.role===1&&i>=0?times(4,j=>fam*4+(season()+j)%4).find(k=>!g.kin[k])??first:first;
  if(discover(found))p.loot.push('Willowbank · '+name(found)+' followed you home!');
  else if(i>=0&&v.role===1){g.feed++;p.loot.push('Your scout found 1 feed.')}
  if(i>=0&&g.kin[i]){
   g.bonds[i]+=(g.fest[2]?2:1)+(count()>=96?1:0);
   if(v.role===2){
    const k=families[family(i)][2],q=forage(v.t);add({[k]:q});p.loot.push(name(i)+' gathered '+label(k,q)+'.')
   }
  }
 }
 const forage=t=>(1+div(t,3)+(count()>=48?1:0))*(count()===240?2:1);
 const badges=[
  [12,'Extra crew berth. The yard and collection together open up to four.'],
  [24,'Another crew berth.'],
  [36,'Another crew berth.'],
  [48,'Every forager brings one extra item per victory.'],
  [96,'Your companion earns one extra bond per victory.'],
  [144,'Even off-season workers get the seasonal speed bonus.'],
  [192,'Another pick swing on every mine floor.'],
  [240,'A gold banner at Willowbank and double forage on every trip.']
 ];
 function journal(){
  const n=count();
  return vista()+title(n+' / 240 forms discovered')+bar(n,240)+
   note('Breed four colors of each family. Raise each companion from hatchling to sovereign. Every form you discover counts permanently.')+
   badges.map(([target,text])=>box('<b class="gold">'+(n>=target?'✓ ':'')+target+' forms</b>'+note(text))).join('')+
   link('ranch','Return to ranch',-1,'wide')
 }
 function busy(i){return f().crew.some(w=>w.i===i)}
 function evolve(i){
  const t=f().kin[i];
  return [null,{feed:2},{feed:4,tonic:1},{feed:6,tonic:2,amber:3},{feed:10,prism:2,ink:3}][t]
 }
 const growth=i=>[0,1,4,10,22][f().kin[i]];
 const care=i=>f().kin[i]===5?'Fully grown':need(evolve(i))||(growth(i)>f().bonds[i]?'Earn bond through feeding, completed jobs or victories.':'');
 function origin(n){
  return ['A gift from Willowbank','Win Old Pass','Win Briar Wood','Win Sunken Keep','Win Starfall Peak','Win Endless Reef','Win an early road or reach mine floor 8','Win a middle road or harvest 40 plants','Win a late road or earn 8 favors','Hatch a lantern egg from Hollow Orchard','Restore 4 relics','Earn a ribbon in every season'][n]
 }
 function breeding(){
  const g=f(),a=g.sire,z=g.dam;
  if(a<0||z<0||a===z)return null;
  const child=family(a)*4+(color(z)+(g.prismatic?1:0))%4;
  const cost=g.prismatic?{nectar:2,prism:1}:{nectar:2,tonic:1};
  return {child,cost}
 }
 function nursery(){
  const g=f(),choice=breeding();
  const pick=(a,key,desc)=>{
   const lines=owned().filter(i=>i!==(key?g.sire:-1)),trait=key?color:family,first=lines.filter((v,j)=>lines.findIndex(k=>trait(k)===trait(v))===j);
   return box('<b>'+desc+'</b><div class="hs-list">'+first.map(i=>cmd('parent:'+key+':'+i,sprite(i,undefined,38)+(key?pigments[color(i)][4]:families[family(i)][0]),'vertical mini'+(a!==-1&&trait(i)===trait(a)?' on':''),'',name(i))).join('')+'</div>')
  };
  return (owned().length<2?box(title('Find a second companion')+note('Win an expedition with a scout, harvest 40 crops or clear mine floor 8.')+link('ranch','Choose a scout',-1,'wide')):note('Pick a family, then a color from another parent. Both stay at the ranch. A prism shifts the inherited color one season forward.'))+
   pick(g.sire,0,'Family')+pick(g.dam,1,'Color')+
   cmd('shift','Prism shifts color one season '+(g.prismatic?'✓':''),'wide'+(g.prismatic?' on':''))+
   (choice?box(row(sprite(choice.child,1)+'<div><b>'+name(choice.child)+'</b>'+note(list(choice.cost))+'</div>')+
   cmd('hatch','Hatch companion','wide primary',g.kin[choice.child]?'Already home. Try another pairing.':need(choice.cost))):note('Choose two different parents above.'))+'<div class="grid">'+link('kitchen:1','Make tonic',23)+link('kitchen:2','Make prism',17)+'</div>'
 }
 function ranch(){
  const g=f(),t=g.pet;
  return (g.egg?box(title('Hollow Orchard · '+g.egg+' egg')+note('What season should your Wisp remember?')+'<div class="grid">'+times(4,j=>cmd('egg:'+j,sprite(36+j,1,40)+name(36+j),'mini',g.kin[36+j]?'Already lives here.':'')).join('')+'</div>'):'')+
   box(row((t>=0?sprite(t):sprite(0,1))+'<div class="grow"><b>'+(t>=0?name(t)+' · '+['Fight','Scout','Forage'][g.role]:'Choose a travel companion')+'</b>'+note(count()+' / 240 forms · '+owned().length+' / 48 lines')+'</div>')+
    '<div class="grid">'+link('breed','Nursery',-1,'good')+link('work','Send to work')+'</div>')+
   link('journal',count()===240?'★ Keeper of all 240':'Collection gifts · next at '+badges.find(([n])=>n>count())?.[0]+' forms',-1,'wide mini')+
   note('Travel brings home new friends. Tap a portrait to assign a role or evolve.')+
   '<div class="hs-list">'+owned().map(i=>link('pet:'+i,sprite(i)+name(i)+'<small>'+stages[g.kin[i]-1]+'</small>',-1,'vertical mini'+(i===t?' on':''))).join('')+'</div>'+
   title('Field guide')+families.map((q,n)=>box(row(sprite(n*4+season(),1,46)+'<div class="grow"><b>'+q[0]+' · '+sum(g.kin.slice(n*4,n*4+4))+' / 20</b>'+note(origin(n)+'. Forages '+q[2]+'.')+'</div>'))).join('')
 }
 function pet(i){
  const g=f(),t=g.kin[i],q=families[family(i)],active=i===g.pet;
  const help=t<5?Math.ceil((growth(i)-g.bonds[i])/2):0;
  const combat=Object.entries(stats({i,t,role:0})).filter(([,v])=>v).map(([k,v])=>'+'+v+' '+k.toUpperCase()).join(', ');
  const txt=[combat+' for both parties.','Finds missing colors of a local family. Brings feed if all are home.','Gathers '+label(q[2],forage(t))+' after each win.'];
  return box(row(sprite(i,t,90)+'<div>'+title(name(i))+note(stages[t-1]+' · '+skills[q[1]]+' specialist')+'<i>'+q[3]+'</i></div>')+
   '<div class="hs-line">'+times(5,j=>'<div class="'+(j<t?'':'hs-shadow')+'">'+sprite(i,j+1,48)+'</div>').join('')+'</div>')+
   title('Travel role · next expedition')+note('Pick a role to bring '+name(i)+'. You can switch freely.')+txt.map((x,j)=>cmd('travel:'+i+':'+j,'<b>'+['Fight','Scout','Forage'][j]+'</b> · '+x,'entry'+(active&&g.role===j?' on':''),busy(i)?'Collect this worker’s project first.':'')).join('')+
   (active?cmd('stay','Stay home','wide'):'<div class="hs-at-home muted">Staying home</div>')+
   (t<5?box(title('Grow into '+stages[t])+'Bond '+g.bonds[i]+' / '+growth(i)+bar(g.bonds[i],growth(i))+note('Wins and completed work build bond. Give 1 feed for 2 bond. Evolution also costs '+list(evolve(i))+'.')+
   '<div class="grid">'+cmd('feed:'+i,'Give 1 feed · '+g.feed+' in pantry','',need({feed:1}))+cmd('evolve:'+i,'Evolve','primary',care(i))+'</div>'+
    (help>1?cmd('full:'+i,'Fill bond · '+help+' feed','wide mini',need({feed:help})):'')+note('In the pantry · '+Object.keys(evolve(i)).map(k=>label(k,g[k])).join(', '))):note('Fully grown.'))+
   '<div class="grid">'+link('kitchen','Make supplies',24)+link('ranch','Ranch')+'</div>'
 }


 // The spring. Connections use the four low bits for north, east, south and
 // west. Generate a connected solution then rotate each piece independently.
 const directions=[1,2,4,8],opposite=[4,8,1,2];
 function neighbor(i,d,n){
  return d===0?i-n:d===2?i+n:d===1?(i%n===n-1?-1:i+1):i%n===0?-1:i-1
 }
 const nearby=(i,n)=>times(4,d=>neighbor(i,d,n)).filter(j=>inRange(j,n*n));
 const rotate=m=>(m*2&15)+(m>>3);
 function random(seed){
  let x=seed|0;
  return n=>{x=Math.imul(x,1664525)+1013904223|0;return (x>>>0)%n}
 }
 function createWater(){
  const g=f(),rnd=random(391+g.turns++*127),answer=zeros(9),seen=[0];
  answer[0]=8;answer[8]=2;
  while(seen.length<9){
   const viable=seen.filter(i=>nearby(i,3).some(j=>!seen.includes(j)));
   const i=viable[rnd(viable.length)],options=nearby(i,3).filter(j=>!seen.includes(j)),j=options[rnd(options.length)];
   const d=[-3,1,3,-1].indexOf(j-i);
   answer[i]|=directions[d];answer[j]|=opposite[d];seen.push(j)
  }
  const tiles=answer.map((m,i)=>{for(let j=0,e=i?rnd(4):1;j<e;j++)m=rotate(m);return m});
  g.water={answer,tiles,moves:0,help:false}
 }
 function flow(tiles){
  const wet=tiles[0]&8?[0]:[];
  for(const i of wet)for(let d=0;d<4;d++){
   const j=neighbor(i,d,3);
   if((tiles[i]&directions[d])&&(tiles[j]&opposite[d])&&!wet.includes(j))wet.push(j)
  }
  return wet
 }
 // Each arm ends on a tile edge. Layer the cut banks first so a joint
 // remains continuous where two wet channels meet.
 const piece=(body,cls='')=>'<svg aria-hidden="true" class="lo-cut '+cls+'" viewBox="0 0 16 16">'+body+'</svg>';
 function pipe(m,wet){
  const d=directions.map((bit,i)=>m&bit?'M8 8L'+['8 0','16 8','8 16','0 8'][i]:'').join('');
  const layer=(w,c)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'"/><circle cx="8" cy="8" r="'+w/2+'" fill="'+c+'"/>';
  return piece(layer(6.5,'#53352a')+layer(5.8,'#e2ae64')+layer(4.6,wet?'#1181a7':'#83533c')+layer(3.5,wet?'#60e6ee':'#b48055')+
   (wet?'<path d="M6.8 8Q7 6.5 8.7 7" fill="none" stroke="#edffff" stroke-width=".64" stroke-linecap="round"/>':''))
 }
 function canal(){
  const g=f(),w=g.water;
  if(!w)return Kettle.memory(1)+box(title('The mill stream')+note('Connect all nine channels to ripen every crop right away. Solve in 14 turns or fewer for bonus nectar.')+
   cmd('water','Open the sluice','wide primary',g.beds.some(q=>q?.left)?'':'Plant a crop in an empty bed first.'))+link('farm','Return to garden',-1,'wide');
  const wet=flow(w.tiles);
  return title('Spring → garden · '+wet.length+' / 9')+note('Tap to turn a channel clockwise. Bring water in from the left at the top. Fill every channel and drain to the right at the bottom.')+
   '<div class="hs-board hs-canal">'+w.tiles.map((m,i)=>cmd('pipe:'+i,pipe(m,wet.includes(i)),wet.includes(i)?'hs-flow':'','','Turn channel '+(i+1)+' · '+(wet.includes(i)?'wet':'dry'))).join('')+'</div>'+
   box(row('<span class="grow">'+w.moves+' turns · '+(w.help||w.moves>14?'Full harvest':'Nectar bonus ≤ 14')+'</span>'+cmd('assist',w.help||w.moves>14?'Fit a channel':'Fit one · skip bonus','mini')))+
   link('farm','Return to garden',-1,'wide')
 }
 function irrigate(i,help){
  const g=f(),w=g.water;
  if(!w)return;
  if(help){
   const j=w.tiles.findIndex((x,n)=>x!==w.answer[n]);if(j>=0)w.tiles[j]=w.answer[j];w.help=true
  }else if(inRange(i,9))w.tiles[i]=rotate(w.tiles[i]);
  else return;
  w.moves++;
  if(flow(w.tiles).length===9&&(w.tiles[8]&2)){
   const bonus=!w.help&&w.moves<=14;
   g.beds.forEach(q=>{if(q)q.left=0});g.water=null;if(bonus)g.nectar++;
   gain(6,2);go('F:farm');win(bonus?'Full harvest · +1 nectar':'Your harvest is ready.')
  }
 }
 const crops=[
  ['Sun oats','grain','#ffce6d'],['Rain mint','herb','#83eeac'],['Cup rose','nectar','#ff889c'],['Cloud flax','silk','#9ae5ff'],
  ['Moon rice','grain','#d7f4ff'],['Fire basil','herb','#e74e55'],['Honey pear','nectar','#ffd349'],['Indigo silk','silk','#a7a1fa'],
  ['Plum oat','grain','#d785ee'],['Star sage','herb','#99ccff'],['Amber fig','nectar','#ffaf56'],['Snow cotton','silk','#fffbda']
 ];
 const plots=()=>Math.min(9,3+div(sum(f().plants),12)+div(building(2),4));
 const seedOpen=i=>i<4||i<8&&f().plants[i-4]>=4||i>=8&&f().plants[i-4]>=6&&f().plants[4+(i+1)%4]>=6;
 const cropHint=i=>i<4?'':i<8?'Harvest 4 '+crops[i-4][0]+'.':'Harvest 6 each of '+crops[i-4][0]+' and '+crops[4+(i+1)%4][0]+'.';
 function sprout(i,mature){
  const stem=path('M1 14Q7 12 15 14L14 15H2Z','#995237')+path('M7.6 14V12Q2 12 2 7Q6 7 8 10Q10 7 14 7Q14 12 8.4 12V14Z','#4cb36a')+path('M8 12L3 8Q7 8 8 11L13 8Z','#b5dc63');
  if(!mature)return piece(stem,'hs-crop');
  const shapes=['M8 1Q11 3 8 5Q5 3 8 1M4 4Q8 4 8 8Q4 8 4 4M12 4Q12 8 8 8Q8 4 12 4','M8 8Q3 7 3 2Q8 2 8 7Q8 2 13 2Q13 7 8 8','M8 8Q3 8 3 3L6 4L8 1L10 4L13 3Q13 8 8 8','M5 8Q1 5 5 4Q8 -1 11 4Q15 5 11 8Z'];
  return piece(stem+rect(7.6,4,.8,10,'#9bc861')+path(shapes[i%4],crops[i][2])+path('M5 4L7 5L7 6Z','#fff2b9')+(i>=4?path('M1 5L2 3L3 5L2 6ZM13 5L14 3L15 5L14 6Z',crops[i][2]):'')+(i>=8?path('M3 0L4 1L3 2L2 1ZM12 1L13 0L14 1L13 2Z','#fffbd9'):''),'hs-crop')
 }
 function sow(i){
  const g=f(),k=g.seed;if(!inRange(i,plots())||g.beds[i]||!seedOpen(k))return;
  g.beds[i]={seed:k,left:90+div(k,4)*40}
 }
 function pick(ids){
  const g=f(),done=ids.filter(i=>g.beds[i]&&!g.beds[i].left);
  const loot={};
  for(const i of done){
   const k=g.beds[i].seed,key=crops[k][1],combo=nearby(i,3).some(j=>g.beds[j]&&g.beds[j].seed%4===(k+1)%4);
   loot[key]=(loot[key]||0)+2+div(k,4)+(k%4===season()?1:0)+(combo?1:0)+(g.exhibits>=5?1:0)+(g.fest[0]?1:0);
   g.plants[k]++;
   if(k>=8)loot.amber=(loot.amber||0)+1
  }
  if(done.length){
   done.forEach(i=>g.beds[i]=null);add(loot);gain(6,done.length);stamp(done.length);
   const first=sum(g.plants)>=40&&discover(28+season());
   win(list(loot)+(first?' · A Kitecat moved in!':''))
  }
 }
 const readyBeds=()=>f().beds.filter(q=>q&&!q.left).length;
 const display=seconds=>seconds<=59?Math.ceil(seconds)+'s':Math.ceil(seconds/60)+'m';
 function garden(){
  const g=f(),i=g.seed,k=crops[i],r=readyBeds(),growing=g.beds.some(q=>q?.left);
  return row('<strong class="grow">'+sky()+' · '+sum(g.plants)+' harvests</strong>'+link('seeds','Seed book',-1,'mini'))+
   '<div class="hs-beds">'+times(plots(),n=>{
    const q=g.beds[n];
    return cmd('bed:'+n,q?sprout(q.seed,!q.left)+'<b>'+crops[q.seed][0]+'</b><span data-bed="'+n+'">'+(q.left?display(q.left):'Harvest')+'</span>':'+ Plant<br>'+k[0],'vertical mini '+(!q?'hs-empty':q.left?'':'hs-ripe'),q?.left?'Let it grow or tap Water now.':'')
   }).join('')+'</div>'+
   '<div class="grid">'+cmd('plant','Fill beds','',g.beds.slice(0,plots()).every(Boolean)?'Harvest to make room.':'')+
   (r?cmd('gather','Harvest '+r,'primary'):cmd('water','Water now',growing?'primary':'',growing?'':'Plant a crop first.'))+'</div>'+
   (sum(g.plants)&&!g.recipes[0]&&!g.bench&&g.pet<0&&!need(recipeCost(0))?b('tab:F:kitchen','Bake feed · '+list(recipeCost(0)),24,'wide good'):'')+
   note(growing?'Seeds are free. Water now to solve a pipe puzzle and ripen your crops, or wait.':'Pick a seed below. Seeds are free. New beds open every 12 harvests or 4 inn upgrades.')+
   '<div class="hs-list">'+crops.map(([c,k,col],n)=>seedOpen(n)?cmd('seed:'+n,'<b style="color:'+col+'">'+c+'</b>'+k+(n%4===season()?' +1':''),'vertical mini'+(n===i?' on':'')):'').join('')+'</div>'+
   note(k[0]+' · '+(2+div(i,4)+(i%4===season()?1:0)+(g.exhibits>=5?1:0)+(g.fest[0]?1:0))+' '+k[1]+(i>=8?' and amber':'')+'. Plant next to '+fruits[(i+1)%4]+' for one extra '+k[1]+'.')+
   stock('grain herb nectar silk')+'<div class="grid">'+link('kitchen','Make supplies',24)+link('work','Hire help',2)+'</div>'
 }
 function seeds(){
  return note('Each seed favors one season. Sow a whole row or plant beside a complementary crop for extra yield. Rain and storms speed growth.')+
   crops.map(([c,k],i)=>box(row(sprout(i,true)+'<div class="grow"><b>'+c+' · '+seasons[i%4]+'</b>'+note(k+' · '+f().plants[i]+' harvested')+'</div>'+cmd('select:'+i,'Select','',seedOpen(i)?'':cropHint(i)))+(!seedOpen(i)?note(cropHint(i)):''))).join('')
 }
 // Quarry. Reserve a guaranteed path through both seals before placing
 // boulders and vents. Alternate routes can trade spare swings for treasure.
 const geology=['Shale','Ore','Geode','Fossil','Steam vent','Stone','Fuel','Seal','Exit','Amber'];
 const strata=['Honey shale','Cinder seam','Green glass','Silent sea','Moon granite','Star vault'];
 function openMine(){
  const g=f(),level=g.depth+1,rnd=random(level*293+g.excavations++*83),ore=[1,1,2,2,3,4,5,6,0,9];
  const map=times(25,()=>ore[rnd(level<4?8:10)]),seals=[5+rnd(5),15+rnd(5)];
  let last=2,path=[last];
  for(const q of [...seals,22]){
   while(div(last,5)<div(q,5)){last+=5;path.push(last)}
   while(last!==q){last+=Math.sign(q-last);path.push(last)}
  }
  for(const i of path)if([4,5].includes(map[i]))map[i]=rnd(4);
  map[2]=0;map[22]=8;seals.forEach(i=>map[i]=7);
  const extras=3+Math.min(3,div(rank(3),6))+div(building(1),4)+div(g.exhibits,10)+div(g.favors[3],5)+(g.fest[1]?1:0)+(count()>=192?1:0);
  g.shaft={map,at:2,fuel:path.length-1+Math.max(0,extras-div(Math.min(level,15),5)),seals:0,bag:{},tools:false}
 }
 function dig(i){
  const g=f(),m=g.shaft;
  if(!m||!nearby(m.at,5).includes(i)||m.fuel<1)return;
  const v=m.map[i];
  if(v===4&&!(m.tools&&g.oil)||v===8&&m.seals!==2)return;
  const cost=v===4?1:v===5?2:1;
  if(cost>m.fuel)return;
  m.at=i;m.fuel-=cost;sound('hit');
  if(v===8){
   g.depth++;g.shaft=null;
   const bonus={crystal:1,fossil:1};
   if(g.depth%3===0)bonus.amber=2;
   if(g.depth%10===0)bonus.prism=1;
   if(g.depth===8)discover(24+season());
   add(bonus);gain(3,7);stamp(4);
   pop('Floor '+g.depth+' cleared',box('Kept · '+(list(m.bag)||'No loose ore'))+box('Seals · '+list(bonus))+(g.depth===8?note('A Cobbler followed you home.'):g.depth%10===0?note('The stone glitters. A deeper seam has opened.'):'' )+
     '<div class="grid">'+cmd('enter','Descend','primary')+b('close','Surface')+'</div>');return
  }
  if(v===4){g.oil--;m.tools=false}
  if(v===7)m.seals++;
  if(v===6)m.fuel+=3;
  const k=({1:'ore',2:'crystal',3:'fossil',9:'amber'})[v];
  if(k){
   const n=k==='ore'?2+div(Math.min(g.depth,50),10):1+(g.depth>=20&&k==='crystal'?1:0);
   add({[k]:n});m.bag[k]=(m.bag[k]||0)+n
  }
  m.map[i]=0;
  if(!m.fuel||nearby(i,5).every(j=>(m.map[j]===5&&m.fuel<2)||(m.map[j]===4&&!g.oil)||(m.map[j]===8&&m.seals<2)))toast('Out of moves. Reset this floor to try again. You keep the loot.')
 }
 function rock(v){
  const ore=(base,shade)=>path('M1 11L4 5L10 3L15 8L14 13L5 14Z',base)+path('M1 11L7 8L15 8L14 13L5 14Z',shade)+path('M4 5L7 8L10 3Z','#fff1ba');
  const crystal=(base,shade)=>path('M8 1L14 6L12 12L8 15L3 12L2 6Z',base)+path('M2 6H14L8 15Z',shade)+path('M8 1L10 6L8 15L6 6Z','#fff9ce9c')+path('M8 1L3 6H6Z','#ffffff');
  const art=[
   path('M3 10L6 8L8 10L5 11ZM10 6L12 5L13 7Z','#917465'),
   ore('#ffb55d','#c26241'),crystal('#6ce9fe','#1788da'),
   '<path d="M8 14C-3 12 2 0 10 3S14 15 8 11S8 5 10 8" stroke="#f8d197" stroke-width="2.1" fill="none" stroke-linecap="round"/>',
   path('M8 15Q0 14 3 6L6 9Q5 4 10 1Q9 7 12 8L13 5Q17 14 8 15','#ee5242')+path('M8 15Q4 13 8 8Q13 13 8 15','#ffc542'),
   ore('#b7c8d3','#607988'),path('M6 2H10V6H14V10H10V14H6V10H2V6H6Z','#5ed4a4')+path('M6 2H10V4H6ZM2 6H6V8H2Z','#bdffb3'),
   '<circle cx="8" cy="8" r="6.5" fill="#d8872f"/><circle cx="8" cy="7.5" r="5.8" fill="#ffe181"/>'+path('M8 2.6L9.4 6L13 7L10 9L10.8 12L8 10.2L5 12L6 9L3 7L6.5 6Z','#a75631'),
   rect(3,1,2,14,'#e09854')+rect(11,1,2,14,'#e09854')+[3,7,11].map(y=>rect(2,y,12,1.7,'#ffdd96')).join(''),
   crystal('#ffcf64','#dc691d')
  ];
  return piece(art[v])
 }
 function quarry(){
  const g=f(),m=g.shaft;
  const heading=title(strata[Math.min(5,div(g.depth,10))]+' · Floor '+(g.depth+1));
  const rules=note('Tap a neighboring tile to move. Collect both gold seals and reach the ladder before your pick wears out. You keep everything you dig, even if you reset.');
  const key='<div class="hs-key">'+geology.slice(1).map((n,i)=>'<span>'+rock(i+1)+' '+({'Fuel':'+3 swings','Stone':'2 swings','Steam vent':'Needs oil'}[n]||n)+'</span>').join('')+'</div>';
  if(!m)return heading+rules+cmd('enter','Enter mine','wide primary')+key+stock('ore crystal fossil amber oil')+'<div class="grid">'+link('dig','Restore relics')+link('kitchen:1','Make oil')+'</div>';
  return heading+row('<span class="grow">'+m.fuel+' swings · '+m.seals+' / 2 seals</span>'+cmd('oil',(m.tools?'Oil on · ':'Oil off · ')+g.oil,'mini'+(m.tools?' on':''),need({oil:1})))+
   '<div class="hs-board hs-mine">'+m.map.map((v,i)=>{
    const me=m.at===i,near=nearby(m.at,5).includes(i);
    const why=!near?'Move one square at a time.':v===4&&!(m.tools&&g.oil)?'Make cave oil in the still. Turn Oil on to cross steam.':v===8&&m.seals<2?'Collect both seals.':m.fuel<(v===5?2:1)?'Reset this floor to refill your pick.':'';
    return cmd('dig:'+i,me?sprite(Math.max(0,g.pet),undefined,38):rock(v),me?'hs-here':near?'hs-near':'',why,(me?'You':geology[v])+' · row '+(1+div(i,5))+' column '+(1+i%5))
   }).join('')+'</div>'+
   box(row('<span class="grow">Kept · '+(list(m.bag)||'Nothing yet')+'</span>'+cmd('enter','Restart floor','mini')))+rules+key+
   '<div class="grid">'+link('dig','Restore relics')+link('kitchen:1','Make oil')+'</div>'
 }


 // A buried village, told in exhibits. The press stores the parity of each
 // tap from a solved board, so help can always unwind even a much edited save.
 const relics=[
  ['A brass cork','There are tiny teeth marks around the rim. Underneath, somebody has scratched a map of the harbor.'],
  ['Sundial for a burrow','A mirror on the lid catches a thread of light from the surface. Noon lasts twenty seconds here.'],
  ['Wedding spoons','The handles fit together. One bowl is the size of a thimble, the other could feed a horse.'],
  ['A cradle of shale','The stones begin to rock. A Dredge yawns at you from between the blankets.'],
  ['A farmer’s mitten','Turn it inside out. The thumb is full of seeds that still remember the sun.'],
  ['Pocket pier','A toy boat tied to a toy dock. The pocket tide is going out.'],
  ['Bottle of voices','Hold the bottle to your ear. A roomful of strangers is cheering you on.'],
  ['Shell type','The old newspaper was printed on the inside of clams. Every headline ends with a pearl.'],
  ['A broken whistle','One sweet note survives. Three miners at the back of the room stand up.'],
  ['The night pick','When the lamps went out they struck the quartz with this. For a heartbeat the whole mountain was lit.'],
  ['Tin chimney','A ribbon of smoke remembers the shape of a house.'],
  ['Cartographer’s loaf','Every slice is a perfect map of the tunnels at a different depth.'],
  ['Another sky','Tiny holes in a blue umbrella. Open it under a lamp to see the stars as they used to be.'],
  ['A third spoon','It fits between the wedding pair. There is a tooth coming in.'],
  ['The village ledger','A whole town of workers signed their names, each one tracing the outline of a paw.'],
  ['The long stair','No one could carry a whole staircase, so each neighbor took a step. Yours has the number sixteen.'],
  ['Diving cap','A pair of mouse ears sticks up through the copper. A water stain rings the inside.'],
  ['Last supper bell','At the final meal before the flood, the cook struck this bell until everybody got a second helping.'],
  ['A doorway','All the children measured themselves against it. The tallest mark is labeled “ready for the sea.”'],
  ['A brass bottle','The cork fits. Inside is an address, in familiar handwriting. The whole village made it out. They live under the mill.']
 ];
 const landmarks=['Every crop yields one more.','Start each mine floor with an extra swing.','Open a fifth work berth.','An extra swing and two extra worker shifts.'];
 const relicCost=()=>({fossil:2+div(f().exhibits,3),crystal:1+div(f().exhibits,5)});
 function light(q,i){
  q.flips[i]^=1;for(const j of [i,...nearby(i,3)])q.tiles[j]^=1
 }
 function uncover(){
  const g=f();if(g.table||g.exhibits>=relics.length||!buy(relicCost()))return;
  const q={tiles:zeros(9).fill(1),flips:zeros(9),moves:0};
  const rnd=random(1379+g.exhibits*523),available=times(9,i=>i);
  for(let r=0;r<Math.min(8,2+div(g.exhibits,3));r++)light(q,available.splice(rnd(available.length),1)[0]);
  g.table=q
 }
 function press(i){
  const g=f(),q=g.table;if(!q||!inRange(i,9))return;
  light(q,i);q.moves++;
  if(q.tiles.every(Boolean)){
   const [n,txt]=relics[g.exhibits++],extra=g.exhibits%5===0;
   g.table=null;g.ink+=2;g.amber++;gain(7,12);stamp(6);if(g.exhibits===4)discover(40+season());
   pop(n,box(txt)+note('Exhibit '+g.exhibits+' · +2 ink and +1 amber')+(extra?title(landmarks[g.exhibits/5-1]):'')+b('close','Display at the museum',-1,'wide primary'));sound('win')
  }
 }
 function museum(){
  const g=f(),q=g.table,c=relicCost();
  const shelf=times(g.exhibits,j=>{const i=g.exhibits-1-j;return box(row(rock(3+i%2*6)+'<div class="grow"><b>'+relics[i][0]+'</b>'+note(relics[i][1])+'</div>'))}).join('');
  return title('Lost village · '+g.exhibits+' / '+relics.length)+bar(g.exhibits,relics.length)+
   (q?note('Light all nine tiles. Tapping one reverses it and its neighbors above, below and beside it.')+
    '<div class="hs-board hs-press">'+q.tiles.map((v,i)=>cmd('press:'+i,rock(v?7:0),v?'hs-lit':'','','Tile '+(i+1)+' · '+(v?'lit':'dark'))).join('')+'</div>'+
    cmd('guide','Show me one move','wide')+note('A guide can finish the puzzle one move at a time.'):
    g.exhibits<relics.length?box(title(relics[g.exhibits][0])+note('Pay once to start restoration. Finish at your own pace to earn ink and amber.')+stock('fossil crystal')+
     cmd('restore','Restore · '+list(c),'wide primary',need(c))):note('The village is whole again.'))+
   '<div class="grid">'+link('mine','Dig fossils')+link('kitchen','Make supplies')+'</div>'+
   title('Restoration gifts')+landmarks.map((l,i)=>note((g.exhibits>=(i+1)*5?'✓ ':'')+((i+1)*5)+' exhibits · '+l)).join('')+shelf
 }
 // Workbench. Each heat challenge starts from a short, guaranteed solution.
 // An imperfect batch pays the normal amount, and the recipe price is reserved
 // at the start, so changing screens cannot reroll a free batch.
 const recipes=[
  ['Nest crumble',6,{grain:2},{feed:2},'Bond with companions and evolve.'],
  ['Garden galette',6,{grain:3,herb:2},{lunch:2},'Pack expedition lunches.'],
  ['Honeyed bream',6,{nectar:2,fish:3},{feed:5},'A favorite at the ranch.'],
  ['Blush preserves',6,{nectar:4,grain:2},{gold:12},'Sell a jar to the inn.'],
  ['Wild tonic',5,{herb:3,crystal:1},{tonic:1},'Breed and evolve.'],
  ['Herbal drops',5,{herb:3,nectar:2},{potions:2},'Refill the party bag.'],
  ['Cave oil',5,{herb:2,silk:1},{oil:2},'Cross steam vents.'],
  ['Night ink',5,{herb:4,fossil:2,crystal:2},{ink:1},'Raise a sovereign companion.'],
  ['Glazed prism',3,{crystal:4,silk:3,amber:1},{prism:1},'Shift inherited color or evolve.'],
  ['Lacquer',3,{oil:2,crystal:1},{amber:1},'An alternative to deep mining.'],
  ['Silk net',3,{silk:3,wood:2},{fish:4},'Exchange at the pier.'],
  ['Gold clasp',3,{ore:3,amber:1},{shells:5},'Trade with the jeweler.']
 ];
 const stations=['Kitchen','Still','Kiln'];
 function recipeCost(i){
  const [,k,c]=recipes[i],cost={...c},first=Object.keys(c)[0];
  if(rank(k)>=7||P.perk(trades[k],4))cost[first]=Math.max(1,cost[first]-1);
  return cost
 }
 function reward(i,perfect){
  const [,k,,out]=recipes[i],o={...out},item=Object.keys(o)[0];
  if(perfect)o[item]+=item==='gold'?7:1;
  if(f().recipes[i]>=12)o[item]+=item==='gold'?4:1;
  if(f().favors[k]>=5&&perfect)o[item]++;
  return o
 }
 const batchCost=i=>Object.fromEntries(Object.entries(recipeCost(i)).map(([k,n])=>[k,5*n]));
 function batch(i){
  const g=f();
  if(!inRange(i,recipes.length)||g.bench||g.recipes[i]<12||!buy(batchCost(i)))return;
  const payout=reward(i,false);add(payout,5);g.recipes[i]+=5;gain(recipes[i][1],15);stamp(5);
  win('Five batches · '+list(Object.fromEntries(Object.entries(payout).map(([k,n])=>[k,5*n]))))
 }
 function prepare(i,auto){
  const g=f();
  if(!inRange(i,recipes.length)||g.bench||!buy(recipeCost(i)))return;
  if(auto){serve(i,false);return}
  const rnd=random((i+1)*327+g.recipes[i]*139+S.day*37),steps=[2+rnd(3),4+rnd(4),-2-rnd(3)];
  const target=steps[0]+steps[1]+(rnd(2)?steps[2]:steps[rnd(2)]);
  g.bench={i,steps,target,heat:0,left:3};
  go('F:kitchen:'+div(i,4))
 }
 function serve(i,perfect){
  const g=f(),payout=reward(i,perfect);
  add(payout);g.recipes[i]++;g.bench=null;
  gain(recipes[i][1],perfect?7:3);stamp(perfect?3:1);win((perfect?'Perfect · ':'Made · ')+list(payout)+(g.recipes[i]===12?' · Recipe mastered!':''))
 }
 const price=(cost,missing)=>'<p>Costs '+list(cost)+(missing?'<br><span class="gold">'+missing+'</span>':'')+'</p>';
 function kitchen(j){
  const g=f(),q=g.bench;
  if(q){
   const [n,k]=recipes[q.i];
   return title(n+' · '+skills[k])+note('Reach exactly '+q.target+'° in '+q.left+' moves for '+list(reward(q.i,true))+'. A normal batch still earns '+list(reward(q.i,false))+'.')+
    '<div class="hs-pot"><div class="hs-flame">'+'<svg width="78" height="67" viewBox="0 0 78 67" aria-hidden="true"><path fill="none" stroke="#fff5dd" stroke-linecap="round" stroke-width="3" d="M28 20Q19 15 27 9M40 19C50 12 31 12 40 3M52 20Q43 15 51 9"/><path fill="#281d2b" d="M7 23H71V30H65Q74 61 39 62Q4 61 13 30H7Z"/><path fill="#ad4928" d="M15 31H62Q69 58 39 59Q9 58 15 31"/><path fill="#ec8647" d="M15 31Q10 58 39 59L39 31Z"/><rect x="8" y="22" width="62" height="6" rx="3" fill="#ffc45d"/><circle cx="21" cy="38" r="3" fill="#fff4b4"/></svg>'+'</div><strong>'+q.heat+'° → '+q.target+'°</strong></div>'+
    '<div class="hs-list">'+q.steps.map((v,i)=>cmd('heat:'+i,(['Stir','Stoke','Cool'][i])+'<b>'+(v>0?'+':'')+v+'°</b>','vertical')).join('')+'</div>'+
    note('You can repeat moves and cool below zero. Your ingredients are already paid for.')+cmd('settle','Finish normal batch','wide')
  }
  if(!inRange(j,3))j=0;
  const k=recipes[4*j][1];
  return (j===0&&g.recipes[0]&&g.feed&&!busy(0)&&g.pet<0&&!g.bonds[0]?link('pet:0','Visit Moss Pipfin · '+g.feed+' feed',-1,'wide good'):'')+
   '<div class="hs-list">'+stations.map((s,i)=>b('tab:F:kitchen:'+i,s,-1,i===j?'on':'')).join('')+'</div>'+
   note(skills[k]+' '+rank(k)+' · '+(rank(k)>=7||P.perk(trades[k],4)?'Ingredient discount active.':'Reach rank 7 to save one ingredient.')+' Play for a bonus or make a quick batch. Master after 12 batches.')+
   stock(['grain herb nectar fish','herb crystal nectar silk fossil','crystal silk amber ore oil wood'][j])+
   times(4,n=>{
    const i=4*j+n,[name,,,out,why]=recipes[i],cost=recipeCost(i),lock=need(cost);
    return box(row('<b class="grow">'+name+'</b><span class="gold">'+list(reward(i,false))+'</span>')+
     note(why+' '+(g.recipes[i]<12?g.recipes[i]+' / 12':'✓ Mastered'))+
     price(cost,lock)+'<div class="grid">'+cmd('cook:'+i,'Play for bonus','good',lock)+cmd('quick:'+i,'Quick batch','',lock)+'</div>'+
     (g.recipes[i]>=12?cmd('batch:'+i,'Make 5 · '+list(batchCost(i)),'wide mini',need(batchCost(i))):''))
   }).join('')+'<div class="grid">'+link('farm','Grow crops')+link('mine','Mine')+link('ranch','Ranch')+b('go:P:home','Professions')+'</div>'
 }


 // All eight professions have a local contact and a repeatable contract.
 // Items and XP are banked only when the worker gets home.
 const jobs=[
  ['Tend fish traps',8,{fish:3,herb:1}],
  ['Patrol the dunes',14,{shells:2,nectar:2}],
  ['Drive the grain cart',9,{grain:4,silk:2}],
  ['Work the quarry',18,{ore:3,crystal:2}],
  ['Carry market orders',25,{gold:14,wood:2}],
  ['Distill lamp oil',24,{oil:1,tonic:1}],
  ['Bake for the ranch',12,{feed:2,lunch:1}],
  ['Survey the ruins',32,{fossil:2,amber:1}]
 ];
 const folk=[
  ['Ada',2,'A school of minnows keeps weaving the same knot. Could you help me copy it?','The knot holds under water. My little boat and I have never slept so well.','The catch is yours. Save room on your boat for a passenger with a very big hat.'],
  ['Tolliver',9,'The watchtower leaks when the tide comes in. Through the roof, oddly.','I caught a cloud tangled in the weather vane. It has taken a liking to the place.','When the fog gets thick, our cloud guides the ships in by hand.'],
  ['Sula',5,'My racer lies down whenever we go round a corner. I think he is hungry.','It turns out he was watching the daisies. We moved one into the basket.','He won! First prize was a pot of daisies. How did they know?'],
  ['Brass',14,'I am building a pick you can hold with a paw. Will you try the first one?','My smallest apprentice found a seam of crystal underneath my boots.','There is room on every handle for two sets of paws. Your crew gets first pick.'],
  ['Hazel',8,'One stall for every neighbor. What would you put in yours?','We sold a dozen bolts of silk to a spider. Business is strange.','You can find a stall here where the only price is a story. I saved it for you.'],
  ['Mina',11,'I want to bottle the minute between sunset and the first star.','The bottle shattered. Now it is permanently dusk inside my cupboard.','I keep a pair of chairs in the cupboard. We should watch the stars come out.'],
  ['Tilly',3,'One day I will make a meal that tastes like coming home.','Every visitor describes a different dish. I am taking notes.','The secret is knowing who will sit in the next chair. I saved yours.'],
  ['Quill',7,'My atlas has a blank page between home and the pier. I walk it twice a day.','Down through a crack in the cobbles there is a whole other street.','I put you on the map. Look for the little green roof beside the stream.']
 ];
 const gifts=[
  [{herb:3},{silk:6},{fish:8},{oil:3},{rare:1,silk:6}],
  [{grain:4},{wood:8},{oil:2},{ore:12},{crystal:7,wood:9}],
  [{grain:3},{feed:5},{herb:8},{nectar:9},{tonic:3,feed:5}],
  [{ore:4},{crystal:4},{oil:3},{amber:3},{prism:2,ore:8}],
  [{nectar:3},{silk:6},{shells:9},{ink:2},{prism:2,silk:9}],
  [{herb:4},{nectar:6},{crystal:6},{tonic:4},{ink:3,amber:2}],
  [{grain:3},{fish:5},{herb:7},{nectar:9},{lunch:7,grain:12}],
  [{silk:3},{fossil:3},{crystal:6},{ink:2},{fossil:8,amber:4}]
 ];
 function favors(){
  const g=f();
  return title('Neighbors · '+sum(g.favors)+' / 40')+
   note('Help each neighbor five times to double the first item from their work contracts. At eight favors, a Spriggan moves in.')+
   folk.map(([who,p,a,b1,c],k)=>{
    const n=g.favors[k],cost=gifts[k][n];
    return box(row(face(p,40)+'<div class="grow"><b>'+who+' · '+skills[k]+'</b>'+bar(n,5)+'</div>'+b('go:P:tree:'+trades[k],'Rank '+rank(k),-1,'mini'))+
      '<p>“'+(n===5?c:n>=2?b1:a)+'”</p>'+(n<5?
       note('Earn '+(4+3*n)+' profession XP and '+(n+1)+' feed. You have '+list(Object.fromEntries(Object.keys(cost).map(x=>[x,amount(x)])))+'.')+
       cmd('gift:'+k,'Bring '+list(cost),'wide',need(cost)):note('✓ Friend · contract bonus active')))
   }).join('')
 }
 function gift(k){
  const g=f();if(!inRange(k,8))return;const n=g.favors[k];
  if(n===5||!buy(gifts[k][n]))return;
  g.favors[k]++;g.feed+=n+1;gain(k,4+3*n);stamp(4);
  const first=sum(g.favors)===8&&discover(32+season());
  win(first?'A Spriggan moved in!':folk[k][0]+' · '+(n+1)+' / 5 favors')
 }
 const capacity=()=>Math.min(4,1+div(count(),12)+div(building(4),6))+(f().exhibits>=15?1:0);
 const shifts=i=>Math.min(14,2+f().kin[i]+div(sum(f().tasks),30)+(f().exhibits===20?2:0)+(f().fest[3]?1:0));
 const eligible=i=>f().kin[i]&&!busy(i)&&i!==f().pet;
 const specialist=(i,k)=>families[family(i)][1]===k;
 const period=(i,k)=>Math.round(jobs[k][1]*60*(specialist(i,k)?0.75:1)*(1-rank(k)*.01)*((color(i)===season()||count()>=144)?0.9:1));
 function pay(i,k){
  const out={...jobs[k][2]},key=Object.keys(out)[0];
  if(f().favors[k]===5)out[key]*=2;
  out[key]+=div(f().kin[i],3);
  return out
 }
 function work(){
  const g=f();
  return title('Work crews · '+g.crew.length+' / '+capacity())+note('Workers repeat shifts while you’re away. Collect at any time to bank finished shifts and bring them home.')+
   g.crew.map(w=>box(row(sprite(w.i,undefined,46)+'<div class="grow"><b>'+name(w.i)+'</b>'+note(jobs[w.k][0]+' · '+w.done+' / '+w.total)+'</div>'+
    cmd('collect:'+w.i,w.done?'Collect':'Recall',w.done?'good mini':'mini'))+
    bar(w.done+w.progress/w.period,w.total)+'<small data-job="'+w.i+'">'+workStatus(w)+'</small>')).join('')+
   title('Available companions')+note('Each 12 forms or 6 yard upgrades open a berth, up to four. A fifth comes from the museum.')+
   '<div class="hs-list">'+owned().filter(eligible).map(i=>link('hire:'+i,sprite(i,undefined,42)+name(i),-1,'vertical mini')).join('')+'</div>'+
   (g.pet!==-1?note(name(g.pet)+' travels with you. Choose Stay home on its card to send it to work.'):'')+
   '<div class="grid">'+link('ranch','Ranch')+link('neighbors','Neighbors')+'</div>'
 }
 function workStatus(w){return w.done===w.total?'Finished · ready to collect':'Next in '+display(w.period-w.progress)+' · '+list(w.pay)}
 function hire(i){
  return box(row(sprite(i)+'<div class="grow">'+title(name(i))+note(shifts(i)+' shifts · '+skills[families[family(i)][1]]+' takes 25% less time.')+'</div>'))+
   note('Every shift earns a bond and 4 XP in the local trade. In-season companions work 10% faster.')+
   jobs.map(([n],k)=>box(row('<div class="grow"><b>'+n+'</b>'+note(skills[k]+' · '+list(pay(i,k))+' every '+display(period(i,k)))+'</div>'+
    cmd('assign:'+i+':'+k,'Assign',specialist(i,k)?'good':'',!eligible(i)?'This companion is busy.':f().crew.length>=capacity()?'Collect an active contract first.':'')))).join('')
 }
 function collect(i){
  const g=f(),w=g.crew.find(x=>x.i===i);if(!w)return;
  if(w.done){
   add(w.pay,w.done);gain(w.k,w.done*4);g.bonds[i]+=w.done;g.tasks[w.k]+=w.done;stamp(w.done);
   win('Home · '+list(Object.fromEntries(Object.entries(w.pay).map(([k,n])=>[k,n*w.done]))))
  }
  g.crew=g.crew.filter(x=>x!==w)
 }
 const fairs=[
  ['Blossom boats','Fold the first leaves into tiny boats and set them sailing.',{grain:4,herb:4}],
  ['Firefly dance','The lantern makers trade fresh oil for a night of light.',{oil:2,nectar:3}],
  ['Long table','Pull up another bench for the last feast before winter.',{lunch:3,fish:3}],
  ['Snowglass eve','Hang bells along the pier to sing the fishing fleet home.',{crystal:3,silk:4}]
 ];
 const fairPerks=['Every crop yields one more.','One extra swing per mine floor.','Travel companions earn two bond per win.','Every worker can finish one more shift.'];
 const changes=['Find eight matching pairs.','Match families, even in different colors.','Match hatchlings to their grown families.','Match families across ages and colors.'];
 function beginParade(){
  const g=f(),s=season();if(g.parade)return;
  const rnd=random(553+S.day*97+g.parades[s]*437);
  function shuffle(a){for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
  const group=shuffle(times(12,n=>n)).slice(0,8);
  const deck=group.flatMap(n=>{
   const a=n*4+rnd(4),b=n*4+(a+1+rnd(3))%4;
   return [a,(s%2?b:a)+(s>=2?48*(1+rnd(4)):0)]
  });
  g.parade={s,deck:shuffle(deck),chosen:[],matched:zeros(16),miss:0}
 }
 const cardFamily=k=>family(k%48);
 function turnCard(i){
  const g=f(),q=g.parade;
  if(!q||!inRange(i,16)||q.matched[i])return;
  if(q.chosen.length===2)q.chosen=[];
  if(q.chosen.includes(i))return;
  q.chosen.push(i);if(q.chosen.length===1)return;
  const a=q.chosen[0];
  if(cardFamily(q.deck[a])!==cardFamily(q.deck[i])){q.miss++;return}
  q.matched[a]=q.matched[i]=1;q.chosen=[];sound('coin');
  if(q.matched.every(Boolean)){
   const s=q.s,n=q.miss<=4?16:q.miss<=8?10:6;
   g.stamps[s]+=n;g.parades[s]++;g.parade=null;g.feed+=2;
   pop(fairs[s][0],box(title('All eight families reunited')+note(q.miss+' misses · +'+n+' '+seasons[s]+' stamps and 2 feed.'))+
    '<div class="grid">'+link('calendar','Festival prizes')+cmd('parade','Play again','primary')+'</div>');sound('win')
  }
 }
 function parade(){
  const q=f().parade;
  if(!q)return title('Portrait parade')+note(changes[season()]+' Finish a board for 6 to 16 festival stamps and 2 feed.')+cmd('parade','Deal portraits','wide primary');
  return title(fairs[q.s][0])+
   note(changes[q.s]+' After a miss, tap any hidden card for the next turn.')+
   row('<b class="grow">'+(sum(q.matched)/2)+' / 8 pairs</b><span class="gold">'+q.miss+' misses</span>')+
   '<div class="hs-parade">'+q.deck.map((k,i)=>{
    const show=q.matched[i]||q.chosen.includes(i),familyName=families[cardFamily(k)][0];
    const card=show?sprite(k%48,div(k,48)+1,48)+'<span>'+familyName+'</span>':rock(7);
    return cmd('card:'+i,card,'vertical mini '+(q.matched[i]?'hs-paired':show?'hs-show':'hs-cardback'),'','Card '+(i+1)+(show?' · '+familyName:''))
   }).join('')+'</div>'+note('Win 16 stamps for up to 4 misses, 10 for up to 8, or 6 for finishing. The board stays here if you leave.')+link('calendar','See prizes',-1,'wide')
 }
 const goals=[12,40,95,180,300],ribbonPrizes=[{amber:2,feed:3},{ink:3},{prism:2},{tonic:8,feed:14},{prism:5,ink:8,amber:6}];
 function stamp(n){f().stamps[season()]+=n}
 function calendar(){
  const g=f(),now=season(),today=(S.day-1)%5,offer=fairs[now][2];
  return vista()+title(sky()+' · Day '+(today+1)+' of 5')+
   '<div class="hs-week">'+times(5,j=>'<span class="'+(today===j?'hs-lit':'')+'">'+(S.day-today+j)+'</span>').join('')+'</div>'+
   box(title(fairs[now][0])+note(fairs[now][1])+
    cmd('parade',g.parade?'Resume '+seasons[g.parade.s]+' parade':'Play portrait parade','wide primary')+
    note('Find eight pairs for up to 16 stamps. Or bring '+list(offer)+' for 10 stamps.')+
    cmd('offer','Donate supplies','wide',need(offer)))+
   note('Earn seasonal stamps from harvesting, clearing mine floors, restoring relics, making supplies and helping neighbors. Every five game days the festival changes. Stamps and unclaimed prizes carry over.')+
   note('Win a ribbon from each season to attract a Cloudray.')+
   fairs.map(([n],j)=>{
    const tier=g.fest[j],goal=goals[tier],v=g.stamps[j];
    return box(row('<div class="grow"><b>'+n+'</b>'+note(seasons[j]+' · '+tier+' / 5 ribbons')+'</div>'+sprite(44+j,Math.max(1,tier),45))+note((tier?'✓ ':'First ribbon · ')+fairPerks[j])+
     (goal?bar(v,goal)+note(v+' / '+goal+' stamps · '+list(ribbonPrizes[tier]))+cmd('ribbon:'+j,'Collect ribbon','wide',v<goal?'Earn more '+seasons[j]+' stamps.':''):note('✓ All ribbons won.')))
   }).join('')
 }
 const claimable=()=>f().fest.some((t,k)=>f().stamps[k]>=goals[t]);
 function news(){
  if(!f())return 'Meet a Pipfin';
  const g=f(),r=readyBeds(),n=g.crew.filter(q=>q.done>0).length;
  if(g.egg)return 'Choose a lantern egg color';
  if(claimable())return 'Festival ribbon ready';
  if(n)return n===1?'A crew is ready':n+' crews ready';
  if(r)return r===1?'A crop is ready':r+' crops ready';
  return sky()+' · '+count()+' / 240 forms'
 }
 // A first crop gives you feed, a friend and a reason to leave the farm.
 // Returning keepers see a saved activity or an earned reward instead.
 function welcome(){
  const g=f(),pick=(i,t,desc,to,label)=>box(row(sprite(i,undefined,44)+'<div class="grow"><b>'+t+'</b>'+note(desc)+'</div>'+link(to,label,-1,'mini good')));
  if(g.egg)return link('ranch','Hatch a lantern egg',-1,'wide good');
  if(g.bench)return link('kitchen','Finish '+recipes[g.bench.i][0],24,'wide good');
  if(g.crew.some(w=>w.done))return link('work','Collect crew deliveries',2,'wide good');
  if(!sum(g.plants)&&readyBeds())return pick(0,'Your first harvest','Pick ripe oats to make feed for Moss Pipfin.','farm','Garden');
  if(!g.recipes[0]&&!need(recipeCost(0))&&g.pet<0)return pick(0,'Bake Nest crumble','Turn grain into feed at the workshop.','kitchen','Bake');
  if(g.pet<0&&!busy(0))return pick(0,'Meet Moss Pipfin','Feed your friend and pick a role for the next trip.','pet:0','Meet');
  if(g.pet>=0){
   const i=g.pet,t=g.kin[i];
   return pick(i,name(i)+' · '+['Fight','Scout','Forage'][g.role],t===5?'Fully grown':care(i)?'Bond '+g.bonds[i]+' / '+growth(i):'Ready to evolve','pet:'+i,'Visit')
  }
  return ''
 }
 function home(){
  const g=f();
  return vista()+row(title(sky()+' · Day '+S.day)+'<span class="grow"></span>'+link('journal',count()+' / 240 forms',-1,'mini'))+
   welcome()+
   '<div class="grid hs-rooms">'+[
    ['dig','Museum',1,g.exhibits+' / 20 relics'],
    ['work','Crews',2,g.crew.some(w=>w.done)?'Collect shifts':g.crew.length+' / '+capacity()+' at work'],
    ['neighbors','Neighbors',8,sum(g.favors)+' / 40 favors'],
    ['calendar','Festivals',23,claimable()?'Claim ribbon':sum(g.fest)+' / 20 ribbons']
   ].map(([a,n,ic,txt])=>link(a,'<span><strong>'+n+'</strong><small>'+txt+'</small></span>',ic)).join('')+'</div>'+
   '<details class="card"><summary>Pantry · supplies and uses</summary>'+
   note('Garden · Grow ingredients for the workshop.')+stock('grain herb nectar silk')+
   note('Mine · Restore relics at the museum or craft supplies.')+stock('crystal fossil amber')+
   note('Workshop · Bake feed in the kitchen. Make tonic for breeding, ink for evolution and oil for steam vents at the still. Cast prisms in the kiln for breeding and evolution.')+
   stock('feed tonic ink oil prism')+'</details>'
 }
 const rooms={home:['Willowbank',home],ranch:['Ranch',ranch],farm:['Garden',garden],mine:['Mine',quarry],pet:['Companion',pet],breed:['Nursery',nursery],seeds:['Seed book',seeds],canal:['Mill stream',canal],kitchen:['Workshop',kitchen],dig:['Museum',museum],work:['Work crews',work],hire:['Contracts',hire],neighbors:['Neighbors',favors],calendar:['Festivals',calendar],parade:['Parade',parade],journal:['Collection',journal]};
 function view(){
  const [,a,n]=page.split(':'),i=Number(n);
  const [heading,body]=Object.hasOwn(rooms,a)&&(!['pet','hire'].includes(a)||inRange(i,48)&&f().kin[i])?rooms[a]:rooms.home;
  const tabs=[['home','Farm','calendar parade work hire neighbors journal'],['farm','Garden','canal seeds'],['mine','Mine','dig'],['kitchen','Workshop',''],['ranch','Ranch','pet breed']];
  const attention={farm:readyBeds()&&a!=='farm',kitchen:f().bench&&a!=='kitchen',ranch:f().egg&&a!=='ranch'};
  const nav=typeof Hearth!=='undefined'&&Hearth.hands()?'':'<nav class="rooms hs-nav" aria-label="Willowbank">'+tabs.map(([key,n,group])=>
   b('tab:F:'+key,n+(attention[key]?Places.dot:''),-1,key===a||group.split(' ').includes(a)?'on':'')).join('')+'</nav>';
  return '<section class="panel">'+head(a==='home'?heading:'Willowbank · '+heading)+nav+
   '<div class="scroll"><div class="hs'+(S.reduce?' hs-still':'')+'">'+body(i)+'</div></div></section>'
 }
 function act(action){
  const [,a,x,y]=action.split(':'),i=Number(x),j=Number(y),g=f();
  switch(a){
   case 'seed':case 'select':
    if(inRange(i,12)&&seedOpen(i)){g.seed=i;if(a==='select')return go('F:farm')}break;
   case 'bed':if(inRange(i,plots()))g.beds[i]?pick([i]):sow(i);break;
   case 'plant':for(let r=0;r<plots();r++)sow(r);break;
   case 'gather':pick(times(9,r=>r));break;
   case 'water':
    if(!g.water&&g.beds.some(q=>q?.left))createWater();
    return go('F:canal');
   case 'pipe':irrigate(i,false);break;
   case 'assist':irrigate(0,true);break;
   case 'enter':closePop();openMine();break;
   case 'oil':if(g.shaft&&g.oil)g.shaft.tools=!g.shaft.tools;break;
   case 'dig':dig(i);break;
   case 'restore':uncover();break;
   case 'press':press(i);break;
   case 'guide':if(g.table)press(g.table.flips.indexOf(1));break;
   case 'batch':batch(i);break;
   case 'cook':case 'quick':prepare(i,a==='quick');break;
   case 'heat':
    if(g.bench&&inRange(i,3)){
     const q=g.bench;q.heat+=q.steps[i];q.left--;
     if(q.heat===q.target||!q.left)serve(q.i,q.heat===q.target)
    }break;
   case 'settle':if(g.bench)serve(g.bench.i,false);break;
   case 'egg':if(g.egg>0&&inRange(i,4)&&discover(36+i)){g.egg--;win(name(36+i)+' hatched!')}break;
   case 'travel':if(g.kin[i]&&!busy(i)&&inRange(j,3)){g.pet=i;g.role=j;newcomers.delete(g);toast(name(i)+' will join the next trip.')}break;
   case 'stay':g.pet=-1;break;
   case 'parent':if(g.kin[j]&&inRange(i,2)){g[i?'dam':'sire']=j;if(g.sire===g.dam)g.dam=-1}break;
   case 'shift':g.prismatic=!g.prismatic;break;
   case 'hatch':{
    const p=breeding();if(p&&!g.kin[p.child]&&buy(p.cost)){discover(p.child);win(name(p.child)+' hatched!');return go('F:pet:'+p.child)}break
   }
   case 'full':{
    const help=Math.ceil((growth(i)-g.bonds[i])/2);
    if(g.kin[i]&&g.kin[i]<5&&help>1&&buy({feed:help})){g.bonds[i]+=help*2;sound('coin')}break
   }
   case 'feed':if(g.kin[i]&&g.kin[i]<5&&buy({feed:1})){g.bonds[i]+=2;sound('coin')}break;
   case 'evolve':if(g.kin[i]&&!care(i)&&buy(evolve(i))){g.kin[i]++;win(name(i)+' is now a '+stages[g.kin[i]-1]+'!')}break;
   case 'gift':gift(i);break;
   case 'assign':if(eligible(i)&&inRange(j,8)&&g.crew.length<capacity()){
    g.crew.push({i,k:j,period:period(i,j),total:shifts(i),done:0,progress:0,pay:pay(i,j)});return go('F:work')
   }break;
   case 'collect':collect(i);break;
   case 'parade':beginParade();return go('F:parade');
   case 'card':turnCard(i);break;
   case 'offer':if(buy(fairs[season()][2])){stamp(10);win('+10 '+sky()+' stamps')}break;
   case 'ribbon':if(inRange(i,4)&&g.stamps[i]>=goals[g.fest[i]]){
    const payout=ribbonPrizes[g.fest[i]++];add(payout);
    const found=g.fest.every(Boolean)&&discover(44+season());
    win(found?'A Cloudray joined you!':list(payout))
   }break
  }
  render();save()
 }
 let day=0,elapsed=0;
 function mounted(){
  day=S.day;
  // Farm is the front door. Returning to it from a workshop or pet card
  // should leave the next Back press pointing out of Willowbank.
  while(trail.at(-1)===page||page==='F:home'&&trail.at(-1)?.startsWith('F:'))trail.pop()
 }
 function advance(seconds){
  const g=f(),dt=seconds*(S.weather==='Rain'||S.weather==='Storm'?1.5:1);let refreshed=false;
  for(const q of g.beds)if(q?.left){q.left=Math.max(0,q.left-dt);if(!q.left)refreshed=true}
  for(const w of g.crew)if(w.done<w.total){
   const passed=w.progress+seconds,sh=Math.min(w.total-w.done,div(passed,w.period));
   w.progress=sh+w.done===w.total?0:passed-sh*w.period;w.done+=sh;
   if(sh)refreshed=true
  }
  return refreshed
 }
 function offline(seconds){if(Number.isFinite(seconds)&&seconds>0)advance(seconds)}
 function tick(dt){
  const changed=advance(dt);if(!page.startsWith('F:')||modal.open)return;
  if((changed&&['F:home','F:farm','F:work'].includes(page))||day!==S.day)return render();
  elapsed+=dt;if(elapsed<.5)return;elapsed=0;
  if(page==='F:farm')f().beds.forEach((q,i)=>{if(q?.left){const node=$('[data-bed="'+i+'"]');if(node)node.textContent=display(q.left)}});
  if(page==='F:work')for(const w of f().crew){const node=$('[data-job="'+w.i+'"]');if(node)node.textContent=workStatus(w)}
 }


 function validate(){
  const g=f(),ok=v=>{if(!v)throw Error('Invalid homestead save')};
  const obj=v=>v&&typeof v==='object'&&!Array.isArray(v),uint=(v,max=1e10)=>Number.isSafeInteger(v)&&v>=0&&v<=max;
  const vec=(v,n,max)=>Array.isArray(v)&&v.length===n&&v.every(j=>uint(j,max));
  const bool=v=>typeof v==='boolean',date=v=>Number.isFinite(v)&&v>=0;
  ok(obj(g)&&[...supplies,'egg','depth','turns','excavations'].every(k=>uint(g[k])));
  ok(vec(g.kin,48,5)&&g.kin[0]&&vec(g.bonds,48)&&vec(g.plants,12)&&vec(g.tasks,8)&&vec(g.favors,8,5)&&vec(g.recipes,recipes.length));
  ok(vec(g.stamps,4)&&vec(g.fest,4,5)&&uint(g.role,2)&&uint(g.exhibits,20)&&uint(g.seed,11)&&bool(g.prismatic));
  const exists=i=>i===-1||uint(i,47)&&g.kin[i]>0;
  ok([g.pet,g.sire,g.dam].every(exists));
  ok(Array.isArray(g.beds)&&g.beds.length===9&&g.beds.every(q=>q===null||uint(q.seed,11)&&date(q.left)&&q.left<=170));
  ok(vec(g.parades,4));
  if(g.parade){
   const q=g.parade;
   ok(uint(q.s,3)&&vec(q.deck,16,239)&&vec(q.matched,16,1)&&uint(q.miss)&&Array.isArray(q.chosen)&&q.chosen.length<=2&&q.chosen.every(i=>uint(i,15)));
   const families=q.deck.map(cardFamily);
   for(const n of new Set(families)){
    const a=families.indexOf(n),b=families.lastIndexOf(n);
    ok(families.filter(k=>k===n).length===2&&q.matched[a]===q.matched[b])
   }
  }
  if(g.water){
   const w=g.water;ok(vec(w.tiles,9,15)&&vec(w.answer,9,15)&&uint(w.moves)&&bool(w.help)&&flow(w.answer).length===9&&(w.answer[8]&2))
  }
  if(g.shaft){
   const m=g.shaft;ok(vec(m.map,25,9)&&uint(m.at,24)&&uint(m.fuel,100)&&uint(m.seals,2)&&bool(m.tools)&&obj(m.bag));
   for(const [k,n] of Object.entries(m.bag))ok(['ore','crystal','fossil','amber'].includes(k)&&uint(n,200))
  }
  if(g.table)ok(g.exhibits<20&&vec(g.table.tiles,9,1)&&vec(g.table.flips,9,1)&&uint(g.table.moves));
  if(g.bench){
   const q=g.bench;ok(uint(q.i,recipes.length-1)&&Array.isArray(q.steps)&&q.steps.length===3&&q.steps.every(n=>Number.isInteger(n)&&Math.abs(n)<=7)&&uint(q.target,20)&&Number.isInteger(q.heat)&&Math.abs(q.heat)<=20&&uint(q.left,3)&&q.left)
  }
  ok(Array.isArray(g.crew)&&g.crew.length<=5&&new Set(g.crew.map(w=>w.i)).size===g.crew.length);
  for(const w of g.crew){
   ok(w.i!==-1&&exists(w.i)&&w.i!==g.pet&&uint(w.k,7)&&uint(w.period,2400)&&w.period>=100&&uint(w.total,14)&&w.total&&uint(w.done,w.total)&&date(w.progress)&&w.progress<w.period&&obj(w.pay));
   const base=jobs[w.k][2];ok(Object.keys(w.pay).length===Object.keys(base).length);
   for(const [k,n] of Object.entries(w.pay))ok(Object.hasOwn(base,k)&&uint(n,2*base[k]+1))
  }
  for(const p of [...S.a.list,...S.a.history]){
   const v=p?.familiar;if(v!=null)ok(obj(v)&&exists(v.i)&&uint(v.role,2)&&uint(v.t,5))
  }
 }
 return {migrate,validate,act,view,mounted,tick,offline,egg,sky,news,companion,boost,finish,sprite,name,visitor}
})();
