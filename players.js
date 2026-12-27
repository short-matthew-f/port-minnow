// Small articulated pixel actors. Work at the same scale for a walking villager
// and a close-up fighter. The hook point for a weapon is the forward hand.
const Players=(()=>{
 const ink='#241d39',ivory='#fff4cb',steel='#a2cde2',sun='#ffc547';
 const colors={
  Apprentice:['#ba4338','#fc7741','#79354c'],Knight:['#466baf','#8cceee','#393562'],
  Ranger:['#267060','#82db6b','#244356'],Medic:['#e9e1d6','#fffbeb','#7ea3be'],
  Mage:['#7750ad','#c88bff','#3e336e'],Cook:['#c05240','#f5ba6e','#7b3442'],
  Founder:['#187580','#64dec6','#233c5f']
 };
 const skins=[['#ffc38a','#da7555'],['#f7a671','#bd6147'],['#c27048','#833d34'],['#ffe1a8','#eb9461']];
 const hair=[['#a63429','#f27733'],['#8d4925','#ffbc39'],['#412f59','#825197'],['#3b2845','#794133'],['#383143','#60577d'],['#a56156','#ffad75']];
 function actor(c,h,t,pose='',phase=0){
  const job=h.job,knight=job==='Knight',mage=job==='Mage',medic=job==='Medic',ranger=job==='Ranger',cook=job==='Cook',old=job==='Founder';
  const id=old?0:h.id,[body,trim,shade]=colors[job]||colors.Apprentice,[skin,tan]=skins[id%4],
   [hair1,hair2]=old?['#7e8194','#e9e5d5']:hair[id%6];
  const walk=pose==='walk',guard=pose==='brace',down=pose==='down',swing=pose==='attack',win=pose==='cheer',wind=pose==='wind';
  let y0=0;
  function r(x,y,w,d,col){c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y+y0),w,d)}
  function box(x,y,w,d,col){r(x-1,y-1,w+2,d+2,ink);r(x,y,w,d,col)}
  c.clearRect(0,0,32,32);
  const v=t+id*.5,step=walk?Math.round(2*Math.sin(v*13)):0;
  const bob=guard?2:down?4:win?-2:walk?-Math.abs(step)%2:Math.sin(v*3.8)>.55?-1:0;
  // Boots stay planted when the body bobs.
  for(let i=0;i<2;i++){
   const x=(i?16:10)+(i?step:-step)+(guard?(i?1:-2):0),y=(step*(i?1:-1)>0?23:25);
   box(x,y-3,3,5,shade);box(x,y,4,3,'#704047');r(x+1,y,3,1,'#ed9a53');r(x+4,y+1,1,2,ink)
  }
  y0=bob+(pose==='tired'?2:0);
  // Cloak and tunic
  const cape=h.coat||(knight?'#df4645':ranger?'#39925e':old?'#eb8142':shade);
  for(let j=0;j<9;j++){const dx=7-(j*(walk?4:2)/8|0)+Math.round(Math.sin(v*6+j*.45));r(dx,16+j,8,2,ink);r(dx+1,16+j,7,1,cape)}
  box(10,15,9,9,body);r(10,18,2,6,shade);r(17,17,2,4,trim);r(10,21,9,2,ink);r(15,21,3,2,sun);
  box(8,16,4,4,trim);r(8,18,4,2,body);box(9,20,2,2,tan);
  if(medic||cook){r(13,16,4,5,ivory);r(13,23,4,2,ivory)}
  if(medic){r(13,18,3,1,'#e74256');r(14,17,1,3,'#e74256')}
  // Cheeks, hair, blinking eyes and hat
  y0+=down?2:0;
  box(9,6,12,8,hair1);box(12,8,10,7,tan);r(13,8,9,6,skin);r(14,15,6,1,skin);
  r(10,10,3,4,tan);r(11,11,2,2,skin);r(11,14,2,1,sun);
  const blink=down||((v*1.17)%4)<.14;
  for(let x of [16,20]){r(x,blink?12:10,1,blink?1:3,ink);if(win)r(x-1,10,3,1,ink)}
  r(14,13,2,1,'#f28467');r(18,14,2,1,ink);
  if(old){r(12,13,2,3,hair2);r(14,15,6,2,hair2);r(16,14,5,1,ivory)}
  const hat=knight?steel:medic||cook?ivory:mage||ranger?body:hair2;
  box(9,5,12,3,hat);box(11,3,8,2,hat);r(10,5,9,2,hat);r(12,4,5,1,ivory);
  r(8,7,4,4,knight?body:hair1);r(9,7,2,2,hat);
  if(knight){
   box(9,7,14,1,shade);r(10,7,11,1,ivory);r(17,5,2,4,sun);r(12,1,4,2,cape);r(8,2,5,2,'#a62642');r(6,3,3,3,cape)
  }else if(mage||ranger){
   box(6,7,18,1,trim);r(11,4,9,3,body);r(10,1,6,3,body);r(7,1,5,1,trim);r(16,5,3,2,sun);r(17,6,1,1,ivory)
  }else if(cook||medic){
   if(cook){box(9,1,12,4,ivory);r(11,3,8,4,'#fff')}
   else{r(14,5,5,1,'#d9434b');r(16,3,1,5,'#d9434b');r(7,8,3,8,hair2)}
  }else{
   r(8,6,4,1,hair2);r(13,7,4,2,hair1);r(12,7,4,1,hair2);r(18,7,2,2,hair2);
   box(9,6,4,1,old?ivory:sun);r(7,9,3,1,hair2)
  }
  y0=bob;
  // Gear and gestures
  const handX=swing?23:guard?18:wind?17:20,handY=win?10:wind?15:swing?17:19;
  const edge=h.weaponColor||([6,9,11].includes(h.blade)?'#84ecff':steel);
  if(walk||old||down){
   box(19,16,3,4,body);box(20+step,20,2,2,skin);return
  }
  box(18,handY,handX-15,2,body);
  if(guard||knight&&!swing&&!wind){
   const x=guard?20:18;
   box(x,15,7,8,h.shieldColor||steel);r(x+1,16,5,6,'#3265ad');r(x+2,23,3,1,steel);
   r(x+3,15,1,8,sun);r(x,18,7,1,sun);r(x+3,18,1,1,ivory)
  }else if(ranger||pose==='bow'){
   for(let j=0;j<=12;j++){let x=21+Math.round(Math.sin(j*Math.PI/12)*4);r(21,handY-6+j,1,1,ivory);r(x,handY-6+j,2,1,h.weaponColor||sun)}
   r(16,handY,14,1,steel);r(28,handY-1,2,3,ivory)
  }else if(mage||medic||old||pose==='spell'){
   box(handX+2,handY-7,1,13,sun);box(handX+1,handY-9,3,4,h.weaponColor||(mage?'#df75ff':'#47edc4'));r(handX+2,handY-8,2,2,ivory)
  }else if(cook){box(handX+1,handY-6,1,8,sun);box(handX-1,handY-8,5,4,edge);r(handX,handY-7,3,2,shade)}
  else{
   const angle=wind?-1.1:swing?1.1+phase*.58:.24;
   for(let layer of [0,1])for(let j=0;j<=(swing?9:12);j++){
    const x=handX+Math.sin(angle)*j,y=handY-Math.cos(angle)*j;
    if(!layer)r(x-1,y-1,4,4,ink);else{r(x,y,2,2,j<3?'#bb6846':edge);if(j>3)r(x,y,1,1,'#fff')}
   }
   if(swing)r(handX+2,handY-2,1,6,sun);else r(handX-2,handY-3,6,1,sun)
  }
  box(handX,handY,2,2,skin);
 }
 return {actor}
})();
