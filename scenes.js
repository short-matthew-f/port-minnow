// Small, deterministic pixel landscapes. The same beacons appear in town,
// the bell book, the voyage chart and the last scene at the lighthouse.
'use strict';
const Scenes=(()=>{
 const ink='#20213e',light='#fff8cb',gold='#ffb84a',foam='#b1ffe3';
 function pixels(canvas){
  const c=canvas.getContext('2d');
  const box=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
  const line=(x,y,u,v,w,f)=>{
   const n=Math.ceil(Math.max(Math.abs(x-u),Math.abs(y-v)))||1;
   for(let i=0;i<=n;i++)box(x+(u-x)*i/n,y+(v-y)*i/n,w,w,f)
  };
  const disk=(x,y,r,f)=>{
   for(let i=-r;i<=r;i++){const dx=Math.round(Math.sqrt(r*r-i*i));box(x-dx,y+i,2*dx+1,1,f)}
  };
  const triangle=(x,y,w,h,f)=>{for(let i=0;i<h;i++){let a=Math.round(w*i/h);box(x-a,y+i,2*a+1,1,f)}};
  function tower(x,y,n=30,lit=true){
   box(x-6,y-n,13,n,ink);box(x-5,y-n,11,n,'#ffedbd');box(x+2,y-n,4,n,'#bf7865');
   for(let i=0;i<n-4;i+=11){box(x-5,y-n+i,11,5,'#d64038');box(x+2,y-n+i,4,5,'#8e3043');box(x-2,y-n+i+5,3,3,ink)}
   box(x-9,y-n-1,19,3,ink);box(x-6,y-n-9,13,9,ink);box(x-4,y-n-7,9,6,lit?gold:'#6e6595');
   if(lit){box(x-3,y-n-7,4,5,light);for(let j=0;j<5;j++)box(x+7,y-n-7+j,30+j*3,1,'#ffe58866')}
   box(x,y-n-17,1,8,ink);box(x+1,y-n-17,6,3,'#f65253');triangle(x,y-n-15,10,7,ink);triangle(x,y-n-14,7,5,'#e94d41')
  }
  function boat(x,y,flip=false){
   const j=flip?-1:1;
   for(let i=0;i<5;i++){box(x-13+i,y+i,27-i*2,1,ink);if(i>0&&i<4)box(x-11+i,y+i,23-i*2,1,i===1?gold:'#945037')}
   box(x-1,y-23,2,23,ink);box(x+1,y-23,6,3,'#ef5637');
   for(let k=0;k<16;k++){line(x+j*2,y-19+k,x+j*(2+Math.floor(k*.6)),y-19+k,1,k>13?'#ef9b40':light);
    if(k>4)line(x-j*3,y-19+k,x-j*(Math.floor(k*.79)),y-19+k,1,'#ffcc67')}
   box(x-8,y+5,18,1,foam);box(x-12,y+7,7,1,'#ffffff88')
  }
  function mill(x,y){
   box(x-9,y-14,19,15,ink);box(x-8,y-13,17,13,'#fcbd76');box(x-3,y-7,5,7,ink);
   triangle(x,y-25,14,12,ink);triangle(x,y-23,12,9,'#d24838');
   for(let k=0;k<4;k++){
    const a=k*Math.PI/2+.48,u=x+14*Math.cos(a),v=y-16+14*Math.sin(a);
    line(x-1,y-17,u-1,v-1,3,ink);line(x,y-16,u,v,1,'#ebb659');
    line((x+u)/2-1,(y-16+v)/2-1,u-1,v-1,3,light)
   }
   disk(x,y-16,2,ink);box(x,y-16,1,1,gold)
  }
  function bell(x,y){
   box(x-13,y-33,27,33,ink);box(x-11,y-32,23,31,'#e19659');box(x-8,y-29,17,21,ink);
   triangle(x,y-48,19,16,ink);triangle(x,y-46,16,13,'#d95c3c');
   for(let a=0;a<4;a++)box(x-11+a*3,y-35-a*3,21-a*6,1,gold);
   disk(x,y-21,5,gold);box(x-5,y-21,11,7,gold);box(x-7,y-16,15,3,'#ffd355');box(x-4,y-22,2,6,light);disk(x,y-11,2,gold);
   box(x-15,y-7,31,3,ink);box(x-17,y-3,35,2,'#ffeec4')
  }
  return {c,box,line,disk,triangle,tower,boat,mill,bell}
 }
 const schemes=[
  ['#327bc1','#ffe492','#93718a','#2c7460','#ffc854','#127f99'],
  ['#326698','#ffd391','#695d7c','#48556c','#dc7770','#1b6792'],
  ['#243767','#ea9ca3','#60558e','#254f67','#89e593','#27457e'],
  ['#552866','#ff905a','#bd4947','#58254d','#faad46','#463568'],
  ['#434a96','#b1fcff','#6674b3','#346286','#cdfaf5','#20619a'],
  ['#1d1a48','#be67aa','#543476','#243865','#4cdaca','#26275c'],
  ['#1261a8','#93edec','#4f9e93','#348160','#9bcd55','#087f9c']
 ];
 function scene(canvas,i,kind){
  if(PaperArt.poster(canvas,i,kind))return;
  const {c,box,line,disk,triangle,tower,boat,mill,bell}=pixels(canvas);
  const [sky,low,far,base,top,sea]=schemes[i]||schemes[6];
  let seed=51+i*567;
  const r=n=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296*n)|0;
  box(0,0,200,78,sky);
  for(let y=0;y<55;y++){c.globalAlpha=Math.floor(y/3)/18;box(0,y,200,1,low)}
  c.globalAlpha=1;
  if(i===5||i===4)for(let x=0;x<200;x++)box(x,7+Math.sin(x/16)*5+x/9,1,(Math.cos(x/9)+2)*4,'#57f5de55');
  disk(145,20,13,'#ffdf8b33');disk(145,20,10,light);
  for(let j=0;j<36;j++)box(r(199),r(40),i===5?1:5+r(17),1+r(2),i===5?light:'#ffffff47');
  for(let x=-10;x<215;x+=15){
   let h=10+r(22);
   triangle(x,53-h,21,h,far);
   if(i===4||i===1)triangle(x,53-h,7,Math.ceil(h/3),i===4?light:'#c09197')
  }
  if(i===3){
   triangle(118,11,37,44,base);box(108,8,21,12,low);
   for(let a=0;a<3;a++)line(115+a*4,20,98+20*a,52,2,'#ff803e');
   for(let j=0;j<26;j++)disk(116+r(17)-j/3,18-j,2+r(4),'#642b4d88')
  }
  box(0,52,200,26,sea);
  for(let j=0;j<210;j++){const x=r(200),y=52+r(27);box(x,y,r(8)+1,1,Math.abs(x-144)<y/4?'#fff1ad99':j%2?'#7eefe766':'#12143444')}
  for(let j=0;j<12;j++){
   const x=r(90),y=55+r(9);
   for(let k=0;k<7;k++)box(x-17+k,y+k,36-k*2,1,k===6?foam:k%2?'#513c55':ink);
   box(x-19,y-1,40,3,base);box(x-18,y-2,39,2,top)
  }
  for(let j=0;j<28;j++){
   const x=r(92),y=47+r(13),n=4+r(11);
   box(x,y-n,2,n,ink);
   if(i===1||i===4||i===3){triangle(x,y-n-7,6,n+4,base);triangle(x,y-n-8,4,n,top)}
   else{disk(x,y-n,5,base);disk(x-1,y-n-2,4,top)}
   if(i===2)box(x+2,y-n-2,1,2,light)
  }
  if(kind==='bells')bell(52,56);
  else if(kind==='workshop'||i===0)mill(56,57);
  else tower(52,56,27);
  for(let j=0;j<3;j++){
   const x=69+j*13,y=58+j%2*3;
   box(x-5,y-9,12,10,ink);box(x-4,y-8,10,9,'#f1a767');triangle(x,y-15,9,8,ink);triangle(x,y-14,7,6,'#ab4052');box(x-2,y-6,3,4,light)
  }
  for(let j=0;j<4;j++)box(67+j*16,62,2,10,ink);
  box(64,61,57,2,'#d48758');box(64,63,57,2,ink);boat(150,64,true);
  for(let x=86;x<121;x+=13){const y=8+r(10);line(x,y,x+3,y+2,1,ink);line(x+3,y+2,x+5,y,1,ink)}
  if(kind==='ending')for(let x=18;x<180;x+=29){box(x,2,1,5,light);box(x-2,4,5,1,light)}
 }
 function harbor(canvas){
  if(PaperArt.harbor(canvas,G.known,G.tide(),G.links()))return;
  const {box,disk,boat,tower,mill}=pixels(canvas);
  const active=G.tide(),high=active.includes('hedge')||active.includes('ferry');
  if(G.known('ferry'))boat(183,high?186:195,true);
  if(G.known('hedge')){
   mill(23,100);
   for(let x=0;x<7;x++)for(let y=0;y<3;y++){
    let u=x*4+11,v=103+y*4;box(u,v,4,4,'#367643');box(u,v,2,2,'#abdc45');box(u+1,v+1,1,2,'#ffc341')
   }
  }
  if(G.known('drowned')){
   for(let j=0;j<4;j++){
    const x=159+j*12,y=260-j*5;
    box(x-6,y,14,8,ink);box(x-5,y,12,5,'#b69980');
    box(x-6,y-2,14,3,'#fada9e');box(x-3,y+3,3,5,ink);box(x-5,y+8,13,2,foam)
   }
   if(!active.includes('drowned'))box(152,243,48,28,'#187aa79a')
  }
  if(G.known('sky'))tower(166,64,33);
  if(G.known('deep'))for(let j=0;j<7;j++){disk(163+Math.cos(j)*10,225+Math.sin(j)*7,2,'#87ffff80');disk(163+Math.cos(j)*10,225+Math.sin(j)*7,1,'#ecffff')}
  for(let i=0;i<G.links();i++)box(116+i*6,38,4,4,i%2?gold:light)
 }
 // Small cabinet objects, drawn in four shades on an 18 x 18 grid.
 const shapes=[
  '7,2 10,2 10,5 13,8 13,12 10,15 7,15 4,12 4,8 7,5',
  '9,2 12,2 12,5 11,5 11,12 9,15 5,15 2,12 2,8 6,10 5,12 8,12 9,5 8,4',
  '9,1 16,8 14,13 9,16 3,12 2,8',
  '5,3 12,3 15,6 15,12 12,15 6,15 3,12 3,6',
  '7,2 11,2 11,6 14,10 14,15 4,15 4,10 7,6',
  '6,2 11,2 11,4 15,6 13,8 13,13 15,15 3,15 5,13 5,8 3,6 6,4',
  '10,2 14,2 16,5 15,8 11,9 5,15 2,14 2,11 4,10 5,11 9,7 8,5',
  '6,2 11,2 12,6 15,14 13,16 3,16 2,14 5,6',
  '7,1 10,1 11,4 14,3 15,6 13,7 16,9 14,12 11,12 10,16 7,16 6,13 3,14 2,11 4,8 2,6 4,3 7,4',
  '2,5 11,5 15,8 15,12 12,15 8,15 5,11 5,9 2,9',
  '4,1 8,3 15,4 16,8 11,10 9,9 6,16 3,15 6,8 2,6',
  '4,2 7,5 10,9 10,6 14,2 16,7 13,13 8,15 4,12 2,6',
  '7,1 13,6 14,13 9,16 4,13 3,7',
  '4,4 9,2 14,5 16,11 12,15 2,15 4,12 2,8',
  '10,2 16,1 15,8 13,7 7,13 7,15 1,16 2,11 5,10 11,5',
  '3,10 9,4 13,3 15,6 14,9 8,15 4,15 2,13',
  '6,2 12,2 12,4 10,4 10,7 14,12 12,15 5,15 3,12 7,7 7,4 6,4',
  '4,3 15,3 12,12 13,14 4,15 2,11',
  '4,2 13,2 14,7 10,10 14,15 10,14 8,16 6,11 3,15 4,10 2,6',
  '3,2 15,2 15,7 10,11 10,13 13,14 13,16 5,16 5,14 8,13 8,11 3,7',
  '8,1 11,3 14,7 14,11 16,13 11,14 10,16 7,16 6,14 2,13 4,11 4,7',
  '2,3 15,3 15,13 12,13 13,16 5,16 6,13 2,13',
  '9,1 13,6 11,9 11,15 6,15 6,10 4,8 5,5 7,6',
  '3,4 6,2 11,2 15,6 15,11 12,15 6,15 2,11',
  '15,1 11,11 2,16 6,7',
  '2,4 6,2 11,5 15,3 15,14 11,16 6,13 2,15',
  '3,5 7,1 11,1 15,5 16,13 13,15 3,15 1,12',
  '4,2 11,2 10,9 15,11 16,15 3,15 3,11 5,10'
 ];
 function token(canvas,id){
  const {box,disk,line}=pixels(canvas);
  let shape=shapes[id%28].split(' ').map(v=>v.split(',').map(Number)),mask=[];
  const colors=[['#8f331e','#f15436','#ffb341'],['#a65926','#f6ad32','#ffe48d'],['#3a4da1','#60a7fd','#bcffff'],['#8550b2','#f395cb','#ffe0fc'],['#156c72','#23bf9e','#d1ff97']][id%5];
  if(PaperArt.token(canvas,shape,colors,[3,8,9,13,18,23].includes(id)?0:[0,5,7,10,16,17,20,21,26,27].includes(id)?1:2))return;
  for(let y=0;y<18;y++)for(let x=0;x<18;x++){
   let inside=false;
   for(let j=0;j<shape.length;j++){
    const [l,t]=shape[j],[r,b]=shape[(j+1)%shape.length];
    if((t>y)!==(b>y)&&x<(r-l)*(y-t)/(b-t)+l)inside=!inside
   }
   if(inside){box(x-1,y-1,3,4,'#0c1422');mask.push([x,y])}
  }
  for(const [x,y] of mask)box(x,y,1,1,x+y<13?colors[2]:x+y>20?colors[0]:colors[1]);
  if([3,8,9,13,18,23].includes(id)){disk(9,9,3,ink);disk(9,9,2,gold);box(8,8,2,1,light)}
  else if([0,5,7,10,16,17,20,21,26,27].includes(id)){line(5,9,12,9,1,colors[0]);line(6,8,11,8,1,light)}
  else{box(8,7,1,3,light);box(7,8,3,1,light)}
 }
 function draw(){
  const el=$('#g-town');if(el)harbor(el);
  for(const c of document.querySelectorAll('canvas[data-sky]'))scene(c,+c.dataset.sky,c.dataset.kind);
  for(const c of document.querySelectorAll('canvas[data-token]'))token(c,+c.dataset.token)
 }
 return {draw}
})();
