// Every three improvements raise the roof. Stats are fixed at departure,
// while deliveries use the service in place at the time of victory.
'use strict';
const Borough=(()=>{
 const sites=[
  ['Guildhall',13,'explore','A new bunk for the night post.','Extra HP','Travel grants','A second staircase has appeared beside the trophy cabinet. Our youngest apprentices insist it was always there.'],
  ['Foundry',6,'smith','The fire is cold. There is a cat in the chimney.','Weapon drills','Ore deliveries','We made the first bell entirely from broken swords. The cat sleeps inside it now.'],
  ['Bakehouse',5,'explore','The ovens need stone from the old breakwater.','Extra HP','Packed lunches','The smallest guests have asked for smaller pies. They would like to be able to finish a whole one.'],
  ['Fish stairs',9,'fish','Each stair carries the name of a vanished boat.','Extra MP','Fishing nets','We engraved a new name today. It belongs to the first boat to come back.'],
  ['Drill hall',7,'watch','The smallest sparring shield is a saucepan lid.','Weapon drills','Travel grants','Our last class didn’t have to borrow a single lid. The cook was a little disappointed.'],
  ['Lamplighters',10,'watch','Keep the lanterns lit on foggy nights.','Shield drills','Rescue kits','Tonight there were lights in the fog answering ours. A hundred tiny rowboats.'],
  ['Cloth market',8,'trade','Someone has to sew all those expedition flags.','Extra MP','Shell sales','The names of everyone we brought home run along the hem of the harbour flag.'],
  ['Shipwrights',12,'trade','They are building something much too big for the door.','Shield drills','Lumber rafts','We floated the shipyard out from under the hull. We had forgotten it was on a raft.']
 ];
 const goods=['gold','ore','lunch','fish','gold','potions','shells','wood'],rates=[55,3,1,4,55,1,4,5];
 const keys=['hp','atk','hp','mp','atk','def','mp','def'],scale=[4,1,4,2,1,1,2,1];
 const s=()=>S.x,t=()=>S.x.borough,lv=i=>s().lv[i],step=i=>Math.ceil(lv(i)/3),sum=()=>s().lv.reduce((a,b)=>a+b,0);
 const crewCap=()=>1+Math.floor(lv(7)/6)+(s().gondola===1?1:0);
 const jobs=[
  ['Sawmill','wood',18,'Ranger','explore'],['Quarry','ore',13,'Knight','smith'],['Night boats','fish',12,'Cook','fish'],['Glass beach','shells',17,'Mage','trade']
 ];
 const decorations=['Sailcloth','Bunting','Wishing lights','Fireflies','Shooting stars'];
 function init(){s().borough??={teams:[],policy:Array(8).fill(0),decor:0,work:0,route:0,hours:0}}
 function validate(ok,vec){
  const u=t();ok(vec(u.policy,8,1)&&vec([u.decor,u.route,u.hours,u.work],4,1e9)&&u.route<4&&u.hours<3&&u.decor<5);
  ok(Array.isArray(u.teams)&&u.teams.length<=4&&new Set(u.teams.map(p=>p.h)).size===u.teams.length);
  for(const p of u.teams)ok(G.heroes(p.h)?.away==='Outrider'&&vec([p.j,p.m],2,3)&&p.m<3&&p.left>0&&p.left<30000)
 }
 const cost=i=>{const n=lv(i)+1;return {gold:Math.ceil((28+5*i)*Math.pow(n,2.7)),wood:n*n+3,ore:Math.ceil(n*n*.7),shells:n<=3?0:4*n}};
 const format=o=>Object.entries(o).filter(([,n])=>n).map(([k,n])=>num(n)+' '+k).join(' · ');
 const service=(i,j)=>sites[i][4+j]+' · +'+(j?rates[i]*Math.max(1,step(i))+' '+goods[i]+' per win':scale[i]*Math.max(1,step(i))+' '+keys[i].toUpperCase());
 const news=()=>t().teams.length? t().teams.length+' working':sum()===96?'Fully restored':'Send outriders';
 function boost(){
  const a={hp:0,mp:0,atk:0,def:0};
  for(let i=0;i<8;i++)if(!t().policy[i])a[keys[i]]+=step(i)*scale[i];
  return a
 }
 function win(p){
  const delivery={};
  for(let i=0;i<8;i++)if(t().policy[i]&&lv(i)){
   const k=goods[i],n=step(i)*rates[i];S[k]+=n;delivery[k]=(delivery[k]||0)+n
  }
  if(Object.keys(delivery).length)p.loot.push('Town · '+format(delivery));
  tick(180)
 }
 function tick(dt){
  const u=t();
  for(const p of [...u.teams]){
   const before=Math.ceil(p.left/60);p.left-=dt;
   if(page==='X:crew'&&before!==Math.ceil(p.left/60)){const cell=$('[data-rider="'+p.h+'"]');if(cell)cell.textContent=Math.max(0,Math.ceil(p.left/60))}
   if(p.left>0)continue;
   const h=G.heroes(p.h),[name,k,,job,skill]=jobs[p.j],n=yieldOf(h,p.j,p.m);
   S[k]+=n;u.work++;h.away='';u.teams.splice(u.teams.indexOf(p),1);
   const xp=[26,250,920][p.m]*Math.min(55,h.lv);
   A.addXP(h,xp);P.gain(skill,[15,95,310][p.m]);
   report(name+' · '+h.name+' returned',n+' '+k+' delivered. '+(h.lv<200?xp+' XP. ':'')+(job===h.job?'Specialist bonus included.':''),'X:crew',true);
   if(!G.away&&page==='X:crew')render()
  }
 }
 const minutes=[10,90,480];
 const yieldOf=(h,j,m)=>Math.floor(jobs[j][2]*[1,6,21][m]*(1+(jobs[j][3]===h.job?.5:0)+lv(7)*.05));
 const skyline=(top,title)=>'<div class="x-sky"><canvas data-borough width="192" height="78" aria-hidden="true"></canvas><div><small>'+top+'</small><h3>'+title+'</h3></div></div>';
 // Hand-built pixel skyline. Windows switch on as buildings are funded.
 function draw(){
  const el=$('[data-borough]');if(!el?.getContext)return;
  if(PaperArt.borough(el,lv,step))return;
  const ctx=el.getContext('2d'),ink='#162444',gold='#ffe29b',pink='#fa897c',u=t();
  const box=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.floor(x),Math.floor(y),w,h)};
  const dot=(x,y,r,c)=>{for(let i=-r;i<=r;i++){const w=Math.floor(Math.sqrt(r*r-i*i));box(x-w,y+i,1+w*2,1,c)}};
  const grad=ctx.createLinearGradient(0,0,0,65);
  for(const [k,c] of [[0,'#192657'],[.6,'#815578'],[.8,'#dc7875'],[1,'#ffb675']])grad.addColorStop(k,c);
  box(0,0,192,78,grad);
  dot(159,17,10,'#fca37a');dot(159,16,9,'#ffdf99');
  for(let i=1;i<59;i++)box((i*47)%192,i*i%39,1,1,i%3?gold:'#fff');
  for(let x=0;x<192;x++)box(x,45+Math.sin(x/9)*5+Math.sin(x/4)*2,1,22,'#694060');
  for(let x=0;x<192;x+=3){
   const y=43+Math.sin(x/7)*3+Math.cos(x/2)*4;
   box(x,y,4,16,'#4b3459');box(x+1,y-2,1,3,'#4b3459')
  }
  box(0,65,192,15,'#215177');
  for(let i=0;i<86;i++)box(i*13%192,66+i%12,2+i%5,1,i%3?'#397595':'#ac8087');
  const roofs=['#bb5456','#6b5993','#45959a','#d88550'];
  for(let j=0;j<8;j++){
   const i=[4,6,2,0,1,3,5,7][j],x=1+24*j,w=8+(lv(i)%3),y=55-3*step(i)-[7,0,3,1,4,11,0,2][i];
   if(i===7){
    // A changing sail plan and a painted hull.
    box(x+11,y-10,2,20+step(i)*3,ink);
    for(let k=1;k<15;k++){
     const a=Math.ceil(k*.6);
     box(x+11-a,y-9+k,a,1,lv(i)?gold:'#b28587');
     if(k>3)box(x+13,y-9+k,a-2,1,lv(i)?pink:'#946579')
    }
    box(x+7,y-10,5,2,lv(i)?pink:'#953352');
    for(let k=0;k<5;k++)box(x+k,61+k,23-k*2,1,k===1?gold:ink);
    for(let k=0;k<step(i);k++)box(x+4+4*k,59,2,2,gold);
    continue
   }
   box(x,64,23,3,ink);box(x+2,67,2,5,ink);box(x+18,67,2,4,ink);
   box(x+1,y,20,65-y,ink);box(x+3,y+1,16,63-y,lv(i)?'#ac6461':'#594369');
   if(i===1||i===2){
    box(x+4,y-10,3,10,ink);box(x+3,y-11,5,2,'#903e56');
    if(lv(i))for(let k=0;k<3;k++)dot(x+6+k*2,y-14-k*4,1+k,'#fce3b875')
   }
   for(let k=0;k<w;k++){
    box(x+11-k,y-w+k,1+2*k,2,ink);
    if(k>1)box(x+12-k,y-w+k,2*k-2,1,!lv(i)?'#323052':k<4?gold:roofs[i%4])
   }
   box(x,y+1,22,2,ink);
   for(let yy=60;yy>y+3;yy-=6)for(let q=0;q<3;q++)box(x+5+5*q,yy-1,2,3,lv(i)?gold:(i+q)%4?'#493655':'#d58666');
   box(x+9,60,4,5,ink);
   if(i===5||i===0){
    box(x+6,y-7,11,7,ink);box(x+7,y-6,9,5,lv(i)?gold:'#a65a62');
    box(x+11,y-6,1,5,ink);box(x+5,y-9,13,2,ink);
    if(i===5&&lv(i))for(let k=0;k<25;k++)box(x+16+k,y-5-k/6,1,3+k/4,'#ffed9f52');
   }
   if(i===6||i===3)for(let k=0;k<7;k++)box(x+1+k*3,y+1,3,3+k%2,k%2?(lv(i)?gold:'#cf8581'):i===6?'#bd4658':'#45959a');
   if(i===4||i===2){
    dot(x+1,57,5,ink);dot(x+1,55,4,lv(i)?'#4e9c88':'#335570');box(x,59,2,6,ink)
   }
   if(lv(i)>=6){box(x+11,y-w-5,1,6,ink);box(x+12,y-w-5,5,3,lv(i)>=12?gold:pink)}
   if(u.decor===1)for(let k=0;k<5;k++)box(x+4*k,y+2+k%2,2,3,k%2?gold:'#63eee0');
   if(u.decor===2){box(x+20,y-1,1,8,ink);dot(x+20,y+6,2,gold)}
  }
  for(let j=0;j<7;j++)box(22+j*24,63,5,2,'#846071');
  if(u.decor===3)for(let i=0;i<52;i++)box(41*i%192,42+i*11%34,1,1,'#eaff88');
  if(u.decor===4)for(let j=0;j<5;j++)for(let k=0;k<10;k++)box(99+j*21-k,3+j*5+k/2,2,1,k===9?'white':gold)
 }
 function site(i){
  const a=sites[i],n=lv(i),fee=cost(i);
  return panel(a[0],skyline('Townscape · '+n+' / 12',a[0])+bar(n,12)+
   '<p>'+a[3]+'</p><div class="card"><b>'+(n?'Active service':'Choose a service for when you restore')+'</b><p>Switch freely. Stats apply on departure. Deliveries arrive on victory.</p>'+
   [0,1].map(j=>b('X:policy:'+i+':'+j,service(i,j),a[1],'wide '+(t().policy[i]===j?'on':''))).join('')+'</div>'+
   (n===12?'<div class="card"><b class="gold">Letter from the street</b><p>'+a[6]+'</p></div>':
   '<p>'+(n%3===0?(n?'Stronger service':'Start service')+' · ':'')+'+'+(n+1)*25+' trade XP. Services improve at levels 1, 4, 7 and 10.</p><p class="gold">'+shortfall(fee)+'</p>')+
   '<div class="grid">'+b('go:X:crew','Send outriders',11)+b('go:P:tree:'+a[2],'Trade tree',7)+'</div>',a[1],
   n===12?'':b('X:raise:'+i,(n?'Improve':'Restore')+' · '+format(fee),12,'wide primary',shortfall(fee)))
 }
 function crew(){
  const u=t(),m=u.hours,j=u.route,why=u.teams.length>=crewCap()?'All outriders are out. Recall one or wait for their return.':'';
  return panel('Outriders',skyline('Active · '+u.teams.length+' / '+crewCap(),'Shore patrols')+
   '<p>Works while away. Each expedition victory saves three minutes. Shipwright levels 6 and 12 add riders.</p>'+
   u.teams.map(p=>'<div class="row card">'+face(G.heroes(p.h).face,38)+'<div class="grow"><b>'+G.heroes(p.h).name+'</b><br>'+jobs[p.j][0]+' · <span data-rider="'+p.h+'">'+Math.ceil(p.left/60)+'</span>m</div>'+b('X:recall:'+p.h,'Recall',-1,'mini')+'</div>').join('')+
   '<div class="grid">'+jobs.map(([name],i)=>b('X:work:'+i,name,-1,j===i?'on':'')).join('')+'</div><div class="row">'+minutes.map((n,i)=>b('X:length:'+i,['10 min','90 min','8 hours'][i],-1,'grow '+(i===m?'on':''))).join('')+'</div>'+
   '<p>Tap a hero to send them for '+minutes[m]+' minutes. '+jobs[j][3]+' specialists bring home 50% more '+jobs[j][1]+'.</p>'+
   (A.freeHeroes().map(h=>b('X:out:'+h.id,face(h.face,32)+'<span class="grow">'+h.name+' · '+h.job+'</span>+'+yieldOf(h,j,m)+' '+jobs[j][1],-1,'wide x-line',why)).join('')||'<p>All heroes are away.</p>'),11)
 }
 function view(k,i){
  const u=t(),n=sum();
  if(k==='crew')return crew();
  if(k==='site'&&sites[i])return site(i);
  return panel('Townscape',skyline(n+' / 96 improvements','The upper harbor')+
   b('go:X:crew','Send outriders · '+u.teams.length+' / '+crewCap(),11,'wide good')+
   '<p>Pick a building to fund. Each can supply the town or strengthen your party.</p><div class="grid">'+sites.map(([name,icon],j)=>
    b('go:X:site:'+j,'<span class="grow">'+name+'<small>'+lv(j)+' / 12'+(!shortfall(cost(j))&&lv(j)<12?' · Ready':'')+'</small>'+bar(lv(j),12)+'</span>',icon,'x-line')).join('')+'</div>'+
   '<h3>Harbor festival</h3><p>Every 16 improvements unlocks new decorations for the waterfront. Switch for free.</p><div class="grid">'+decorations.map((a,i)=>b('X:decor:'+i,a+(i*16>n?' · '+i*16:''),-1,u.decor===i?'on':'',i*16>n&&'Make '+i*16+' improvements first.')).join('')+'</div>',12)
 }
 function act(k,i,j){
  const u=t();
  if(k==='raise'&&sites[i]&&lv(i)<12){
   const fee=cost(i);if(shortfall(fee))return true;
   for(const key in fee)S[key]-=fee[key];
   s().lv[i]++;P.gain(sites[i][2],25*lv(i));
   if(lv(i)===12)report(sites[i][0],sites[i][6],'X:site:'+i,true);
   sound('win');toast(sites[i][0]+' · Level '+lv(i))
  }else if(k==='policy'&&sites[i]&&[0,1].includes(j))u.policy[i]=j;
  else if(k==='decor'&&decorations[i]&&sum()>=16*i){u.decor=i;toast(decorations[i]+' on the waterfront.')}
  else if(k==='length'&&minutes[i])u.hours=i;
  else if(k==='work'&&jobs[i])u.route=i;
  else if(k==='out'&&u.teams.length<crewCap()&&A.freeHeroes().some(h=>h.id===i)){
   G.heroes(i).away='Outrider';u.teams.push({h:i,j:u.route,m:u.hours,left:minutes[u.hours]*60});
   toast(G.heroes(i).name+' set off for '+jobs[u.route][0]+'.')
  }else if(k==='recall'&&u.teams.some(p=>p.h===i)){
   const {j,m}=u.teams.find(p=>p.h===i),h=G.heroes(i);
   pop('Recall '+esc(h.name)+'?', '<p>Returning early gives up '+yieldOf(h,j,m)+' '+jobs[j][1]+' and the XP for this trip.</p><div class="grid">'+b('close','Keep working')+b('X:return:'+i,'Recall now',-1,'bad')+'</div>')
  }else if(k==='return'){
   closePop();
   if(u.teams.some(p=>p.h===i)){G.heroes(i).away='';u.teams=u.teams.filter(p=>p.h!==i)}
  }else return false;
  return true
 }
 return {init,validate,news,view,act,boost,win,tick,skyline,draw}
})();
