// The lower quay. Its cast, visitors and decorations come from the roster,
// the farm and the town you have already built. Only play time spent watching
// a homecoming counts towards it, so a battle report can stay open as long as
// you like. No new timers, rewards or fields travel with a save.
'use strict';
const HarborLife=(()=>{
 let stage,arrival,media,dirty=false;
 const seen=new WeakSet();
 function finish(p){
  if(!p?.done||!p.units?.length)return;
  arrival={owner:S,p,elapsed:0};
  dirty=page==='town'
 }
 function story(){
  const hour=Math.floor(S.clock/15+7)%24,night=hour<6||hour>=19;
  const p=arrival?.owner===S&&arrival.elapsed<8?arrival.p:S.a.list.find(p=>p?.done&&p.unread&&!seen.has(p));
  const party=(p?.units||[]).map(u=>G.heroes(u.id)).filter(h=>h&&!h.away).slice(0,3);
  const nell=p?.nell&&G.heroes(1);
  if(party.length&&nell&&!nell.away&&!party.includes(nell))party.push(nell);
  const available=S.heroes.filter(h=>!h.away||h.retired||h.away==='Training'||h.away==='Apprentice');
  const mentors=available.filter(h=>h.retired);
  const teacher=mentors.length?mentors[(S.day-1)%mentors.length]:available.find(h=>!h.away)||available[0];
  const student=available.find(h=>h.id===teacher?.retired?.student&&!h.retired)||
   available.find(h=>h!==teacher&&['Training','Apprentice'].includes(h.away));
  const visitor=Homestead.visitor(),bells=S.g.bells.length;
  const lesson=!!(student||teacher?.retired||S.built.includes('yard'));
  const part=party.length?'return':!teacher?'empty':hour>=6&&hour<10?'fish':hour>=10&&hour<16&&lesson?'lesson':night?'lamps':'supper';
  const stars=part==='return'?party:part==='lesson'?[teacher,student||{job:'Apprentice',id:100+S.day%6,name:'a new apprentice'}]:teacher?[teacher]:[];
  const leader=stars[0]?.name;
  const line={
   return:nell&&party.includes(nell)?'Nell waits at the gate for Pip, a spare pack over one shoulder.':p?.done==='Victory'?leader+' is home! '+(bells?'The ferry dips its flag in salute.':'Supper is on the house.'):leader+' is back. A hot meal is waiting at the inn.',
   fish:leader+' fishes before breakfast. The first catch always goes back.',
   lesson:leader+' shows '+stars[1]?.name+' when to Guard. The shield goes up just before the blow.',
   supper:leader+' brings supper down to the quay.',
   lamps:leader+' carries the last light down to the pier.',empty:'The innkeeper keeps supper warm for the crews.'
  }[part];
  const friend=visitor<0?'':' '+Homestead.name(visitor)+' '+(night?'curls up by the inn.':'waits for crumbs at the inn.');
  const boats=bells?' The bells have drawn '+(bells===1?'a pilgrim':bells+' pilgrims')+' to the harbor.':'';
  const letters=S.g.tales;
  const home=(letters[0]?.done?' Pip’s spare shields hang outside the yard.':'')+(S.roads?.mail===9?' Nell and her brother have hung their scarves together.':letters[1]?.done?' A red scarf flies above the gate.':'');
  return {p,part,stars,visitor,bells,night,text:line+friend+boats+home}
 }
 function news(){
  return S.flags.outing?'<p><b>On the quay</b> · '+esc(story().text)+'</p>':''
 }
 function html(){
  if(!S.flags.outing)return '';
  const q=story(),mode=q.night?'sleep':S.reduce?'':'peck';
  const friend=q.visitor<0?'':'<span class="hl-guest '+mode+'">'+Homestead.sprite(q.visitor,undefined,36,q.night)+'</span>';
  return '<div class="harbor-life" role="img" aria-label="'+esc(q.text)+'"><canvas aria-hidden="true"></canvas>'+friend+'</div>'
 }
 function busy(id){return page==='town'&&!!stage?.q.stars.some(h=>h.id===id)}
 function mount(){
  stage=null;dirty=false;
  if(arrival?.owner!==S)arrival=null;
  const el=$('.harbor-life'),c=el?.querySelector?.('canvas');
  if(!c?.getContext||!el.clientWidth)return;
  media??=typeof matchMedia==='function'?matchMedia('(prefers-reduced-motion: reduce)'):null;
  const q=story(),k=Paper.live?2*Math.min(3,window.devicePixelRatio||1):1;
  if(q.p){
   if(q.p!==arrival?.p)arrival={owner:S,p:q.p,elapsed:0};
   seen.add(q.p);
   if(q.part!=='return')arrival.elapsed=8
  }
  const sprite=document.createElement('canvas');sprite.width=sprite.height=32;
  stage={el,q,c,k,g:c.getContext('2d'),sprite,age:q.part==='return'?arrival.elapsed:S.clock,elapsed:0};
  resize()
 }
 function resize(){
  if(!stage)return;
  const {el,c,k}=stage,w=Math.round(el.clientWidth/2),h=Math.round(el.clientHeight/2);
  if(w===stage.w&&h===stage.h)return;
  stage.w=w;stage.h=h;c.width=w*k;c.height=h*k;
  draw(stage)
 }
 function tick(dt){
  if(modal.open)return;
  // An automatic party can come home while we are in town. Refresh the cast
  // and next-step button once after the expedition report has been filed.
  if(dirty){render();return}
  if(!stage)return;
  const m=stage;
  m.age+=dt;
  if(m.q.part==='return'&&arrival?.p===m.q.p)arrival.elapsed=m.age;
  if(S.reduce||media?.matches)return;
  if(m.q.part==='empty'&&!m.q.bells&&S.x.borough.decor<3)return;
  m.elapsed+=dt;
  if(m.elapsed>=.125){m.elapsed%=.125;draw(m)}
 }
 const ink='#291f37',gold='#ffc64a',ivory='#ffefa4',red='#ed5541',teal='#44d8ca';
 function draw(m){
  const {g,w,h,q,sprite,age}=m,still=S.reduce||media?.matches,t=still?0:age;
  const box=(x,y,a,b,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),a,b)};
  const line=(x,y,x1,y1,c)=>{
   const n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x),Math.abs(y1-y))));
   for(let i=0;i<=n;i++)box(x+(x1-x)*i/n,y+(y1-y)*i/n,1,1,c)
  };
  const star=(x,y,c)=>{box(x-2,y,5,1,c);box(x,y-2,1,5,c);box(x,y,1,1,'#fff')};
  const glow=(x,y)=>{box(x-4,y-4,9,9,'#ffbd341f');box(x-2,y-2,5,5,'#ffc03c56');box(x-1,y-1,3,3,gold);box(x,y,1,1,ivory)};
  const landscape=h<=195,small=h<240,size=landscape?12:small?14:Math.min(21,Math.round(w*.115));
  const person=(actor,x,y,dir,pose='',scale=1)=>{
   const s=Math.round(size*scale);
   g.save();g.translate(Math.round(x),Math.round(y));g.scale(dir,1);
   box(-s*.34,-1,Math.round(s*.68),2,'#38254183');
   if(Paper.stamp(g,actor,actor,pose==='rest'?0:t,pose,0,0,s*1.2,1,m.k)){g.restore();return}
   Players.actor(sprite.getContext('2d'),actor,pose==='rest'?-actor.id*.5:t,pose==='rest'?'walk':pose);g.imageSmoothingEnabled=false;g.drawImage(sprite,-Math.floor(s/2),-Math.round(.91*s),s,s);g.restore()
  };
  if(Paper.live)g.setTransform(m.k,0,0,m.k,0,0);g.imageSmoothingEnabled=false;g.clearRect(0,0,w,h);
  const {stars:[lead,student],part,bells}=q,decor=S.x.borough.decor;
  // Stories and investments leave their marks on the harbor itself.
  const marks=[S.g.tales[0]?.done,S.roads?.mail===9?2:S.g.tales[1]?.done?1:0,S.g.tales[2]?.done];
  if(!PaperArt.keepsakes(g,w,h,t,marks,S.g.projects,q.night)){
  if(S.g.tales[0]?.done){
   const x=w*.22,y=h*.52;
   box(x,y,19,3,ink);box(x+1,y,17,1,'#edb273');
   for(const i of [2,14])box(x+i,y+1,2,10,'#7e493f');
   for(let j=0;j<3;j++){
    const a=x+1+j*6,b=y+1+j;
    box(a,b,6,6,ink);box(a+1,b+1,4,4,[teal,red,gold][j]);
    box(a+2,b+1,1,3,ivory);box(a+2,b+6,2,1,ink)
   }
  }
  if(S.g.tales[1]?.done||S.roads?.mail===9){
   const x=w*.587,y=h*.19;
   box(x,y,2,20,ink);box(x,y,1,20,gold);
   for(let j=0;j<(S.roads?.mail===9?2:1);j++)for(let i=0;i<19;i++){
    const a=x+i,b=y+1+j*6+Math.sin(t*2-i*.5)*i/10;
    box(a,b,1,5,ink);box(a,b+1,1,3,i>11&&i%2?ivory:j?'#ff8969':red)
   }
  }
  if(S.g.tales[2]?.done){
   const x=w*.68,y=h*.45;
   box(x,y,2,13,ink);box(x-5,y,12,8,ink);box(x-4,y+1,10,6,ivory);
   line(x-3,y+5,x+3,y+2,'#ab6749');box(x+2,y+2,2,2,red)
  }
  const sites=[[.18,.72],[.07,.44],[.95,.58],[.79,.89]];
  S.g.projects.forEach((rank,i)=>{
   const [a,b]=sites[i],x=w*a,y=h*b;
   for(let j=0;j<rank;j++){
    const X=x+(i===2?-4:5)*j,Y=y+Math.sin(j*.85)*2;
    box(X,Y,6,5,ink);box(X+1,Y,4,3,['#7cb058','#d76134',ivory,'#91a9ba'][i]);
    if(q.night||rank===4)glow(X+2,Y-2)
   }
  });
  }
  // Each funded service hangs its colors on the high steps. A completed
  // street earns gold trim. Festival decorations spill down into the harbor.
  const lanes=S.x.lv;
  if(lanes.some(Boolean)){
   const first=w*.015,last=w*.226,y=h*.178;
   for(let i=0;i<8;i++){
    const x=first+(last-first)*i/8,z=y+4*Math.sin(Math.PI*i/8);
    line(x,z,first+(last-first)*(i+1)/8,y+4*Math.sin(Math.PI*(i+1)/8),ink);
    if(!lanes[i])continue;
    const shade=lanes[i]===12?gold:[red,teal,ivory][i%3];
    box(x,z+1,4,4,ink);box(x+1,z+1,2,3,shade);box(x+2,z+4,1,1,shade)
   }
  }
  if(decor===1||decor===2){
   for(let i=0;i<12;i++){
    const x=w*(.34+i*.031),y=h*.136+5*Math.sin(i*Math.PI/12);
    line(x,y,x+.031*w,h*.136+5*Math.sin((i+1)*Math.PI/12),ink);
    if(decor===2){if(i%2)glow(x,y+3)}
    else{box(x,y+1,4,3,i%3?red:gold);box(x+1,y+4,2,2,i%3?red:gold)}
   }
  }
  if(decor===3)for(let i=0;i<19;i++){
   const x=w*(.03+(i*41%26)/100)+Math.cos(t+i)*4,y=h*(.61+(i*17%22)/100)+Math.sin(t*.7+i)*5;
   if(Math.sin(i*7+t)>-.5)star(x,y,'#ecff82')
  }
  if(decor===4)for(let i=0;i<3;i++){
   const at=(t*.23+i/3)%1,x=w*(.78-at*.35),y=h*(.08+at*.095);
   if(at<.76){line(x,y,x+13,y-6,'#ffd184c0');star(x,y,ivory)}
  }
  if(q.night&&lanes[5])for(const [x,y] of [[.683,.689],[.853,.728],[.922,.707]])glow(w*x,h*y);
  // The pilgrim ferry gains a passenger with each bell. The shipwrights
  // repaint its hull, then gild its rail when the last improvement is made.
  if(bells){
   const phase=S.clock%45,travel=still||part==='return'?0:Math.max(0,Math.min(1,(phase-18)/7,(45-phase)/7));
   const x=Math.round(w*.913+Math.sin(t*.45)*3+(w*.12+20)*travel),y=Math.round((landscape?h-38:h*(small ? .79 : .832))+Math.sin(t*2)*.75);
   const dip=part==='return'&&q.p.done==='Victory'&&!still&&age<2?Math.round(Math.sin(age*Math.PI/2)*3):0;
   if(!PaperArt.ferry(g,x,y,dip,bells,q.night,t)){
   box(x-11,y+1,23,2,'#194c68');box(x-14,y+2,8,1,'#d0fffa');box(x+5,y+3,8,1,'#a1edef');
   box(x-1,y-22,2,19,ink);box(x,y-21,1,17,'#ab5941');
   box(x+1,y-22+dip,7,4,ink);box(x+1,y-22+dip,6,3,red);box(x+2,y-21+dip,2,1,ivory);
   for(let j=0;j<10;j++){
    const a=1+Math.floor(.82*j);
    box(x-a-1,y-19+j,a+1,1,ink);box(x-a,y-19+j,a,1,j%4?ivory:gold);
    if(j>2){box(x+1,y-19+j,a,1,ink);box(x+1,y-19+j,a-1,1,ivory)}
   }
   for(let i=0;i<Math.min(5,bells);i++){
    const px=x+[0,-4,4,-8,8][i];
    box(px-1,y-8,3,5,ink);box(px,y-7,1,1,'#ffcd93');box(px-1,y-9,3,2,[gold,teal,red,'#eac7fe',ivory][i]);box(px,y-5,2,1,red)
   }
   for(let j=0;j<5;j++){box(x-13+j,y-4+j,27-2*j,1,ink);if(j<4)box(x-11+j,y-4+j,23-2*j,1,!j?(lanes[7]===12?gold:ivory):lanes[7]?teal:'#bc5447')}
   }
   if(q.night)glow(x-11,y-6)
  }
  if(!lead)return;
  // Keep the garden path free if a player built a track on it.
  const crowded=S.plots[7]||S.plots[6];
  const road=landscape ? h-45 : h*(S.plots[7]||small ? .74 : .775);
  const center=w*(landscape ? .666 : crowded ? (small ? .72 : .536) : .462);
  if(part==='return'){
   const win=q.p.done==='Victory',walk=still?1:Math.min(1,age/2.35);
   for(const [i,personage] of q.stars.entries()){
    const here=q.p.nell&&personage.id===1;
    const x=here?center-size*.6:(1-walk)*w*.74+center*walk+(i-(q.stars.length-1)/2)*size*.72+(q.p.nell?size*.72:0);
    const y=road-(here?0:1-walk)*.08*h-i%2*2;
    person(personage,x,y,here?1:-1,here?'cheer':walk<1?'walk':win?(age%3<.75||still?'cheer':''):'tired');
    if(win&&(still||age<5))star(x-4,y-size-1+Math.sin(t*3+i),gold)
   }
  }else if(part==='lesson'){
   const beat=still?1.72:t%3.6,x=center;
   person(lead,x-size*.51,road,1,beat<1?'':beat<1.6?'wind':beat<1.92?'attack':beat>2.7?'cheer':'');
   person(student,x+size*.56,road,-1,beat>=1.32&&beat<2.3?'brace':beat>2.8?'cheer':'',.88);
   if(beat>=1.6&&beat<1.92)star(x+2,road-size*.41,ivory)
  }else if(part==='fish'||part==='lamps'){
   const x=w*(landscape ? .66 : small ? .836 : .857),y=landscape?road:h*.718;
   person(lead,x,y,1,'rest');
   if(part==='fish'){
    const nibble=Math.sin(t*2.4)>.72?1:0;
    line(x+3,y-6,x+16,y-17+nibble,ink);line(x+16,y-17+nibble,x+20,y+9,'#fffbdebc');
    box(x+19,y+8+nibble,3,3,red);box(x+18,y+10+nibble,6,1,'#abfff7')
   }else{box(x+5,y-9,5,7,ink);glow(x+7,y-6)}
  }else{
   const x=center;
   person(lead,x,road,-1,'rest');box(x-12,road-6,9,2,ink);box(x-11,road-7,7,2,ivory);box(x-10,road-8,5,2,'#e58336')
  }
 }
 return {html,mount,resize,tick,finish,busy,news}
})();
