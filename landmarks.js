// The Fifth Sack and its eight neighbours. Progress lives at the location,
// never on a timer. Replaying an encounter cannot pay out a second discovery.
'use strict';
const Landmarks=(()=>{
 const s=()=>S.x,l=()=>s().mill,done=z=>!!s().done[z],land=z=>Roads.land(z*4)[0];
 const old=z=>A.cleared(Roads.route(z*4));
 const open=z=>Number.isInteger(z)&&z>=0&&z<9&&(old(z)||!!Roads.won(4*z));
 const won=z=>old(z)||!!Roads.won(z*4+3);
 const count=()=>s().done.filter(Boolean).length;
 const bag=['Windfall pie','Rescue line','Sleeve map'];
 // The kitchen remembers the first order, even after the player changes
 // the packing list. For an older save the order is unknown.
 const gifts=[
  ['Nib has saved the first shield tin. A very small mouse is using it as a boat.','An entire flotilla of tins arrives at breakfast. Each carries a second slice.','Windfall pie heals 60% HP'],
  ['Nell ties a red knot in the rescue line. A pair of paws ties one back.','The climbing team comes down the chimney. They have woven a seat for the injured.','A rescue restores 60% HP'],
  ['Tansy leaves a trail of flour on the bar. The mice mark a second route in jam.','The scouts have stitched both routes into the same cuff. Now the crews can signal across the valley.','The sleeve map starts a full road with 20 extra Link']
 ];
 const improved=i=>done(0)||l().order?.[0]===i&&l().order[1]===3;
 const detail=i=>!improved(i)?desc[i]:i<2?'★ '+desc[i].replace('45%','60%'):desc[i]+' ★ '+gifts[i][2]+'.';
 function keepsake(){
  const order=l().order;
  if(!order)return '';
  const [i,n]=order;
  return card(row(mouse()+'<b>Nib’s first order · '+bag[i]+'</b>')+'<p>'+gifts[i][n===3?1:0]+'</p>'+
   (improved(i)?'<b class="gold">'+gifts[i][2]+'.</b>':bar(n,3)+note(n+' of 3 victories · '+gifts[i][2]+'.')))
 }
 const price=[{fish:2},{ore:4,wood:4},{shells:6}];
 const desc=['The first ally at or below 25% HP recovers 45% for free.','Once from wave 6 onward, pull a fallen ally back with 45% HP.','Slip past wave 3 on full roads, or take the patrol’s chest.'];
 const leads=['Drop a fish through the letter slot. Something sends back a pie in a shield-shaped tin.','The wheel is missing three teeth. Each was filed into a tiny climbing hook.','Tansy traces the trail in flour on her cuff. It leads to a door behind the ovens.'];
 const entries=[
  ['The fifth sack','Flour on the doorstep','Every fifth sack goes missing. A thread of red wool holds the last one together. Nell knows those stitches.'],
  ['Last ferry','The ferryman’s bargain','Carry the goat, the fox and the flour across. One passenger fits. Without the ferryman, the goat eats flour and the fox eats goat.'],
  ['Orchard lights','A creature in the glass','Light all nine lanterns. Touching one flips its own light and its four neighbours. The egg rattles in reply.'],
  ['Salt in the dark','Two drowned galleries','Pour the full eight-gallon tank into the smaller tanks. Leave exactly four in each of the two larger tanks to drain both passages.'],
  ['The missing hour','A shop that closes yesterday','The shops vanish after two visits. Keep the last object you found when the hour repeats. The clockmaker is locked inside the tower.'],
  ['One last line','The alto, the bass and the sea','Translate the singers’ signals. Tap the bells in the order shown, following each singer’s instruction.'],
  ['Passengers','The lift counterweight','Balance the left cage against the right. Move a weight to the opposite side by tapping it. Both cages need exactly eleven.'],
  ['Dead letters','A post office in the wind','Match each letter to its owner. The cloud ink runs in the rain, but a few words remain.'],
  ['The home signal','Three moving skies','Turn the inner, middle and outer rings until all three stars point north. Each turn also moves the next ring.']
 ];
 const results=[
  'The miller measures out a fifth sack. Behind his heel the mouse cook fits a tiny window beside the inn. Every crew can pack two provisions. All three recipes are improved.',
  'The river unknots. Far below the mill a brass plug gives way. The ferryman leaves a handprint on a parcel of wet flour.',
  'A pair of eyelids flutter under the shell. Carry your lantern egg to the ranch and choose who wakes up.',
  'A row of shadows climbs out of the white walls. The last miner sets her helmet down and fills it with warm rain.',
  'For the first time in years, it is one minute past two. The clockmaker punches your ticket twice. Short expeditions now grant an extra 6 trade XP.',
  'The missing note rings from the hook in Nell’s pocket. Two voices can hold it together. Each Link charge gains 5 more points.',
  'The cage comes down loaded with bright red yarn. You recognise the handwriting on the label. “For repairs, wherever you need them.”',
  'The kites settle on the windowsills. At breakfast an entire village opens its letters together.',
  'The brass dial clicks. Beneath nine roofs, someone sees your signal and reaches for a coat. Change your answering light here before any outing.'
 ];
 const sides=[
  null,['Trade pier · +3 shells per win','Hidden dock · +3 wood per win'],null,
  ['Ore vein · +5 ore per win','Rescue miners · +6 crew HP'],null,null,
  ['Take the crew · extra outrider','Raise the forge · +2 ATK'],
  ['Invite a mentor · +2 mastery per win','Map the wind · +3 MP']
 ];
 const decisions=['','Where will the ferry call first?','','Which passage drains first?','','','Who rides up first?','Whose letter goes first?'];
 const letters=[['“I left my thimble in the sleeve.”','Tailor'],['“The gulls stand in a row when you light the tower.”','Keeper'],['“Leave a little flour by the window.”','Baker']];
 const floors=['Flour chute','Flooded pantry','Mouse kitchen','The sack beetle','Forgotten lift'];
 const note=t=>'<p class="muted x-small">'+t+'</p>';
 const card=t=>'<div class="card">'+t+'</div>';
 const btn=(k,t,c='wide',why='',icon=-1)=>b('X:'+k,t,icon,c,why);
 const link=(p,t,c='wide',icon=1)=>b('go:'+p,t,icon,c);
 const grid=t=>'<div class="grid">'+t+'</div>';
 const line=t=>'<div class="x-seq">'+t+'</div>';
 const row=t=>'<div class="row">'+t+'</div>';
 // Mill sails and the kitchen crew use integer pixel coordinates, just like the regional backdrops.
 const millArt=()=>'<svg class="x-mill" viewBox="0 0 60 54" shape-rendering="crispEdges" aria-hidden="true">'+
  '<path fill="#34263d" d="M2 50h5v-3h6v-3h4V25h3v-6h3v-5h4v-3h6v3h4v5h3v6h3v18h6v3h5v4h5v4H2z"/>'+
  '<path fill="#df9b61" d="M19 26h22v18H19z"/><path fill="#f4d193" d="M20 26h13v17H20z"/>'+
  '<path fill="#9f5051" d="M18 24h3v-5h4v-4h4v-2h3v2h4v4h3v5h3v3H18z"/>'+
  '<path fill="#5b3442" d="M18 27h24v2H18zM18 35h24v2H18zM27 37h6v7h-6zM21 30h4v4h-4zM35 30h4v4h-4z"/>'+
  '<path fill="#ffea86" d="M22 31h2v2h-2zM36 31h2v2h-2z"/>'+
  '<path fill="#418366" d="M6 50h4v-2h14v-3h12v2h15v3h5v2H6z"/>'+
  '<g class="'+(S.reduce?'':'x-blades')+'">'+[0,90,180,270].map(d=>'<g transform="rotate('+d+' 30 25)"><path fill="#4b2b3d" d="M29 1h8v17h-6v8h-2z"/><path fill="#fff1c4" d="M31 2h5v15h-5z"/><path fill="#d9a46b" d="M31 6h5v1h-5zM31 11h5v1h-5z"/></g>').join('')+'</g><path fill="#5b3442" d="M27 22h6v6h-6z"/><path fill="#ffd97a" d="M29 24h2v2h-2z"/></svg>';
 const sky=(z,t,n)=>'<div class="x-sky">'+Roads.art(z)+(z===0&&!Paper.live?millArt():'')+'<div><small>'+t+'</small><h3>'+n+'</h3></div></div>';
 function init(){
  s().mill??={leads:[0,0,0],packed:[[],[]],choice:Array(9).fill(0),opted:0,trail:0,floor:0,chute:0,net:1,basket:0,kitchen:0,beetle:[3,3,0],sequence:0,
   ferry:0,lights:351,tanks:[8,0,0],source:3,item:0,hour:0,voice:0,note:0,lift:11,letters:0,stars:[1,2,1],signal:0,help:0,misstep:''}
 }
 function validate(ok,vec){
  const a=l();
  if(a.order!=null)ok(vec(a.order,2,3)&&a.order[0]<3&&a.leads[a.order[0]]===1);
  ok(vec(a.leads,3,1)&&vec(a.choice,9,2)&&Array.isArray(a.packed)&&a.packed.length===2);
  for(const slots of a.packed)ok(Array.isArray(slots)&&slots.length<=1+Number(done(0))&&new Set(slots).size===slots.length&&slots.every(k=>a.leads[k]));
  for(const [k,n] of Object.entries({floor:5,chute:3,opted:1,trail:1,net:4,basket:1,kitchen:3,sequence:4,ferry:15,lights:511,source:3,item:3,hour:1,voice:3,note:5,lift:63,letters:3,signal:2,help:1}))ok(Number.isInteger(a[k])&&a[k]>=0&&a[k]<=n);
  ok(vec(a.stars,3,3)&&vec(a.tanks,3,8)&&vec(a.beetle,3,6)&&typeof a.misstep==='string');
  ok([0,1,2].includes(s().gondola||0));
  ok(a.tanks.reduce((sum,i)=>sum+i,0)===8&&a.tanks[1]<=5&&a.tanks[2]<=3);
  ok((done(5)||a.voice<3)&&(done(7)||a.letters<3));
  ok([1,3,6,7].every(z=>!done(z)||a.choice[z]>0));
  ok(!done(0)||a.floor===5&&a.kitchen===3&&a.leads.every(Boolean))
 }
 const packText=i=>l().packed[i].map(j=>j===2&&l().trail?'Patrol chest':bag[j]).join(' + ')||'Choose provisions';
 function plan(i){return l().leads.some(Boolean)?link('X:bag:'+i,packText(i),'wide mini x-help',5):''}
 function pack(p){
  const slots=l().packed[p.i],q=p.boon;
  if(slots.includes(0)){q.pie=true;q.extraPie=improved(0)}
  if(slots.includes(1)){q.rope=true;q.extraRope=improved(1)}
  if(slots.includes(2)&&!p.mission&&!p.skipped){
   q[l().trail?'chest':'trail']=true;
   if(improved(2))p.link=Math.min(100,p.link+20)
  }
  if(done(5))q.harmony=5;
  if(l().kitchen&2)p.link=Math.min(100,p.link+25)
 }
 function boost(){
  const c=l().choice.map((j,z)=>done(z)?j:0),a=done(8)?l().signal:-1;
  return {atk:(c[6]===2?2:0)+(a===1?3:0),mp:(c[7]===2?3:0)+(a===2?6:0),def:a===0?2:0,
    hp:(c[3]===2?6:0)+(l().kitchen&1?4:0)}
 }
 function win(p){
  const a=l(),c=a.choice.map((j,z)=>done(z)?j:0);
  if(a.order&&a.order[1]<3&&++a.order[1]===3){
   const [i]=a.order,note=gifts[i][1]+' '+gifts[i][2]+'.';
   p.loot.push(note);report('A parcel from Nib',note,'inn',true)
  }
  if(a.basket&&a.floor===1){a.basket=0;a.floor=2;report('The pantry key','Nell found a climbing hook under the wheel. Read the engraving in the cellar.','X:cellar',true)}
  if(p.boon?.chest){S.gold+=60;S.ore+=5;p.loot.push('Patrol chest · 60 gold and 5 ore.')}
  if(c[1])S[c[1]===1?'shells':'wood']+=3;
  if(c[3]===1)S.ore+=5;
  if(c[7]===1)for(const u of p.units)A.master(G.heroes(u.id),2);
  if(done(4)&&(p.mission?.waves<10||p.skipped||p.path==='sand'))P.gain('trade',6);
  if(Roads.on(p)&&!p.grade&&p.road%4===0&&Roads.won(p.road)===1){
   const z=Roads.zone(p.road);
   report(entries[z][0],entries[z][1]+'. Visit '+land(z)+' under Map › Destinations › Stories.','X:area:'+z,true)
  }
  if(Roads.on(p)&&[3,7,23].includes(p.road))checkMill()
 }
 function complete(z){
  if(done(z))return;
  s().done[z]=1;S.gold+=50*(z+1);S.shells+=8+2*z;
  if(z===2&&typeof Homestead!=='undefined')Homestead.egg();
  if(z===6)s().gondola=l().choice[z];
  l().help=0;l().misstep='';
  P.gain('explore',75+z*15);G.rep(5);
  report(entries[z][0],results[z],'X:area:'+z,true);sound('win');toast(land(z)+' restored · +'+50*(z+1)+' gold')
 }
 function checkMill(){
  if(l().floor===5&&won(0)&&l().leads.every(Boolean)&&l().kitchen===3)complete(0)
 }
 const pick=()=>[0,1,2,3,4,5,6,7,8].find(z=>open(z)&&!done(z)&&(z!==0||!l().leads.every(Boolean)||canDescend()||l().kitchen!==3&&l().floor>=3))??-1;
 function lead(r){
  if(r===2&&open(0)&&!l().opted&&!l().leads.some(Boolean)&&!won(0)&&!S.a.list.some(p=>p&&!p.done))
   return {title:'The fifth sack',text:'Choose a free gift for your next trip, or follow the road.',to:'go:X:area:0',verb:'Visit',icon:5,story:'Cider Vale'}
 }
 function welcome(){
  const available=open(0)&&first()&&!l().opted&&S.flags.outing;
  const next=Places.next();
  if(!available||S.plots[7]||next.to==='go:X:area:0')return Places.nextBar(next);
  return '<div class="x-prompts">'+link('X:area:0',mouse()+'<span>The fifth sack · Free mill gift</span><i class="chevron onward"></i>','wide x-invite',-1)+Places.nextBar(next)+'</div>'
 }
 const areaLink=z=>!open(z)?'':link('X:area:'+z,'<span class="grow"><b>'+entries[z][0]+'</b><small>'+(done(z)?'Restored · '+land(z):z?'Visit '+land(z)+' · '+entries[z][1]:!l().leads.some(Boolean)?'Pick a free provision at the mill':l().floor===5?remaining()[0]||'Return to the mill':'Mill cellar · '+l().floor+' / 5 landings')+'</small></span><i class="chevron onward"></i>','x-line x-drop wide',z?11:5);
 const mouse=()=>PaperArt.live?PaperArt.icon('mouse',40,38,'x-icon'):'<svg class="x-icon" viewBox="0 0 20 18" shape-rendering="crispEdges" aria-hidden="true"><path fill="#32233b" d="M4 0h10v2h4v4h-2v2h2v6h-3v3H3v-5H1V7h3z"/><path fill="#fff2ce" d="M4 2h12v3H4zM6 5h8v3H6zM6 12h7v4H6z"/><path fill="#c68b6d" d="M3 7h4v5H3zM6 8h9v5H6zM13 10h4v2h-4z"/><path fill="#f79283" d="M4 8h2v3H4zM16 10h2v2h-2zM6 13h8v1H6z"/><path fill="#302035" d="M12 9h1v2h-1z"/></svg>';
 const inn=()=>open(0)?keepsake()+(done(0)?card(row(mouse()+'<b>Cook Nib · two provisions per crew</b>')):'')+areaLink(0):'';
 function decorate(){
  const el=$('#harbor');
  if(done(0)&&!el?.querySelector?.('.placeHelp'))el?.insertAdjacentHTML?.('beforeend','<span class="x-mouse'+(S.plots[6]?' moved':'')+'">'+mouse()+'</span>')
 }
 const first=()=>!l().leads.some(Boolean);
 const canDescend=()=>!first()&&l().floor<5&&(l().floor!==1||done(1)||won(1))&&(l().floor!==4||done(5)||won(5));
 const lock=()=>first()?'Choose one lead at the mill.':l().floor===1?'Reopen the ferry in Spool Marsh to drain the pantry.':'Restore the Drowned Choir to learn the lift signal.';
 function remaining(){
  const a=l(),list=[];
  if(!won(0))list.push('Beat Old Redcap on Cider Mill road');
  a.leads.forEach((v,i)=>{if(!v)list.push('Learn '+bag[i]+' below')});
  if(a.floor<5)list.push('Clear the cellar · '+a.floor+' / 5');
  if(!(a.kitchen&1))list.push('Share one lunch in the cellar');
  if(!(a.kitchen&2))list.push('Stand watch in the cellar');
  return list
 }
 function checklist(){
  const todo=remaining();
  if(done(0)||!todo.length)return '';
  return '<div class="x-check"><b>Second slot · '+(7-todo.length)+' / 7</b>'+bar(7-todo.length,7)+
   todo.map(v=>'<small>◇ '+v+'</small>').join('')+'</div>'
 }
 function mill(){
  const a=l(),free=first();
  const leadCards=bag.map((name,j)=>{
   const ready=a.leads[j],fee=free?'Free':Object.entries(price[j]).map(([k,n])=>n+' '+k).join(' + ');
   return card(row(ico([5,6,1][j],30)+'<b class="grow">'+name+'</b>'+(ready?'<b class="gold">Learned</b>':''))+
    note(detail(j))+(free?'<p class="gold">After 3 wins · '+gifts[j][2]+'.</p>':'')+(ready?'<p>'+leads[j]+'</p>':btn('lead:'+j,['Bake','Repair','Follow'][j]+' · '+fee,'wide good',!free&&shortfall(price[j]))))
  }).join('');
  return keepsake()+(free?'<p>'+entries[0][2]+'</p>'+note('Your first choice is free for both crews. Nib will improve it after three victories. Finish the cellar and the mill to improve all three. You can learn the others here anytime.'):
   (done(0)?card(row(mouse()+'<b>Supplies for two slots</b>')+'<p>'+results[0]+'</p>'):'')+
   grid([0,1].map(i=>link('X:bag:'+i,A.crews[i]+' · '+packText(i),'mini',5)).join(''))+
   card('<h3>The cellar · '+a.floor+' of 5</h3>'+bar(a.floor,5)+note(a.floor===5?'A lift to Copper Pass.':canDescend()?floors[a.floor]+' · Resume at the landing.':lock())+
    link('X:cellar',a.floor===5?(a.kitchen===3?'The mountain letter':'Visit the cooks'):'Go downstairs','wide good',22)+
    checklist()))+
    leadCards+(!free&&!done(0)?grid(link('W:pier','Catch fish','',9)+link('bag','Stock up','',3)):'')
 }
 function packing(i){
  const a=l(),slots=a.packed[i],max=1+Number(done(0));
  return panel(A.crews[i]+' · Provisions',sky(0,'Packed · '+slots.length+' / '+max,'Nib’s kitchen')+
   '<p>Tap a provision to pack or put away. A full bag replaces the oldest choice. Changes affect your next departure.</p>'+
   bag.map((name,j)=>card(btn('pack:'+i+':'+j,(slots.includes(j)?'✓ ':'')+name,'wide '+(slots.includes(j)?'on':''),!a.leads[j]&&'Follow this lead at Cider Mill first.')+
    note(detail(j))+(j===2&&a.leads[2]?btn('trail',a.trail?'All crews · 60 gold + 5 ore on victory':'All crews · Skip wave 3','wide mini')+note('Tap to switch. Full trips only, outside the Well and later acts.') :''))).join('')+
    link('X:area:0',done(0)?'Visit Cider Mill':'Second slot · '+remaining().length+' steps left at the mill'),5,b('back','Done',-1,'wide primary'))
 }
 const passage=(n,cell)=>'<div class="x-passage">'+Array.from({length:n},(_,i)=>cell(i)).join('')+'</div>';
 const bells=['Low','Middle','High'],song=[0,2,1,0];
 const chimes=(k,seq,n)=>line(seq.map((j,i)=>'<span style="color:'+(i<n?'#64dfaf':'#ffda80')+'">'+['●','◆','▲'][j]+'</span>').join(' '))+
   row(bells.map((t,i)=>btn(k+':'+i,['●','◆','▲'][i]+' '+t,'grow mini')).join(''));
 const kitchen=()=>[1,2].map(j=>btn('meal:'+j,j===1?'Share a ration · permanent +4 HP':'Stand watch · start with 25 Link','wide '+(l().kitchen&j?'on':''),l().kitchen&j?'Lesson learned.':j===1&&!S.lunch?'Pack one lunch at the inn.':'')).join('')+(!S.lunch&&!(l().kitchen&1)?link('inn','Cook lunch','wide mini',5):'');
 function cellar(){
  const a=l(),n=a.floor,[pos,shell,stun]=a.beetle;
  let room='';
  if(!canDescend()&&n<5)room='<p>'+lock()+'</p>'+link('X:area:'+(first()?0:n===1?1:5),'Follow this lead');
  else if(n===0)room='<p>Flour tumbles through the spokes. Turn the wheel toward the pantry or the watch post.</p>'+line(['↑ Mill','→ Cache','↓ Wheel','← Patrol'][a.chute])+
    grid(btn('spin:3','↶ Left','')+btn('spin:1','Right ↷',''))+btn('chute',a.chute===1?'Open a cache · +8 ore':a.chute===3?'Blind the patrol · +3 potions':'Divert flour','wide good',!(a.chute%2)&&'Point the wheel left or right.');
  if(n===1&&canDescend())room='<p>There’s a small key between the flooded sacks. Each tap pulls the hook two places right around the wheel.</p>'+
   passage(5,j=>'<i class="'+(j===a.net?'here':'')+'">'+(j===a.net?'↓':'')+(j===2?'Key':'·')+'</i>')+
   grid(btn('hook','Swing +2','')+btn('catch','Lift key','good',a.net!==2&&'Line up over the third sack.'))+
   btn('basket',a.basket?'Basket down · win any expedition':'Lower a basket instead','wide',a.basket&&'Win an expedition to lift it.')+note('The basket comes up after any victory. You can still fish the key out now.');
  if(n===2)room='<p>The key fits. A climbing hook lies under the wheel. Nell reads the engraving. “Don’t tell Mum.”</p><p>Two tiny cooks need help with the night shift. Choose a lesson now. After the storeroom you can learn the other one.</p>'+kitchen();
  if(n===3)room='<p>The beetle runs one tile after each turn. Stop it before it reaches the door. Break the shell or lure it back into the trap.</p>'+
    passage(6,j=>'<i class="'+(pos===j?'x-bug':'')+'">'+(pos===j?PaperArt.live?PaperArt.icon('bug',32,28):'<svg width="32" height="26" viewBox="0 0 16 13" shape-rendering="crispEdges" aria-label="Beetle"><path fill="#1f1d37" d="M1 6h2V3h8v2h2V2h2v6h-2v2h-2v2H9v-2H6v2H4v-2H1z"/><path fill="#dc5944" d="M2 6h2V4h5v2h1v3H2z"/><path fill="#ffca69" d="M4 4h3v2H4zM11 6h2v2h-2z"/><path fill="#6c3240" d="M5 7h2v2H5z"/></svg>':j===0?'▥':j===5?'Exit':'·')+'</i>')+
    note(shell+' shell · '+(stun?'Barricade holds for '+stun+' turns.':'Block once to gain two turns.'))+
    grid(btn('bug:0','Block path','',stun>0&&'The barricade is in place.')+btn('bug:1','Hit shell −'+force(),''))+btn('bug:2','Lure back two · 1 fish','wide',!S.fish&&'Bring one fish.');
  if(n===4&&canDescend())room='<p>The brass hook rings against the old lift. A panel lights up. Ring the matching bells.</p>'+chimes('chime',song,a.sequence);
  if(n===5)room=row(face(2,46)+'<b>From Copper Pass, folded very small</b>')+'<p>“Nell, I went looking for the missing flour. I found a town. Most of it fits inside my hat. Come up on the lift and I’ll introduce you. Tell Mum I ate.”</p>'+
   (Roads.open(24)?link('A:roads:6','Ride up to Copper Pass'):'<p>The mountain landing opens beyond the Sunken King.</p>');
  return panel('Beneath Cider Mill',passage(5,j=>'<i class="'+(j<n?'done':j===n?'here':'')+'">'+(j<n?'✓':j+1)+'</i>')+
   '<div class="x-cellar"><h3>'+(n===2?mouse()+' ':'')+(floors[n]||'The sixth passenger')+'</h3>'+room+feedback()+'</div>'+
   (n>=4&&a.kitchen<3?card('<b>The cooks saved a second lesson</b>'+kitchen()):'')+
   (n===5?checklist():note('Each landing saves automatically. Take everything you found home.'))+link('X:area:0','Back to the mill'),5)
 }
 const force=()=>Math.min(3,1+Math.floor(Math.max(...S.heroes.map(h=>h.lv))/35));
 const weights=[1,2,3,4,5,7],mass=mask=>weights.reduce((a,v,i)=>a+(mask&(1<<i)?v:0),0);
 const choir=[[0,1,2],[1,0,2,1],[0,2,1,0,2]];
 const hints=['','Goat across, row home, fox across, bring the goat back. Then take flour, row home and fetch the goat.','From the start tap 2, 3, 4 and 7, counting across from the top left.','Start over. Pour 8→5, 5→3, 3→8, 5→3, 8→5, 5→3, 3→8.','Visit the bakery, pigeons, guard, tower.','The second singer reverses the order. For the third swap low with high.','Leave the four and seven on the left. Move all other weights to the right.','The tailor, the keeper and the baker.','From the start, turn inner once, middle once and outer twice.'];
 const feedback=()=>l().misstep?'<p class="gold" aria-live="polite">'+l().misstep+'</p>':'';
 const bank=m=>['Boat','Goat','Fox','Flour'].filter((_,i)=>m&(1<<i)).join(' · ')||'—';
 function puzzle(z){
  const a=l();
  if(sides[z]&&!a.choice[z])return '<b>'+decisions[z]+'</b>'+note('Your choice sets the first service. Once the work is done, switch it here at no cost.')+sides[z].map((t,i)=>btn('side:'+z+':'+(i+1),t)).join('');
  let game='';
  if(z===1)game=card('<b>West · </b>'+bank(15-a.ferry)+'<p><b>East · </b>'+bank(a.ferry)+'</p>')+
   grid(['Row alone','Goat','Fox','Flour'].map((t,i)=>btn('row:'+i,t,'',i&&!!(a.ferry&(1<<i))!==!!(a.ferry&1)&&'That passenger is across the river.')).join(''));
  if(z===2)game='<div class="x-lights">'+Array.from({length:9},(_,j)=>b('X:light:'+j,a.lights&(1<<j)?'✦':'·',-1,a.lights&(1<<j)?'x-lit':'',false,'Lantern '+(j+1)+(a.lights&(1<<j)?' lit':' dark'))).join('')+'</div>';
  if(z===3)game=note('Tap a source, then the tank to fill.')+row(a.tanks.map((n,i)=>btn('pour:'+i,'<span class="grow">'+n+' / '+[8,5,3][i]+bar(n,[8,5,3][i],'#59bef4')+'</span>','grow '+(a.source===i?'on':''))).join(''));
  if(z===4)game=line(['Empty hands','Crumbs','Silver feather','Tower key'][a.item])+'<p>Visit '+(a.hour+1)+' of 2 this hour</p>'+grid(['Guard','Bakery','Tower','Pigeons'].map((t,i)=>btn('hour:'+i,t,'')).join(''));
  if(z===5)game='<p class="gold">'+['Alto · match my voice','Bass · sing in reverse','Sea · swap high and low'][a.voice]+'</p>'+chimes('voice',choir[a.voice],a.note);
  if(z===6)game=line('Left '+mass(a.lift)+' · Right '+(22-mass(a.lift)))+grid(weights.map((n,i)=>btn('lift:'+i,n+(a.lift&(1<<i)?' · Left':' · Right'),a.lift&(1<<i)?'on':'')).join(''));
  if(z===7)game=card('Letter '+(a.letters+1)+' / 3<p>'+letters[a.letters][0]+'</p>')+row([1,2,0].map(j=>btn('post:'+j,letters[j][1],'grow mini')).join(''));
  if(z===8)game=row(a.stars.map((n,i)=>btn('star:'+i,'<span>'+['Inner','Middle','Outer'][i]+'<br><b style="font-size:24px">'+['↑','→','↓','←'][n]+'</b></span>','grow '+(n===0?'on':''))).join(''));
  return '<p>'+entries[z][2]+'</p>'+game+feedback()+'<div class="row x-help">'+btn('reset:'+z,'Reset','grow mini')+btn('hint','Hint','grow mini')+'</div>'+(a.help?note(hints[z]):'')
 }
 // Send a returning visitor to the earliest reachable prerequisite. The
 // crossing to Hillpost only helps before the first arrival there.
 function directions(z){
  const start=4*z,target=Roads.route(start);
  if(!S.flags.bell)return ['Clear Gull Beach to bring back the ferry bell.','A:route:0'];
  if(!S.flags.hill)return ['Take a crossing to Hillpost.','cross'];
  let r=target;
  while(r>2&&!A.open(r))r--;
  const next=Roads.next(r);
  if(r===target&&Roads.open(start))return ['Win '+Roads.name(start)+' to begin.','A:roads:'+z];
  const end=r<target?'Finish '+A.routes[r]+' to open '+A.routes[r+1]+'.':'Reach '+land(z)+' by clearing the earlier keepers.';
  if(next<0)return [end,'A:route:'+r];
  const here=Roads.zone(next),where=Roads.branch(next-1)?'Choose either middle road in '+land(here):'Continue with '+Roads.name(next)+' in '+land(here);
  return [end+' '+where+'.','A:roads:'+here]
 }
 function view(k,z){
  const a=l();
  if(k==='bag'&&[0,1].includes(z))return packing(z);
  if(k==='cellar'&&open(0))return cellar();
  if(k!=='area'||!entries[z])return panel('Around the Sound',sky(Math.max(0,pick()),count()+' of 9 restored','The bell roads')+
   note('Win the first road in each chapter to open its story. Discover permanent gifts. You can always come back.')+
   entries.map(([title],j)=>open(j)?areaLink(j):link('X:area:'+j,'<span class="grow">'+land(j)+'<small>Complete '+Roads.name(4*j)+'</small></span>','x-line wide',1)).join(''),11);
  if(!open(z)){
   const [text,to]=directions(z);
   return panel(land(z),sky(z,land(z),entries[z][0])+'<p>'+text+'</p>'+link(to,'Show me','wide primary',1),1)
  }
  const road=link('A:roads:'+z,'Roads · '+land(z),'wide',1);
  let body=z===0?mill():!done(z)?puzzle(z):card('<b class="gold">Restored · '+land(z)+'</b><p>'+results[z]+'</p>')+
   (sides[z]?sides[z].map((t,i)=>btn('side:'+z+':'+(i+1),t,'wide '+(a.choice[z]===i+1?'on':''))).join(''):'')+
   (z===2?link('F:ranch','Visit the ranch'):z===1||z===5?link('X:area:0',done(0)?'Visit Cider Mill':'Return to Cider Mill'):z===6?link('X:crew','Outriders'):z===8?
    ['Lamplighters · +2 DEF','Kiln crew · +3 ATK','Drowned Choir · +6 MP'].map((t,j)=>btn('signal:'+j,t,'wide '+(a.signal===j?'on':''))).join(''):'');
  return panel(entries[z][0],'<div class="x-story">'+sky(z,land(z),entries[z][1])+'<div>'+body+'<p></p>'+link('X:stories','All nine stories','wide mini',11)+'</div></div>',11,
   z===0&&first()?btn('later',won(0)?'Maybe later · Stories':'Stay on the road','wide'):road)
 }
 function choose(i){
  const a=l(),free=first();
  if(!bag[i]||a.leads[i]||(!free&&shortfall(price[i])))return;
  if(!free)for(const k in price[i])S[k]-=price[i][k];
  a.leads[i]=1;
  if(free){a.order=[i,0];for(const slots of a.packed)slots.push(i)}
  sound('win');toast(bag[i]+(free?' packed for both crews.':' learned. Pack it before departure.'));
  checkMill()
 }
 const err=t=>l().misstep=t;
 const move=()=>{l().floor++;sound('win');checkMill()};
 function down(k,i){
  const a=l();
  if(k==='meal'&&(a.floor===2||a.floor>=4)&&[1,2].includes(i)&&!(a.kitchen&i)&&(i===2||S.lunch)){
   if(i===1)S.lunch--;a.kitchen|=i;
   if(a.floor===2)move();else checkMill();return
  }
  if(!canDescend())return;
  if(a.floor===0){
   if(k==='spin')a.chute=(a.chute+i)%4;
   if(k==='chute'&&a.chute%2){if(a.chute===1)S.ore+=8;else S.potions+=3;move()}
  }else if(a.floor===1){
   if(k==='basket')a.basket=1;
   if(k==='hook')a.net=(a.net+2)%5;
   if(k==='catch'&&a.net===2){a.basket=0;move()}
  }else if(a.floor===3&&k==='bug'){
   const q=a.beetle;
   if(i===0&&!q[2])q[2]=2;
   if(i===1)q[1]-=force();
   if(i===2&&S.fish){S.fish--;q[0]-=2}
   if(q[1]<=0||q[0]<=0){a.beetle=[3,3,0];move();return}
   if(q[2])q[2]--;else q[0]++;
   if(q[0]>=5){a.beetle=[3,3,0];err('It got out! Try blocking first, or lure it into the trap.')}
  }else if(a.floor===4&&k==='chime'){
   if(i===song[a.sequence])a.sequence++;
   else{a.sequence=0;err('The note fades. Start with the low bell.')}
   if(a.sequence===4)move()
  }
 }
 function act(k,i,j){
  const a=l();a.misstep='';
  if(k==='later'){a.opted=1;go(won(0)?'X:stories':'A:roads:0');return}
  if(k==='lead'&&open(0))return choose(i);
  if(k==='pack'&&a.leads[j]&&a.packed[i]){
   const slots=a.packed[i];
   if(slots.includes(j))slots.splice(slots.indexOf(j),1);
   else{if(slots.length>Number(done(0)))slots.shift();slots.push(j)}return
  }
  if(k==='trail'){a.trail^=1;return}
  if(page==='X:cellar'&&open(0))return down(k,i);
  const z=+page.split(':')[2];
  if(!open(z)||!z)return;
  if(k==='signal'&&done(8)&&[0,1,2].includes(i))a.signal=i;
  if(k==='side'&&z===i&&sides[i]?.[j-1]){
   if(z===6&&done(6)){
    if(j===2&&s().borough.teams.length>1+Math.floor(s().lv[7]/6))return toast('Let your extra outrider return first.');
    s().gondola=j
   }
   a.choice[z]=j;return
  }
  if(done(z)||sides[z]&&!a.choice[z])return;
  if(k==='hint'){a.help^=1;return}
  if(k==='reset'){
   Object.assign(a,[{}, {ferry:0},{lights:351},{tanks:[8,0,0],source:3},{item:0,hour:0},{voice:0,note:0},{lift:11},{letters:0},{stars:[1,2,1]}][z]);return
  }
  if(z===1&&k==='row'&&i>=0&&i<=3){
   if(i&&!!(a.ferry&(1<<i))!==!!(a.ferry&1))return;
   const next=a.ferry^1^(i?1<<i:0),left=next&1?15-next:next;
   if((left&2)&&(left&12))return err(left&4?'The fox snaps at the goat. Take a different passenger.':'The goat gets into the flour. Try another crossing.');
   a.ferry=next;if(next===15)complete(z)
  }else if(z===2&&k==='light'){
   for(let n=0;n<9;n++)if(Math.abs(n%3-i%3)+Math.abs(Math.floor(n/3)-Math.floor(i/3))<=1)a.lights^=1<<n;
   if(a.lights===511)complete(z)
  }else if(z===3&&k==='pour'){
   if(a.source===3){if(!a.tanks[i])return err('Choose a tank with water in it.');a.source=i;return}
   const v=a.tanks,n=Math.min(v[a.source],[8,5,3][i]-v[i]);
   if(i!==a.source&&n){v[i]+=n;v[a.source]-=n}
   a.source=3;if(v[0]===4&&v[1]===4)complete(z)
  }else if(z===4&&k==='hour'){
   if(i===1){a.item=1;err('The baker sweeps up crumbs. Something coos outside.')}
   if(i===3){if(a.item===1){a.item=2;err('A silver feather falls. The guard collects those.')}else err('Hungry birds. A smell of hot bread.')}
   if(i===0){if(a.item===2){a.item=3;err('A key for a feather. Now hurry to the tower!')}else err('The guard wears a plume of silver feathers. One is missing.')}
   if(i===2){if(a.item===3)complete(z);else err('The guard has the tower key.')}
   a.hour^=1;if(!a.hour)a.misstep+=' The hour rolls back.'
  }else if(z===5&&k==='voice'){
   const v=choir[a.voice],answer=a.voice===1?v[v.length-1-a.note]:a.voice===2?2-v[a.note]:v[a.note];
   if(i!==answer){a.note=0;return err('This singer starts over. Watch the instruction above the lights.')}
   if(++a.note===v.length){a.note=0;if(++a.voice===3)complete(z)}
  }else if(z===6&&k==='lift'){
   a.lift^=1<<i;if(mass(a.lift)===11)complete(z)
  }else if(z===7&&k==='post'){
   if(i!==a.letters)return err('“This is for my neighbour.” The kite returns to your wrist.');
   if(++a.letters===3)complete(z)
  }else if(z===8&&k==='star'){
   for(const n of [i,(i+1)%3])a.stars[n]=(a.stars[n]+1)%4;
   if(a.stars.every(v=>v===0))complete(z)
  }
 }
 return {init,validate,welcome,areaLink,pick,lead,inn,decorate,view,act,plan,pack,boost,win}
})();
