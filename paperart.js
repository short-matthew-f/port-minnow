// Cut-paper pictures for the farm, fishing, defense and the small scenes.
// Presentation only, like paper.js: every call hands back false (or the old
// drawing runs) when the pictures are missing or the game is under test.
const PaperArt=(()=>{
 const live=Paper.live,imgs={},tints=new Map(),PI2=Math.PI*2;
 let waiting=new Set();
 function img(k){
  if(imgs[k])return imgs[k];
  const s=imgs[k]={ok:false,bad:false},i=s.img=new Image(),path=Paper.file(k);
  const done=()=>{const list=[...waiting];waiting.clear();for(const f of list)f()};
  i.onload=()=>{s.ok=true;done()};i.onerror=()=>{s.bad=true;done()};
  // Through a blob, so a sandboxed page may still read the pixels it recolours.
  fetch(path).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{i.src=URL.createObjectURL(b)}).catch(()=>{i.src=path});
  return s
 }
 // Ready to draw? If not yet, "again" runs once the picture has arrived.
 function ready(again){const s=img('props');if(!s.ok&&!s.bad&&again)waiting.add(again);return s.ok}
 const usable=()=>live&&!img('props').bad;
 const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
 const probe=live?document.createElement('canvas').getContext('2d'):null;
 const hex=c=>{if(/^#[0-9a-f]{6}$/i.test(c))return c;probe.fillStyle='#ffffff';probe.fillStyle=c;return probe.fillStyle};
 // Recolours one prop: its teal or red parts take "main", its cream parts lean to "second".
 function tint(name,main,second){
  const id=name+main+second;if(tints.has(id))return tints.get(id);
  const [x,y,w,h]=ArtData[name],c=document.createElement('canvas');c.width=w;c.height=h;
  const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(img('props').img,x,y,w,h,0,0,w,h);
  try{
   const pic=g.getImageData(0,0,w,h),a=pic.data,m=rgb(hex(main)),q=second?rgb(hex(second)):null;
   for(let i=0;i<a.length;i+=4){
    if(!a[i+3])continue;const R=a[i],G=a[i+1],B=a[i+2],l=.3*R+.59*G+.11*B;
    const cool=Math.min(G,B)-R,warm=R-Math.max(G,B),k=name==='cancrab'?Math.min(1,Math.max(0,(warm-20)/40)):Math.min(1,Math.max(0,(cool-14)/30));
    if(k>0){const u=l/(name==='cancrab'?128:138);a[i]=R*(1-k)+Math.min(255,m[0]*u)*k;a[i+1]=G*(1-k)+Math.min(255,m[1]*u)*k;a[i+2]=B*(1-k)+Math.min(255,m[2]*u)*k}
    else if(q&&R>150&&R>=G&&G>=B&&R-B<90){const u=l/222,n=.62;a[i]=R*(1-n)+Math.min(255,q[0]*u)*n;a[i+1]=G*(1-n)+Math.min(255,q[1]*u)*n;a[i+2]=B*(1-n)+Math.min(255,q[2]*u)*n}
   }
   g.putImageData(pic,0,0)
  }catch{}
  tints.set(id,c);while(tints.size>70)tints.delete(tints.keys().next().value);
  return c
 }
 // A prop standing on (x, y): h is its height. Options: flip, alpha, main, second, mid (centre on y), tilt.
 function prop(g,name,x,y,h,o={}){
  if(!usable()||!ArtData[name])return false;if(!ready())return true;
  const [sx,sy,sw,sh]=ArtData[name],w=o.w||h*sw/sh;if(o.w&&!h)h=o.w*sh/sw;
  g.save();g.translate(x,y);if(o.flip)g.scale(-1,1);if(o.tilt)g.rotate(o.tilt);if(o.alpha!=null)g.globalAlpha*=o.alpha;
  g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';const top=o.mid?-h/2:-h;
  if(o.main){const c=tint(name,o.main,o.second||'');g.drawImage(c,-w/2,top,w,h)}else g.drawImage(img('props').img,sx,sy,sw,sh,-w/2,top,w,h);
  g.restore();return true
 }
 // Gives a small pixel canvas a sharp surface while callers keep their old coordinates.
 function pen(el){
  const g=el.getContext('2d');if(!usable())return g;
  if(!el.paperK){
   el.paperW=el.width;el.paperH=el.height;const k=el.paperK=el.width>=200?Math.min(3,Math.max(2,Math.round(420*(window.devicePixelRatio||1)/el.width))):Math.min(3,window.devicePixelRatio||1)*1.2;
   if(el.width<100){el.style.width=el.width+'px';el.style.height=el.height+'px'}
   el.width=Math.round(el.paperW*k);el.height=Math.round(el.paperH*k)
  }
  g.setTransform(el.paperK,0,0,el.paperK,0,0);if(el.paperW<100)g.clearRect(0,0,el.paperW,el.paperH);return g
 }
 // Everything the fishing and defense screens used to stamp from letter grids.
 const grow={palm:2.1,ship:2,crown:1.5,chest:1.5,whale:1.12,cancrab:1.55,hermit:1.75,jelly:1.7};
 function sea(g,name,x,y,w,h,p,flip){
  if(!usable()||!name)return false;if(name==='-')return true;
  if(name==='pearl'){dot(g,x,y,4.4,p[1]);dot(g,x-.6,y-.8,3,p[2]);return true}
  if(!ArtData[name])return false;if(!ready())return true;
  if(name[0]==='t')return prop(g,name,x,y+19,40);
  const fish=/^f\d/.test(name)||name==='whale',[, ,aw,ah]=ArtData[name],k=grow[name]||1.28;
  const s=Math.min(w*k/aw,h*k*(fish?1.25:1)/ah),o={mid:1,flip};
  if(fish){o.main=p[1];o.second=p[3]}else if(name==='cancrab'||name==='hermit'){if(name==='cancrab')o.main=p[1];else if(p[4]==='#ffec56')o.tilt=0}
  if(fish&&!o.flat){g.save();g.globalAlpha=.28;g.fillStyle='#06122c';g.beginPath();g.ellipse(x+1,y+ah*s*.12+2,aw*s*.4,ah*s*.36,0,0,PI2);g.fill();g.restore()}
  return prop(g,name,x,y,ah*s,o)
 }
 const dot=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,PI2);g.fill()};
 const seeded=k=>()=>((k=(Math.imul(k,1664525)+1013904223)>>>0)/4294967296);
 // One sheet of paper with its shadow line, along a list of points.
 function sheet(g,pts,c,edge='#04122a59',dy=3){
  const path=o=>{g.beginPath();g.moveTo(pts[0][0],pts[0][1]+o);for(let i=1;i<pts.length-1;i++)g.quadraticCurveTo(pts[i][0],pts[i][1]+o,(pts[i][0]+pts[i+1][0])/2,(pts[i][1]+pts[i+1][1])/2+o);g.lineTo(pts.at(-1)[0],pts.at(-1)[1]+o);g.closePath()};
  path(dy);g.fillStyle=edge;g.fill();path(0);g.fillStyle=c;g.fill()
 }
 function weed(g,x,y,h,w,time,c){
  const L=[],R=[];for(let i=0;i<=7;i++){const u=i/7,s=Math.sin(u*5+time+x)*w*.8*u;L.push([x-w/2*(1-u*.8)+s,y-h*u]);R.unshift([x+w/2*(1-u*.8)+s,y-h*u])}
  sheet(g,[...L,...R],c,'#04122a50',2)
 }
 function coral(g,x,y,h,c,r){
  g.lineCap='round';for(const [o,k] of [['#04122a50',2],[c,0]]){g.strokeStyle=o;for(let i=-1;i<=1;i++){g.lineWidth=h*.15;g.beginPath();g.moveTo(x,y+k);g.quadraticCurveTo(x+i*h*.12,y-h*.4+k,x+i*h*.42,y-h*(.8-Math.abs(i)*.12)+k);g.moveTo(x+i*h*.2,y-h*.48+k);g.lineTo(x+i*h*.2+(i||1)*h*.16,y-h*.68+k);g.stroke()}}
  g.lineCap='butt'
 }
 // Side cliffs, kelp and the bell chamber of the main dive.
 function reef(g,y,time){
  if(!usable())return false;
  for(let side=0;side<2;side++){
   g.save();if(side){g.translate(300,0);g.scale(-1,1)}
   for(const [z,c] of [[26,'#17507a'],[13,'#0f3560']]){
    const pts=[[-4,-30]];for(let v=Math.floor(y/46)*46-46;v<y+380;v+=46)pts.push([z+9*Math.sin(v*.031+z+side)+5*Math.sin(v*.083+side*2),v-y]);pts.push([-4,360]);sheet(g,pts,c,'#04122a40',4)
   }
   for(let j=Math.max(0,Math.floor((y-60)/70));j<30&&j*70-y<400;j++){
    const r=seeded(side*235+j*7+3),v=j*70-y+40*r(),x=8+r()*16;
    if(j%3===2)coral(g,x,v+10,24+r()*12,j<14?'#ff9d86':'#e680a6',r);
    else for(let b=0;b<3;b++)weed(g,x-6+b*8,v+12,28+r()*26,7,time*.8+b,j<14?['#2f9f82','#48b98f','#1f7f73'][b]:['#a25a9c','#c979a4','#6f4a93'][b])
   }
   g.restore()
  }
  if(y<575&&y>100)for(let j=0;j<8;j++)weed(g,96+j*15,580-y,118+17*(j%3),10,time+j,['#176f63','#238b74','#0f5a58'][j%3]);
  if(y>1075){
   g.fillStyle='#6b4a3a';g.fillRect(148,0,5,1350-y);
   sheet(g,[[40,1546-y],[44,1512-y],[90,1500-y],[150,1504-y],[210,1500-y],[256,1512-y],[262,1546-y]],'#b9875f');
   prop(g,'bell',150,1514-y,176)
  }
  return true
 }
 // Crystal spires of the undertow.
 function spires(g,rng){
  if(!live)return false;
  for(let j=0;j<22;j++){const x=rng()*300,h=rng()**2*103+22,w=h*.3;g.fillStyle='#070c2790';g.beginPath();g.moveTo(x-w,324);g.lineTo(x+2,322-h);g.lineTo(x+w,324);g.fill();
   g.fillStyle=j%2?'#0d1838':'#131f49';g.beginPath();g.moveTo(x-w,322);g.lineTo(x,319-h);g.lineTo(x,322);g.fill();g.fillStyle=j%2?'#1a2a5c':'#22336b';g.beginPath();g.moveTo(x,319-h);g.lineTo(x+w,322);g.lineTo(x,322);g.fill();dot(g,x,319-h,2,'#9efffc')}
  return true
 }
 function ripples(g,rng){
  if(!usable())return false;g.lineWidth=2;
  for(let i=0;i<42;i++){const x=rng()*300,y=rng()*322,w=9+rng()*14;g.strokeStyle=i%3?'#ffffff30':'#0a5f8a40';g.beginPath();g.moveTo(x-w,y);g.quadraticCurveTo(x-w/2,y-5,x,y);g.quadraticCurveTo(x+w/2,y+5,x+w,y);g.stroke()}
  return true
 }
 const isle=(g,n,x,y)=>{if(!usable())return false;prop(g,'isle',x+27,y+24,64,{mid:1,tilt:n*.9});if(n%2)prop(g,'ship',x+38,y+34,34);else prop(g,'palm',x+27,y+30,46);return true};
 const deck=(g,x,y)=>usable()&&(dot(g,x,y+3,22,'#04122a40'),planks(g,x,y));
 const planks=(g,x,y)=>{g.fillStyle='#8a5636';g.fillRect(x-18,y-18,36,36);for(let i=0;i<4;i++){g.fillStyle=['#d29a63','#c98f58','#d8a26c','#c68a53'][i];g.fillRect(x-17,y-17+i*8.6,34,8);g.fillStyle='#ffffff2e';g.fillRect(x-17,y-17+i*8.6,34,.9);dot(g,x-14,y-13+i*8.6,.8,'#7b4a2e');dot(g,x+14,y-13+i*8.6,.8,'#7b4a2e')}return true};

 // ---- pictures behind a canvas or in a list
 function back(el,file,pos='50% 50%'){
  if(!live||!el)return false;el.classList.add('p-back');el.style.backgroundImage='url('+Paper.file(file)+')';el.style.backgroundPosition=pos;return true
 }
 const village=(el,i)=>back(el,'town'+i,'50% 60%');
 function borough(el,level,step){
  if(!usable()||!back(el,'skyline','50% 88%'))return false;
  const g=pen(el);g.clearRect(0,0,192,78);if(!ready(()=>el.isConnected&&borough(el,level,step)))return true;
  // One pennant for each funded service, taller and gilded as it improves.
  for(let i=0;i<8;i++){
   const n=level(i),x=14+i*23.5,h=n?14+step(i)*5:9,y=77;g.fillStyle='#1b1433';g.fillRect(x-.8,y-h,1.6,h);
   const c=n?n>=12?'#ffc64d':['#ff8a72','#7fdcc4','#fff0c2'][i%3]:'#8d7a94';g.fillStyle='#0a061c66';g.beginPath();g.moveTo(x+.8,y-h+1);g.lineTo(x+11,y-h+5);g.lineTo(x+.8,y-h+9);g.fill();
   g.fillStyle=c;g.beginPath();g.moveTo(x+.8,y-h);g.lineTo(x+11,y-h+4);g.lineTo(x+.8,y-h+8);g.fill()
  }
  return true
 }
 function quay(el,level){
  if(!usable()||!back(el,'quay','50% 50%'))return false;
  const g=pen(el);g.clearRect(0,0,200,83);if(!ready(()=>el.isConnected&&quay(el,level)))return true;
  for(let i=0;i<7;i++){const n=level(i),x=16+i*28;if(!n){prop(g,'scaf',x,48.5,25);continue}
   const h=24+n*3.6,[, ,w,t]=ArtData['q'+i];prop(g,'q'+i,x,48.5,Math.min(h,29*t/w))
   for(let j=0;j<n;j++)dot(g,x-6+j*3,52,1.1,'#ffd35a')}
  return true
 }
 function poster(el,i,kind){
  if(!back(el,'post'+(i>=0&&i<7?i:6),'50% 62%'))return false;
  const g=pen(el);g.clearRect(0,0,200,78);
  if(kind==='bells'&&i!==1&&i!==6){if(ready(()=>el.isConnected&&poster(el,i,kind)))prop(g,'bell',100,34,26)}
  if(kind==='ending')for(let x=18;x<180;x+=29)star(g,x,7+(x%3)*2,4,'#ffe58a');
  return true
 }
 function star(g,x,y,r,c){for(const [d,f] of [[1,'#0a061c55'],[0,c]]){g.fillStyle=f;g.beginPath();for(let i=0;i<10;i++){const q=i%2?r*.45:r,a=i*Math.PI/5-Math.PI/2;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q+d)}g.fill()}}
 // Things the campaign adds to the town picture.
 function harbor(el,known,active,links){
  if(!usable())return false;const g=pen(el);g.clearRect(0,0,200,320);if(!ready(()=>el.isConnected&&harbor(el,known,active,links)))return true;
  const high=active.includes('hedge')||active.includes('ferry');
  if(known('ferry'))prop(g,'ship',183,high?192:201,34);
  if(known('hedge')){prop(g,'mill',20,101,36);prop(g,'hedge',28,116,17)}
  if(known('drowned'))prop(g,'stones',177,266,19,{alpha:active.includes('drowned')?1:.45});
  if(known('sky'))prop(g,'lite',178,72,40);
  if(known('deep'))for(let j=0;j<7;j++){dot(g,163+Math.cos(j)*10,225+Math.sin(j)*7,2.4,'#87ffff70');dot(g,163+Math.cos(j)*10,225+Math.sin(j)*7,1.1,'#ecffff')}
  for(let i=0;i<links;i++)star(g,118+i*7,40,3.4,i%2?'#ffc64d':'#fff8cb');
  return true
 }
 const token=(el,pts,colors,mark)=>{
  if(!live)return false;const g=pen(el);g.clearRect(0,0,18,18);
  const run=(dx,dy,s)=>{g.beginPath();const n=pts.length,at=i=>[(pts[(i+n)%n][0]-9)*s+9+dx,(pts[(i+n)%n][1]-9)*s+9+dy];for(let i=0;i<n;i++){const a=at(i),b=at(i+1),m=[(a[0]+b[0])/2,(a[1]+b[1])/2];i?0:g.moveTo((at(n-1)[0]*.25+a[0]*.75),(at(n-1)[1]*.25+a[1]*.75));g.quadraticCurveTo(a[0],a[1],a[0]*.7+b[0]*.3,a[1]*.7+b[1]*.3);g.lineTo(a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75)}g.closePath()};
  run(.5,1.2,1.08);g.fillStyle='#0a122288';g.fill();run(0,0,1.08);g.fillStyle=colors[0];g.fill();run(-.2,-.5,.92);g.fillStyle=colors[1];g.fill();
  g.save();run(-.2,-.5,.92);g.clip();g.fillStyle=colors[2]+'b0';g.beginPath();g.moveTo(0,0);g.lineTo(13,0);g.lineTo(0,12);g.fill();g.restore();
  if(mark===0){dot(g,9,9.4,3,colors[0]);dot(g,9,9,2.3,'#ffc64d')}else if(mark===1){g.fillStyle=colors[0];g.fillRect(5.5,9.4,7,1);g.fillStyle='#fff8dc';g.fillRect(5.5,8.2,7,1)}else star(g,8.6,8.6,2.8,'#fffbe6');
  return true
 };
 // The campfire: painted shore behind, live fire, bells, sail and crew on top.
 function camp(el,g,crew,light,n,bells,grant,hill){
  if(!usable()||!back(el,'camp'+(light==='dawn'?0:light==='night'?2:1),'50% 50%'))return false;
  g.clearRect(0,0,200,94);const w=1+.05*Math.sin(n*.9),h=1+.07*Math.sin(n*1.3+1);
  if(grant||bells)prop(g,'ship',158,58,20);
  const glow=g.createRadialGradient(100,68,3,100,70,52);glow.addColorStop(0,'#ffc86a88');glow.addColorStop(1,'#ff8a3a00');g.fillStyle=glow;g.fillRect(40,15,120,79);
  if(bells){g.strokeStyle='#4a2c2a';g.lineWidth=1.4;g.beginPath();g.moveTo(46,30);g.quadraticCurveTo(66,38,86,28);g.stroke();for(let i=0;i<bells;i++)prop(g,'bell',50+i*8,42+(i===2?2:i%4?1:0),8)}
  if(ready())prop(g,hill?'pot':'fire',100,82,34*h,hill?{}:{w:27*w});
  for(let i=0;i<9;i++){const u=(n*2+i*23)%35;dot(g,100+Math.sin(u*.15+i)*8,58-u,i%2?.8:.5,u>21?'#fb8952':'#ffd65d')}
  const xs=crew.length>2?[70,133,39]:[68,132];
  crew.forEach((c,i)=>{const x=xs[i],y=i===2?76:82;g.fillStyle='#1a102880';g.beginPath();g.ellipse(x,y-2,13,3,0,0,PI2);g.fill();Paper.stamp(g,c,c,n*.1,light==='dawn'&&n%48<9?'cheer':'',x,y-3,43,i===1?-1:1)});
  return true
 }
 // The visiting ferry in the harbor, with a passenger for every bell.
 function ferry(g,x,y,dip,bells,night,t){
  if(!usable())return false;prop(g,'ferry',x,y+4,30,{tilt:Math.sin(t*1.3)*.03});
  for(let i=0;i<Math.min(5,bells);i++)dot(g,x-7+i*3.2,y-9.5,1.3,['#ffc64d','#7fdcc4','#ff8a72','#eac7fe','#fff0c2'][i]);return true
 }

 // ---- markup
 const pct=(i,n)=>(n>1?i/(n-1)*100:0).toFixed(3)+'%';
 const kin=(family,colour,stage,asleep)=>'<i class="p-kin'+(asleep?' p-nap':'')+'" aria-hidden="true" style="background-position:'+pct(colour*5+Math.max(0,Math.min(4,stage-1)),20)+' '+pct(family,12)+'"></i>';
 const jewel=[[50,57],[50,42],[50,37],[50,50],[45,62],[50,72],[50,18],[50,72],[50,50]];
 const gear=(slot,a,gem)=>'<i class="kitIcon p-gear" aria-hidden="true" style="background-position:'+pct(slot,9)+' '+pct(a?a.tier:7,8)+'">'+(a?'<b style="left:'+jewel[slot][0]+'%;top:'+jewel[slot][1]+'%;background:'+gem+'"></b>':'')+'</i>';
 const vista=(season,inner)=>'<div class="hs-vista p-vista" style="background-image:url('+Paper.file('farm'+season)+')">'+inner+'</div>';
 const cut=(name,x,y,w,h)=>{const [a,b,c,d]=ArtData[name],[W,H]=ArtData._;return '<svg x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" viewBox="'+[a,b,c,d].join(' ')+'"><image href="'+Paper.file('props')+'" width="'+W+'" height="'+H+'"/></svg>'};
 // Clip to the actual cell before centering it in a square. Otherwise
 // wide keepsakes also show the row above them in the sprite sheet.
 const icon=(name,w,h,cls='')=>{
  const [,,width,height]=ArtData[name],scale=Math.min(w/width,h/height);
  const a=width*scale,d=height*scale;
  return '<svg class="'+cls+'" aria-hidden="true" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+cut(name,(w-a)/2,(h-d)/2,a,d)+'</svg>'
 };
 const postcard=(kind,at,extra)=>'<image href="'+Paper.file('post'+[6,1,2,5][kind])+'" x="0" y="-12" width="128" height="49" preserveAspectRatio="xMidYMid slice"/><g transform="translate('+(at+14)+' 9)"><g class="hz-bob">'+cut('ship',0,0,18,19)+'</g></g>'+extra;
 const coats=['#36d6c4','#ec739a','#ff9e2d','#f6e07d','#aaaaff','#83db69','#d2935a','#ed8258','#ffdebf','#dbb0fd','#8cacef','#8cd27e','#ea9059','#e0f4ff'];
 // Snails keep their shell pattern as a line of paper trim.
 const trim=['','M4.2 9.6q4.2-3.4 8.2 0','M4.6 10.4l2-6M8 11.4l1.6-8','M4.6 6h.1M8.4 4.6h.1M11.6 7.4h.1M5.4 9.8h.1','M4 7.6l2.2 2 2.2-2 2.2 2 2-2'];
 const snail=(c,pattern)=>{const n=Math.max(0,coats.indexOf(c));return '<g class="trShell"><svg x="-1" y="-1.4" width="21.6" height="16.2" viewBox="'+n*160+' 0 160 120" preserveAspectRatio="xMidYMax meet" overflow="hidden"><image href="'+Paper.file('snails')+'" width="'+coats.length*160+'" height="120"/></svg>'+(trim[pattern]?'<path fill="none" stroke="#fff6d8" stroke-opacity=".8" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" d="'+trim[pattern]+'"/>':'')+'</g>'};
 function arena(r,place,moving,quiet,colors,pattern){
  const wash=['','#fff0','#f0862a38','#dfeeff70'][r.season]||'#fff0',lanes=[41.8,63.6,87.4];
  let s='<svg class="trArena" viewBox="0 0 160 95" overflow="hidden" role="img" aria-label="Snails racing beside the vegetable garden"><image href="'+Paper.file('race')+'" width="160" height="95" preserveAspectRatio="none"/><path fill="'+wash+'" d="M0 0h160v95H0z"/>';
  for(let i=0;i<3;i++){
   const y=lanes[i];for(let j=0;j<7;j++)s+='<path fill="'+(j%2?'#2b2230':'#fff8e8')+'" d="M150 '+(y-12.5+j*2)+'h2v2h-2zM154 '+(y-12.5+j*2)+'h2v2h-2z"/><path fill="'+(j%2?'#fff8e8':'#2b2230')+'" d="M152 '+(y-12.5+j*2)+'h2v2h-2z"/>';
   const x=place(r,i),dash=moving&&!quiet,leader=r.place&&r.score[i]===Math.max(...r.score),color=i?i===1?'#36d6c4':'#ec739a':colors[r.color%colors.length];
   s+='<g transform="translate('+x+' '+(y-14.6)+')"><g class="'+(dash?'trDash ':'')+(leader?'trChampion':'')+'" style="--trDist:'+((moving?.[i]??x)-x)+'px">'+(dash?'<g class="trStreak"><path stroke="#fff8cd" stroke-width="1.2" stroke-linecap="round" d="M-17 8h15M-12 12h12M-13 4.6h9"/></g>':'')+'<g class="trSnail">'+snail(color,i?i:pattern)+'</g></g></g>'
  }
  if(r.place)for(let i=0;i<46;i++)s+='<g class="trPaper" style="--trDelay:'+((i*97)%420)+'ms"><path fill="'+colors[i%8]+'" d="M'+(i*23%158)+' '+(i*17%31-8)+'l2.4 .5-.7 1.6-2.2-.6z"/></g>';
  return s+'</svg>'
 }
 if(live){
  img('props');
  // Rounds the corners of the last tiny pixel marks and lifts them off the page.
  const s=document.createElement('div');s.style.cssText='position:absolute;width:0;height:0;overflow:hidden';
  s.innerHTML='<svg width="0" height="0"><filter id="p-cut" x="-10%" y="-10%" width="120%" height="130%" primitiveUnits="objectBoundingBox" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation=".022" result="b"/><feComponentTransfer in="b" result="c"><feFuncA type="linear" slope="9" intercept="-4"/></feComponentTransfer><feDropShadow in="c" dx="0" dy=".03" stdDeviation=".015" flood-color="#081022" flood-opacity=".55"/></filter></svg>';
  document.body.append(s)
 }
 // Harbor keepsakes: Pip's shields, Nell's scarves, Tansy's map and a pennant
 // for every town project, cut from card with a pale edge.
 function keepsakes(g,w,h,t,[shields,scarves,map],projects,night){
  if(!live)return false;
  const card=(fill,path,edge='#fff6e0')=>{
   g.save();g.shadowColor='#2a14106b';g.shadowBlur=3;g.shadowOffsetY=2;g.beginPath();path();g.fillStyle=fill;g.fill();g.restore();
   g.lineWidth=.55;g.lineJoin='round';g.strokeStyle=edge;g.stroke()
  };
  const bar=(x,y,a,b,c)=>card(c,()=>g.roundRect(x,y,a,b,.6),'#5b352344');
  if(shields){
   const x=w*.22,y=h*.52;
   bar(x+2,y,1.7,11,'#8a5a3c');bar(x+15.4,y,1.7,11,'#8a5a3c');bar(x-1,y,21,2.2,'#d99a63');
   ['#3fb8ad','#d9523f','#f0b440'].forEach((c,j)=>{
    const a=x+3.4+j*6.2,b=y+4.6+j*.7;
    card(c,()=>g.arc(a,b,3.1,0,PI2));card('#fff1c9',()=>g.arc(a,b,1,0,PI2),'#00000022')
   })
  }
  if(scarves){
   const x=w*.587,y=h*.19;bar(x-.6,y,1.7,20,'#d9a441');
   for(let j=0;j<scarves;j++){
    const at=n=>y+1.4+j*6.2+Math.sin(t*2-n*.5)*n/10;
    card(j?'#f08a6a':'#d5432f',()=>{g.moveTo(x+1,at(0));for(let n=2;n<=19;n+=2)g.lineTo(x+n,at(n));g.lineTo(x+16.6,at(17)+2.4);for(let n=19;n>0;n-=2)g.lineTo(x+n,at(n)+4.8);g.lineTo(x+1,at(0)+4.8);g.closePath()});
    g.strokeStyle='#fff1c9';g.lineWidth=.9;for(const n of [11.5,14]){g.beginPath();g.moveTo(x+n,at(n)+.6);g.lineTo(x+n,at(n)+4.2);g.stroke()}
   }
  }
  if(map){
   const x=w*.68,y=h*.45;bar(x,y+4,1.8,11,'#8a5a3c');card('#fbeec4',()=>g.roundRect(x-6,y-1,14,9.4,.8),'#b98455');
   g.strokeStyle='#ab6749';g.lineWidth=.8;g.setLineDash([1.5,1]);g.beginPath();g.moveTo(x-4,y+6);g.quadraticCurveTo(x-1,y+1,x+2,y+4);g.lineTo(x+4.6,y+2.4);g.stroke();g.setLineDash([]);
   g.fillStyle='#d5432f';g.beginPath();g.arc(x+5,y+2.2,1.1,0,PI2);g.fill()
  }
  const sites=[[.18,.72],[.07,.44],[.95,.58],[.79,.89]];
  projects.forEach((rank,i)=>{
   if(!rank)return;
   const [a,b]=sites[i],d=i===2?-5.4:5.4,x=w*a,y=h*b,sag=n=>Math.sin(n/rank*Math.PI)*1.6;
   g.strokeStyle='#6b4630';g.lineWidth=.6;g.beginPath();g.moveTo(x-d*.6,y-.6);for(let n=0;n<=8;n++)g.lineTo(x-d*.6+d*(rank+.2)*n/8,y-.6+Math.sin(n/8*Math.PI)*1.6);g.stroke();
   for(let j=0;j<rank;j++){
    const X=x+d*j,Y=y-.4+sag(j+.5);
    if(night||rank===4){const r=g.createRadialGradient(X,Y+2,0,X,Y+2,6);r.addColorStop(0,'#ffd35a8c');r.addColorStop(1,'#ffd35a00');g.fillStyle=r;g.fillRect(X-6,Y-4,12,12)}
    card(['#6faf52','#dd6a3b','#fff0c4','#86a3b8'][i],()=>{g.moveTo(X-2.3,Y);g.lineTo(X+2.3,Y);g.lineTo(X,Y+5.4);g.closePath()},i===2?'#c98f4f':'#fff6e0')
   }
  });
  return true
 }
 return {keepsakes,live,ready,prop,pen,sea,reef,spires,ripples,isle,deck,village,borough,quay,poster,harbor,token,camp,ferry,kin,gear,vista,icon,postcard,snail,arena,usable}
})();
