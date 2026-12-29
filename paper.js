// Paper puppets in place of the pixel actors. Presentation only: rules, saves
// and timing stay in the game's own files. Does nothing at load time, and falls
// back to the pixel art for any foe family or sheet it does not have.
const Paper=(()=>{
 const live=typeof window!=='undefined'&&typeof Image!=='undefined'&&typeof WeakMap!=='undefined';
 // The single-file build carries every picture inside it. The installed game keeps them as files.
 const file=k=>globalThis.PaperFiles?.[k]||'paper/'+k+'.webp';
 const jobs={Apprentice:'pip',Knight:'nell',Ranger:'tansy',Medic:'medic',Mage:'mage',Cook:'cook',Founder:'founder'};
 // The Old Pass animals fight as a slime, a gull and a crab but wear their own paper.
 const pass={pika:'pika',snowOwl:'snowowl',hog:'hog'};
 const native={0:'pip',1:'nell',2:'tansy'};
 // The three named heroes keep their own skin and hair in any job.
 const own=[['#f3c3ae','#7f3f28'],['#f3c3ae','#f3bb35'],['#f3c3ae','#ec6530']];
 const skins=['#f3c3ae','#dc9b76','#93573a','#fbdcc6'],hairs=['#b5422a','#e3a83c','#5d4687','#5b3423','#33303f','#e08e66'];
 // The colour each masked region was painted in, so a tint can keep its folds.
 const base={pip:['#f3c3ae','#85442c','#dfe2e8','#b98455','#c63b3d'],nell:['#f3c3ae','#f3bb35','#c3c6cc','','#c2393b'],tansy:['#f3c3ae','#e6602b','#8a432c','','#4a8246'],
  medic:['#f3c3ae','#ea6b3e','#8a432c','','#f4f1f0'],mage:['#b0724a','#6b3524','#f5c23a','','#ee8290'],cook:['#f3c3ae','#8a4430','#e8623f','',''],
  slime:['#5cc3bd'],crab:['#c93a31','#ea8f8e'],gull:['#848992','#f1ece6'],ram:['#f08a35','#b8483b']};
 const family={slime:'slime',crab:'crab',wing:'gull',ram:'ram'};
 const flat=['snake','ray','beetle','giant','shade','hare','owl','moth','helm','spider','sun','dragon'];for(const k of flat)family[k]=k;flat.push(...Object.values(pass));
 // The big bosses are their own figures, known by name: the rules give them a stand-in family.
 const bosses={'Briar Drake':'briar','Sunken King':'king','Sky Dragon':'skydragon','Siren Queen':'siren'};
 const isles=['#ffee66','#ff9d63','#8cf475','#fb5e4b','#6cd2ff','#a187ff'];
 const mix=(a,b,n)=>'#'+rgb(a).map((v,i)=>Math.round(v+(rgb(b)[i]-v)*n).toString(16).padStart(2,'0')).join('');
 // Paper size round each figure, from its own frames: half width, height above the ground, depth below it.
 const room=k=>{const f=PaperData[k].f;return PaperData[k].room??=[Math.max(...f.map(v=>Math.max(-v[4],v[4]+v[2])))/40+1,Math.max(...f.map(v=>-v[5]))/40+1,Math.max(...f.map(v=>v[5]+v[3]))/40+.6]};
 // Colours the game gives a foe by route when it has none of its own.
 const slimes=['','#ffc365','#92ee58','#74dfff','#ffa7bc','#de98ff'],crabs=['','#cc5193','#a581f4','#4a6da0','#d4589b','#f34453'];
 const once={wind:26,attack:15,brace:20,spell:14,hurt:20,down:14,bow:20};   // frames a second
 const sheets={},tints=new Map(),clock=new WeakMap();
 const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
 const light=(r,g,b)=>.3*r+.59*g+.11*b;
 const now=()=>performance.now()/1000;
 function sheet(k){
  if(sheets[k])return sheets[k];
  const s=sheets[k]={k,ok:false,bad:false},n=PaperData[k].m?2:1;let left=n;
  const load=(key,path)=>{const i=s[key]=new Image();i.onload=()=>{if(!--left)s.ok=true};i.onerror=()=>{s.bad=true};
   // Through a blob, so a sandboxed page may still read the pixels it recolours.
   fetch(path).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{i.src=URL.createObjectURL(b)}).catch(()=>{i.src=path})};
  load('img',file(k));if(n===2)load('mask',file(k+'_m'));
  return s
 }
 // want: up to five colours in the order skin/main, hair/second, weapon, shield, cape.
 function tinted(k,want){
  const s=sheet(k);if(!s.ok)return null;base[k]??=PaperData[k].b;
  if(!s.mask||s.locked||!want.some(Boolean))return s.img;
  const id=k+want.join();
  if(tints.has(id)){const c=tints.get(id);tints.delete(id);tints.set(id,c);return c}
  const w=s.img.naturalWidth,h=s.img.naturalHeight,make=img=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(img,0,0);return [c,g,g.getImageData(0,0,w,h)]};
  let c,g,pic,m,code;
  try{[c,g,pic]=make(s.img);[m,,code]=make(s.mask)}catch{s.locked=true;return s.img}
  const a=pic.data,b=code.data;m.width=0;
  const gain=want.map((q,i)=>{if(!q||!base[k][i])return null;const o=light(...rgb(base[k][i]));return rgb(q).map(v=>v/o)});
  for(let i=0;i<a.length;i+=4){
   const r=b[i],v=b[i+1],u=b[i+2];if(r+v+u<40||!a[i+3])continue;
   const cape=Math.min(r,v),shield=Math.min(r,u),amount=[r-cape-shield,v-cape,u-shield,shield,cape];
   let R=0,G=0,B=0,sum=0;
   for(let n=0;n<5;n++){const q=amount[n]/255;if(q<=0||!gain[n])continue;sum+=q;R+=q*gain[n][0];G+=q*gain[n][1];B+=q*gain[n][2]}
   if(!sum)continue;const rest=Math.max(0,1-sum),y=light(a[i],a[i+1],a[i+2]);
   a[i]=a[i]*rest+R*y;a[i+1]=a[i+1]*rest+G*y;a[i+2]=a[i+2]*rest+B*y
  }
  g.putImageData(pic,0,0);tints.set(id,c);
  while(tints.size>10){const [old,e]=tints.entries().next().value;e.width=e.height=0;tints.delete(old)}
  return c
 }
 const jobOf=h=>jobs[h.job]||'pip';
 function dress(h){
  const k=jobOf(h),gear=[h.weaponColor,h.shieldColor,h.coat];
  if(k==='founder')return [];
  if(native[h.id]===k)return ['','',...gear];
  const [skin,hair]=own[h.id]||[skins[h.id%4],hairs[h.id%6]];
  return [skin,hair,...gear]
 }
 // Loops follow the caller's clock. One-shot poses start when the pose changes
 // on that surface and hold their last frame.
 function pick(k,key,pose,t,phase=0){
  const A=PaperData[k].a,name=A[pose]?pose:pose==='bow'||pose==='spell'?'attack':'idle',[at,n]=A[name];
  let s=clock.get(key);
  if(!s||s.k!==k)clock.set(key,s={k,name,from:-1e9});       // a pose already held when the scene opens
  else if(s.name!==name){s.name=name;s.from=now()}
  if(name==='bow'||name==='spell')return at+Math.min(n-1,phase<1?Math.floor(phase*(n-2)):n-2+Math.min(1,Math.floor((now()-s.from)*4)));
  if(once[name])return at+Math.min(n-1,Math.floor((now()-s.from)*once[name]));
  const f=Math.floor(t*(name==='walk'?12:8));return at+(f%n+n)%n
 }
 function put(g,k,img,i,x,y,u,dir=1){
  const [sx,sy,w,h,ox,oy]=PaperData[k].f[i],s=u/40;
  g.save();g.translate(x,y);g.scale(dir*s,s);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(img,sx,sy,w,h,ox,oy,w,h);g.restore()
 }
 // Town, quay and campfire: size is the side of the old 32-pixel square.
 function stamp(g,key,h,t,pose,x,y,size,dir=1,edge=0){
  if(!live)return false;
  const k=jobOf(h),s=sheet(k);
  if(s.bad)return false;if(!s.ok)return true;
  const img=tinted(k,dress(h));g.shadowColor='#2a1410';g.shadowBlur=edge;put(g,k,img,pick(k,key,pose==='rest'?'':pose,t+(h.id||0)*.37),x,y,size*.176,dir);g.shadowBlur=0;return true
 }
 // Battle: the old element stays as the measured box, so lunges, numbers and
 // health bars keep their places. The puppet is drawn on a larger sheet above it.
 function mount(node,a,unit,info){
  if(!live)return false;
  const hero=!!a.h,k=hero?jobOf(a.h):info.bell?'bell':bosses[unit.name]||pass[unit.shape]||family[unit.key];
  if(!k||sheet(k).bad)return false;
  const old=node.querySelector(hero?'.j-hero':'svg');if(!old)return false;
  old.style.visibility='hidden';node.classList.add('p-on');
  const c=document.createElement('canvas');c.className='p-doll';c.setAttribute('aria-hidden','true');
  node.append(c);
  let want=[];
  if(hero)want=dress(a.h);
  else if(k==='skydragon')want=info.night?['#a24fd0']:[];
  else if(!info.bell&&bosses[unit.name]!==k){
   const own=unit.hue||isles[info.isle];
   want=own?[own,k==='slime'?'':unit.shade]:[(k==='slime'?slimes:k==='crab'?crabs:[])[info.r]||''];
   if(k==='gull'&&own)want=[unit.shade||own,own];
   // Faces and bellies stay pale, with a breath of the foe's colour in them.
   if(flat.includes(k)){let c=own||'#ff7048';const dim=light(...rgb(c));if(dim<72)c=mix(c,'#9fa8e8',(72-dim)/110);want=[c,mix(c,'#fff3dc',.82)]}
  }
  a.paper={k,g:c.getContext('2d'),c,want,node,seed:info.i||0,old,
   cut:flat.includes(k)||bosses[unit.name]===k,scale:info.bell?.047:info.elite?.046:k==='slime'?.042:.036};
  fit(a);
  paint(a,0,hero?(a.hp?(unit.guard?'brace':''):'down'):'');return true
 }
 // Size against the settled layout. Entrance and recoil transforms must never
 // change where the puppet stands relative to its button or health meter.
 function fit(a){
  const p=a.paper,{node,old,k,cut,c}=p,scene=node.closest('.a-scene');
  const q=Math.min(3,window.devicePixelRatio||1),width=node.offsetWidth;
  const u=a.hero?old.offsetWidth*.2:Math.min(scene.clientWidth,scene.clientHeight*1.7)*p.scale;
  const [side,high,low]=room(k);
  const w=u*(cut?side*2:k==='bell'?13.4:k==='nell'?11.6:9.4),foot=u*(cut?low:.55),h=cut?u*(high+low):u*(k==='bell'?11.2:k==='nell'?11:8.4);
  const idles=PaperData[k].f.slice(0,PaperData[k].a.idle[1]),reach=Math.max(...idles.map(v=>v[4]+v[2]))/40*u;
  const center=node.offsetLeft+node.parentElement.offsetLeft+width/2;
  const over=a.hero?0:Math.max(0,Math.min(width*.45,center+reach+3-scene.clientWidth));
  node.style.setProperty('--paper-shift',-over+'px');
  c.style.cssText='width:'+w+'px;height:'+h+'px;left:'+(width/2-w/2-over)+'px;bottom:'+(-foot+(a.hero?-1:0))+'px';
  if(p.u===u&&p.q===q)return;
  c.width=Math.round(w*q);c.height=Math.round(h*q);
  Object.assign(p,{q,u,x:w/2,y:h-foot,last:''})
 }
 function paint(a,t,pose,phase=0){
  const p=a.paper,img=tinted(p.k,p.want);if(!img)return;
  const f=pick(p.k,p.g,pose,t+p.seed*.41,phase),hot=!a.hero&&p.node.classList.contains('j-charge')&&pose!=='down';
  const id=f+(hot?':'+Math.floor(t*12):'');if(id===p.last)return;p.last=id;
  const g=p.g;g.setTransform(p.q,0,0,p.q,0,0);g.clearRect(0,0,p.c.width,p.c.height);
  if(hot){
   // Pounce warning: a pulsing edge that hugs the paper and leaves it readable.
   g.save();g.shadowColor='#ff3d17';g.shadowBlur=p.u*p.q*(.62+.22*Math.sin(t*9));put(g,p.k,img,f,p.x,p.y,p.u);put(g,p.k,img,f,p.x,p.y,p.u);
   g.shadowColor='#fff0a0';g.shadowBlur=p.u*p.q*.16;put(g,p.k,img,f,p.x,p.y,p.u);g.restore()
  }
  put(g,p.k,img,f,p.x,p.y,p.u)
 }
 // A foe about to pounce rocks between its two wind-up poses.
 const idle=(a,t)=>paint(a,t,a.hero?(!a.hp?'down':a.guard?'brace':a.hp<a.max*.22?'tired':''):a.paper.node.classList.contains('j-charge')?'wind':'');
 // Backdrops: file, far edge of the floor in the picture (0-1), which side to favour (%).
 const stages={region:[,['bg_pass',.65],['bg_briar',.74],['bg_keep',.63],['bg_peak',.68],['bg_reef',.7]],
  land:[['land0',.61,53],['land1',.64],['land2',.65],['land3',.57,82],['land4',.62],['land5',.62],['land6',.59,40],['land7',.67],['land8',.64,45]],
  atlas:[['atlas0',.61,34],['atlas1',.65,52],['atlas2',.68],['atlas3',.63,40],['atlas4',.68,42],['atlas5',.6,48],['atlas6',.6],['atlas7',.66,42],['atlas8',.64,62],['atlas9',.67],['atlas10',.66],['atlas11',.61,14]]};
 // Hands a scene canvas its paper picture. False means: draw the old art.
 function scene(el,kind,n,rank=0){
  const s=live&&stages[kind][n];if(!s)return false;
  const shade=['','#142c648c','#3f0a6399','#0a0b48bb'][rank];
  el.classList.add('p-scene');el.style.setProperty('--deep',Math.max(100,Math.round(73/s[1]))+'%');el.style.setProperty('--side',(s[2]||50)+'%');
  el.style.backgroundImage=(shade?'linear-gradient('+shade+',#11294a13),':'')+'url('+file(s[0])+')';return true
 }
 const preload=()=>{if(live)['pip','slime','founder','nell','crab','gull','tansy','bell','ram'].forEach(sheet)};
 return {file,pace:1,live,stamp,mount,fit,paint,idle,scene,preload,sheet,get ready(){return Object.values(sheets).every(s=>s.ok||s.bad)}}
})();
Paper.preload();
