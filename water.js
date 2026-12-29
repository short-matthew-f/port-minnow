// The founder's rod and the harbor watch share no timers with background parties.
const W=(()=>{
 const PI=Math.PI, min=Math.min,max=Math.max,clamp=(v,a,b)=>max(a,min(v,b)),near=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 const seed=k=>()=>((k=(Math.imul(k,1664525)+1013904223)>>>0)/4294967296);
 const waterPal=['#43d8d7','#086098','#064472','#07305a','#24194c','#101232'];
 const surfaces=['Sunlit pier','Kelp garden','Coral shelf','Lantern trench','Bell chamber','Hillpost narrows'];
 const fishData=[
 // shape, seconds, body, shadow, accent
 ['Minnow',0,.48,'#d2f8ff','#4c93d8','#30d9cd'],
 ['Sparkfin',1,.66,'#ffde45','#f57116','#ffffc4'],
 ['Rock bass',2,.91,'#90ec6f','#198c69','#ffe675'],
 ['Glass eel',3,1.1,'#bef6ff','#717bea','#ebfbff'],
 ['Rose wrasse',0,.73,'#fc7995','#bc3373','#fff594'],
 ['Moss goby',1,.63,'#93e758','#298674','#f7f399'],
 ['Sea almond',4,1.3,'#ffcbae','#ae5747','#fffaf0'],
 ['Queen tang',2,.85,'#7d98ff','#3946ce','#ffe54d'],
 ['Candy koi',0,.63,'#ff8454','#d63f39','#ffefdb'],
 ['Purple ray',5,1.2,'#ef8efa','#8054db','#9ffefe'],
 ['Torch shrimp',6,.57,'#ffbd7a','#fc593b','#ffffc1'],
 ['Moon veil',5,.92,'#aefbf6','#697ae3','#fff'],
 ['Sea lantern',1,1.1,'#fa90a5','#bc4266','#ffde55'],
 ['Wisp eel',3,1.02,'#6abeea','#5343dc','#e0ffff'],
 ['Bell keeper',5,0,'#58b5fd','#3839a4','#fdf480'],
 ['River carp',2,.72,'#eb693d','#9a393a','#ffffca'],
 ['Dace',3,.66,'#c6effa','#448b76','#ff8035'],
 ['Crown trout',0,1.11,'#ffe986','#da7f35','#fff']
 ];
 const shapes=[
 ['.....oo.....','...oo22ooo.o','..o1111131o1','..o101113111','..o3111131o1','...oo333oo.o','.....o22o...'],
 ['.....33.....','....313.....','...o3133.o3.','..o11111o13.','.o3011311113','.o111133o13.','..o3331o.o3.','...oo31.....','.....33.....'],
 ['.....o22o....','...oo1122o..o','..o1131313oo3','.o13131313113','.o10131313113','.o11131313oo3','..o333332o..o','...oo22oo....','.....oo......'],
 ['............ooo','..ooooo....o111','oo13131oo.o1122','o10131111o113..','o33132211113...','.oooo..o333....','........ooo....'],
 ['..oo.oo.oo..','.o13o33o31o.','o1131331311o','o2131331312o','.o21333312o.','..o213312o..','...o2332o...','...o1111o...','....oooo....'],
 ['....oo.......','...o11o......','..o131o......','.o111310o....','o101113110oo3','o111331111222','.o333131o....','..o2211o.....','....o21o.....','.....oo......'],
 ['3.3....ooo..','.33..oo331o.','..1oo113121o','..o101112o1o','..o11322o.13','...o222o.33.','...1.1.1....']
 ];
 let pen;
 function rect(x,y,w,h,color){pen.fillStyle=color;pen.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
 function line(x,y,X,Y,c,w=1){pen.beginPath();pen.moveTo(x,y);pen.lineTo(X,Y);pen.lineWidth=w;pen.strokeStyle=c;pen.stroke()}
 function disc(x,y,s,c,w=0){pen.beginPath();pen.arc(x,y,s,0,PI*2);if(w){pen.strokeStyle=c;pen.lineWidth=w;pen.stroke()}else{pen.fillStyle=c;pen.fill()}}
 function text(t,x,y,c='#fff7ce',size=12){
  pen.font='bold '+size+'px Body, sans-serif';pen.textAlign='center';pen.fillStyle='#041932';pen.fillText(t,x+1,y+1);pen.fillStyle=c;pen.fillText(t,x,y)
 }
 // Which paper cut-out stands in for a letter grid.
 const cutout=a=>{const i=bodies.indexOf(a);return i>=0?'f'+i:a===calf||a===leviathan?'whale':a===crab?'cancrab':a===hermit?'hermit':a===beachPalm?'palm':a===canoe?'ship':a===guardTower?'-':turrets.includes(a)?'t'+turrets.indexOf(a):a[0]==='.000000000.'?'chest':a[0]==='..11111..'?'jelly':a[0]==='.11.'?'pearl':'crown'};
 function sprite(a,x,y,p,s=2,flip=false){
  if(PaperArt.live&&PaperArt.sea(pen,cutout(a),x,y,a[0].length*s,a.length*s,p,flip))return;
  let t=~~(x-a[0].length*s/2),u=~~(y-a.length*s/2);
  for(let j=0;j<a.length;j++)for(let i=0;i<a[j].length;i++){
   const v=p[a[j][i]];if(v)rect(t+(flip?a[0].length-1-i:i)*s,u+j*s,s,s,v)
  }
 }
 function fishSprite(id,x,y,s=2,flip=false,t=0){
  const [,shape,,body,shadow,fins]=fishData[id],u=flip?-1:1;
  if([1,10,11,13,14].includes(id))for(let j=3;j>0;j--)disc(x,y,(6+j*2)*s,(id===1?'#ffe951':'#4dfff3')+'18');
  sprite(shapes[shape],x,y,{o:'#071c34',1:body,2:shadow,3:fins,0:'#101333'},s,flip);
  if(!PaperArt.live&&![4,6].includes(shape)&&Math.sin(t*10+id)>.15)rect(x+u*s*(shapes[shape][0].length/2-1)-(flip?s:0),y-s,2*s,2*s,shadow)
 }
 const campaign=()=>typeof G!=='undefined'?G:null;
 const tide=()=>campaign()?.tide?.()||[];
 const island=()=>{const i=campaign()?.island?.();if(!i)return null;return {id:i.id,level:i.level,trait:i.trait,fish:i.fish,name:i.name}};
 const prize=n=>Math.round(n*(campaign()?.bonus?.('gold')||1));
 const legendName=i=>campaign()?.islands?.[i]?.fish||w().names[i]||'Legend '+(i+1);
 const weatherName=a=>a.includes('sky')?'Storm':a.includes('drowned')?'Low tide':a.includes('hedge')?'Flood tide':a.includes('ferry')?'High tide':'';
 const captain=()=>S.heroes.some(h=>h.retired&&h.away==='Captain');
 function w(){
  const s=S.w;
  // Existing casts keep their original settings through landing.
  s.survival??=[0,0,0,0];s.legends??=[0,0,0,0,0,0];s.names??=[];s.bait??=0;s.reel??=0;
  s.haulBest??=0;s.caches??=0;s.pearls??=0;s.favorites??=[];
  if(!s.album)delete s.lastTag;
  s.album??=Array(plate.length).fill(0);s.records??=Array(plate.length).fill(0);s.target??=-1;
  s.research??=[0,0,0,0,0,0];s.notes??=0;s.captains??={};
  return s
 }
 const pier=()=>S.built.includes('pier'),tower=()=>S.built.includes('tower');
 const levels=[0,330,660,990,1320];
 function init(){
  S.w={depth:0,from:0,weather:'',up:[0,0,0,0],casts:0,counts:Array(fishData.length).fill(0),best:0,
   ribbons:[],medals:[0,0,0,0],expert:[0,0,0,0],wins:0,markers:0}
 }
 function migrate(){
  const s=w();
  // Preserve an in-flight trip exactly. Rig and island changes apply at the next launch.
  for(const slot of ['bait','reel'])if(!Number.isInteger(s[slot])||s[slot]<0||s[slot]>3)s[slot]=0;
  if(!Array.isArray(s.favorites))s.favorites=[];
  s.favorites=s.favorites.filter(n=>Number.isInteger(n)&&n>=0&&n<atlasOffset+plate.length).slice(0,4);
  if(s.watch){s.watch.notesEarned??=0;s.watch.commandEarned??=0;s.watch.research??=[0,0,0,0,0,0]}
  if(s.cast){
   s.cast.initial??=s.cast.spool;s.cast.tags??=[];s.cast.wild??=[];
   if(s.cast.safe)s.cast.safe.tags??=[]
  }
 }
 function validate(){
  const s=w(),check=ok=>{if(!ok)throw Error('Invalid harbor records')};
  const count=n=>Number.isSafeInteger(n)&&n>=0;
  const list=(a,size,max=Infinity)=>Array.isArray(a)&&a.length===size&&a.every(n=>count(n)&&n<=max);
  check(list(s.counts,18)&&list(s.legends,6)&&list(s.survival,4)&&list(s.medals,4,3)&&list(s.expert,4,3));
  check(list(s.album,plate.length)&&list(s.records,plate.length)&&list(s.research,6,5));
  check(s.records.every((v,i)=>v<=plate[i].mass&&!!v===!!s.album[i]));
  check(s.lastTag==null||count(s.lastTag)&&plate[s.lastTag]&&s.album[s.lastTag]);
  check(s.target===-1||count(s.target)&&plate[s.target]);
  check(s.captains&&typeof s.captains==='object'&&Object.values(s.captains).every(n=>count(n)&&n<=55));
  check(count(s.notes)&&count(s.pearls)&&[0,1,2,3,4].includes(s.depth));
  const c=s.cast,d=s.watch;
  if(c){
   check(Array.isArray(c.school)&&c.school.every(f=>count(f.id)&&fishData[f.id])&&Array.isArray(c.rings));
   const tags=a=>Array.isArray(a)&&a.every(f=>count(f.id)&&plate[f.id]&&count(f.mass)&&f.mass<=plate[f.id].mass);
   check(tags(c.tags)&&tags(c.wild)&&(!c.stage||c.safe&&tags(c.safe.tags)))
  }
  if(d){
   check(count(d.map)&&maps[d.map]&&count(d.wave)&&d.wave>0&&(d.crew===null||heroById(d.crew)));
   check(d.posts&&Object.entries(d.posts).every(([k,p])=>pads[d.map].includes(Number(k))&&count(p.type)&&designs[p.type]&&[1,2,3].includes(p.lvl)));
   check(!d.research||list(d.research,6,5))
  }
  return true
 }
 const storm=()=>w().weather||(tide().includes('sky')?'Storm':S.weather);
 const baits=[
  ['Bread','Everyday bait. No drag penalty.'],
  ['Glow roe','Wider spark chains. Veils stay visible. Smaller catch radius.'],
  ['Salt prawn','Rare fish and legends bite twice as fast. Ordinary bites take longer.'],
  ['Pearl chum','Reveals two more treasure chests. Fewer sparkfins.']
 ];
 const reels=[
  ['Twin spool','Use all your upgrades. A purchased drift hook stays active.'],
  ['Silk spool','One hook. Swimming into currents costs less. +25% deep line.'],
  ['Brass reel','Single weighted hook. +14 radius. +25% movement cost.'],
  ['Storm winch','Single hook. Each sparkfin pays out 30 line. Smaller deep reserve.']
 ];
 const deepZones=['The Undertow','Pearl cave','Midnight rift'];
 const fishRare=id=>[3,6,9,11,13,17].includes(id);
 // Tagged wildlife has no market value. A separate table and random stream keep
 // ordinary schools, payout, the keeper and the original 18 log entries intact.
 const atlasOffset=24;
 const habitats=[...surfaces,...deepZones];
 const bodies=[...shapes,
  ['.........o........','.......o1o.......o','....ooo11ooo....o3','..oo11111111oo.o33','.o1013113111111112','o1111131311111o332','.o333333333oo..o32','..ooooo21oo.....o2','.......o2.........'],
  ['.....33....','...o1313...','..o11133...','..o1011o...','o3111112o..','...o11223..','....o1133..','....o11123.','..oo.o1322.','.o31.o12o..','.o11112o...','..ooooo....'],
  ['.....1.....','....131....','...11311...','..1113311..','.331111133.','..1311131..','..1011101..','..1111111..','.31.1.1.13.','.1.11.11.1.','1..1...1..1'],
  ['...........3......','........oo13ooo..o','......oo1113111oo1','o11111110111311122','......oo333333oo.2','........oo22oo...2','..........2.......'],
  ['.......o........','......o1o.......','.....o111o......','...oo11311oo....','..o111131111o..o','.o10131113111oo3','o111131313111113','.oo113111311o3o3','...oo33333oo...o','.....o22oo......','......o2........']
 ];
 // Name, silhouette, upper weight in grams. Each row is a habitat.
 const pages=[
  [['Pebble chub',0,340],['Raindrop sole',11,750],['Honey bream',2,900],['Lampwick eel',3,1780],['Breaker shark',7,6380],['Confetti damsel',1,305],['Mariner’s needle',10,920],['Spotted boxfish',2,1230],['Cork seahorse',8,65],['Goldwake marlin',10,37600]],
  [['Weedfish',3,470],['Sailfin molly',1,170],['Olive perch',2,1850],['Inkdrop squid',9,780],['Thunder ray',5,2470],['Clover pony',8,53],['Saltwood gar',10,3410],['Acorn cowfish',2,860],['Vine shark',7,7100],['Forest oarfish',3,18800]],
  [['Chalk goby',0,220],['Tea rose tang',1,450],['Butterfly drum',11,1320],['Ribbon cuttle',9,1570],['Surge moray',3,2480],['Poppy puffer',2,550],['Ribbon snout',8,82],['Velvet skate',5,3850],['Reef barracuda',7,6100],['Emperor sunfish',11,43500]],
  [['Firefly dace',0,260],['Mist squid',9,1360],['Glintfin',2,1050],['Midnight ribbon',3,1620],['Electric skipjack',7,5650],['Halo skate',5,3830],['Lantern pipefish',10,430],['Prism batfish',11,1670],['Wick seahorse',8,97],['Comet thresher',7,28500]],
  [['Chime bream',2,1100],['Patina tang',1,610],['Sextant ray',5,2340],['Tolling gar',10,4360],['Shipwreck squid',9,1820],['Gilded horse',8,125],['Brass conger',3,3800],['Coin dory',11,1850],['Rivet shark',7,8700],['Carillon manta',5,36500]],
  [['Shale roach',0,620],['Reed pickerel',10,1750],['Barley carp',2,5410],['Moon loach',3,980],['Rapids trout',7,2780],['Dappled shad',0,830],['Smoked char',2,2130],['Foam flounder',11,2420],['Silt eel',3,3750],['Cataract sturgeon',7,29800]],
  [['Riptide bluefish',7,5840],['Cloud ray',5,4510],['Sundial sole',11,2450],['Dusk horse',8,114],['Squall mackerel',0,1660],['Lime lanternfish',1,380],['Vortex gar',10,4160],['Eddy squid',9,3320],['Cyclone moray',3,3120],['Whirlpool shark',7,56800]],
  [['Quartz perch',2,2130],['Opal skate',5,3520],['Sunstone tang',1,770],['Gem horse',8,179],['Shatterfin',0,1510],['Fluorite eel',3,2520],['Ivory pipefish',10,1310],['Pearl cuttle',9,2700],['Agate dory',11,1850],['Diamond squid',9,32500]],
  [['Abyss minnow',0,280],['Gloom dory',11,3680],['Dawn horse',8,131],['Sleepwalker ray',5,4380],['Rift shark',7,9200],['Aurora squid',9,4120],['Blackglass gar',10,6610],['Violet angler',1,2500],['Star puff',2,1750],['Eclipse serpent',3,72000]]
 ];
 const plate=pages.flat().map(([name,shape,mass],id)=>{
  const group=Math.floor(id/10),slot=id%10,tint=(group*37+slot*131)%360;
  return {id,name,shape,mass,group,slot,tint,style:(shape+group+slot)%5,elite:slot===9}
 });
 const grams=g=>g>=1000?(g/1000).toFixed(2)+' kg':g+' g';
 const reelFor=a=>1+a.group%3;
 const catalogueCount=()=>w().album.filter(Boolean).length;
 const hour=()=>Math.floor((S.clock||0)/15+7)%24;
 const night=()=>hour()<6||hour()>=18;
 const trained=(key,i)=>typeof P!=='undefined'&&P.perk(key,i);
 const train=(key,n)=>{if(typeof P!=='undefined')P.gain(key,n)};
 const cue=name=>{if(typeof Juice!=='undefined')Juice.cue(name,1,['arrow','boom','splash','hit'].includes(name)?.44:.72)};
 const reduced=typeof matchMedia==='function'?matchMedia('(prefers-reduced-motion: reduce)'):null;
 const calm=()=>S.reduce||reduced?.matches;
 function condition(a){
  const special=['Storm','Rain','Day','Night','Glow roe','Storm','Silk spool','Pearl chum','Night'][a.group];
  return ['All tides','Rain','Day','Night','Storm',baits[1][0],baits[2][0],baits[3][0],reels[reelFor(a)][0],'6 local tags + '+special][a.slot]
 }
 const localCount=i=>w().album.slice(i*10,i*10+10).filter(Boolean).length;
 function suitable(c,a){
  const eligible=[true,c.sky==='Rain',!c.night,c.night,c.sky==='Storm',c.bait===1,c.bait===2,c.bait===3,c.reel===reelFor(a)];
  if(!a.elite)return eligible[a.slot];
  return localCount(a.group)>=6&&eligible[[4,1,2,3,5,4,8,7,3][a.group]]
 }
 function survey(c){
  const biomes=c.stage?[c.stage+5]:c.river?[5]:c.max===322?[0]:[0,1,2,3,4];
  const rng=seed(w().casts*961+c.stage*17);
  c.wild=[];
  for(const group of biomes){
   const options=plate.filter(a=>a.group===group&&suitable(c,a)).map(a=>({
    a,priority:(a.id===c.target?8:0)+(!w().album[a.id]?4:0)+(a.elite?2:0)+rng()
   })).sort((x,y)=>y.priority-x.priority);
   options.slice(0,2).forEach(({a},i)=>{
    const x=78+i*143,y=(group<5?group*330:0)+90+i*109+Math.floor(rng()*36);
    c.wild.push({id:a.id,m:0,x,y,baseX:x,baseY:y,mass:Math.ceil(a.mass*(.5+rng()*.5)),phase:rng()*6.28})
   })
  }
 }
 function tagFish(c,dt){
  for(const f of c.wild||[]){
   if(f.m>=1||Math.abs(c.y-f.baseY)>475)continue;
   const a=plate[f.id],speed=.6+.09*a.slot+.025*a.group;
   f.phase+=dt*speed;
   const u=f.phase;
   switch(a.style){
    case 0:f.x=f.baseX+47*Math.sin(u);f.y=f.baseY+11*Math.sin(u*2);break;
    case 1:f.x=f.baseX+16*Math.cos(u);f.y=f.baseY+45*Math.sin(u);break;
    case 2:f.x=f.baseX+34*Math.tanh(4*Math.sin(u));f.y=f.baseY+16*Math.cos(u);break;
    case 3:f.x=f.baseX+36*Math.cos(u);f.y=f.baseY+24*Math.sin(u);break;
    case 4:f.x=f.baseX+8*Math.sin(u);f.y=f.baseY+12*Math.cos(u*3)
   }
   if(near(f,c)>c.hook&&!(c.double&&near(f,slip(c))<c.hook*.8))continue;
   f.m+=dt/((a.elite?3.6:1+a.slot*.13)*(c.fineMesh?.75:1));
   if(f.m>=1){
    c.tags.push({id:f.id,mass:f.mass});spray(c,f.x,f.y,a.elite?18:10);
    notice(c,a.name+' · '+grams(f.mass),2);cue(a.elite?'win':'splash')
   }
  }
 }
 function tagReport(c){
  let xp=0;
  const tags=c.tags||[],fresh=[];
  for(const {id,mass} of tags){
   if(!w().album[id]){fresh.push(plate[id].name);xp+=plate[id].elite?45:10}
   w().album[id]++;w().records[id]=max(w().records[id],mass)
  }
  if(c.n+c.r+tags.length)train('fish',min(20,c.n+c.r+2*tags.length)+xp+(c.special?30:0));
  if(!tags.length)return '';
  const tracked=tags.find(t=>t.id===w().target);
  w().lastTag=(tracked||tags.at(-1)).id;
  if(tracked)w().target=-1;
  return tags.length+' tagged. '+(tracked?'Tracking complete · '+plate[tracked.id].name+'. ':'')+(fresh.length?'New · '+fresh.join(', ')+'. ':'')
 }
 function specimen(id,x,y,scale=2,flip=false){
  const {shape,tint,elite}=plate[id];
  const color=(h,s,l)=>'hsl('+h+','+s+'%,'+l+'%)';
  const body=color(tint,86,68),fin=elite?'#ffdc75':color((tint+67)%360,92,77);
  sprite(bodies[shape],x,y,{o:'#0a1b35',0:'#0b1021',1:body,2:color(tint+18,72,46),3:fin},scale,flip);
  if(elite)sprite(['1.1.1','11111','22222'],x,y-scale*7,{1:'#fff1a2',2:'#fa9925'},scale)
 }
 function drawSurvey(c){
  for(const f of c.wild||[]){
   const y=f.y-c.top;if(f.m>=1||y< -24||y>350)continue;
   const a=plate[f.id],r=a.elite?25:18,col=a.elite?'#ffce5f':'#7ffed7';
   disc(f.x,y,r,'#041a33cc');disc(f.x,y,r,col,f.id===c.target?2.5:1);
   specimen(f.id,f.x,y,2,Math.cos(f.phase)>0);
   if(f.id===c.target)text('▼',f.x,y-r-4,col,11);
   if(f.m>0){rect(f.x-14,y+r-3,28,5,'#05142b');rect(f.x-13,y+r-2,26*f.m,3,col)}
  }
 }
 function folio(index){
  const group=habitats[index]?index:0,s=w(),t=plate[s.target],marker=group<6?group:4;
  const launch=marker===5?S.crossings.includes('fishing'):marker<=s.depth;
  const now={sky:storm(),night:night()||tide().includes('deep'),bait:s.bait,reel:s.reel};
  return panel('Field guide · '+catalogueCount()+'/'+plate.length,
   '<div class="w-directory">'+habitats.map((n,i)=>jump('W:folio:'+i,n+' '+localCount(i)+'/10',-1,'mini'+(group===i?' on':''))).join('')+'</div>'+
   '<div class="card"><h3>'+habitats[group]+'</h3><p>Hold the hook over the mint ring to tag a fish. Reel in to log its weight. Tagged fish return to the water.</p>'+
   '<p class="gold">'+now.sky+' · '+(now.night?'Night':'Day')+' · '+baits[s.bait][0]+' · '+reels[s.reel][0]+'</p>'+
   (group>5?'<p>Enter the trench at 150 m and reach chamber '+(group-5)+'.</p>':'')+
   (t?'<p>Tracking '+t.name+' · '+habitats[t.group]+'</p>':'')+
   '<div class="grid">'+button('depart:'+marker,launch?'Set marker':'Marker locked',1,'mini',(!launch||!!s.cast)&&(s.cast?'Reel in before choosing a marker.':'Reach this depth first.'))+jump('W:pier','Pier',9,'mini')+'</div></div>'+
   '<p class="muted">Track one fish for the next cast. It will appear if conditions match. Legendary fish need six discoveries in their own habitat.</p>'+
   plate.filter(a=>a.group===group).sort((a,b)=>Number(b.id===s.lastTag)-Number(a.id===s.lastTag)).map(a=>{
    const n=s.album[a.id],seen=!!n,watch=s.target===a.id,show=s.favorites.includes(atlasOffset+a.id);
    return '<div class="card w-entry"><div class="row"><canvas width="57" height="52" data-specimen="'+a.id+'"></canvas><div class="grow"><b class="'+(a.elite?'gold':'')+'">'+a.name+'</b><br><small>'+condition(a)+' · '+(suitable(now,a)?'Ready':'Waiting')+'</small></div></div>'+
     '<div class="row"><small class="grow">'+(seen?n+' tagged · Best '+grams(s.records[a.id]):['Weaves','Bobs','Darts','Circles','Hovers'][a.style])+'</small>'+
     (seen?button('feature:'+(atlasOffset+a.id),show?'Remove':'Display',-1,'mini'):'')+button('track:'+a.id,watch?'Stop tracking':'Track',-1,'mini'+(watch?' on':''))+'</div></div>'
   }).join(''),9)
 }
 // Purely visual motion. Neither rod weight nor wave effects affect the hit test.
 const motion=new WeakMap();
 function waterFx(c){
  if(!motion.has(c))motion.set(c,{foam:[],bend:0,weight:0,lastX:c.x,lastY:c.y,drag:0});
  return motion.get(c)
 }
 function spray(c,x,y,n=12){
  if(calm())return;
  const fx=waterFx(c);
  fx.weight=min(1,fx.weight+n/18);
  for(let j=0;j<n;j++){
   const a=j*2.4,s=20+(j*19)%55;
   fx.foam.push({x,y,vx:Math.cos(a)*s,vy:-15-Math.abs(Math.sin(a))*s,t:0,life:.35+(j%5)*.06})
  }
  if(fx.foam.length>64)fx.foam.splice(0,fx.foam.length-64)
 }
 function animateRod(c,dt){
  if(calm()||!dt)return;
  const f=waterFx(c),v=clamp((c.x-f.lastX)/dt,-170,170);
  const tension=min(1,Math.hypot(c.x-f.lastX,c.y-f.lastY)/(dt*171));
  f.bend+=(-v*.13-f.bend)*min(1,dt*12);f.drag+=(tension-f.drag)*min(1,dt*7);
  f.lastX=c.x;f.lastY=c.y;f.weight=max(0,f.weight-dt*2);
  f.foam=f.foam.filter(b=>{
   b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=210*dt;b.t+=dt;
   return b.t<b.life
  })
 }
 const angler={job:'Founder'};
 function pierScene(c){
  const still=calm(),f=waterFx(c),t=still?0:c.time;
  const lift=still?0:6*f.drag+12*f.weight+2*Math.sin(t*3);
  pen.clearRect(0,0,300,125);
  pen.fillStyle='#3d1e1977';pen.beginPath();pen.ellipse(206,72,17,3,0,0,PI*2);pen.fill();
  Paper.stamp(pen,angler,angler,t,'idle',206,72,51,-1);
  // Tapered, segmented cane. A heavier catch flexes the tip toward the water.
  let x=197,y=53;
  for(let j=1;j<=7;j++){
   const u=j/7,nx=197-47*u,ny=53-50*u+(33+lift)*u*u;
   line(x,y,nx,ny,'#051a27',5-u*3);line(x,y-1,nx,ny-1,j%3?'#f0a853':'#fff0b1',4-u*2);
   x=nx;y=ny
  }
  line(x,y,x,73,'#113b58a6',2.2);line(x,y,x,73,'#edffff');
  disc(x,y,2,'#e5fff1');
 }
 function rod(c){
  const cy=c.y-c.top;
  if(calm()){line(150,0,c.x,cy,'#cef6fd',1);return}
  const f=waterFx(c);
  let x=150,y=0;
  for(let j=1;j<=12;j++){
   const u=j/12,nx=150+(c.x-150)*u+Math.sin(PI*u)*(f.bend+5*Math.sin(c.time*2)*(1-f.drag)),ny=cy*u;
   line(x,y,nx,ny,'#cef6fd',1+f.weight*.6);x=nx;y=ny
  }
  for(const b of f.foam){
   const r=1+2*(1-b.t/b.life);
   rect(b.x,b.y-c.top,r,r,b.vx>0?'#8effeb':'#e7ffff')
  }
 }
 function briefing(c){
  let s=c.stage||0;
  if(s){
   if(c.special)return 'Legend hooked! Reel in to keep it';
   if(c.legend)return 'Stay with the crowned fish';
   return c.zone?'Light the beacon · '+c.charge+'/3':'Deep treasure · Follow the arrows'
  }
  if(c.y>=1500&&c.n+c.r)return 'Trench ready · Save fish and enter';
  if(c.y>1320)return 'Hold near the bottom to reach 150 m';
  return c.tides?.length?weatherName(c.tides)||'Rare schools · Night tide':'Hold at the bottom to go deeper'
 }
 function haul(c){
  return {n:c.n,r:c.r,tags:[...(c.tags||[])],loot:c.loot||0,gold:c.gold||0,special:!!c.special,fresh:[...c.fresh]}
 }
 function planCurrent(c,x,y){
  // Rock channels run in opposite directions. In the depths the return lane alternates.
  if(c.stage){
   if(x>117&&x<183)return 0;
   return (x<=117?1:-1)*(c.stage%2?1:-1)
  }
  if(c.tides?.includes('drowned'))return -1;
  if(c.tides?.includes('ferry')||c.tides?.includes('hedge'))return 1;
  return 0
 }
 function treasure(c,rng){
  const many=c.bait===3?2:0;
  c.boxes=[];
  const count=(c.stage?2:c.max>330?3:1)+many;
  for(let j=0;j<count;j++){
   const y=c.stage?40+(j+.45)*230/count:clamp(c.y+(j+.45)*(c.max-c.y)/count,52,c.max-20);
   c.boxes.push({x:((j+w().casts)%2?27:212)+rng()*46,y,m:0})
  }
 }
 function diveReady(c){
  return !!(c.deepRod&&c.stage<3&&c.n+c.r>0&&
    (c.stage?c.n+c.r>(c.stageStart??(c.safe.n+c.safe.r)):c.y>=1500))
 }
 function offer(c){
  if(!diveReady(c)&&c.stage)return pop('Press on','<p>Catch a deep fish before pushing deeper. Reel in now to keep your haul.</p>'+b('close','Understood',-1,'wide'));
  if(!diveReady(c))return pop('Dive to the Undertow','<p>Use your own pier, catch a fish and drag down to 150 m, below the bell. Then press Trench. You can launch from the bell marker.</p>'+b('close','Understood',-1,'wide'));
  const risk=c.stage?c.n+c.r-c.safe.n-c.safe.r:0;
  const line=deepLine(c,c.stage+1);
  pop(deepZones[c.stage],'<p>'+(c.stage?'Your original haul is safe. You’ll risk the '+risk+' extra fish and any bonus loot.':'Seal all '+(c.n+c.r)+' fish and treasure in a float. They stay yours even if the line snaps.')+'</p>'+
   '<p class="gold">Fresh line · '+line+' · '+(c.stage+2)+'× treasure</p><p>Running out here loses all unsecured catches, including legends. Reel in for safety.</p>'+
   (c.special?'<p class="w-danger">Your '+c.zone.fish+' will be lost if the line snaps.</p>':'')+
   (c.zone&&!c.special?'<p>'+c.zone.fish+' swims here. Catch three fish in the blue beacon, then track the crown.</p>':'')+
   '<div class="stack">'+button('deeper','Take the plunge',9,'primary')+button('land','Reel in now')+b('close','Back to fishing')+'</div>')
 }
 function deepLine(c,stage){
  return Math.round((390+(c.spool-470)*.26-65*(stage-1))*(c.reel===1?1.25:c.reel===3?.85:1))
 }
 function dive(c){
  if(!diveReady(c))return;
  if(!c.stage)c.safe=haul(c);
  c.stageStart=c.n+c.r;c.stage++;
  c.warned=false;c.warning=false;c.paused=false;c.charge=0;c.legend=null;c.top=0;c.rings=[];
  c.line=deepLine(c,c.stage);c.initial=c.line;c.max=322;c.x=c.X=150;c.y=c.Y=43;
  const rng=seed(483*w().casts+c.stage);
  c.school=Array.from({length:17},(_,k)=>{
   const y=82+Math.sin(k*2.3)*50+Math.floor(k/8)*70;
   const roll=[12,13,10,8,7,9,11,c.bait===3?8:1,2,10,12,7,6,2,c.sky==='Storm'?3:4,13,1];
   return {id:roll[k],x:40+rng()*220,y,base:y,dx:(rng()-.5)*45,ph:rng()*6,m:0}
  });
  treasure(c,rng);survey(c);spray(c,c.x,c.y,20);cue('splash');notice(c,'Currents · Swim with the arrows',2);sound('win')
 }
 function deepTick(c,dt){
  if(c.stage&&c.legend){
   const f=c.legend,level=c.zone.level;
   f.phase+=dt*(.68+.06*level);
   f.x=150+90*Math.sin(f.phase);f.y=165+78*Math.sin(f.phase*1.61+.4);
   if(near(f,c)<c.hook)f.m+=dt*(c.bait===2?2:1)/(2.2+.26*level);
   if(f.m>=1){c.special=true;c.legend=null;sound('win');notice(c,'Reel in · '+c.zone.fish,3)}
  }
  for(const q of c.boxes||[])if(q.m<1&&near(q,c)<c.hook*.8){
   q.m+=dt*(c.bait===3?1.7:1)/1.3;
   if(q.m>=1){
    c.loot++;const gold=(c.stage+1)*(c.stage?14:7);
    c.gold+=gold;notice(c,'Chest · +'+gold+'g & a pearl',2);sound('coin')
   }
  }
 }

 const tools=[['Line spool',18,5,'+225 line per cast'],['Wide lure',20,4,'+6 catch radius'],['Drift hook',54,1,'A second hook in the side current'],['Sounder',36,1,'Chart the three river rocks below the kelp']];
 function cast(){
  if(w().cast)return;
  if(typeof Haul!=='undefined')Haul?.begin();
  let z=w().from; if(z===5?!S.crossings.includes('fishing'):z>w().depth)z=0;
  const y=z===5?0:levels[z],spool=470+225*w().up[0],sky=storm();
  let c=w().cast={x:150,y:y+40,X:150,Y:y+40,top:y,river:z===5,
   max:z===5||!pier()?322:1620,time:0,line:spool,spool,hook:33+6*w().up[1],double:!!w().up[2],sonar:!!w().up[3],lights:0,
   school:[],rings:[],msg:'Drag to fish · Hold near a school',until:4,sky,pulses:0,depth:z,n:0,r:0,best:0,fresh:[],marks:0,
   stage:0,deepRod:pier()&&z!==5,tides:tide(),zone:island(),gold:0,loot:0,initial:spool,bait:w().bait,reel:w().reel};
  if(c.reel)c.double=false;
  c.hook+=(c.reel===2?14:0)-(c.bait===1?6:0);
  let rng=seed(++w().casts*367),add=(id,x,y)=>c.school.push({id,x,y,base:y,dx:(rng()<.5?1:-1)*(7+18*rng()),ph:rng()*6,m:0});
  const families=[[0,0,2,0,2],[4,5,6,2,4],[7,8,9,7,8],[10,11,12,13,11],[13,9,12,11,10]];
  for(let j=0;j<(c.max===322?1:5);j++){
   for(let k=0;k<4;k++){
    let x=64+rng()*172,yy=330*j+59+74*k;
    for(let i=0;i<5;i++){
     let type=c.river?[15,16,17][i%3]:families[j][(i+k)%5];
     if((j===0&&sky==='Storm'&&i===0))type=3;
     if(i===2&&j<4&&!(c.bait===3&&k%2))type=1;
     if(i===1&&c.tides.includes('hedge')&&j===0)type=5;
     if(i===4&&c.tides.includes('deep'))type=[6,9,13,17][k];
     add(type,clamp(x+35*(i-2)+rng()*10,18,282),yy+rng()*35)
    }
   }
  }
  if(c.max>330)for(let j=0;j<8;j++)add(1,45+j*30,1460+Math.sin(j)*30)
  c.tags=[];c.night=night()||c.tides.includes('deep');c.target=w().target;c.fineMesh=trained('fish',0);
  treasure(c,rng);survey(c);spray(c,c.x,c.y,18);cue('splash');render()
 }
 const rocks=[{x:55,y:521},{x:243,y:727},{x:104,y:920}];
 const notice=(c,m,t=2)=>{c.msg=m;c.until=c.time+t};
 function caught(c,f,chain=false){
  if(f.done)return;f.done=true;
  const id=f.id;
  if(!chain&&id!==14){
   spray(c,f.x,f.y,fishRare(id)?15:7);
   const fx=waterFx(c);
   if(c.time>=(fx.next||0)){cue('splash');fx.next=c.time+.3}
  }
  if(c.stage){
   if(!w().counts[id]&&!c.fresh.includes(id))c.fresh.push(id);
   c.pending??=Array(fishData.length).fill(0);c.pending[id]++;
   if(c.zone&&!c.special&&c.charge<3&&near(f,{x:150,y:157})<=92){
    c.charge++;
    if(c.charge===3){
     c.legend={x:150,y:157,m:0,phase:0};notice(c,'Follow the crown!',2)
    }
   }
  }
  else if(++w().counts[id]===1){c.fresh.push(id);notice(c,'New! '+fishData[id][0])}
  if(id===14)return;
  if(id===3)c.glass=(c.glass||0)+1;
  if([3,6,9,11,13,17].includes(id))c.r++;else c.n++;
  if(id===10){c.lights=8;notice(c,'Shrimp light! Veils visible',2)}
  if(id!==1){if(!chain)sound('coin');return}
  c.pulses++;
  if(c.reel===3)c.line=min(c.initial,c.line+30);
  c.rings.push({x:f.x,y:f.y,t:.52});
  for(const a of c.school)if(!a.done&&near(f,a)<(c.bait===1?137:100)&&(a.id!==11||c.lights>0||c.bait===1)){
   a.m+=a.id===1?1:.83;if(a.m>=1)caught(c,a,true)
  }
  if(!chain){
   c.best=max(c.pulses,c.best);w().best=max(c.best,w().best);
   notice(c,'Spark chain ×'+c.pulses+'  ·  '+(c.n+c.r)+' caught');
   if(!c.stage&&c.pulses>=5&&f.y>=1320&&!w().counts[14]){
    caught(c,{id:14});notice(c,'The Bell keeper awakens!',5);
    S.gold+=145;report('The deeper bell','The keeper is as big as the ferry! 145 gold for your discovery.','W:guide',true)
   }
   c.pulses=0;sound('win')
  }
 }
 // Fishing club goals reward approaches that favor depth, surface schools or precision.
 const ribbons=[
  ['Pier regular','Land fish on 5 different casts',c=>w().trips>=5],
  ['High tide','Reel in 18 fish at once',c=>c.n+c.r>=18],
  ['Storm chaser','Land 3 glass eels in storm weather',c=>w().counts[3]>=3],
  ['Treasure diver','Bring back 6 rare fish together',c=>c.r>=6],
  ['Long line','Reach the chamber from the pier in a single cast',c=>c.depth===0&&c.farthest>=1320],
  ['Beacon','Light a chain of 8 sparkfins',c=>c.best>=8],
  ['Surveyor','Log all 18 species',c=>stocked()===fishData.length]
 ];
 function badge(c){
  if(c.n+c.r)w().trips=(w().trips||0)+1;
  w().ribbons??=[];
  const fresh=[];
  for(const [title,,check] of ribbons)if(!w().ribbons.includes(title)&&check(c)){
   S.gold+=28;w().ribbons.push(title);fresh.push(title)
  }
  if(fresh.length)report('Anglers’ club · '+fresh.length+' stamps',fresh.join(', ')+' · +'+28*fresh.length+' gold','W:guide');
  return fresh
 }
 function land(snapped=false){
  const c=w().cast;if(!c)return;
  if(modal.open)closePop();
  const lost=snapped&&c.safe?c.n+c.r-c.safe.n-c.safe.r:0;
  const lostGift=snapped&&c.safe?(c.gold||0)-c.safe.gold:0,lostLegend=snapped&&c.special;
  const lostTags=snapped&&c.safe?(c.tags?.length||0)-(c.safe.tags?.length||0):0;
  if(snapped&&c.safe){
   Object.assign(c,c.safe);c.special=false
  }else if(c.pending)c.pending.forEach((n,i)=>w().counts[i]+=n);
  if(c.special&&c.zone){
   const i=c.zone.id;w().legends[i]++;w().names[i]=c.zone.fish;
   campaign()?.catchFish(i);report(c.zone.fish,'Your island legend is safe in the aquarium.','W:guide',true)
  }
  const gold=prize(c.gold||0);
  if(typeof Haul!=='undefined')Haul?.land(c,gold);
  S.gold+=gold;w().caches+=c.loot||0;w().pearls+=c.loot||0;
  const note=tagReport(c)+(snapped?'Line snapped · lost '+lost+' unsecured fish'+(lostTags?', '+lostTags+' tags':'')+(lostLegend?', '+c.zone.fish:'')+(lostGift?' and '+lostGift+'g':'')+'. ':'')+
   (c.special?c.zone.fish+' landed! ':'')+(c.loot?c.loot+' chests · +'+gold+'g and '+c.loot+' pearls.':'');
  w().haulBest=max(w().haulBest,c.n+c.r);
  S.fish+=c.n;S.rare+=c.r;w().last={n:c.n,r:c.r,note,fresh:c.fresh,best:c.best,badges:badge(c)};
  report(c.fresh.length?'New · '+fishData[c.fresh[0]][0]+(c.fresh.length>1?' +'+(c.fresh.length-1):''):'Pier · '+(c.n+c.r)+' caught',c.n+' ordinary, '+c.r+' rare. '+(c.fresh.length?c.fresh.length+' new species. ':'')+'Best chain ×'+c.best+'. '+note,c.fresh.length?'W:guide':'W:pier',!!c.fresh.length);
  delete w().cast;render();save();chrome();sound(snapped?'bad':'win')
 }
 // A tap sends the hook exactly where you touched. A drag raises it above the
 // fingertip gradually. Lift must grow slower than touch travel on both axes.
 // The lift fades out near the bottom, where holding the edge goes deeper.
 const liftFor=dragged=>56*clamp(dragged/112,0,1);
 const aim=(y,lift)=>y-lift*clamp((288-y)/88,0,1);
 function steer(c,x,y){c.X=clamp(x,10,290);c.Y=clamp(y,10,c.max)}
 const slip=(c)=>({x:c.x+Math.sin(c.time*.8)*57,y:c.y-25});
 function swim(c,dt){
  c.time+=dt;
  if(c.lights>0)c.lights-=dt;
  const d=Math.hypot(c.X-c.x,c.Y-c.y),speed=min(d,dt*168),dy=c.Y-c.y;
  if(d>0){
   let step=speed/d,drag=1;
   if(c.y>435&&c.y<575){
    if(c.x>95&&c.x<205){step*=.35;drag=1.65}
    else drag=.48
   }
   const flow=planCurrent(c,c.x,c.y);
   if(flow&&Math.abs(dy)>d*.5)drag*=flow*dy>0?.57:c.reel===1?1.05:1.65;
   if(c.reel===2)drag*=1.25;
   c.y+=dy*step;c.x+=(c.X-c.x)*step;c.line-=d*step*drag;
   if(c.y>357&&c.y<417&&!c.kelp){c.kelp=true;notice(c,'Side currents save line · Avoid kelp',3)}
   if(c.y>973&&c.y<1053&&!c.deep){c.deep=true;notice(c,'Catch torch shrimp to see veils',4)}
   if(c.y>1300&&!c.bell){c.bell=true;notice(c,'Chain 5 sparkfins to wake the keeper',4)}
  }
  c.farthest=max(c.farthest||0,c.y);
  c.line-=dt*(c.stage?6+c.stage*3:2);
  c.top=clamp(c.y-164,0,c.max-322);
  if(c.y>=levels[w().depth+1]){w().depth++;notice(c,'Marker · '+surfaces[w().depth],3);save()}
  if(c.sonar&&!c.river&&!c.stage)rocks.forEach((r,i)=>{
   if((w().markers&1<<i)||near(c,r)>28)return;
   w().markers|=1<<i;notice(c,'River rock '+w().markers.toString(2).replaceAll('0','').length+' / 3');
   if(w().markers===7&&S.flags.bell&&!S.crossings.includes('fishing')){
    cross('fishing');notice(c,'Passage found! Hillpost narrows',4)
   }
  });
  const other=slip(c);
  for(const f of c.school){
   if(f.done||Math.abs(f.y-c.y)>530)continue;
   if(f.id!==6&&!(f.id===1&&f.y>=1320)){
    f.x+=dt*f.dx;if(f.x<=13||f.x>=287)f.dx=f.x<=13?Math.abs(f.dx):-Math.abs(f.dx);
    f.y=f.base+7*Math.sin(f.ph+c.time)
   }
   if(f.id===11&&c.lights<=0&&c.bait!==1)continue;
   if(near(c,f)<c.hook||(c.double&&near(other,f)<c.hook*.8)){
    f.m+=dt/fishData[f.id][2]*(c.bait===2?(fishRare(f.id)?2:.74):1);if(f.m>=1)caught(c,f)
   }
  }
  c.rings=c.rings.filter(r=>(r.t-=dt)>0);
  deepTick(c,dt);tagFish(c,dt);animateRod(c,dt);
  if(c.stage&&!c.warned&&c.line<90){
   c.warned=true;sound('bad')
  }
  if(c.line<=0)land(!!c.stage);
  else if(!c.stage&&!c.school.some(f=>!f.done)&&!diveReady(c))land()
 }
 function garden(y,time){
  const dep=y/330;
  let g=pen.createLinearGradient(0,0,0,330);
  const row=Math.floor(dep);
  for(let i=0;i<3;i++)g.addColorStop(clamp(i+row-dep,0,1),waterPal[min(5,i+row)]);
  rect(0,0,300,327,g);
  const rng=seed(121);
  for(let i=0;i<12;i++){
   let x=rng()*420-80+Math.sin(time*.37+i)*12;
   line(x,0,x-126,330,'#b3fff30f',5+25*rng())
  }
  for(let k=0;k<18;k++){
   const z=rng()*300,t=((330*rng()-time*(3+rng()*5)-y*.32)%330+330)%330;
   disc(z,t,1+rng()*2,'#b6eeff65',1)
  }
  if(y<49){
   // Weathered piles and barnacles against the light.
   for(let x of [24,265]){
    rect(x,-y,11,140,'#165c6b');rect(x,-y,4,127,'#21747e');rect(x-3,28-y,17,5,'#145666');
    for(let a=0;a<9;a++)rect(x+rng()*9,80+rng()*50-y,3,6,'#269396')
   }
  }
  if(PaperArt.reef(pen,y,time))return;
  for(let i=0;i<2;i++){
   pen.save();if(i){pen.translate(300,0);pen.scale(-1,1)}
   for(let j=0;j<30;j++){
    let v=j*70-y,r=seed(i*235+j);
    if(v>490||v< -50)continue;
    let x=r()*17,h=r()*61+43;
    rect(0,v,x+9,h,'#102f55');rect(0,v,x+5,11,'#2c7c8a');rect(0,v,x+1,3,'#60b7ac');
    for(let b=0;b<6;b++){
     let a=r()*30,h=4+r()*12;
     for(let k=0;k<h;k++){
      const z=a+4*Math.sin(k*.57+time+a);
      rect(z,v-5*k,3,7,'#12726d');rect(z+(k%2?4:-4),v-5*k-1,6,4,j<14?'#38c994':'#ed799e')
     }
    }
   }
   pen.restore()
  }
  if(y<40)for(let j=0;j<70;j++)rect(300*rng(),rng()*18-y,rng()*23,2,'#c6fff0ae');
  if(y<575&&y>100)for(let j=0;j<12;j++)for(let i=0;i<27;i++){
   const x=93+j*9+Math.sin(time+i*.5+j)*5;
   rect(x,575-y-i*5,4,6,'#064055');rect(x+(i%2?3:-3),575-y-i*5,4,3,'#18846c')
  }
  if(y>1075){
   rect(146,0,8,1363-y,'#97715e');rect(147,0,2,1363-y,'#e4b479');
   for(let i=-9;i<=9;i++)rect(150+i*8,1360+Math.round(i*i*.86)-y,8,182,'#997454');
   for(let i=0;i<161;i+=8)rect(146,i+1200-y,9,3,'#774631');
   rect(130,1354-y,40,14,'#875038');rect(134,1350-y,32,8,'#e8b14b');
   for(let i=-7;i<=7;i++)rect(150+i*8,1372+Math.round(i*i*.76)-y,8,140,'#dba24a');
   rect(70,1496-y,160,36,'#bf8659');rect(82,1408-y,136,120,'#282342');
   rect(66,1513-y,168,11,'#f2c269');rect(68,1525-y,164,5,'#744034');
   for(let j=0;j<4;j++)rect(89+j*32,1516-y,18,3,'#fff295')
  }
 }
 const legends=[
  [5,'#ffc46e','#db436d','#fff9a4'],
  [2,'#e6a575','#783438','#fbe653'],
  [3,'#c484ff','#754bc6','#98eafa'],
  [0,'#f36c6a','#8b365c','#ffc676'],
  [1,'#b0f6ff','#4572d0','#ffffff'],
  [7,'#68f6c3','#474995','#eaadff']
 ];
 const calf=['...........33.....','....ooooo.3333....','..oo11133o.22.....','.o11133111o....13.','o1111111111o..1313','o10111111111oo12..','o111112221111122..','o33311122111122...','.o33333332222o....','..ooooooooooo.....'];
 function trophy(id,x,y,s=3,t=0){
  const [shape,body,shade,fin]=legends[id];
  disc(x,y,10*s,shade+'44');disc(x,y,8*s,fin+'22');disc(x,y,7*s,fin,1);
  sprite(shape===7?calf:shapes[shape],x,y,{o:'#161132',1:body,2:shade,3:fin,0:'#0d0e35'},s,Math.cos(t)>0);
  if(s>=3){
   sprite(['...2...','2.212.2','1121211','.11111.','.33333.'],x,y-6*s,{1:'#ffd33d',2:'#fff8c6',3:'#bd681f'},2);
   for(let j=0;j<4;j++){
    const a=t+j*1.56;rect(x+Math.sin(a)*s*8,y+Math.cos(a)*s*8,3,3,fin)
   }
  }
 }
 function deepScene(c){
  const {stage:s,time:t}=c;
  const g=pen.createLinearGradient(0,0,0,322);
  g.addColorStop(0,['','#145079','#563d8c','#79405a'][s]);g.addColorStop(1,'#060c24');
  rect(0,0,300,322,g);
  const rng=seed(19+s*37);
  if(!PaperArt.spires(pen,rng))for(let j=0;j<48;j++){
   const x=rng()*300,h=rng()**2*103+15;
   for(let k=0;k<h;k+=4)rect(x-k/6,322-h+k,k/3+1,4,k===0?'#95fded':'#070c27');
   disc(x,322-h,7,'#85ffff11');disc(x,322-h,1.5,'#9efffc')
  }
  for(let j=0;j<61;j++){
   const y=(10000+rng()*330-t*9)%330;rect(rng()*300,y,2,2,'#ade4ff7a')
  }
  if(c.zone&&!c.special&&!c.legend){
   disc(150,157,92,'#30c7ff17');disc(150,157,92,'#74d5ff',1.5);
   for(let i=0;i<3;i++){
    disc(130+i*20,65,7,'#031937');disc(130+i*20,65,5,i<c.charge?'#b4fcff':'#27477e')
   }
  }
 }
 function tackleArt(c){
  for(const x of [16,284]){
   const flow=planCurrent(c,x,c.y);
   if(!flow)continue;
   for(let j=0;j<6;j++){
    const yy=(10000+j*54+c.time*flow*22)%324;
    line(x-5,yy-5*flow,x,yy,'#85f9d0',2);line(x,yy,x+5,yy-5*flow,'#85f9d0',2)
   }
  }
  for(const q of c.boxes||[]){
   const v=q.y-c.top;
   if(q.m>=1||v< -20||v>340)continue;
   const x=q.x,r=16+Math.sin(c.time*2)*2;
   disc(x,v,r,'#fbc63c33');disc(x,v,r,'#ffdb9a',1);
   sprite(['.000000000.','01331113310','01311111310','03333333330','00001110000','01331013310','01331113310','01222222210','00000000000'],x,v,{0:'#132033',1:'#bd6a32',2:'#732e23',3:'#ffd759'});
   if(q.m>0){rect(x-13,v-14,26,4,'#060f23');rect(x-12,v-13,q.m*24,2,'#ffd351')}
  }
  if(c.legend){
   const f=c.legend;
   disc(f.x,f.y,31,'#100f39d9');disc(f.x,f.y,30+Math.sin(f.phase*7)*2,'#ffdb64',2);
   trophy(c.zone.id,f.x,f.y,3,f.phase);
   rect(f.x-19,f.y+21,38,5,'#050922');rect(f.x-18,f.y+22,36*f.m,3,'#ffd052')
  }
 }
 const leviathan=[
  '..............ooo....o..................',
  '...........ooo333o..o3o.................',
  '......ooooo222233ooo23o.................',
  '.....o3ooo222222333323o..............ooo',
  '....o3o...ooo22222223o.............oo31o',
  '...o3o..oo111oooooo333oo.........oo313o.',
  '..o3o.oo11111111111oooo3oo.....oo3113o..',
  '.o3ooo11444111111111111oo3oo...o1113o...',
  '.ooo114441111333111144111oo3o.o1143o....',
  '..o11111113323333111114111oo3o1113o.....',
  '.o1111111322222331111111111oo2112o......',
  '.o111110132222223311133311112222o.......',
  'o1111104032222233111332311112222o.......',
  'o11111000322223311133222311122222o......',
  'o44111111133331111332222221122o222o.....',
  '.o544414441111111111322222222o.o222o....',
  '..o5555444444411111113322222o...o232o...',
  '...o55555554442222222223333o.....o332o..',
  '....ooo5555544222oooo222222o......oooo..',
  '.......ooooo44ooo....o11122o............',
  '............oo........o1113o............',
  '.......................o133o............',
  '........................ooo.............'
 ];
 function keeper(c){
  const x=150+7*Math.sin(c.time*.73),y=1474-c.top+5*Math.sin(c.time*1.5);
  for(let i=0;i<8;i++)disc(x,y,108-i*7,'#42ebee0c');
  sprite(leviathan,x,y,{o:'#0c1436',1:'#41aff3',2:'#3155be',3:'#ffdc68',4:'#cbfaff',5:'#6b96bd',0:'#0e0f33'},4);
  for(let i=0;i<4;i++){
   let a=x-69+Math.cos(c.time*1.6+i)*8,h=y-((i*19+c.time*14)%77);
   disc(a,h,2+i,'#d5eeff',1)
  }
 }
 function sea(c){
  if(c.stage)deepScene(c);else garden(c.top,c.time);
  const y=c.y-c.top;
  for(let j=1;j<5;j++){
   let v=levels[j]-c.top;
   if(v<1||v>320)continue;
   for(let i=0;i<12;i++)rect(i*25,v,9,1,'#beefed83');
   rect(95,v-8,110,15,'#092c4aac');text(surfaces[j],150,v+3,'#aff2f7',10)
  }
  if(c.sonar&&!c.river&&!c.stage)rocks.forEach((r,i)=>{
   const h=r.y-c.top;
   disc(r.x,h,17,'#142342');disc(r.x,h,17,w().markers&1<<i?'#9fff94':'#ffe23d',2);
   text(w().markers&1<<i?'OK':'!',r.x,h+5)
  });
  if(w().counts[14]&&c.top>1050&&!c.river)keeper(c);
  for(let f of c.school)if(!f.done&&f.y-c.top> -12&&f.y-c.top<341){
   if(f.id===11&&c.lights<=0&&c.bait!==1){disc(f.x,f.y-c.top,6,'#badde733',1);continue}
   fishSprite(f.id,f.x,f.y-c.top,2,f.dx>0,c.time);
   if(f.m>0){rect(f.x-12,f.y-c.top-14,24,4,'#041427');rect(f.x-11,f.y-c.top-13,22*f.m,2,'#bcfb60')}
  }
  drawSurvey(c);tackleArt(c);
  for(const r of c.rings){
   const radius=c.bait===1?137:100;
   disc(r.x,r.y-c.top,radius*(1-r.t/.53),'#ffe868',2)
  }
  function lure(x,y,r){
   disc(x,y,r,'#ffffff1a');disc(x,y,r,'#fff9ae',1.4);disc(x,y,5,'#102842');disc(x,y,3,'#ffa448');line(x,y,x,y+8,'white',2);line(x,y+8,x-4,y+5,'white',2)
  }
  rod(c);
  if(c.double){const b=slip(c);line(c.x,y,b.x,b.y-c.top,'#b0dfff');lure(b.x,b.y-c.top,c.hook*.8)}
  lure(c.x,y,c.hook);
  if(c.loot){
   const x=c.x<72?248:7;
   rect(x,27,46,16,'#0a1e36ce');
   sprite(['.11.','1221','1331','.11.'],x+10,35,{1:'#48a5cf',2:'#fffbbe',3:'#acf5ff'});
   text('×'+c.loot,x+29,39,'#ffde81',11)
  }
  if(c.paused){
   rect(0,0,300,322,'#071528b0');
   text(c.warning?'Line nearly gone!':'Paused',150,142,'#fff4c8',17);
   if(c.warning){text('Reel in now to keep your catch.',150,169);text('Resume to risk the extras.',150,189,'#ffbbac')}
  }
  else if(c.until>c.time&&!c.legend&&!c.special&&(!c.stage||c.line>=90)){
   const h=y>265?4:296;rect(10,h,280,23,'#0d223bd9');text(c.msg,150,h+16,'#fff5be',11)
  }else if(c.stage||c.deepRod&&c.y>=1320||c.tides?.length){
   rect(4,2,292,21,c.stage&&c.line<90?'#831722e5':'#07172ad1');
   text(c.stage&&c.line<90?'Reel in before the line snaps!':briefing(c),150,17,'#adf8f0',11)
  }
 }
 // Both lanes are precharted in grid units. A tide gate reverses walkers without retargeting towers.
 const maps=[
  ['Fish auction',[0,2,14,17,29,25,31],[5,3,15,14,26,25,31],[7,9,11,12,19,21,23,27,32],6,110],
  ['Salt canals',[30,6,10,22,20,32,35],[5,17,15,3,0,12,14,32,35],[1,7+6,9,11,19,24+1,27,28,29],7,115],
  ['Stranded ferry',[0,4,16,13,25,29,35],[30,18,21,3,5,29,35],[7,8,10,12,17,20,22,26,33],8,120],
  ['Engineer escort',[5,3,21,19,31,35],[0,12,17,29,27,33,35],[1,8,10,18,20,22,26,28,30],6,110]
 ];
 // Place the pads in unoccupied cells on either tide.
 const cell=(k)=>({x:k%6*50+25,y:Math.floor(k/6)*50+37});
 const lanes=maps.map((m)=>m.slice(1,3).map(keys=>{
  let list=[cell(keys[0])],a=keys[0];
  for(let b of keys.slice(1)){
   let diff=(b-a)%6===0?6:1;
   while(a!==b){a+=Math.sign(b-a)*diff;list.push(cell(a))}
  }
  return list
 }));
 const pads=maps.map((m,idx)=>{
  const legal=Array.from({length:36},(_,n)=>n).filter(k=>!lanes[idx].some(l=>l.some(pt=>near(pt,cell(k))<2)));
  return [...new Set([...m[3].filter(k=>legal.includes(k)),...legal.sort((a,b)=>near(cell(a),{x:150,y:160})-near(cell(b),{x:150,y:160}))])].slice(0,9)
 });
 const designs=[
  ['Dart',35,89,.58,5,20,'Rapid fire. Weak against shells until cracked.'],
  ['Net',40,76,1.07,3,9,'Snare a pack. Expose ghosts and diggers.'],
  ['Cannon',60,101,1.62,10,17,'Crack armor. Blast swarms and diggers.'],
  ['Beacon',50,86,.91,7,23,'Expose ghosts and zap three targets. Beams deal 35% damage to intact armor.'],
  ['Ballista',75,125,1.28,20,22,'Double boss damage. Misses swarms and ghosts without support.'],
  ['Lookout',0,75,.78,6,7,'Blocks and strikes at the crossing.']
 ];
 const unlocked=i=>i<=2||i===3&&w().medals[0]||i===4&&w().medals[1];
 const branches=[
  [['Needler','Two darts per volley.'],['Venom','Poison for 4s. Halts healing.']],
  [['Ice mesh','Stronger, longer slows.'],['Barbed net','Exposed targets take 40% more damage.']],
  [['Mortar','Wider blast. Stuns burrowers.'],['Geyser','Double damage to snared enemies.']],
  [['Bonfire','Scorch exposed foes. Blocks healing.'],['Echo','Five beams and extended range.']],
  [['Harpoon','Finish wounded bosses.'],['Fork','Two bolts. Extra damage on cracked armor.']],
  [['Standard','Nearby posts fire 28% faster.'],['Bulwark','Long snare and extra jam protection.']]
 ];
 const skills={
  Knight:['Brace','Freeze the entire lane for 4s.'],
  Ranger:['Volley','Shoot every enemy for 22 + 2 per hero level.'],
  Mage:['Flare','Reveal ghosts and burn all enemies for 5s.'],
  Cook:['Feast','Fire twice as fast for 7s.'],
  Medic:['Rescue','Restore a life, or freeze foes for 3s at full health.'],
  Apprentice:['Haste','Fire twice as fast for 4s.']
 };
 const traits={swarm:'Hatchlings rush every wave.',armor:'More armored guards.',drain:'Healers every wave.',rage:'Wounded foes accelerate.',frost:'Ice slows tower fire by 15%.',storm:'Storm ghosts join the attack.'};
 const has=(d,key)=>d.tides?.includes(key);
 const flood=d=>has(d,'drowned')?6:has(d,'ferry')?1:has(d,'hedge')?2:4;
 const highTide=d=>d.wave>=flood(d)&&(!d.endless||Math.floor((d.wave-flood(d))/3)%2===0);
 const bossWave=d=>d.endless?d.wave%5===0:d.wave===length(d);
 const monster=d=>bossWave(d)&&(d.map===2||d.zone||d.endless||has(d,'deep'));
 const order=d=>skills[heroById(d.crew)?.job]||skills.Apprentice;
 const warChest=(i,hard)=>maps[i][5]-(hard?30:0)+(captain()?20:0)+(trained('watch',0)?10:0);
 function patrol(map,hard=false,endless=false){
  if(w().watch||!available(map)||(hard||endless)&&!w().medals[map])return;
  w().watch={map,hard,endless,notesEarned:0,commandEarned:0,research:w().research.slice(),tides:tide(),zone:island(),budget:warChest(map,hard),posts:{},wave:1,hp:3,enemy:[],shots:[],placed:false,mode:'ready',speed:1,
   gate:0,spent:false,crew:null,turn:0,preview:false};
  render()
 }
 function available(i){return i===0||(tower()&&(i===3?S.flags.bell:w().medals[i-1]))}
 const heroById=id=>S.heroes.find(h=>h.id===id);
 function assign(id){
  const d=w().watch;
  if(!d||d.placed)return;
  const h=heroById(id);
  if(h&&(h.away||h.retired))return;
  if(d.crew!==null){
   heroById(d.crew).away='';
   for(const k of pads[d.map])if(d.posts[k]?.type===5){
    d.budget+=d.posts[k].paid;delete d.posts[k]
   }
  }
  d.crew=h?h.id:null;
  if(h)h.away='Defense';
  closePop();render()
 }
 function end(d,reason){
  const win=reason==='Held',m=d.map,benefit=win?prize(45+18*m+(d.hard?35:0)+(d.hp===3?24:0)):0;
  if(d.crew!==null)heroById(d.crew).away='';
  let note=win?'Earned '+benefit+' gold.':'Only this attempt was lost. Try another formation.';
  if(win){
   S.gold+=benefit;
   if(d.zone)campaign()?.watch(d.zone.id);
   if(!w().medals[m])note+=[' Beacon unlocked.',' Ballista unlocked.',' Ferry rescued.',' Watch post built.'][m];
   w().medals[m]=max(w().medals[m],d.hp);w().wins++;
   if(d.hard)w().expert[m]=max(w().expert[m],d.hp);
   if(m===3&&!S.crossings.includes('defense')&&S.flags.bell)cross('defense');
   if(m===0&&d.hp===3&&!S.flags.auction){
    S.flags.auction=true;note+=' Night auction open!'
   }
  }
  if(d.endless)note='Endless · '+(d.wave-1)+' cleared. Record '+w().survival[m]+'. Earned '+(d.prize||0)+' gold.';
  if(d.notesEarned)note+=' +'+d.notesEarned+' research notes.';
  if(d.commandEarned)note+=' '+heroById(d.crew).name+' +'+d.commandEarned+' command XP.';
  note=reason+' · '+d.hp+'/3 safe · wave '+d.wave+'. '+note;
  w().verdict=maps[m][0]+' · '+note;report(maps[m][0],note,'W:defense');
  delete w().watch;closePop();save();chrome();render();sound(win?'win':'bad')
 }
 function post(k,type,branch=0){
  const d=w().watch;if(!d||!pads[d.map].includes(k))return;
  const existing=d.posts[k];
  if(type<0){
   if(!existing)return;
   if(type===-1){
    if(existing.lvl>=3||d.budget<cost(existing))return;
    if(existing.lvl===1)existing.branch=branch;
    d.budget-=cost(existing);existing.paid+=cost(existing);existing.lvl++
   }else{
    if(existing.type===5&&d.placed)return;
    d.budget+=sell(d,existing);delete d.posts[k]
   }
  }else{
   const fee=designs[type][1];
   if(existing||d.budget<fee)return;
   if(type===5){
    if(d.placed||d.crew===null||onDuty(d))return
   }else if(!unlocked(type))return;
   d.budget-=fee;d.posts[k]={type,paid:fee,lvl:1,cd:0}
  }
  closePop();render()
 }
 const onDuty=d=>Object.values(d.posts).some(p=>p.type===5);
 const cost=p=>20*p.lvl+(p.type===2?10:0);
 const sell=(d,p)=>Math.floor((d.placed ? .8 : 1)*p.paid);
 const length=d=>maps[d.map][4];
 const lane=d=>lanes[d.map][+highTide(d)];
 function wave(d){
  if(d.mode!=='ready'||!Object.keys(d.posts).length||d.crew!==null&&!onDuty(d))return;
  volleys.set(d,{bits:[],next:0,kick:{}});
  d.mode='active';d.placed=true;d.turn=0;d.left=3+min(d.wave,23)+(d.map===2?1:0);d.next=.15;
  d.gate=0;d.spent=false;d.preview=false;d.skill=false;d.burst=0;d.freeze=0;render()
 }
 function skill(d){
  if(d.mode!=='active'||d.skill||d.crew===null||!onDuty(d))return;
  const h=heroById(d.crew);
  d.skill=true;sound('win');
  switch(h.job){
   case 'Knight':d.freeze=4;break;
   case 'Medic':if(d.hp>=3)d.freeze=3;else d.hp++;break;
   case 'Ranger':for(const e of d.enemy)e.hp-=22+2*h.lv;break;
   case 'Mage':for(const e of d.enemy){e.burn=5;e.heat=10+h.lv;e.lit=5}break;
   default:d.burst=h.job==='Cook'?7:4
  }
 }
 const focus=d=>{
  const w=d.wave;
  if(w===1)return 'crab';
  if(w===2)return 'swarm';
  if(w===3)return 'armor';
  return ['ghost','digger','healer','swarm','armor'][(w-4)%5]
 };
 const hints={
  crab:'Tap + to build · Follow the arrows',
  swarm:'Swarms dodge bolts · Nets or cannon',
  armor:'Armor · Crack it with cannon fire',
  ghost:'Ghosts · Nets or beacons reveal them',
  digger:'Diggers · Use cannon or nets',
  healer:'Healers · Poison stops healing'
 };
 function spawn(d){
  const a=d.wave,m=d.map,trait=d.zone?.trait,j=d.left;
  const danger=[1,1.38,1.82,1.5][m]*(d.hard?1.32:1)*(1+(d.zone?.level||0)*.057)*(d.endless?1+.035*a:1);
  let kind='crab';
  if(bossWave(d)&&j===Math.ceil((3+min(a,23))/2))kind=monster(d)?'leviathan':'hermit';
  else if(j===2&&trait==='drain')kind='healer';
  else if(j===1&&(has(d,'sky')||trait==='storm'))kind='ghost';
  else if(j===3&&trait==='armor')kind='armor';
  else if(j===1&&trait==='swarm')kind='swarm';
  else if(j%3===0||j===1&&a>=3)kind=focus(d);
  else if(a>3&&j%4===0)kind='armor';
  else if(a>=5&&j%4===1)kind='swarm';
  else if(a>6&&j%4===3)kind='ghost';
  const boss=['leviathan','hermit'].includes(kind),shell=boss||kind==='armor',fast=!shell&&a>=4,swarm=kind==='swarm';
  const hp=Math.ceil((7+a*2.85)*({leviathan:6.3,hermit:4.7,armor:1.43,ghost:.76,healer:1.28,swarm:.43}[kind]||1)*danger);
  const count=swarm?(a>4||trait==='swarm'?4:3):1;
  for(let i=0;i<count;i++)d.enemy.push({p:0,wait:i*.21,...lane(d)[0],kind,boss,fast,shell,hp,max:hp,slow:0,heal:1.1,roar:2.7,
    speed:(boss?.6:swarm?1.31:fast?1.14:.84)+a*.047});
  d.left--;d.next=max(.63,1.61-.095*a)
 }
 const hidden=(e,d)=>e.kind==='digger'&&!e.lit&&!d.gate&&e.p%4>1.1;
 const perk=t=>t.lvl===1?-1:t.branch||0;
 const focusAreas=[
  ['Clockwork feed','Darts fire 6% faster per rank.'],
  ['Knotted mesh','Net splash grows by 3 pixels and snares last 0.1s longer per rank.'],
  ['Iron shot','Each rank widens blasts by 3 pixels and keeps armor cracked 0.5s longer.'],
  ['Crystal lens','Beacon range grows by 5 pixels per rank.'],
  ['Oak stock','Ballista bolts deal 5% more damage per rank.'],
  ['Signal flags','Captains deal 1 more damage and gain 2 range per rank.']
 ];
 const studied=(d,type)=>d.research?.[type]||0;
 const captainXP=h=>w().captains[h.id]||0,commandFloor=r=>r*(r+1)/2;
 const command=h=>min(10,Math.floor((Math.sqrt(8*captainXP(h)+1)-1)/2));
 const studyPrice=i=>3*(w().research[i]+1);
 function research(i){
  if(!focusAreas[i]||w().research[i]===5||w().notes<studyPrice(i))return;
  w().notes-=studyPrice(i);w().research[i]++;cue('forge')
 }
 function watchXP(d){
  const extra=bossWave(d)?2:0,notes=1+Number(!!d.hard)+extra;
  w().notes+=notes;d.notesEarned=(d.notesEarned||0)+notes;train('watch',4+extra*6);
  if(d.crew!==null){
   const h=heroById(d.crew),old=command(h);
   d.commandEarned=(d.commandEarned||0)+min(1+extra,commandFloor(10)-captainXP(h));
   w().captains[h.id]=min(commandFloor(10),captainXP(h)+1+extra);
   if(command(h)>old)report(h.name+' · Captain '+command(h),'Command range and damage increased.','W:academy')
  }
 }
 function academy(){
  const s=w();
  return panel('Watch academy','<div class="card"><h3 class="gold">'+s.notes+' research notes</h3><p>Earn a note per wave, two on Expert. Boss waves give two more. Research stays with the harbor and takes effect next defense.</p>'+
   '</div>'+
   focusAreas.map(([title,desc],i)=>{
    const rank=s.research[i],cost=studyPrice(i);
    return '<div class="card"><div class="row">'+ico(designs[i][5])+'<div class="grow"><b>'+designs[i][0]+'</b> · '+title+'<br><small class="gold">'+'◆'.repeat(rank)+'◇'.repeat(5-rank)+'</small></div>'+
     button('research:'+i,rank===5?'Mastered':cost+' notes',-1,'mini good',(rank===5||s.notes<cost)&&(rank===5?'Research complete.':'Earn '+(cost-s.notes)+' more research notes.'))+'</div><p>'+desc+'</p></div>'
   }).join('')+
   '<h3 class="gold">Captain log</h3><p>Any active captain earns 1 command XP per cleared wave, 3 for a boss. Each rank adds 1 damage and 2 range. Their other job training stays separate.</p>'+
   S.heroes.map(h=>{
    const r=command(h),xp=captainXP(h);
    return '<div class="card"><div class="row">'+face(h.face,33)+'<div class="grow"><b>'+h.name+' · '+h.job+'</b><br>Captain '+r+' · '+(r===10?'Master':xp+'/'+commandFloor(r+1)+' XP')+'</div></div>'+
     (r===10?'':bar(xp-commandFloor(r),commandFloor(r+1)-commandFloor(r)))+'</div>'
   }).join(''),10)
 }
 const strength=(d,p,h)=>designs[p.type][4]*(.15+.85*p.lvl)*(p.type===4?1+.05*studied(d,4):1)+
   (h?min(18,h.lv)*.45+command(h)+studied(d,5):0);
 const reach=(d,p,h)=>designs[p.type][2]+6*(p.lvl-1)+(h?.job==='Ranger'?33:0)+
   (p.type===3?(perk(p)===1?20:0)+5*studied(d,3):0)+(h?2*(command(h)+studied(d,5)):0);
 const volleys=new WeakMap();
 function fireFx(d,k,type,p,e){
  const fx=volleys.get(d);if(!fx)return;
  const amp=calm()?0:type===2?7:type===4?5:3,s=amp/max(1,near(p,e));
  fx.kick[k]={x:(p.x-e.x)*s,y:(p.y-e.y)*s,t:d.turn};
  if(d.turn>=fx.next){
   cue(['arrow','splash','boom','magic','arrow','hit'][type]);fx.next=d.turn+.18
  }
 }
 function breakFx(d,e){
  const fx=volleys.get(d);if(!fx)return;
  if(calm())return;
  const n=e.boss?32:9;
  for(let j=0;j<n;j++){
   const a=6.28*j/n,v=(e.boss?82:41)*(1+j%3*.24);
   fx.bits.push({t:d.turn,x:e.x,y:e.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-21,
    color:['#ffd452','#fff7e4',e.shell?'#cd864e':'#fd6a55','#79fbe9'][j%4]})
  }
  if(e.boss)cue('boom')
 }
 function drawBurst(d,fx){
  if(!fx)return;
  for(const bit of fx.bits){
   const t=d.turn-bit.t,s=1+4*(1-t/.44);
   rect(bit.x+bit.vx*t,bit.y+bit.vy*t+100*t*t,s,s,bit.color)
  }
 }
 function shoot(d,k,t){
  const p=cell(+k),type=t.type,guard=type===5&&heroById(d.crew),path=perk(t);
  const radius=reach(d,t,guard);
  const targets=d.enemy.filter(e=>{
   if(e.hp<=0||e.wait>0||near(p,e)>=radius)return false;
   if(![1,2].includes(type)&&hidden(e,d))return false;
   if(!e.lit&&!d.gate){
    if(e.kind==='ghost'&&[0,4].includes(type))return false;
    if(e.kind==='swarm'&&type===4)return false
   }
   return true
  });
  if(!targets.length)return false;
  const rank=e=>e.p+(e.boss&&type===4?60:e.kind==='healer'?20:0);
  targets.sort((a,b)=>rank(b)-rank(a));
  const power=strength(d,t,guard);
  fireFx(d,k,type,p,targets[0]);
  const count=type===3?(path===1?5:3):type===0&&path===0||type===4&&path===1?2:1;
  for(const e of targets.slice(0,count)){
   d.shots.push({p,q:{x:e.x,y:e.y},type,s:.19});
   const radius=type===1?44+3*studied(d,1):type===2?(path===0?77:52)+3*studied(d,2):0;
   for(const a of radius?d.enemy.filter(f=>f.wait<=0&&near(f,e)<radius):[e]){
    let hit=power*(a===e?1:.65);
    if(a.mark>0)hit*=1.4;
    if(type===1||type===3)a.lit=2.8;
    if(a.kind==='ghost'&&!a.lit&&!d.gate)hit*=.4;
    if(a.shell&&!a.crack&&!d.gate){
     if(type===0)hit*=.27;
     if(type===3)hit*=.35;
     if(type===4&&!a.boss)hit*=.36
    }
    if(type===0&&path===1){a.burn=4;a.heat=power*.54}
    if(type===1){
     a.slow=(path===0?2.6:1.62)+.1*studied(d,1);a.frost=path===0;
     if(path===1)a.mark=2.8
    }
    if(type===2){
     a.crack=4+.5*studied(d,2);
     if(path===0&&a.kind==='digger'){a.lit=2;a.stop=1}
     if(path===1&&a.slow>0)hit*=2
    }
    if(type===3&&path===0){a.burn=2.1;a.heat=power*.39}
    if(type===4){
     if(a.boss)hit*=path===0&&a.hp<a.max*.48?3.5:2;
     if(path===1&&a.crack)hit*=1.6
    }
    if(guard)a.slow=path===1?2.3:guard.job==='Knight'?1.05:.62;
    a.hp-=hit
   }
  }
  return true
 }
 function march(d,dt){
  d.turn+=dt;
  const fx=volleys.get(d);if(fx)fx.bits=fx.bits.filter(b=>d.turn-b.t<.44);
  for(const k of ['gate','burst','freeze'])if(d[k]>0)d[k]=max(0,d[k]-dt);
  if(d.left&&(d.next-=dt)<=0)spawn(d);
  const path=lane(d);
  d.shots=d.shots.filter(x=>(x.s-=dt)>0);
  const guard=Object.keys(d.posts).find(k=>d.posts[k].type===5),aura=guard&&perk(d.posts[guard]);
  for(const [k,t] of Object.entries(d.posts)){
   if(t.jam>0){t.jam-=dt;continue}
   const haste=(t.type===0?1+.06*studied(d,0):1)*(d.burst?2:1)*(aura===0&&near(cell(+k),cell(+guard))<93?1.28:1)*(d.zone?.trait==='frost'?.85:1);
   if((t.cd-=dt*haste)<=0&&shoot(d,k,t))t.cd=designs[t.type][3]/(1+.12*(t.lvl-1))
  }
  for(const e of d.enemy){
   if(e.burn>0)e.hp-=dt*e.heat;
   if(e.hp<=0){breakFx(d,e);d.budget+=e.boss?15:e.kind==='swarm'?1:3;continue}
   if(e.wait>0){e.wait-=dt;continue}
   for(const k of ['slow','burn','lit','mark','stop','glow','crack'])if(e[k]>0)e[k]=max(0,e[k]-dt);
   if(d.freeze||e.stop)continue;
   if(e.kind==='healer'&&(e.heal-=dt)<=0){
    e.heal=1.35;e.glow=.4;
    for(const f of d.enemy)if(f!==e&&f.hp>0&&!f.burn&&near(e,f)<78)f.hp=min(f.max,f.hp+.17*f.max)
   }
   if(e.kind==='leviathan'&&(e.roar-=dt)<=0){
    e.roar=3.4;e.glow=.55;
    for(const f of d.enemy)if(near(f,e)<101){f.slow=0;f.crack=0}
   }
   const rage=d.zone?.trait==='rage'&&e.hp<e.max?.42:0;
   e.p=max(0,e.p+(e.speed+rage)*(e.slow>0?(e.frost?.24:.45):1)*(d.gate?-.8:1)*dt);
   if(e.shell&&!e.hammered&&e.p>=Math.floor(path.length*.48)&&!d.gate){
    e.hammered=true;
    const jam=Object.keys(d.posts).filter(k=>near(e,cell(+k))<74&&(!guard||near(cell(+k),cell(+guard))>(aura===1?140:80)));
    if(jam.length)d.posts[jam[0]].jam=1.2
   }
   if(e.p>=path.length-1){e.hp=0;d.hp=max(0,d.hp-(e.boss?2:1));sound('bad');continue}
   const i=Math.floor(e.p),f=e.p-i;
   e.x=path[i].x*(1-f)+path[i+1].x*f;
   e.y=path[i].y*(1-f)+path[i+1].y*f
  }
  d.enemy=d.enemy.filter(e=>e.hp>0);
  if(!d.hp)return end(d,'Overrun');
  if(!d.enemy.length&&!d.left){
   watchXP(d);
   if(d.endless){
    w().survival[d.map]=max(w().survival[d.map],d.wave);
    const gold=prize(bossWave(d)?25:4);S.gold+=gold;d.prize=(d.prize||0)+gold;chrome()
   }else if(bossWave(d))return end(d,'Held');
   const last=highTide(d);
   d.mode='ready';d.wave++;d.shots=[];d.budget+=15;d.gate=0;render();save();sound('win');
   if(highTide(d)!==last)toast(highTide(d)?'High tide! Swimmers take the canal.':'Tide out! Watch the sand lane.')
  }
 }
 const crab=['.11.....11.','121.....121','111.0.0.111','.211111112.','..1444441..','.1o11111o1.','1.1ooooo1.1','..1.....1..'];
 const hermit=['....333....','...34443...','..3445343..','..3455443..','.134334431.','11222222211','1.1044401.1','..1111111..','.1.1...1.1.'];
 const beachPalm=['......222.......','....221112.222..','...211211221112.','..21111231321112','..21221344332122','.21211343433212.','21.213114221131.','..2121.3.121211.','..11..43.1.2121.','..1...34....21..','.....344.....1..','.....343........','.....434........','....4334........'];
 const canoe=['....oo.......','....o1o......','....o11o.....','....o111o....','....o2222o...','....o11111o..','....o111111o.','....o........','..ooooooooooo','..o33333333o.','...o444444o..','....oooooo...'];
 // Each tower has a silhouette that stays legible at phone size.
 const turrets=[
  ['....6....','...666...','...656...','.1.65.1..','.516115..','..5155...'],
  ['..55555..','.5121215.','512121215','521212125','.5121215.','..15551..'],
  ['.....555.','....53515','..553515.','.533515..','.53115...','..5355...'],
  ['...55....','..5165...','.511665..','.521115..','..5225...','...55....'],
  ['....6....','1...6...1','51..6..15','.5116115.','..55655..','...515...'],
  ['...1111..','..15661..','..15661..','..15551..','..51615..','.5511155.']
 ];
 const guardTower=['111111111','151151151','533333335','.4445444.','.4144414.','.4144414.','.4444444.','444555444'];
 function chart(d){
  let rng=seed(381+d.map);
  const high=highTide(d),route=lanes[d.map][+high];

  const sea=pen.createLinearGradient(0,0,0,322);
  sea.addColorStop(0,high?'#147eb0':['#159fca','#56bba2','#7b678f','#50baaf'][d.map]);
  sea.addColorStop(1,high?'#113977':['#007da5','#086b7c','#294a8d','#207a9b'][d.map]);
  rect(0,0,300,322,sea);
  if(!PaperArt.ripples(pen,rng))for(let i=0;i<760;i++)rect(300*rng(),322*rng(),rng()*14,1+rng()*2,rng()>.6?'#88f7ef82':'#0e8cb366');
  for(let n=0;n<6;n++){
   let [x,y]=[[5,7],[268,264],[152,-21],[-12,241],[121,284],[244,25]][n];
   if(PaperArt.isle(pen,n,x,y))continue;
   for(let j=0;j<37;j++){
    let a=Math.round((rng()*49+x)/4)*4,b=Math.round((rng()*32+y)/4)*4;
    rect(a,b,24,26,'#a5fffc');rect(a,b,24,24,'#1073a5');rect(a,b,22,21,'#fccb7c');rect(a+3,b,17,18,'#ffec9b')
   }
   for(let j=0;j<28;j++){
    let a=Math.round((rng()*33+x)/4)*4,b=Math.round((rng()*25+y)/4)*4;
    rect(a+9,b,15,14,'#297c53');rect(a+8,b-2,17,13,'#93ce42');rect(a+9,b,7,4,'#cae83a')
   }
   for(let j=0;j<12;j++){
    const a=x+11+rng()*40,b=y+rng()*33;
    rect(a,b,4,4,j%3?'#338648':'#ff6c37');rect(a+2,b+1,2,2,'#ffed7b')
   }
   if(n%2===0)sprite(beachPalm,x+24,y+10,{1:'#54ae39',2:'#155e46',3:'#8d5032',4:'#dda957'});
   else sprite(canoe,x+33,y+13,{o:'#173549',1:'#fff7cc',2:'#f14b28',3:'#e7b968',4:'#c36d33'})
  }
  const alt=lanes[d.map][1-Number(high)];

  for(let width of [40,36,31]){
   for(let i=1;i<route.length;i++){
    const a=route[i-1],b=route[i],s=5;
    const color=(high?['#174568','#58e7ef','#126298']:['#956240','#ffe89a','#efbd7b'])[[40,36,31].indexOf(width)];
    line(a.x,a.y,b.x,b.y,color,width);rect(b.x-width/2,b.y-width/2,width,width,color);
    if(width===31){
     let dx=(b.x-a.x)/50,dy=(b.y-a.y)/50,x=b.x-dx*25,y=b.y-dy*25;
     for(let dir of [1,-1])line(x+dx*s,y+dy*s,x-dx*s+dy*s*dir,y-dy*s+dx*s*dir,high?'#56c1db':'#d1905b',3);
     for(let n=0;n<12;n++)rect(b.x+rng()*24-12,b.y+rng()*24-12,1+rng()*4,2,'#fffee329')
    }
   }
  }
  if(d.preview||!d.placed){
   pen.setLineDash([4,4]);
   for(let j=1;j<alt.length;j++){
    let a=alt[j-1],b=alt[j];
    if(route.some(v=>near(v,a)<1)&&route.some(v=>near(v,b)<1))continue;
    line(a.x,a.y,b.x,b.y,'#263149',5);
    line(a.x,a.y,b.x,b.y,'#ffe4d5',3)
   }
   pen.setLineDash([])
  }
  if(d.map===3){
   // Pontoon teams occupy three anchor positions around the landing.
   let z=route.at(-1);
   for(let i=0;i<3;i++){
    const x=z.x-13+i*13,y=z.y+19;
    disc(x,y,6,'#142d47');disc(x,y,4,i<d.hp?'#baff73':'#ed6354')
   }
  }
  const a=route[0],z=route.at(-1);
  disc(a.x,a.y,14,'#983639');text('IN',a.x,a.y+4);
  rect(z.x-17,z.y-14,34,26,'#8a432a');rect(z.x-14,z.y-8,28,14,'#ffc16a');
  for(let j=-2;j<=2;j++)rect(z.x+j*8-4,z.y-19,8,13,j%2?'#fff9c3':'#fa4a35');
  if(d.map===2)sprite(canoe,z.x,z.y-4,{o:'#102538',1:'#fff3b6',2:'#e0463f',3:'#df9b4f',4:'#8f4336'},3);
  text(['SHOP','PORT','FERRY','DOCK'][d.map],z.x,z.y+7,'#fff',11);
  const fx=d.mode==='ready'?null:volleys.get(d);
  for(let k of pads[d.map]){
   let {x,y}=cell(k),p=d.posts[k];
   if(!PaperArt.deck(pen,x,y)){rect(x-19,y-16,38,37,'#164668');rect(x-18,y-18,36,36,'#774431')}
   if(!PaperArt.live)for(let i=0;i<5;i++){rect(x-16,y-16+i*6.7,32,6,'#c7864b');rect(x-16,y-16+i*6.7,31,1,'#fadb7d')}
   if(!p){disc(x,y,12,'#193d5f');text('+',x,y+6,'#fff3b7',19)}
   else{
    const c=['#e6a744','#35e1e0','#ef6656','#a261e4','#fdfba0','#85ec45'][p.type];
    const palette={1:c,2:'#767dc1',5:'#182534',3:'#b6d6ec',4:'#6082a3',6:'#fff9bf'};
    sprite(guardTower,x,y+2,palette,3);
    const shot=fx?.kick[k],speed=shot?max(0,1-(d.turn-shot.t)/.24):0;
    sprite(turrets[p.type],x+(shot?.x||0)*speed,y-17+(shot?.y||0)*speed,palette,3);
    if(shot&&!calm()&&d.turn-shot.t<.08)disc(x-shot.x*2,y-17-shot.y*2,4,'#fff8b1')
    if(p.lvl>1){
     rect(x-18,y-4,8,9,'#14213a');
     rect(x-16,y-2,4,5,perk(p)===1?'#ff9ef0':'#6deeff')
    }
    if(p.jam>0){disc(x,y-8,14,'#9e342a');text('!',x,y-3)}
    rect(x-14,y+6,28,12,'#0d243e');text(['D','N','C','L','B','H'][p.type]+'·'+p.lvl,x,y+16,c,11)
   }
  }
  for(const e of d.enemy){
   if(e.wait>0)continue;
   const col={healer:'#41eea0',ghost:'#afe5ff',digger:'#f89c39',swarm:'#fffb59',armor:'#dbebff'}[e.kind];
   let y0=e.y+Math.sin(d.turn*15)*1.8;
   if(e.glow>0)disc(e.x,y0,(e.boss?101:78)*(1-e.glow),e.boss?'#ffb74a':'#44ff94',2);
   if(e.kind==='leviathan'){
    sprite(leviathan,e.x,y0,{o:'#171036',1:'#9d43aa',2:'#5d337a',3:'#f9af3d',4:'#ffcfa4',5:'#aa6574',0:'#fffccf'},2,!!d.gate);
    if(e.roar<.7)text('!',e.x,y0,'#ff5',22)
   }else if(hidden(e,d)){
    for(let j=0;j<6;j++)rect(e.x-12+j*4,y0+Math.cos(d.turn*6+j)*2,4,4,j%2?'#70402e':'#cf8745')
   }else if(e.kind==='ghost'){
    if(!e.lit&&!d.gate)disc(e.x,y0,13,'#bcdeff60');
    sprite(['..11111..','.1333331.','133333331','133030331','133333331','133303331','133333331','132333231','1.21.12.1'],e.x,y0,{0:'#0a103c',1:'#468def',2:'#afffff',3:e.lit?'#ffcb80':'#fff'})
   }else{
    sprite(e.shell?hermit:crab,e.x,y0,{0:'#17152f',1:col||(e.fast?'#ea70f0':'#fa603d'),2:'#a42d4b',3:'#533743',4:e.boss?'#ffec56':'#8594b4',5:'#dae3e6',o:'#521f51'},e.boss?4:e.kind==='swarm'?1.5:2,!!d.gate);
    if(e.kind==='healer')text('+',e.x,y0+4,'#fff',20)
   }
   if(e.mark||e.burn||e.crack)disc(e.x,y0,13,e.mark?'#fe61de':e.burn?'#ff9836':'#ffff75',1.6);
   const y=e.y-(e.boss?25:16);
   rect(e.x-14,y,28,5,'#121a29');rect(e.x-13,y+1,max(0,e.hp/e.max*26),3,e.slow>0?'#7ffaff':'#98fa65')
  }
  drawBurst(d,fx);
  for(const s of d.shots)line(s.p.x,s.p.y-7,s.q.x,s.q.y,['#ffee98','#53ffef','#ff9442','#d5a3ff','#fff','#99ff83'][s.type],s.type===2?5:2);
  if(d.gate||d.freeze||d.burst){
   rect(0,2,300,18,'#163d51df');
   text([d.freeze&&'Frozen '+d.freeze.toFixed(1),d.burst&&'Haste '+d.burst.toFixed(1),d.gate&&'Reverse '+d.gate.toFixed(1)].filter(Boolean).join(' · '),150,16)
  }
 }
 // Menus
 const button=(a,t,i=-1,c='',off=false)=>b('W:'+a,t,i,c,off);
 const jump=(a,t,i=-1,c='')=>b('go:'+a,t,i,c);
 const withGold=n=>ico(19,18)+' '+n;
 const channelNeeded=()=>pier()&&S.flags.bell&&!S.crossings.includes('fishing');
 function channelHint(){
  if(!w().up[3])return 'Buy the sounder in Tackle for '+tools[3][1]+' gold.';
  if(w().cast&&!w().cast.sonar)return 'Reel in to enable the sounder on your next cast.';
  const left=rocks.filter((r,i)=>!(w().markers&1<<i));
  return left.length?'Marked '+(3-left.length)+'/3 · Next yellow ! at '+Math.floor(left[0].y/10)+' m on the '+(left[0].x<150?'left':'right')+'.':'The ferry channel is open.'
 }
 const stocked=()=>w().counts.filter(Boolean).length;
 function fishing(){
  let c=w().cast,la=w().last;
  if(typeof Hearth!=='undefined'&&Hearth.invitation())return panel('Fishing pier',
   '<div class="w-tank"><canvas id="w-aquarium" width="300" height="94"></canvas><strong>Borrowed rod</strong></div>'+
   '<div class="welcome">'+face(7,48)+'<p>“Hold the hook over a fish. Save three fish for a lunch, or take your catch to Mina at the market.”</p></div>'+
   button('cast','Cast a line',9,'primary wide'),9);
  if(c)return '<section class="panel w-game w-fishing">'+head(c.stage?deepZones[c.stage-1]:c.river?'Hillpost narrows':'Below the pier',9)+
   '<div class="w-main"><div class="w-surface" aria-hidden="true"><canvas width="300" height="125"></canvas></div>'+
   '<div class="w-graph"><canvas aria-label="Move the lure with touch, a pointer or arrow keys" tabindex="0" id="w-lure" width="300" height="322"></canvas></div>'+
   '<div class="w-controls"><div class="w-data"><span id="w-depth"></span><span id="w-line"></span><span id="w-n"></span></div>'+
   '<div class="meter"><i id="w-bar" style="background:#ffdb71"></i></div><div class="row">'+button('tips','Guide',-1,'mini')+
   (c.deepRod&&c.stage<3?button('dive',c.stage?'Push':'Trench',-1,'mini w-dive'):'')+button('pause',c.paused?'Resume':'Pause',-1,c.paused?'mini good':'mini')+button('land','Reel in',-1,'primary mini grow')+'</div></div></div></section>';
  const unlock=ping();
  const rate=S.smokeLocation==='inn'?2:3;
  const table=la&&S.fish?'<div class="row catch-links">'+jump('T:shop','Market · '+S.fish,8,'grow mini good')+
    (S.fish>=rate?b('cook:1','Cook · '+rate+' fish',24,'grow mini'):'')+
    (S.t?.saved&&!S.t.standing?b('T:batch','Saved split',11,'grow mini'):'')+'</div>':'';
  const passage='<div class="card"><h3>'+unlock[0]+'</h3><p>'+unlock[1]+'</p>'+
   (!pier()?jump('build','Build a pier',12):channelNeeded()&&!w().up[3]?jump('W:tackle','Find the sounder',12,'wide good'):'')+'</div>';
  return panel('Fishing pier',(!la&&!S.flags.bell?'<div class="welcome">'+face(7,40)+'<span>“Take my rod. Hold the hook over a fish. Your crew can keep walking while you cast.”</span></div>':'')+'<div class="stack"><div class="w-tank"><canvas id="w-aquarium" width="300" height="94"></canvas><strong>'+surfaces[w().from]+' · '+storm()+'</strong></div>'+
   button('cast','Cast · '+(470+w().up[0]*225)+' line',9,'primary wide')+(channelNeeded()?passage:'')+
   (plate[w().target]?jump('W:folio:'+plate[w().target].group,'Track · '+plate[w().target].name+' · '+condition(plate[w().target]),-1,'wide mini'):'')+
   '<div class="row">'+button('kit','Rig · '+baits[w().bait][0],20,'grow mini')+button('launch','Markers',1,'mini')+button('weather','Sky',11,'mini')+'</div>'+
   (w().depth===4?'<div class="card"><b class="gold">'+(island()?'Legend · '+island().fish:'The Undertow')+'</b><p>Start at the bell, catch one fish, reach 150 m and tap Trench.'+(island()?' Fill the blue beacon with three catches.':' Stow your fish and press on for sunken treasure.')+'</p>'+button('from:4','Start at bell',1,'wide mini',w().from===4&&'This launch marker is already selected.')+'</div>':'')+
   (la?'<div class="card">'+(la.note?'<p class="gold">'+la.note+'</p>':'')+'Last haul · '+la.n+' ordinary · '+la.r+' rare<br><small class="gold">'+(la.fresh.length?'New · '+la.fresh.map(i=>fishData[i][0]).join(', '):'Best spark chain ×'+la.best)+'</small>'+(la.badges?.length?'<p>Stamp earned · '+la.badges.join(', ')+' · +'+la.badges.length*28+'g</p>':'')+table+'</div>':'<p>Drag the golden hook or tap a school. Let fish linger inside the ring. Yellow sparkfins sweep up the whole school.</p>')+
   '<div class="card"><div class="row"><strong class="grow">Dock · '+S.fish+' fish</strong>'+ico(23,17)+' '+S.rare+' rare</div><div class="grid">'+
   button('sell:5','Sell 5 · 10g',-1,'',S.fish<5&&'Catch five ordinary fish.')+button('sell:0','All · '+num(S.fish*2)+'g',-1,'',!S.fish&&'Catch ordinary fish first.')+'</div><small class="muted">Ordinary fish only. Aquarium entries stay forever.</small></div>'+

   (channelNeeded()?'':passage)+'</div>',9)
 }
 function ping(){
  if(!pier())return ['Neighbor’s pier','Try a short cast. Your own pier opens five depths and the ferry channel.'];
  if(channelNeeded())return ['Hillpost passage',channelHint()+(w().up[3]?' Hold the hook near the lower edge to descend. Touch each yellow ! with the hook.':'')];
  if(!w().depth)return ['Go deeper','Move the hook to the lower edge to descend. Every new depth opens a starting marker.'];
  if(!w().counts[14])return ['The deep bell','Reach 132 m and chain five yellow sparkfins to wake the keeper.'+(!S.flags.bell?' The missing ferry bell is on Gull Beach.':'')];
  return ['Master angler',stocked()+' / '+fishData.length+' species recorded. Biggest chain ×'+w().best+'.']
 }
 function tackle(){
  const route=channelNeeded();
  const order=route?[3,0,1,2]:[0,1,2,3];
  return panel('Tackle shed',(route&&w().up[3]?jump('W:pier','Mark the channel · Go fishing',9,'primary wide'):'')+button('kit','Select bait & reel',20,'wide')+'<p>Upgrades apply from your next cast.</p>'+order.map(i=>{
   const [name,n,maxLv,hint]=tools[i];
   const lv=w().up[i],price=n*(lv+1),locked=i===3&&(!pier()||!S.flags.bell);
   return '<div class="card"><div class="row"><h3 class="grow">'+name+' · '+lv+'/'+maxLv+'</h3>'+button('buy:'+i,locked?'Locked':lv===maxLv?'Max':withGold(price),-1,route&&i===3&&!lv?'primary':'good',(locked||lv>=maxLv||S.gold<price)&&(locked?'Recover the ferry bell and build the deep pier.':lv>=maxLv?'Fully upgraded.':shortfall({gold:price})))+'</div><p class="muted">'+hint+(locked?' · Return the brass bell and build a pier.':'')+'</p></div>'
  }).join(''),12)
 }
 function outfit(){
  const s=w();
  pop('Bait & reel · '+s.pearls+' pearls',['Bait','Reel'].map((title,j)=>
   '<h3>'+title+'</h3><div class="stack">'+[baits,reels][j].map(([name,desc],i)=>{
    const slot=j?'reel':'bait',active=s[slot]===i,owned=!i||s.unlocked?.includes(slot+i);
    return button('equip:'+i+':'+slot,'<span><strong>'+name+(active?' · Equipped':owned?'':' · '+i+' pearl'+(i>1?'s':''))+'</strong><br><small>'+desc+'</small></span>',j?20:9,'w-left'+(active?' on':''),(!owned&&s.pearls<i)&&'Need '+(i-s.pearls)+' more pearls.')
   }).join('')+'</div>').join('')+'<p>Hold your hook on a chest to recover a pearl. Each purchase unlocks a permanent option.</p>'+b('close','Done',-1,'primary wide'))
 }
 function equip(i,slot){
  const s=w(),key=slot+i;s.unlocked??=[];
  if(i&&!s.unlocked.includes(key)){
   if(s.pearls<i)return;
   s.pearls-=i;s.unlocked.push(key);sound('coin')
  }
  s[slot]=i;render();outfit()
 }
 function collection(){
  const s=w();
  return '<details class="card w-club"'+(s.legends.some(Boolean)?' open':'')+'><summary>Island legends · '+s.legends.filter(Boolean).length+'/6</summary><p>Set sail for an island, then fish to 150 m and take the plunge. Light the blue beacon and follow the crown. Reel in before the line snaps.</p>'+
   s.legends.map((n,i)=>'<div class="row"><canvas width="40" height="36" data-legend="'+i+'"></canvas><div class="grow"><b>'+legendName(i)+'</b><br><small>'+ (campaign()?.islands?.[i]?.name||'Island '+(i+1))+' · '+n+' landed</small></div>'+(n?button('feature:'+(fishData.length+i),w().favorites.includes(fishData.length+i)?'Remove':'Feature',-1,'mini'):'')+'</div>').join('')+'</details>'
 }
 function feature(id){
  const fav=w().favorites,pos=fav.indexOf(id);
  if(pos>=0)fav.splice(pos,1);else if(fav.length<4)fav.push(id);else return toast('Remove a favorite to free a slot.')
 }
 function guide(){
  const hints=['Pier','All depths','Pier','Pier · Storm','Kelp','Kelp','Kelp','Reef','Reef','Reef','Trench','Shrimp light','Trench','Trench','5 sparks · Bell','Narrows','Narrows','Narrows'];
  const achievements=ribbons.map(([title,hint])=>'<p><b class="gold">'+(w().ribbons?.includes(title)?'◆ ':'◇ ')+title+'</b><br>'+hint+'</p>').join('');
  const latest=plate[w().lastTag];
  return panel('Aquarium · '+(stocked()+catalogueCount()+w().legends.filter(Boolean).length)+'/'+(atlasOffset+plate.length),'<div class="w-tank"><canvas id="w-aquarium" width="300" height="94"></canvas><strong>Chain ×'+w().best+' · Best haul '+w().haulBest+' · '+w().caches+' chests</strong></div><p>Feature up to four favorites from all three collections.</p>'+
   jump('W:folio:'+(latest?.group??0),'Field guide · '+catalogueCount()+'/'+plate.length+(latest?' · '+latest.name:''),13,'wide')+collection()+'<details class="card w-club"><summary>Anglers’ club · '+(w().ribbons?.length||0)+' / '+ribbons.length+' stamps</summary><small>Each new stamp pays 28 gold on landing.</small>'+achievements+'</details><h3>Local fish · '+stocked()+'/18</h3><div class="grid">'+
   fishData.map(([name],i)=>button('feature:'+i,'<span><canvas width="36" height="30" data-wfish="'+i+'"></canvas> '+ (w().counts[i]?name:'???')+'<br><small>'+hints[i]+' · '+w().counts[i]+'</small></span>',-1,(w().favorites.includes(i)?'on ':'')+'w-exhibit',!w().counts[i]&&'Catch this fish before displaying it.')).join('')+'</div>',13)
 }
 function pickLayer(){
  pop('Launch marker','<div class="stack">'+surfaces.map((s,i)=>{
   const open=i===5?S.crossings.includes('fishing'):i<=w().depth;
   return button('from:'+i,s+' · '+(i===5?'Channel':Math.floor(levels[i]/10)+' m'),1,i===w().from?'on':'',!open&&(i===5?'Mark all three channel rocks first.':'Reach this depth first.'))
  }).join('')+'</div><p class="muted">Reach each depth once to open its marker. Mark all three rocks to open the narrows.</p>')
 }
 function weather(){
  pop('Weather log','<p>Relive any weather you’ve seen. Storms draw glass eels up to the pier.</p><div class="stack">'+['',...S.weathers].map(s=>button('sky:'+s,s||'Today · '+S.weather,11,w().weather===s?'on':'')).join('')+'</div>')
 }
 function chooseHero(d){
  const list=S.heroes.filter(h=>!h.away&&!h.retired);
  pop('Watch captain','<p>Assign a free hero, then place them on a pad. They guard neighboring towers against shellback jams. Knights slow enemies longer. Rangers see farther. You can win with towers alone.</p><div class="stack">'+
    (d.crew!==null?button('crew:-1','Release '+heroById(d.crew).name,7,'bad'):'')+
    (list.length?list.map(h=>button('crew:'+h.id,face(h.face,30)+h.name+' · '+h.job+' '+h.lv+' · Captain '+command(h)+'<br><small>'+(skills[h.job]||skills.Apprentice).join(' · ')+'</small>')).join(''):'<p>No other free heroes.</p>')+'</div>')
 }
 function inspect(d,k){
  const p=d.posts[k],stats=p?designs[p.type]:null;
  const who=d.crew===null?null:heroById(d.crew);
  if(p){
   const fee=cost(p);
   pop((p.type===5?who.name:stats[0])+' · Rank '+p.lvl,
    '<p>'+stats[6]+'</p>'+(p.type===5?'<p class="gold">'+order(d).join(' · ')+' Once per wave.</p>':'')+'<p>Damage '+ +strength(d,p,p.type===5&&who).toFixed(1)+' · Range '+reach(d,p,p.type===5&&who)+' · '+d.budget+' brass on hand</p><div class="stack">'+
    branches[p.type].map(([name,desc],i)=>{
     if(perk(p)>=0&&perk(p)!==i)return '';
     return button(i?'branch:'+k:'post:'+k+':-1','<span><b>'+name+' · '+(p.lvl===3?'Max rank':fee+' brass')+'</b><br><small>'+desc+'</small></span>',12,'w-left good',(p.lvl>=3||fee>d.budget)&&(p.lvl>=3?'Tower at maximum rank.':'Need '+(fee-d.budget)+' more brass.'))
    }).join('')+
    button('post:'+k+':-2',p.type===5?'Move captain':'Sell · '+sell(d,p)+' brass',-1,'bad',(d.placed&&p.type===5)&&'Move your captain before starting the defense.')+'</div>');return
  }
  pop('Build · '+d.budget+' brass','<div class="stack">'+designs.map(([name,n,r,,power,i,desc],type)=>{
   let cap=type===5;
   if(cap?(d.crew===null||d.placed||onDuty(d)):!unlocked(type))return '';
   return button('post:'+k+':'+type,'<span><b>'+(cap?who.name:name)+' · '+n+' brass</b><br><small>'+desc+'</small><br><small>'+ +strength(d,{type,lvl:1},cap&&who).toFixed(1)+' damage · '+reach(d,{type,lvl:1},cap&&who)+' range</small></span>',i,'w-left'+(cap?' primary':''),d.budget<n&&'Need '+(n-d.budget)+' more brass.')
  }).join('')+'</div><p class="muted">Damage rises with upgrades. Sell before wave 1 for full price. Once combat begins, towers refund 80%.</p>')
 }
 function forecast(d){
  const w=flood(d),h=highTide(d),forecast=d.wave<w?'Swim lane opens on wave '+w:h?'High tide · Swim lane':'Low tide · Sand lane';
  return forecast+(d.endless?' · Lanes alternate every 3 waves from wave '+w:'')
 }
 function watchNote(d,h){
  if(!d.placed&&h&&!onDuty(d))return 'Tap + to place '+h.name;
  if(d.mode==='paused')return 'Paused · Towers can be adjusted';
  if(bossWave(d))return monster(d)?'Leviathan · Roars break slows':'Hermit · Save the gate for the boss';
  if(!d.placed)return d.zone?traits[d.zone.trait]:'Tap + to build · '+forecast(d).split(' · ')[0];
  return d.wave===1?'Gate turns enemies back for 3s':hints[focus(d)]
 }
 function instructions(d){
  pop('Tide chart',button('pads','Open pad list',10,'wide')+
   '<p>'+forecast(d)+'. Follow the arrows. The dashed line marks the other route.</p>'+
   (d.notesEarned?'<p class="gold">This watch · '+d.notesEarned+' research notes'+(d.commandEarned?' · '+d.commandEarned+' command XP':'')+'</p>':'')+
   (d.zone?'<p class="gold">'+d.zone.name+' · '+traits[d.zone.trait]+'</p>':'')+
   (d.crew===null?'':'<p class="gold">'+order(d).join(' · ')+' Once per wave.</p>')+
   '<p>Tap a + to build. Tap a tower to choose one of two upgrades. Use the gate once per wave to reverse the pack and expose it for 3s.</p>'+
   '<div class="card"><b>Counter guide</b><p>Yellow swarms dodge ballistas. Net the pack, then hit with Geyser cannons for double damage.</p><p>Intact armor cuts darts and bolts and reduces beacon beams to 35% damage. Shells jam a nearby gun halfway. Crack armor with cannons for 4s to restore beam damage and boost forked bolts.</p><p>Ghosts slip past bolts and darts. Expose them with nets or beacons. Nets and cannons hit diggers underground.</p><p>Green healers mend allies. Poison or scorch their patients. Bosses cost two lives. A leviathan’s roar removes slows and repairs shells nearby.</p></div>'+
   (d.endless?'<p>Each wave earns 4 gold. Every fifth brings a leviathan and 25 gold. Record · '+w().survival[d.map]+' waves.</p>':'')+
   '<div class="stack">'+(d.placed?button('preview',d.preview?'Hide alternate lane':'Mark alternate lane',1):'')+button('quit','End attempt',-1,'bad')+'</div>')
 }
 function watch(){
  const d=w().watch;
  if(typeof Hearth!=='undefined'&&Hearth.invitation())return panel('First watch',
   '<div class="first-watch">'+ico(10,66)+'</div><div class="welcome">'+face(12,48)+
   '<p>“See those three lights? Those are homes. Tap an empty plot by the bend and build a tower. I’ll lend you the brass.”</p></div>'+
   button('map:0','Defend '+maps[0][0],10,'wide primary'),10);
  // Gold marks the first map you have not held yet, or the last one if all are won.
  const newest=maps.findIndex((_,m)=>available(m)&&!w().medals[m]);
  if(!d)return panel('Harbor watch',(w().verdict?'<div class="card gold">'+w().verdict+'</div>':'')+
   (S.flags.auction&&w().verdict?.includes('Night auction open')?jump('T:auction','Visit the night auction',23,'wide good'):'')+
   '<p>Build towers and turn back the pack with the tide gate. Choose a new specialty on the first upgrade. Any captain can use one skill per wave.</p>'+
   (captain()?'<p class="gold">Retired captain · +20 starting brass</p>':'')+
   (island()?'<p class="gold">'+island().name+' · '+traits[island().trait]+' Clear any regular or expert watch for island credit.</p>':'')+
   (tide().length?'<p>Active bells · '+forecast({wave:1,tides:tide()})+(tide().includes('sky')?' · Storm ghosts':'')+(tide().includes('deep')?' · Leviathan':'')+'</p>':'')+
   maps.map(([title,,,,waves],m)=>{
    const fee=warChest(m,false);
    let locked=!available(m);
    const goal=locked?(!tower()?'Build the watchtower':m===3?'Return the brass bell':'Clear '+maps[m-1][0]):['Save all three to open the night auction. Unlock Beacon.','Protect both banks to earn the Ballista.','Hold the ferry against the leviathan.','Guard three anchor teams to reach Hillpost.'][m];
    return '<div class="card"><div class="row"><h3 class="grow">'+title+'</h3><span class="gold">'+(w().medals[m]?'★'.repeat(w().medals[m]):'')+'</span></div><p>'+goal+'</p><small class="muted">'+waves+' waves · '+fee+' brass'+(w().expert[m]?' · Expert '+w().expert[m]+'/3':'')+'</small><div class="row">'+button('map:'+m,'Plan defense',10,(m===newest?'primary ':'')+'grow',locked&&goal)+(w().medals[m]?button('map:'+m+':1','Expert · '+(fee-30)):'')+'</div>'+(w().medals[m]?button('map:'+m+':2','Endless · Best '+w().survival[m]+' waves',-1,'wide mini w-endless'):'')+'</div>'
   }).join('')+(tower()?'':jump('build','Build a watchtower',12,'wide')),10);
  let ready=d.mode==='ready',run=d.mode==='active',h=d.crew!==null&&heroById(d.crew);
  return '<section class="panel w-game w-defense">'+head(maps[d.map][0]+(d.hard?' · Expert':d.endless?' · ∞':''),10)+'<div class="w-main"><div class="w-graph w-coast">'+
   '<canvas id="w-chart" width="300" height="322"></canvas>'+
   pads[d.map].map((k,i)=>{let c=cell(k),name=d.posts[k]?designs[d.posts[k].type][0]:'Build';return '<button class="w-pad" data-do="W:pad:'+k+'" style="left:'+c.x/3+'%;top:'+c.y/3.22+'%" aria-label="'+name+' on pad '+(i+1)+'"></button>'}).join('')+'</div>'+
   '<div class="w-controls"><div class="w-data"><span>Wave '+d.wave+'/'+(d.endless?'∞':length(d))+'</span><span class="gold" id="w-cash"></span><span id="w-hp"></span><span>'+ (highTide(d)?'High tide':'Low tide')+'</span></div>'+
   '<div class="w-note">'+watchNote(d,h)+'</div>'+
   '<div class="row">'+button('rules','Chart',-1,'mini')+
   (!d.placed?button('staff',h?h.name:'Crew',7,'mini'):button('speed',d.speed+'×',-1,'mini'))+
   (!ready?button('gate',d.spent?'Used':'Gate',-1,'mini good',(d.spent||!run)&&(d.spent?'Gate used this wave. Wait for the next.':'Resume the wave first.')):'')+
   (!ready&&h?button('skill',d.skill?'Used':order(d)[0],-1,'mini w-skill',(d.skill||!run)&&(d.skill?'Skill used this wave. Wait for the next.':'Resume the wave first.')):'')+
   button('wave',ready?'Start wave':run?'Pause':'Resume',-1,'primary grow mini',(ready&&(!Object.keys(d.posts).length||!!h&&!onDuty(d)))&&(!Object.keys(d.posts).length?'Tap a pad and build a tower first.':'Place your captain on a pad or remove them from the crew.'))+'</div></div></div></section>'
 }
 function view(){
  if(page.startsWith('W:folio:'))return folio(Number(page.split(':')[2]));
  if(page==='W:tackle')return tackle();
  if(page==='W:guide')return guide();
  if(page==='W:academy')return academy();
  if(page==='W:defense')return watch();
  return fishing()
 }
 let aquariumTime=0,dockSnapshot,heldEdge=0;
 function aquarium(canvas){
  pen=PaperArt.pen(canvas);garden(180,aquariumTime);
  let all=w().counts.flatMap((n,i)=>n?[i]:[]);
  w().legends.forEach((n,i)=>{if(n)all.push(fishData.length+i)});
  if(w().favorites.length)all=w().favorites;
  if(!all.length)all=[2,1,0,4,1,0,0];
  all.forEach((id,i)=>{
   let dir=i%2?-1:1;
   const x=(165+aquariumTime*(13+3*(i%5))+i*129)%356-28;
   const px=dir===1?x:300-x,py=13+(i*17)%51+4*Math.sin(aquariumTime+i);
   if(id>=atlasOffset)specimen(id-atlasOffset,px,py,2,dir===1);
   else if(id>=fishData.length)trophy(id-fishData.length,px,py,2,dir===1?0:PI);
   else fishSprite(id,px,py,id===14?3:2,dir===1,aquariumTime)
  })
 }
 function redraw(){
  const f=$('#w-lure'),c=w().cast,watch=$('#w-chart'),d=w().watch;
  if(f&&c){
   const surface=$('.w-surface canvas');
   if(surface){pen=PaperArt.pen(surface);pierScene(c)}
   pen=PaperArt.pen(f);sea(c);
   $('#w-line').textContent='Line '+Math.ceil(c.line);
   $('#w-depth').textContent=Math.floor((c.stage?c.stage*330+1320:0)/10+c.y/10)+' m';
   const diveBtn=$('.w-dive');
   if(diveBtn){diveBtn.classList.toggle('good',diveReady(c));if(c.paused){diveBtn.dataset.reason='Resume the cast before diving.';diveBtn.setAttribute('aria-disabled','true')}
    else{delete diveBtn.dataset.reason;diveBtn.removeAttribute('aria-disabled')}}
   $('#w-line').classList.toggle('w-danger',c.line<90);
   $('#w-n').textContent=c.stage?'Safe '+(c.safe.n+c.safe.r)+' · +'+(c.n+c.r-c.safe.n-c.safe.r)+(c.special?'★':''):'Catch '+(c.n+c.r);
   $('#w-bar').style.background=c.line<90?'#ff715c':'#ffdb71';
   $('#w-bar').style.width=clamp(c.line/(c.initial||c.spool)*100,0,100)+'%'
  }
  if(watch&&d){
   pen=PaperArt.pen(watch);chart(d);
   $('#w-cash').textContent=d.budget+' brass';
   $('#w-hp').textContent=d.hp+'/3 safe'
  }
  const a=$('#w-aquarium');if(a)aquarium(a)
 }
 const dockKey=()=>[S.fish,S.rare,storm(),S.flags.bell,night()].join();
 function mounted(){
  dockSnapshot=dockKey();
  redraw();
  for(const el of document.querySelectorAll('canvas[data-specimen]')){
   pen=PaperArt.pen(el);specimen(+el.dataset.specimen,28,27,3)
  }
  for(const el of document.querySelectorAll('canvas[data-wfish]')){
   pen=PaperArt.pen(el);let id=Number(el.dataset.wfish);if(w().counts[id])fishSprite(id,18,15);else text('?',18,20)
  }
  for(const el of document.querySelectorAll('canvas[data-legend]')){
   pen=PaperArt.pen(el);const i=+el.dataset.legend;
   if(w().legends[i])trophy(i,20,18,2);else text('?',20,23)
  }
  heldEdge=0;
  const el=$('#w-lure'),c=w().cast;
  if(!el||!c)return;
  let from=null;
  function point(e){
   const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*300,y=(e.clientY-r.top)/r.height*322;
   // Lift is in screen pixels, since it has to clear a fingertip on any phone.
   const lift=e.pointerType==='touch'?liftFor(Math.hypot(e.clientX-from.x,e.clientY-from.y))/r.height*322:0;
   if(!c.paused){heldEdge=y>288?1:y<34?-1:0;steer(c,x,c.top+aim(y,lift))}
  }
  el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);from={x:e.clientX,y:e.clientY};point(e)};
  el.onpointerup=el.onpointercancel=el.onlostpointercapture=()=>{heldEdge=0};
  el.onpointermove=e=>{if(el.hasPointerCapture(e.pointerId))point(e)};
  el.onkeydown=e=>{
   let dx=+(e.key==='ArrowRight')-+(e.key==='ArrowLeft'),dy=+(e.key==='ArrowDown')-+(e.key==='ArrowUp');
   if(!c.paused&&(dx||dy)){e.preventDefault();steer(c,c.X+dx*28,c.Y+dy*28)}
  }
 }
 function tick(dt){
  if(modal.open||!page.startsWith('W:'))return;
  let d=w().watch;
  if((page==='W:pier'&&!w().cast||page.startsWith('W:folio:'))&&dockSnapshot!==dockKey()){render();return}
  if(page==='W:pier'&&w().cast&&!w().cast.paused){
   const c=w().cast;
   if(heldEdge&&c.max>322)steer(c,c.X,c.top+(heldEdge>0?322:10));
   swim(c,dt);save()
  }
  else if(page==='W:defense'&&d&&d.mode==='active'){march(d,dt*d.speed);save()}
  else if($('#w-aquarium'))aquariumTime+=dt;else return;
  redraw()
 }
 function act(cmd){
  const [,key,v,u]=cmd.split(':'),n=Number(v),d=w().watch;
  switch(key){
   case 'cast':cast();return;
   case 'depart':if(!w().cast){w().from=n;go('W:pier')}return;
   case 'track':w().target=w().target===n?-1:n;break;
   case 'dive':offer(w().cast);return;
   case 'deeper':dive(w().cast);break;
   case 'kit':outfit();return;
   case 'equip':equip(n,u);return;
   case 'feature':feature(n);break;
   case 'land':land();return;
   case 'pause':if(w().cast){w().cast.paused=!w().cast.paused;w().cast.warning=false}break;
   case 'tips':pop('Hook and line','<p>Tap or drag toward fish and keep them in the ring. A yellow sparkfin sends a wave of light through the school. Mint rings mark wildlife for your field guide. Tag these fish just like a normal catch, then reel in to record their weight. Tags earn XP and add no market stock.</p><p>The line pays out as you move and drifts a little while you wait. Hold over treasure chests to collect pearls. Hold near the bottom to descend, or the top to rise. Ordinary casts reel in automatically at zero line.</p><p>At 150 m, tap Trench to seal your whole haul and enter the Undertow. Swim with the green arrows to save line. Push deeper for more treasure or reel in at any time. Below 90 line, a warning sounds and the bar turns red. The line keeps running. Reel in before zero to keep your extra catches.</p><p>Hide in a side current beside the kelp to save line. Torch shrimp light up hidden moon veils for eight seconds.</p><p>'+ping()[1]+'</p>'+b('close','Back to the cast',9,'wide primary'));return;
   case 'launch':pickLayer();return;
   case 'weather':weather();return;
   case 'sky':w().weather=v;break;
   case 'from':w().from=n;break;
   case 'sell':{
    const q=n||S.fish;if(!q||S.fish<q)return;
    S.fish-=q;S.gold+=q*2;sound('coin');toast(q+' sold · +'+num(q*2)+' gold');break
   }
   case 'buy':{
    const lv=w().up[n],price=tools[n][1]*(lv+1);
    if(lv>=tools[n][2]||S.gold<price||n===3&&(!pier()||!S.flags.bell))return;
    w().up[n]++;S.gold-=price;sound('win');break
   }
   case 'research':research(n);break;
   case 'map':patrol(n,u==='1',u==='2');return;
   case 'branch':post(n,-1,1);return;
   case 'skill':skill(d);break;
   case 'staff':chooseHero(d);return;
   case 'crew':assign(n);return;
   case 'pad':inspect(d,n);return;
   case 'post':post(n,+u);return;
   case 'speed':d.speed=d.speed===1?2:1;break;
   case 'rules':instructions(d);return;
   case 'pads':{
    const cells=pads[d.map].slice().sort((a,b)=>a-b);
    pop('Pads from top left','<div class="stack">'+cells.map(k=>{
     const p=d.posts[k],label=p?designs[p.type][0]+' · '+p.lvl:'Build';
     return button('pad:'+k,'Row '+(1+Math.floor(k/6))+' · Column '+(k%6+1)+' · '+label,p?designs[p.type][5]:12)
    }).join('')+'</div>');
    return
   }
   case 'preview':d.preview=!d.preview;break;
   case 'quit':pop('Leave the watch?','<p>Your crew returns home. You’ll lose the progress on this attempt.</p>'+button('end','Leave defense',-1,'bad wide'));return;
   case 'end':end(d,'Left');return;
   case 'wave':if(d.mode==='ready'){wave(d);return}d.mode=d.mode==='active'?'paused':'active';break;
   case 'gate':if(!d.spent&&d.mode==='active'){d.gate=3;d.spent=true;sound('win')}break;
  }
  closePop();render()
 }
 const pendings=()=>[w().cast&&'W:pier',w().watch&&'W:defense'].filter(Boolean);
 const pending=()=>pendings()[0]||'';
 // New or ready things, by room. See places.js for how marks clear.
 function ready(){
  const s=w();
  return {
   'W:tackle':tools.map((_,i)=>i).filter(i=>s.up[i]<tools[i][2]&&S.gold>=tools[i][1]*(s.up[i]+1)&&!(i===3&&(!pier()||!S.flags.bell))).map(i=>'$u'+i+'x'+s.up[i]),
   'W:defense':maps.map((_,m)=>m).filter(m=>available(m)&&!s.medals[m]).map(m=>'m'+m),
   'W:academy':s.research.some((r,i)=>r<5&&s.notes>=studyPrice(i))?['notes']:[]
  }
 }
 return {ready,init,migrate,validate,view,mounted,act,tick,pending,pendings,liftFor,aim,channelHint,sounderPrice:tools[3][1]}
})();
