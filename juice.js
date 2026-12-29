// Presentation only. A turn is resolved and saved immediately. Keep the previous
// arena alive for its follow-through, never wait for an animation to accept input.
const Juice=(()=>{
 const clips={swing:[.04,.5,.38],hit:[1.36,.4,.62],shield:[2.73,.56,.44],bash:[4.14,.5,.64],arrow:[5.52,.46,.6],magic:[6.92,.59,.54],heal:[8.33,.92,.5],fire:[9.7,1.17,.36],pop:[11.12,.4,.65],forge:[12.45,.72,.38],coin:[13.91,1.12,.36],step:[15.34,.29,.35],wood:[16.74,.5,.55],boom:[18.12,1.1,.46],splash:[20.05,.85,.8]};
 let loading,samples,arena,movie,town,lastDraw=0,system;
 const quiet=()=>S.reduce||system?.matches;
 const colors=['#fffce1','#ffda72','#ff9e59','#78ffe2','#94ccff','#d598ff','#ff7869'];
 function prime(){
  if(!ctx||loading||!S.sound||typeof fetch!=='function')return;
  const src=$('#minnowFx')?.src;if(!src)return;
  loading=fetch(src).then(r=>r.arrayBuffer()).then(buf=>ctx.decodeAudioData(buf)).then(a=>samples=a).catch(()=>{loading=null})
 }
 function cue(kind,rate=1,vol=1){
  if(G.away||typeof window==='undefined'||document.hidden)return;
  if(kind==='forge')burst('forge');
  if(!S?.sound)return;
  if(!ctx){sound('tap');if(!ctx)return}
  if(kind==='win'||kind==='level'){
   const t=ctx.currentTime;
   [523,659,784,1046].forEach((n,i)=>{
    const o=ctx.createOscillator(),g=ctx.createGain(),at=t+.075*i;
    o.type='triangle';o.frequency.value=n*(kind==='level'?1.25:1);
    g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(.093*vol,at+.008);g.gain.exponentialRampToValueAtTime(.0001,at+.34);
    o.connect(g).connect(ctx.destination);o.start(at);o.stop(at+.4)
   });return
  }
  if(!clips[kind]||!samples)return;
  const [start,len,loud]=clips[kind],s=ctx.createBufferSource(),g=ctx.createGain(),t=ctx.currentTime;
  rate=Math.max(.5,Math.min(rate,2));s.buffer=samples;s.playbackRate.value=rate;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(loud*vol,t+.006);g.gain.setValueAtTime(loud*vol,t+len/rate*.7);g.gain.linearRampToValueAtTime(0,t+len/rate);
  s.connect(g).connect(ctx.destination);s.start(t,start,len)
 }
 function actor(h){
  return {...h,weaponColor:Kit.equipName(h,0)?.color,shieldColor:Kit.equipName(h,1)?.color,coat:Kit.equipName(h,3)?.color}
 }
 function makeCanvas(size,cls){
  const c=document.createElement('canvas');c.className=cls;c.width=c.height=size;c.setAttribute('aria-hidden','true');return c
 }
 const fightSize=typeof ResizeObserver==='undefined'?null:new ResizeObserver(entries=>{
  if(!arena||!entries.some(entry=>entry.target===arena.el))return;
  for(const a of Object.values(arena.slots))if(a.paper){
   Paper.fit(a);
   if(!a.paper.last)Paper.idle(a,quiet()?0:performance.now()/1000)
  }
 });
 function mountFight(el,p){
  el.classList.toggle('j-party',p.units.length>1);
  fightSize?.observe(el);
  const slots={};
  const attach=(node,key,unit,h)=>{
   if(!unit)return;
   const a=slots[key]={node,boss:!h&&p.w===10&&key==='f0',hp:unit.hp,max:unit.max,base:unit.hp,hero:!!h,key,mob:unit.key,guard:unit.guard,lv:h?.lv};
   if(h){
    a.h=actor(h);
    const c=makeCanvas(32,'j-hero');a.ctx=c.getContext('2d');node.querySelector('svg')?.replaceWith(c);
    node.classList.toggle('j-active',p.units[p.a]?.id===unit.id);
    node.querySelector('.pic')?.remove();
    Players.actor(a.ctx,a.h,0,!a.hp?'down':unit.guard?'brace':'')
   }else{
    node.classList.add('j-'+unit.key);
    if(p.w===10&&Atlas.trails[p.chart]?.boss){
     const crown=document.createElement('i');crown.className='j-crown';node.append(crown)
    }
    if(unit.heavy&&!unit.stun)node.classList.add('j-charge');
    if(unit.hp<unit.max*.36)node.classList.add('j-wound');
    if(unit.arm&&unit.hp<unit.max*.5)node.classList.add('j-crack')
   }
   Paper.mount(node,a,unit,{bell:!!node.querySelector('.a-bell'),sky:node.classList.contains('a-sky'),elite:p.w%5===0,r:p.r,i:+key.slice(1),night:p.night,isle:p.voyage&&key==='f0'?p.voyage.id:-1});
   const m=document.createElement('i');m.className='j-meter';m.innerHTML='<i></i><i></i>';node.append(m);a.bar=m;
   m.style.setProperty('--hp',unit.hp/unit.max*100+'%')
  };
  el.querySelectorAll('.a-person').forEach((node,j)=>{
   const u=p.units[j];attach(node,'h'+u.id,u,G.heroes(u.id))
  });
  el.querySelectorAll('.a-mob').forEach(node=>{
   const i=+(node.dataset.foe??node.dataset.do.split(':').pop());attach(node,'f'+i,p.foes[i])
  });
  if(Atlas.valid(p.chart)){
   const region=Atlas.trails[p.chart].region;
   const sky=document.createElement('div');sky.className='j-sky';
   for(let i=0;i<11;i++){
    const dot=document.createElement('i');
    dot.style.cssText='left:'+((23*i+p.chart)%100)+'%;top:'+((17*i+25)%67)+'%;animation-delay:-'+(i*.76)+'s;animation-duration:'+(4+i%5)+'s;background:'+['#ffffd5','#f1652a','#fff2f3','#fed757','#ffac43','#9efff4','#fff','#ffe890','#fff','#fff4ac','#ffda60','#fff6c5'][region];
    sky.append(dot)
   }
   el.append(sky)
  }
  arena={el,p,slots,events:[],page,quick:p.mode===2&&p.turns>9&&p.w%5!==0}
 }
 const visible=p=>arena&&arena.p===p&&arena.page===page&&!G.away;
 function move(p,u,k,f,effect){
  if(!visible(p))return;
  const a=arena,idx=p.foes.indexOf(f);
  a.events.push({src:'h'+u.id,dst:'f'+idx,k,effect});
  a.foes=p.foes;a.before=p.foes.map(f=>f.hp);
  a.healed=p.units.map(u=>u.hp);
 }
 function strike(p,f,u,dmg,perfect){
  if(!visible(p))return;
  arena.events.push({src:'f'+p.foes.indexOf(f),dst:'h'+(perfect&&!u.guard?u.covered-1:u.id),dmg,perfect,blocked:u.guard,heavy:f.heavy,k:-1})
 }
 function hurt(p,u,n,via){
  if(!visible(p))return;
  const ev=arena.events.at(-1);
  if(ev?.k===-1&&!ev.perfect&&ev.dst==='h'+u.id&&ev.hit==null)ev.hit=n;
  else arena.events.push({src:'h'+u.id,dst:'h'+u.id,k:-2,hit:n})
 }
 function before(){
  movie?.layer?.remove();movie?.el.remove();movie=null;townSize?.disconnect();town=null;fightSize?.disconnect();
  const old=arena;arena=null;
  if(!old?.events.length||old.page!==page||!old.el.isConnected)return;
  const {p,slots,events,el}=old;
  const rect=el.getBoundingClientRect(),outer=view.getBoundingClientRect();
  if(rect.width<10||rect.height<10)return;
  const x=rect.left-outer.left,y=rect.top-outer.top;
  old.screen=el.closest('.a-fight');old.w=el.clientWidth;old.h=el.clientHeight;
  for(const a of Object.values(slots)){
   const r=a.node.getBoundingClientRect();a.x=r.left-rect.left+r.width/2;a.y=r.top-rect.top+r.height*.53;a.size=r.height;
  }
  // Capture deltas on both sides of the enemy turn, including splash, recoil,
  // poison and counters. Never guess a number from an attack animation.
  const first=events[0];first.deltas=[];
  const last=events.at(-1);last.deltas??=[];
  old.foes?.forEach((f,j)=>{
   const key='f'+j,a=slots[key];if(!a)return;
   if(a.base!==old.before[j])first.deltas.push([key,old.before[j]-a.base]);
   if(old.before[j]!==f.hp){
    const e=events.find(e=>e.src===key&&e.perfect)||last;
    (e.deltas??=[]).push([key,f.hp-old.before[j]])
   }
  });
  p.units.forEach((u,j)=>{
   const key='h'+u.id,a=slots[key];if(!a)return;
   const healed=(old.healed?.[j]??a.base)-a.base;
   if(healed)first.deltas.push([key,healed]);
   const lv=G.heroes(u.id).lv;if(lv>a.lv)a.up=lv;
  });
  let start=0;
  for(const e of events){
   e.start=start;e.beat=start+(e.k===9?310:e.k===4?208:e.k<0?122:154);
   start=e.beat+(e.k<0?115:174)
  }
  old.end=start+(p.done?465:158);
  // Leave a fallen puppet on stage long enough to see it drop.
  if(old.foes?.some((f,j)=>f.hp<=0&&slots['f'+j]?.paper&&slots['f'+j].base>0))old.end+=300;
  old.start=performance.now();old.speed=(quiet()?1.8:S.fast?2.1:old.quick?1.3:1)*Paper.pace;
  old.c=makeCanvas(1,'j-plane');old.c.width=old.w*2;old.c.height=old.h*2;old.ctx=old.c.getContext('2d');old.ctx.scale(2,2);
  el.querySelectorAll('[id]').forEach(n=>{if(n.id==='a-region')n.classList.add('j-plane','j-region');n.removeAttribute('id')});
  el.querySelectorAll('[data-do]').forEach(n=>n.removeAttribute('data-do'));
  el.setAttribute('aria-hidden','true');el.inert=true;
  el.style.cssText+=';position:absolute;z-index:6;pointer-events:none;left:'+x+'px;top:'+y+'px;width:'+rect.width+'px;height:'+rect.height+'px';
  el.append(old.c);old.particles=[];old.words=[];movie=old
 }
 function mounted(){
  if(typeof window==='undefined')return;
  system??=window.matchMedia?.('(prefers-reduced-motion: reduce)');
  root.classList.toggle('j-reduced',!!quiet());
  if(movie){
   // At a wave break the next page has completely different controls. Cover
   // the full view during the final hit so two screens never share a frame.
   if(!view.querySelector('.a-fight .a-scene')){
    const layer=document.createElement('div');movie.layer=layer;
    layer.className='j-transition';
    const panel=movie.screen;
    panel.inert=true;panel.setAttribute('aria-hidden','true');
    panel.querySelectorAll('[data-do]').forEach(n=>n.removeAttribute('data-do'));
    movie.el.removeAttribute('style');layer.append(panel);view.append(layer);
    layer.addEventListener('click',()=>{if(movie?.layer===layer){finish(movie);movie=null}})
   }else view.append(movie.el)
  }
  if(page==='town')mountTown();
  else if(page.startsWith('A:fight:')){
   const p=S.a.list[+page.slice(-1)],el=view.querySelector('.a-scene:not([aria-hidden])');
   if(el&&p?.units)mountFight(el,p)
  }
 }
 function line(c,x,y,X,Y,w,col){
  c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=col;c.lineWidth=w;c.stroke()
 }
 function ring(c,x,y,r,w,col){
  c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.strokeStyle=col;c.lineWidth=w;c.stroke()
 }
 function spray(m,x,y,n,base,at,dir=0){
  if(quiet())return;
  for(let j=0;j<n;j++){
   const angle=j*2.4,speed=10+j*37%45;
   m.particles.push({x,y,at,dx:Math.cos(angle)*speed+dir*18,dy:Math.sin(angle)*speed-24,col:colors[j%3?base:0],size:2+j%4})
  }
 }
 function word(m,a,text,col,at,offset=0){
  m.words.push({x:a.x,y:Math.max(37,a.y-Math.min(a.size*.47,52)-10-offset),text,col,at})
 }
 function impact(m,e,t){
  const {slots}=m,a=slots[e.src],b=slots[e.dst]||a,k=e.k;
  if(!a||!b)return;
  const heal=[3,6,8,12,14,16,18,21].includes(k),big=k===4||k===9||e.heavy;
  e.played=true;
  if(e.perfect||big||e.hit) pulse(e.perfect?[10,24,13]:big?22:7);
  cue(e.perfect?'shield':k===1?'wood':heal?'heal':k===9?'boom':k===4?'bash':k===7?'fire':'hit',big?.86:1,1);
  if(e.perfect){
   word(m,b,'BLOCK '+Math.ceil(e.dmg),colors[1],t,18);spray(m,b.x+14,b.y,25,1,t,1);b.guard=true;b.skid=t
  }else if(k===1){a.guard=true;word(m,a,'GUARD',colors[4],t)}
  else if(e.blocked)word(m,b,'BLOCK',colors[4],t,18);
  if(e.hit)(e.deltas??=[]).push([e.dst,-Math.min(b.hp,e.hit)]);
  for(const [key,delta] of e.deltas||[]){
   const d=slots[key];if(!d)continue;
   const good=delta>0,ret=e.perfect&&!d.hero;
   d.hp=Math.min(d.max,Math.max(0,d.hp+delta));d.bar.style.setProperty('--hp',d.hp/d.max*100+'%');
   if(!good){
    d.hit=t;d.push=(d.hero?-1:1)*(big?14:8);
    if(d.boss&&!d.hp){
     m.finishAt=t;m.center=d;d.push=19;
     cue('boom',.74,.85);pulse([27,47,26])
    }
   }
   word(m,d,(ret?'Counter ':'')+(good?'+':'')+(delta<0?'−':'')+Math.ceil(Math.abs(delta)),colors[good?3:ret||k===9?1:d.hero?6:0],t);
   spray(m,d.x,d.y,good?9:big?24:13,good?3:k===7?2:k===9?5:1,t,good?0:d.hero?-1:1);
   if(ret)cue('swing',1.2)
  }
  // Only the presentation clock pauses. The simulation and tap handlers
  // keep running, and a fresh command can always skip the follow-through.
  if(!quiet()&&!S.fast){
   const final=m.finishAt===t;
   if(final||e.perfect||k===9||k===4||e.heavy){
    m.holdUntil=t+(final?85:e.perfect?50:30);
    m.holdAt=t;
    if(final||!e.perfect&&!heal)m.shock=t
   }
  }
 }
 function paintFight(m,t){
  const {ctx:c,slots,w,h}=m;
  const calm=quiet();
  c.clearRect(0,0,w,h);
  for(const a of Object.values(slots)){a.dx=0;a.dy=0;a.pose=a.guard?'brace':'';a.rot=0}
  for(const e of m.events){
   const a=slots[e.src],b=slots[e.dst]||a,k=e.k,dt=t-e.start,u=t-e.beat;
   if(dt<0||!a)continue;
   if(!e.on){e.on=true;if(k!==1&&k!==-2)cue(k===5||k===13?'arrow':k===7||k===9?'magic':a.mob==='dragon'&&e.heavy?'fire':'swing',k===4?.7:1,.8)}
   if(!e.played&&u>=0)impact(m,e,t);
   if(u>240||calm||k===-2)continue;
   const brace=k===1,heal=[3,6,8,12,14,16,18,21].includes(k),bow=k===5||k===13,spell=k===7||k===15||k===17||k===9,fire=a.mob==='dragon'&&e.heavy;
   const ranged=heal||bow||spell||fire;
   const wait=k===9?145:k<0?52:80,wind=Math.min(1,dt/wait),lunge=Math.min(1,Math.max(0,(dt-wait)/(e.beat-e.start-wait))),ease=Math.pow(Math.max(0,1-(u-46)/194),1.8),back=Math.min(1,ease),dir=k<0?-1:1;
   a.pose=brace?'brace':bow?'bow':spell||heal?'spell':lunge<.5?'wind':'attack';a.phase=lunge;
   a.dx=brace?-4*back:(-7*dir*wind*(1-lunge)+lunge*(ranged?6*dir:b.x-a.x-dir*(a.size+b.size)*.29))*back;
   a.dy=brace?2:wind*(1-lunge)*3-Math.sin(lunge*Math.PI)*(k<0?21:10)-back*lunge*3;
   a.rot=brace?-6:(lunge*17-7*wind)*back*dir;
   const x=a.x+a.dx+dir*a.size*.29,y=a.y+a.dy;
   if(brace){
    ring(c,x,y,12+14*wind,3,'#6bdcff');continue
   }
   if(k===9){
    c.fillStyle='rgba(10,6,45,'+(.43*back)+')';c.fillRect(0,0,w,h);
    for(const d of Object.values(slots))if(d.hero&&d.hp){
     d.dy=-10*back;d.pose='cheer';
     line(c,d.x,d.y,x+10,y-23,3,'#7efaff');sprinkle(c,d.x,d.y,t,5)
    }
   }
   if(heal){for(const d of Object.values(slots))if(d.hero)sprinkle(c,d.x,d.y,t,3)}
   else if(ranged){
    if(u<60){
     const targets=bow?Object.values(slots).filter(d=>!d.hero):[b];
     for(const d of targets){
      const X=x+(d.x-x)*lunge,Y=y+(d.y-y)*lunge-26*Math.sin(lunge*Math.PI);
      if(bow){line(c,X-19,Y+2,X,Y,2,'#ffe488');line(c,X-5,Y-3,X+1,Y,3,'white')}
      else{
       const col=colors[k===9?4:fire||k===7?2:5];
       line(c,x,y,X,Y,9,col);line(c,x,y,X,Y,4,'#fffada');ring(c,X,Y,7+wind*4,6,col);sprinkle(c,X,Y,t,fire?2:4)
      }
     }
    }
   }else if(lunge>.25&&u<105){
    const end=-1.4+2.72*lunge;
    c.beginPath();c.arc(x,y,Math.max(14,a.size*.35),dir>0?-1.4:Math.PI-end,dir>0?end:Math.PI+1.4);
    c.strokeStyle=k===4?'#ffb353':'#fff8be';c.lineWidth=k===4?8:4;c.stroke()
   }
   if(u>=0&&u<166&&!brace&&!heal){
    const hit=1-u/166,s=e.perfect?1.22:1,side=b.hero?1:-1;
    c.save();c.translate(b.x+side*b.size*.14,b.y);c.globalAlpha=hit;
    c.rotate(-side*.32);c.scale(s,s);
    if(e.perfect){
     c.beginPath();c.moveTo(-16,-19);c.quadraticCurveTo(0,-14,16,-19);c.quadraticCurveTo(19,8,0,21);c.quadraticCurveTo(-19,8,-16,-19);
     c.fillStyle='#48c9e48a';c.fill();c.strokeStyle='#ffec91';c.lineWidth=3;c.stroke()
    }else{
     c.beginPath();
     for(let j=0;j<16;j++){
      const dist=(j%2?5:j%4===0?23:14)*(1.33-hit*.65)*(e.heavy||k===4?1.33:1);
      c.lineTo(Math.cos(j*Math.PI/8)*dist,Math.sin(j*Math.PI/8)*dist)
     }
     c.closePath();c.fillStyle=fire?'#ffd764':'#fff5cf';c.fill();c.strokeStyle=b.hero?'#ee704b':'#ffbd48';c.lineWidth=2;c.stroke()
    }
    c.restore()
   }
   if(e.perfect&&u>=0)ring(c,b.x+12,b.y,16+u/7,Math.max(1,6-u/45),'#ffe078')
  }
  if(!calm&&m.center&&t-m.finishAt<390){
   const v=(t-m.finishAt)/390,x=m.center.x,y=m.center.y;
   c.globalAlpha=1-v;
   ring(c,x,y,9+88*Math.sqrt(v),Math.max(1,8-7*v),'#ffda72');
   for(let j=0;j<8;j++){
    const dx=Math.cos(j*.7854),dy=Math.sin(j*.7854),r=14+v*66;
    line(c,x+r*dx,y+r*dy,x+(r+14)*dx,y+(r+14)*dy,3,'#fffce1')
   }
   c.globalAlpha=1
  }
  for(const a of Object.values(slots)){
   const hit=t-a.hit,skid=t-a.skid;
   if(!calm&&hit<230){
    a.dx+=a.push*Math.min(1,hit/44)*(1-Math.max(0,hit-70)/160);a.rot+=a.push*.65
   }
   if(!calm&&skid<200){a.dx-=6*(1-skid/200);a.pose='brace';c.fillStyle='#ffe7b0';c.fillRect(a.x-skid*.16,a.y+a.size*.4,5,3)}
   const n=a.node;
   n.style.zIndex=a.pose||a.dx?'2':'';
   n.style.transform='translate('+a.dx+'px,'+a.dy+'px) rotate('+a.rot*(a.paper?.3:1)+'deg)';
   n.style.filter=!calm&&hit<70?'brightness(2.4) saturate(.3)':'';
   if(a.hp===0&&!a.hero)n.style.opacity=a.paper?Math.max(0,Math.min(1,(520-hit)/160)):Math.max(0,1-hit/170);
   if(a.paper){
    const won=a.hero&&m.p.done==='Victory'&&t>m.end-430;
    Paper.paint(a,t/1000,!a.hp?'down':won?'cheer':!calm&&hit<230&&(!a.pose||a.pose==='brace'&&!a.guard)?'hurt':a.pose||(n.classList.contains('j-charge')?'wind':''),a.phase)
   }else if(a.hero)Players.actor(a.ctx,a.h,t/1000,!a.hp?'down':m.p.done==='Victory'&&t>m.end-430?'cheer':a.pose,a.phase)
  }
  if(!calm&&S.shake&&t-m.shock<145)m.el.style.transform='translate('+(Math.sin((t-m.shock)/9)*3|0)+'px,'+(Math.cos((t-m.shock)/7)*2|0)+'px)';
  else m.el.style.transform='';
  for(const p of m.particles){
   const v=(t-p.at)/370;if(v>1)continue;
   c.globalAlpha=1-v;c.fillStyle=p.col;c.fillRect(p.x+p.dx*v,p.y+p.dy*v+52*v*v,p.size,p.size)
  }
  c.globalAlpha=1;
  for(const o of m.words){
   const v=Math.min(1,(t-o.at)/480);
   c.globalAlpha=Math.min(1,3*(1-v));const size=calm?16:Math.round(16+Math.max(0,1-v*5)*6);
   c.font='900 '+size+'px Head, Body, sans-serif';c.textAlign='center';c.lineJoin='round';
   const edge=c.measureText(o.text).width/2+6,X=Math.max(edge,Math.min(w-edge,o.x)),Y=Math.max(20,o.y-(calm?0:26*Math.sqrt(v)));
   c.strokeStyle='#151935';c.lineWidth=4;c.strokeText(o.text,X,Y);c.fillStyle=o.col;c.fillText(o.text,X,Y)
  }
  c.globalAlpha=1
 }
 function sprinkle(c,x,y,t,col){
  for(let i=0;i<10;i++){
   const f=((t+i*97)%410)/410,u=x+Math.sin(i*5)*(1-f)*32,v=y-f*30+14;
   c.fillStyle=colors[i%2?0:col];c.fillRect(u-2,v,5,2);c.fillRect(u,v-2,2,5)
  }
 }
 let founder,foot=0;
 // Rotation and a changing expedition prompt can both resize the harbor.
 // Keep the actors at their current positions and resize only the drawing buffers.
 const townSize=typeof ResizeObserver==='undefined'?null:new ResizeObserver(()=>{
  if(!town)return;
  sizeTown(town);
  HarborLife.resize()
 });
 function sizeTown(m){
  const w=Math.max(1,Math.round(m.host.clientWidth*.86)),h=Math.max(1,Math.round(m.host.clientHeight*.86));
  if(w===m.w&&h===m.h)return;
  m.w=w;m.h=h;m.c.width=w*m.k;m.c.height=h*m.k;
  paintTown(m,performance.now())
 }
 function mountTown(){
  const host=$('#harbor');if(!host)return;
  const c=makeCanvas(32,'j-town');
  const k=Paper.live?Math.min(3,window.devicePixelRatio||1):1;
  host.insertBefore(c,host.querySelector('.anch'));
  const active=S.heroes.filter(h=>(!h.away||h.retired||['Training','Apprentice'].includes(h.away))&&!HarborLife.busy?.(h.id)).slice(0,6);
  const people=active.map(actor);
  for(const p of S.a.list)if(p&&!p.done&&p.turns<4)for(const u of p.units)people.push({...actor(G.heroes(u.id)),out:true});
  if(!founder)founder={x:S.walk?.x||45,y:S.walk?.y||65};
  town={k,host,c,ctx:c.getContext('2d'),people,sprite:makeCanvas(32,''),last:performance.now(),at:performance.now()};
  sizeTown(town);townSize?.observe(host)
 }
 function paintTown(m,t){
  const {ctx:g,people,sprite,w,h,k}=m,dt=Math.min(65,t-m.last);
  m.last=t;g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,w,h);g.imageSmoothingEnabled=false;
  const draw=(x,y,d,person,pose,scale=1)=>{
   const size=Math.max(26,Math.min(w/8,h/9,46))*scale;
   g.save();g.translate(x*w/100,y*h/100);g.scale(d,1);g.fillStyle='#331c2b61';g.beginPath();g.ellipse(0,0,size*.31,size*.074,0,0,7);g.fill();
   if(Paper.stamp(g,person,person,t/1e3,pose,0,0,size*1.12,1,3*k)){g.restore();return}
   Players.actor(sprite.getContext('2d'),person,t/1e3,pose);g.imageSmoothingEnabled=false;
   g.drawImage(sprite,-size*.5,-size*.92,size,size);g.restore()
  };
  const still=quiet(),clock=still?0:t*.001;
  for(const [i,p] of people.entries()){
   const practicing=['Training','Apprentice'].includes(p.away);
   if(p.out){const f=still?1:(t-m.at)/2800;if(f<1)draw(40+69*f-i*5,61+7*f,1,p,'walk',.82);continue}
   if(practicing)draw(42+i*3,35,1,p,clock%1<.4?'wind':clock%1<.65?'attack':'',.83);
   else if(i%3===2)draw(25,63,p.id%2?-1:1,p,clock%5<1?'cheer':'',.92);
   else{
    const f=clock*.62+i*2.8;
    draw((i%3===0?47:43)+Math.cos(f)*(i%3===0?16:15),i%3===0?44+Math.sin(f*2)*2:67+Math.cos(f)*3,Math.sin(f)>0?-1:1,p,Math.abs(Math.sin(f))>.2?'walk':'',.88)
   }
  }
  // The cook opens the market, delivers lunch, then walks back to the inn.
  // The lamplighter follows the same streets in reverse after dusk.
  if(S.flags.outing&&page==='town'){
   const hour=(7+S.clock/15)%24;
   const worker=(job,id,stops)=>{
    const i=stops.findIndex(([h])=>h>hour);
    if(i<1)return;
    const [a,x,y]=stops[i-1],[b,X,Y]=stops[i];
    const f=still?1:Math.min(1,(hour-a)/Math.min(.98,b-a));
    draw(x+(X-x)*f,y+(Y-y)*f,(X<x?-1:1),{job,id},!still&&f<1?'walk':'',.78)
   };
   worker('Cook',101,[[6,24,64],[7,44,64],[8,62,50],[11,65,51],[12,49,38],[15,48,37],[16,63,52],[17,55,62],[18,29,64],[19,22,64]]);
   worker('Mage',102,[[17,26,63],[18,48,64],[19,65,58],[20,61,37],[21,74,31],[23,79,28]])
  }
  const target=S.walk||founder,x=target.x-founder.x,y=target.y-founder.y,d=Math.hypot(w*x,h*y)/100;
  if(d>.1){
   const v=still?1:Math.min(1,dt*.129/d);
   founder.x+=x*v;founder.y+=y*v;founder.d=x<0?-1:1;
   if(!still&&foot<t){foot=t+220;cue('step',1+(t%100)/650,.38)}
  }
  draw(founder.x,founder.y,founder.d||1,{job:'Founder',id:0},d>.1?'walk':'',1.16)
 }
 let point;
 function tap(el){
  const r=el.getBoundingClientRect();point={x:r.left+r.width/2,y:r.top+r.height/2}
 }
 // Every animation here is cosmetic. Hit tests and game time keep running.
 function pulse(ms){
  if(typeof window==='undefined'||!S.haptics||G.away||document.hidden||!window.navigator?.vibrate)return;
  try{window.navigator.vibrate(ms)}catch{}
 }
 function celebrate(kind){
  if(typeof window==='undefined'||G.away||document.hidden)return;
  const el=modal.open?modal.querySelector('.lo-prize'):view.querySelector('.camp .take,.a-fight .bar,.bar,.port-head');
  if(kind!=='bell')cue(kind==='prize'?'pop':'level',kind==='prize'?1.13:1,.7);
  pulse([14,46,22]);
  if(!el||quiet())return;
  const box=el.getBoundingClientRect(),layer=modal.open?modal:root;
  for(let i=0;i<19;i++){
   const n=document.createElement('i');
   n.className='lo-paper';
   n.style.cssText='left:'+(box.x+box.width*(.18+.64*(i%2)))+'px;top:'+(box.y+box.height*.7)+'px;background:'+colors[(i+2)%7];
   layer.append(n);
   const dx=(i%2?-1:1)*(16+i*19%121),dy=24+i*21%70;
   const anim=n.animate([{transform:'translate(0,0)'},{transform:'translate('+dx+'px,-'+dy+'px) rotate('+(i*60)+'deg)',offset:.36},{transform:'translate('+(dx*1.26)+'px,132px) rotate('+(i*60+270)+'deg)',opacity:0}],{easing:'ease-out',duration:785+i%6*57});
   anim.onfinish=()=>n.remove()
  }
 }
 function pay(amount){
  if(!point||modal.open||quiet()||!root.animate)return;
  const to=view.querySelector('.coin-count,.lo-gross,.stock span:first-child');
  const r=to?.getBoundingClientRect(),stage=root.getBoundingClientRect();
  const purse=r&&r.width&&r.y>=stage.top&&r.bottom<=stage.bottom?r:null;
  const x=purse?purse.x+purse.width*.5:stage.right-50,y=purse?purse.y+purse.height*.5:stage.top+34;
  if(!purse){
   const label=document.createElement('i');label.className='lo-bag';label.textContent='+'+shortNumber(amount)+'g';
   label.style.cssText='left:'+x+'px;top:'+y+'px';root.append(label);
   label.animate([{opacity:1,offset:.7},{opacity:0}],{duration:1000}).onfinish=()=>label.remove()
  }
  const dx=point.x-x,dy=point.y-y;
  for(let i=0;i<Math.min(7,2+Math.floor(Math.sqrt(amount)));i++){
   const coin=document.createElement('i');coin.className='pic lo-coin';
   coin.style.cssText='left:'+x+'px;top:'+y+'px';root.append(coin);
   const arc=(a,b,s)=>'translate('+a+'px,'+b+'px) scale('+s+')';
   coin.animate([{transform:arc(dx,dy,.4)},{transform:arc(.75*dx+Math.sin(i*7)*36,dy*.68-36,1.15),offset:.38},{transform:arc(0,0,.55)}],{duration:335,delay:i*38,easing:'ease-in-out'}).onfinish=()=>coin.remove()
  }
  if(purse)to.animate([{scale:1},{scale:1.16},{scale:1}],{duration:230,delay:360})
 }
 function feedback(cmd,prior,gold,build,bells){
  if(typeof window==='undefined'||!S||G.away)return;
  if(S.gold>gold){pay(S.gold-gold);cue('coin',1.22,.46);pulse(11)}
  if(S.built.length>build||S.g.bells.length>bells&&!movie)celebrate('built');
  if(page!==prior){
   const move=prior.split(':')[0]!==page.split(':')[0]||page==='town';
   if(move&&S.flags.outing&&!/fight|intro/.test(page+prior)&&!quiet()&&view.animate){
    view.animate([{opacity:.75},{opacity:1}],{duration:155,easing:'ease-out'});
    cue(page==='town'?'step':'wood',page==='town'?1.1:1.6,.22)
   }
  }else if(/^(H:tap|F:(pipe|press|dig|cook|turn)|X:light)/.test(cmd)){
   cue(cmd.startsWith('F:pipe')?'splash':cmd.startsWith('X:')?'magic':'wood',1.3,.34);pulse(6)
  }
 }
 function burst(kind,el=null){
  if(typeof window==='undefined'||G.away||quiet())return;
  const r=el?.getBoundingClientRect?.(),x=r?r.x+r.width/2:point?.x||window.innerWidth/2,y=r?r.y+r.height/2:point?.y||window.innerHeight/2;
  const parent=modal.open?modal:view,box=parent.getBoundingClientRect();
  if(el)el.animate([{transform:'scale(.83)'},{transform:'scale(1.12)'},{transform:'scale(1)'}],{duration:340});
  for(let j=0;j<16;j++){
   const n=document.createElement('i'),angle=2.4*j,d=23+Math.random()*43;
   n.className='j-spark';n.style.background=colors[kind==='wood'?j%3:kind==='win'?3+j%3:j%3];n.style.left=x-box.left+'px';n.style.top=y-box.top+'px';
   parent.append(n);
   const a=n.animate([{opacity:1,transform:'scale(1.4)'},{opacity:1,transform:'translate('+(Math.sin(angle)*d)+'px,'+(Math.cos(angle)*d-24)+'px)'},{opacity:0,transform:'translate('+(Math.sin(angle)*d*1.6)+'px,'+(Math.cos(angle)*d*1.3+36)+'px) scale(.3)'}],{duration:430+j*11});
   a.onfinish=()=>n.remove()
  }
 }
 function finish(m){
  m.layer?.remove();m.el.remove();
  if(m.p.done){
   const chest=Kit.find?.(m.p.findId??-1);
   if(m.p.done==='Victory'){cue('win');if(m.p.bell!=null)celebrate('bell')}
   if(chest){
    const box=view.querySelector('.j-reveal');
    if(box&&!view.querySelector('.scroll')?.scrollTop){burst('win',box);cue('coin',chest.tier>=4?1.22:1)}
   }
  }
  const levels=Object.values(m.slots).filter(a=>a.up).map(a=>a.h.name+' Lv '+a.up);
  if(levels.length){toast('Level up · '+levels.join(' · '));cue('level')}
 }
 function frame(t){
  if(movie){
   let elapsed=(t-movie.start)*movie.speed;
   if(movie.holdUntil){
    if(elapsed<=movie.holdUntil)return;
    movie.start+=(movie.holdUntil-movie.holdAt)/movie.speed;
    elapsed=(t-movie.start)*movie.speed;delete movie.holdUntil
   }
   paintFight(movie,elapsed);
   if(elapsed>movie.end){finish(movie);movie=null}
  }
  if(t-lastDraw<48)return;
  lastDraw=t;
  if(arena)for(const a of Object.values(arena.slots))if(a.paper&&(!movie&&!quiet()||!a.paper.last))Paper.idle(a,quiet()?0:t/1000);
  if(!movie&&arena&&!quiet())for(const a of Object.values(arena.slots))if(a.hero&&!a.paper){
   Players.actor(a.ctx,a.h,t/1000+a.h.id*.37,!a.hp?'down':a.guard?'brace':a.hp<a.max*.22?'tired':'')
  }
  if(town)paintTown(town,t)
 }
 function denied(el){
  if(quiet()||!el.animate)return;
  el.animate([{transform:'translateX(0)'},{transform:'translateX(-3px)'},{transform:'translateX(3px)'},{transform:'translateX(0)'}],{duration:150})
 }
 function resize(){
  // Combat overlays use the screen coordinates measured at the start of a hit.
  if(movie){finish(movie);movie=null}
  point=null
 }
 return {celebrate,feedback,cue,prime,tap,denied,before,mounted,frame,move,strike,hurt,burst,resize,get turning(){return !!arena?.events.length}}
})();
