// The same stretch of coast at sunset, after dark and at first light.
// Canvas pixels keep the fire, the crew and the far shore on the same grid.
const Firelight=(()=>{
 let stage;
 const markup=(ids,light='night',label='Campfire')=>'<canvas class="fireside" width="200" height="94" role="img" aria-label="'+esc(label)+'" data-light="'+light+'" data-seats="'+ids.join(',')+'"></canvas>';
 function mount(){
  stage=null;
  const el=view.querySelector('canvas.fireside');if(!el?.getContext)return;
  const crew=el.dataset.seats.split(',').filter(Boolean).map(k=>G.heroes(+k)).filter(Boolean);
  if(crew.length<2)crew.push({job:'Founder',id:-1});
  const canvas=document.createElement('canvas');canvas.width=canvas.height=32;
  el.width=1000;el.height=470;el.getContext('2d').scale(5,5);
  stage={c:el.getContext('2d'),canvas,crew,light:el.dataset.light,n:-1};
  draw(performance.now())
 }
 function draw(time){
  if(!stage)return;
  const {c,canvas,crew,light}=stage,n=S.reduce||root.classList.contains('j-reduced')?0:Math.floor(time/100);
  if(n===stage.n)return;stage.n=n;
  if(PaperArt.camp(c.canvas,c,crew,light,n,S.g.bells.length,S.flags.grant,S.flags.hill))return;
  const dawn=light==='dawn',night=light==='night',sun=dawn?'#ffcb74':night?'#ffd8ac':'#ff9166';
  const r=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h))};
  function oval(x,y,w,h,f){
   for(let j=-h;j<=h;j++){const a=Math.round(w*Math.sqrt(1-j*j/(h*h+1)));r(x-a,y+j,a*2+1,1,f)}
  }
  let seed=19331;
  const rand=m=>((seed=seed*16807%2147483647)%m);
  const sky=dawn?['#4878b1','#ffb191','#ffeb9d']:night?['#141b42','#58457c','#f98679']:['#342957','#bd5069','#ffc379'];
  const g=c.createLinearGradient(0,0,0,51);sky.forEach((v,i)=>g.addColorStop(i/2,v));r(0,0,200,55,g);
  const x0=dawn?57:139,y0=dawn?32:17;
  if(!dawn)for(let i=0;i<63;i++)r(rand(200),rand(35),1,1,(i+n)%20<5?'#fffede':'#f6deeb7d');
  for(let i=3;i>=1;i--)oval(x0,y0,8+i*4,8+i*4,'#fff5a90e');
  oval(x0,y0,night?6:9,night?6:9,'#fff4bd');
  for(let i=0;i<16;i++){
   const x=rand(198),y=10+rand(26);
   r(x,y,rand(21)+7,1,night?'#ffacb927':'#ffedc855');r(x+6,y-1,rand(9)+3,1,'#ffddb52e')
  }
  for(let j=0;j<2;j++)for(let x=0;x<200;x++){
   const y=33+j*7+Math.sin(x*.09+j)*4+Math.sin(x*.27)*1.5+rand(2);
   r(x,y,1,52-y,(dawn?['#ad758c','#5e5881']:['#62476e','#332e57'])[j])
  }
  r(0,49,200,18,dawn?'#4996b7':'#494573');
  for(let i=0;i<160;i++){
   const x=rand(200),y=49+rand(16);
   r(x+Math.sin((i+n)*.35)*2,y,rand(7)+1,1,Math.abs(x-x0)<14?sun+'b0':'#b19cc550')
  }
  // Rock and lighthouse. The roof gains pennants as bells come home.
  const ink='#211d3b';
  oval(39,48,23,4,'#2a2a4e');r(34,29,6,16,'#ffbe8c');r(34,35,6,4,'#c44e55');r(34,29,2,16,'#743c60');
  r(32,27,10,2,ink);r(34,23,6,4,ink);r(35,24,4,3,'#ffec90');r(33,22,8,1,ink);r(35,20,4,2,ink);r(37,17,1,4,ink);
  for(let j=0;j<3;j++)oval(37,25,4+j*2,4+j*2,'#ffd17e13');
  for(let x=47;x<92;x+=6){
   const y=42+rand(4);r(x,y,5,4,ink);r(x+1,y-1,3,1,ink);r(x+2,y+1,1,2,'#ffce73')
  }
  for(let x=0;x<200;x++){
   const y=58+Math.sin(x*.08)*3+rand(3);r(x,y,1,94-y,'#24203e')
  }
  function pine(x,y,h,col){
   r(x-1,y-h,2,h,col);
   for(let j=1;j<h-3;j++){const w=Math.floor(j*.19)*(1+(j%8)/13);r(x-w,y-h+j,2*w+1,1,col)}
  }
  for(let j=0;j<19;j++)pine(j%2?rand(32):167+rand(36),66,19+rand(43),'#262344');
  for(let j=0;j<7;j++)pine(j%2?rand(13):184+rand(18),73,46+rand(56),'#161831');
  oval(100,79,104,16,'#3c2946');oval(100,75,75,12,'#693648');oval(100,75,46,8,'#954841');
  for(let j=0;j<123;j++)r(rand(197),65+rand(28),rand(4)+1,1,j%3?'#ffc07b33':'#14193444');
  const bells=S.g.bells.length;
  if(S.flags.grant||bells){
   for(let j=0;j<30;j++){
    const a=j*.63|0;r(158-a,39+j,2*a+1,1,'#bc4c43');r(158-a,39+j,a+1,1,'#f59054');r(158-a,39+j,2,1,'#ffd568');
    if(j>10)r(158-(j-10)*.38,39+j,(j-10)*.6,1,ink)
   }
   r(156,37,5,2,ink);r(161,61,3,5,'#ffdb73')
  }
  if(bells){
   r(60,28,2,39,ink);
   for(let i=0;i<bells;i++){
    const y=30+6*i;r(48,y,12,5,['#ffb847','#78edbe','#ff635e','#72baff','#ffdc71'][i]);r(47,y+2,4,1,ink)
   }
  }
  // Stack of kindling, iron cooking pot and dancing coals.
  oval(100,76,16,4,ink);
  for(let i=0;i<10;i++){r(89+i,78-i,12,2,'#62332a');r(89+i,69+i,11,1,'#ae583c')}
  for(let j=0;j<6;j++)oval(100,66,19+j*5+Math.floor(2*Math.sin(n)),15+j*3,'#ff96130b');
  for(let y=0;y<18;y++){
   const a=(18-y)*.45+Math.sin(n*.8+y*.73),x=100+Math.sin(n+y*.4)*y*.18;
   r(x-a,73-y,a*2+1,1,'#ff632e');
   if(y<13)r(x-a*.72,73-y,a*1.44,1,'#ffbb23');
   if(y<7)r(x-a*.45,73-y,a*.9,1,'#fff5aa')
  }
  for(let i=0;i<9;i++){const h=(n*2+i*23)%35;r(100+Math.sin(h*.15+i)*8,64-h,i%2+1,1,h>21?'#fb8952':'#ffd65d')}
  if(S.flags.hill){r(118,61,2,15,ink);r(113,59,8,2,ink);r(112,62,9,4,ink);r(113,62,7,1,'#fea857')}
  c.imageSmoothingEnabled=false;
  const xs=crew.length>2?[70,133,39]:[68,132];
  crew.forEach((h,i)=>{
   const x=xs[i],y=i===2?76:82;
   oval(x,y-3,16,3,'#231832b0');
   const mood=dawn&&n%48<9?'cheer':'';
   if(Paper.stamp(c,h,h,n*.1,mood,x,y-3,43,i===1?-1:1))return;
   Players.actor(canvas.getContext('2d'),h,n*.1,mood);
   c.save();c.translate(x,y-43);if(i===1)c.scale(-1,1);c.drawImage(canvas,-21,0,43,43);c.restore()
  });
  for(let j=0;j<42;j++)r(rand(198),88+rand(7),2+rand(4),4,'#191931')
 }
 return {markup,mount,draw}
})();
