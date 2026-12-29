// The towns beside the later routes. Milestones are permanent, one-time gifts.
const Villages=(()=>{
 const names=['Port Minnow','Hillpost','Bramblewick','Glasswater','High Lantern','Driftfleet'];
 const quests=[
  [],
  ['Postmistress Mallow',12,'Stamp collection','Complete a brass delivery with two escorts.','bracket','Our mailbags keep wandering off. Would you look after this one?','jobs','8 packed lunches','lunch',8],
  ['Moss, miller',3,'The missing flour','Clear Briar Wood.','clear','The drake nested in the wheel. Now the mill runs again, every loaf has a little too much spring.','route','30 wood','wood',30],
  ['Linn, lamp doctor',11,'A jar of daylight','Record 6 species in the aquarium.','fish','A sparkfin, a mirror and a little glass. Our children can read again after dark.','pier','12 potions','potions',12],
  ['Old Wick',7,'A familiar blade','Defeat the dragon on Starfall Peak.','clear','He recognized the old sword on your wall. You left it behind, and taught someone else to hold a shield. That’s how I knew you’d win.','route','100 gold','gold',100],
  ['Kit, the floating smith',14,'Salt in the fur','Clear the Endless Reef three times.','reef','Three new reefs on my map. Somewhere out there, there’s a fish with my name on it.','route','50 ore','ore',50]
 ];
 const wares=[[],[18,3,6,'ore','wood'],[17,8,4,'wood','ore'],[15,4,3,'shells','potions'],[24,2,3,'ore','lunch'],[19,1,24,'rare','gold']];
 function settlement(i){
  const [who,id,title,goal,kind,txt,how,gift,goods,n]=quests[i],done=S.flags['gift'+i];
  const ok=kind==='clear'?A.cleared(i):kind==='fish'?S.w.counts.filter(v=>v>0).length>=6:kind==='reef'?S.a.stats[5].win>=3:S.flags.bracket;
  return {who,id,title,goal,txt,how,gift,goods,n,done,ok}
 }
 function body(i,lead=''){
  const {who,id,title,goal,txt,how,gift,done,ok}=settlement(i),[icon,a,bv,src,dest]=wares[i];
  const path=how==='route'?'A:route:'+i:how==='jobs'?'T:jobs':'W:pier';
  const unit=(name,qty)=>qty+' '+({lunch:'packed lunches',rare:'rare fish'}[name]||name);
  const progress=i===3?' ('+S.w.counts.filter(v=>v>0).length+'/6)':i===5?' ('+S.a.stats[5].win+'/3)':'';
  return '<canvas id="village" width="192" height="76" aria-label="'+names[i]+'"></canvas>'+lead+
  '<div class="card"><div class="row">'+face(id,40)+'<div class="grow"><b>'+who+'</b><div class="gold">'+title+'</div></div></div><p>'+
  (done?txt:goal+progress+' Reward · '+gift)+'</p>'+(done?'':ok?b('gift:'+i,'Accept gift',4,'good wide'):b('go:'+path,how==='jobs'?'Job board':how==='pier'?'Visit pier':A.routes[i],1,'wide'))+'</div>'+
  '<div class="card"><h3>Local exchange</h3><p>'+num(S[src])+' '+src+' · '+num(S[dest])+' '+dest+'</p>'+
  b('exchange:'+i,unit(src,a)+' for '+unit(dest,bv),icon,'wide',S[src]<a&&shortfall({[src]:a}))+'</div>'
 }
 function view(i){
  if(i<2||i>=names.length||!A.open(i))return panel('Town closed',b('go:map','Map',1));
  return panel(names[i],body(i)+'<div class="grid">'+b('go:A:route:'+i,A.routes[i],2,'primary')+b('go:map','Map',1)+'</div>',0)
 }
 function act(k,i){
  if(!i||i>=names.length||(i===1?!S.flags.hill:!A.open(i)))return;
  if(k==='gift'){
   const {done,ok,goods,n,title,gift}=settlement(i);if(done||!ok)return;
   S.flags['gift'+i]=true;S[goods]+=n;sound('win');report(title,'Received '+gift+'.',i===1?'hill':'village:'+i)
  }else{
   const [,a,bv,src,dest]=wares[i];if(S[src]<a)return;
   S[src]-=a;S[dest]+=bv;sound('coin')
  }
  render()
 }
 // Tiny, deterministic landscapes in a 192-pixel viewport.
 function draw(i){
  if(PaperArt.village($('#village'),i))return;
  const g=$('#village').getContext('2d');
  let seed=i+9;const R=k=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296*k)|0;
  const r=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x|0,y|0,w|0,h|0)};
  const [sky,low,far,near,roof,lit,wall]=[
   [],['#55adf1','#caecff','#73a8ab','#428654','#bd5340','#ffb552','#ffdfa4'],
   ['#7cceca','#fff1a5','#4f9b76','#286953','#9f4d45','#f99957','#ffdb96'],
   ['#2577aa','#3fdacc','#27658c','#27406b','#204191','#72bcee','#adebdb'],
   ['#824192','#ff9b76','#90588d','#564d80','#674380','#ef92a7','#fee1df'],
   ['#1d295c','#6065a0','#414879','#303874','#c03d57','#fb7759','#ffe294']
  ][i],ink='#22213b',light='#fff9ca';
  r(0,0,192,76,sky);
  for(let y=0;y<60;y++){g.globalAlpha=y/62;r(0,y,192,1,low)}g.globalAlpha=1;
  for(let j=0;j<40;j++)r(R(192),R(30),i===5?1:3+R(14),1,i===5?light:'#ffffff64');
  for(let q=-9;q<=9;q++){const w=Math.sqrt(81-q*q);r(141-w,19+q,2*w,1,light)}
  for(let j=0;j<13;j++){
   const x=j*17,y=10+R(21),h=40+R(12);
   for(let k=0;k<h;k++){let a=k*.63;r(x-a,y+k,a*2+1,1,far);r(x-a,y+k,a,1,i===4&&k<7?light:'#15275235')}
  }
  const tree=(x,y,n)=>{
   r(x,y,2,n,'#41333a');
   for(let k=0;k<n-3;k++){const a=k*.29+Math.sin(k*.8)*1.3;r(x-a,y+k,a*2+2,1,near);r(x-a,y+k,a,1,i===4?'#fff8ea':'#ffffff30')}
  };
  for(let j=0;j<58;j++){const n=12+R(i===2?40:20);tree(R(192),53-n,n)}
  r(0,52,192,24,near);
  function house(x,y,w,h){
   r(x-1,y-1,w+2,h+2,ink);r(x,y,w,h,wall);r(x,y,w,3,'#77323777');r(x+w-4,y,4,h,'#61404f77');
   for(let q=0;q<9;q++){
    r(x+6-q,y-10+q,w-12+q*2,2,ink);r(x+7-q,y-10+q,w-14+q*2,1,q===0&&i===4?light:q%3?roof:lit)
   }
   for(let u=3;u<w-4;u+=6){r(x+u-1,y+3,5,7,ink);r(x+u,y+4,3,5,light);r(x+u+1,y+4,1,5,lit)}
   r(x+w/2-2,y+h-6,5,6,ink)
  }
  for(let j=0;j<8;j++){
   const x=j*26-4,n=11+R(10),y=52-n;
   house(x,y,20+R(6),n);
   if(i===3||j===3){house(x+4,y-13,15,14);r(x+11,y-30,1,8,ink);r(x+12,y-30,7,4,lit)}
  }
  for(let x=0;x<192;x+=9)r(x,53,8,3,ink);
  if(i===3||i===5||i===1&&S.flags.arrival==='fishing'){
   r(0,57,192,19,'#136a9b');
   for(let j=0;j<240;j++)r(R(192),57+R(19),1+R(7),1,[wall,near,'#5edbea'][R(3)]);
   for(let x=12;x<192;x+=54){r(x,63,25,3,ink);r(x+3,65,19,2,ink);r(x+10,45,1,18,ink);for(let n=0;n<13;n++)r(x+11,46+n,n,1,light)}
  }else{
   for(let j=0;j<180;j++)r(R(192),57+R(19),1+R(5),1,[far,near,lit][R(3)]);
   for(let j=0;j<9;j++)tree(R(192),52,21)
  }
  if(i===1&&S.flags.arrival!=='fishing'){
   const c=S.flags.arrival==='trade'?'#d69a53':S.flags.arrival==='pass'?'#f3cf96':'#98b1ca';
   for(let y=0;y<20;y++)r(88-y,56+y,12+2*y,1,y%4?c:ink)
  }
 }
 return {body,view,act,draw,names}
})();
