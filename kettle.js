// Nothing here changes combat stats. Keepsakes remember what a player actually
// chose, even after a class change, a retirement or a different crew assignment.
const Kettle=(()=>{
 const tales=[
  ['The crooked nail','Pip has hung a practice shield by the bed. “When the door opens it goes CLANG. I sleep better. Nobody else does.”',
   ['Pad it with a sock','Pip borrows your worst sock. A quiet thump passes for a knock.','A child at the yard has fitted a sock to every shield. Pip calls them the Silent Guard.','Silent Guard badge',2],
   ['Make it the supper gong','Pip tries the ladle. Eight people arrive with bowls.','The cook taps twice for soup, three times for pie. Pip says you can hear a third tap in your sleep.','Supper gong','bell']],
  ['A spare envelope','Nell turns an envelope over. “I’ve put all the news in the first letter. What do you send someone you miss when nothing has happened?”',
   ['Send a bit of weather','Nell traces the rain on the glass and folds the drawing small.','A letter comes back painted entirely blue. “He’s sent me his sky.” Nell puts it against yours. The edges match.','Blue letter',11],
   ['Ask the whole inn to sign','Nell passes the page around. The last signature is a floury paw.','The reply is addressed to the cat. Nell has been reading it aloud to every cat in port, just in case.','Paw print','mouse']],
  ['The blank corner','Tansy lays out a perfect chart. “Except that bit. I haven’t been. Do you think anyone will notice?”',
   ['Draw a monster','You lend Tansy a green pencil. Six teeth and a knitted hat.','A deckhand swears he saw it. Tansy has to add a second hat because apparently it was not alone.','Chart monster','whale'],
   ['Leave room for a note','Tansy writes “Please tell me what you find.”','A passenger has pencilled in a bakery, a steep step and the name of the woman who helps with heavy bags. Tansy keeps all three.','Passenger chart',1]],
  ['The first lesson','“I get to teach tomorrow. What if they find out I’m still learning?”',
   ['Let them teach you','The new teacher asks for a lesson in knots.','Nobody can untie the demonstration. They carry the chair home together.','Impossible knot','hedge'],
   ['Show a mistake','You demonstrate falling off a practice post.','The class has perfected the landing. They bow on the way down.','Practice post',7]],
  ['Night watch','“When the lamp goes out I can hear the whole harbor breathing.”',
   ['Keep the flame','A second wick takes the light.','The last boat home always looks up to see who kept watch. Tonight it dipped a sail.','Night lamp','lite'],
   ['Count the stars','You make it to thirteen before the clouds close in.','The watch has marked thirteen stars on the shutters. Even in a storm the count comes out right.','Watch star',4]],
  ['A small cure','“Medicine for a broken heart? The book goes straight from broken bones to bruises.”',
   ['Write a prescription for tea','The kettle rattles its approval.','The first patient came back with two cups. “One of us has been working too hard,” she said.','Tea for two','pot'],
   ['Take a long walk','You take the slow road past the boats.','A bench has appeared at the halfway point, with just enough room for two.','Pebble from the walk','stones']],
  ['A visitor','“A gull keeps leaving presents in my boots. Should I be worried?”',
   ['Trade a button','The gull accepts.','You find a better button, a coin and a very small bill.','Gull’s button',19],
   ['Move the boots','You set the boots beside the chimney.','There is a nest by the door. Both boots are lined with feathers.','Feathered boot','f5']],
  ['A family recipe','“It says a handful. Whose hand?”',
   ['Use the smallest','The smallest hand in the room belongs to a toddler.','The little rolls are the precise size of a pocket. Nobody leaves hungry.','Pocket loaf',24],
   ['Use both hands','Dough climbs over the bowl.','A loaf big enough for the entire night shift has become a Sunday tradition.','Sunday loaf','pot']],
  ['A spell in a jar','“I caught the last minute of sunset. Where do we need it most?”',
   ['In the cellar','A warm sliver slips under the door.','The cellar onions have sprouted. Each one leans toward the jar.','Sunset sprout','palm'],
   ['In the sickroom','A patch of afternoon lands on the blankets.','A patient has used the light to finish a tiny boat. It floats in the wash basin.','Sunset skiff','ship']]
 ];
 // The first talk is available after eight shared waves, the existing Link threshold.
 const pairs=[
  ['A knock through the wall','{a} taps the wall twice. {b} answers with a spoon. “We need a signal for when one of us is scared.”',
   ['Two taps mean stay','They try it. Both of them stay.','Two taps in a noisy crowd and a hand finds the other sleeve. Neither has to ask.','Paired spoons',5],
   ['Three taps mean run','They race down the stairs, laughing.','Three taps before a thunderclap. They run all the way back to help the little ones inside.','Thunder token','jelly']],
  ['A race to the gate','{a} knows the quickest way. {b} knows a path past every dog in town.',
   ['Take the short road','They time it with the kitchen clock.','A new chalk mark at the gate records their best time. The dogs have started racing too.','Gate medal','crown'],
   ['Meet the dogs','They learn seven names and miss supper.','Seven dogs turn up for the morning patrol. They know a shortcut.','Patrol ribbon',23]],
  ['One good seat','{a} and {b} both want the window seat on the ferry. There is only one.',
   ['Trade at the halfway buoy','They draw a careful line on the chart.','They spot a whale at the buoy. Both claim the other saw it first.','Painted buoy','f3'],
   ['Sit out on deck','The deck is wet. The view is wonderful.','They come home with salt in their hair and a new song about dry trousers.','Deck song','ship']],
  ['One pair of mittens','{a} has two cold hands. {b} has two cold hands. There is one pair of mittens and a very long walk home.',
   ['One mitten each','They each wear one and hold hands in between.','The knitter at the market has made a double mitten for the two hands in the middle.','Double mitten',5],
   ['Save them for the lookout','They deliver the mittens with a thermos of broth.','Two mugs and a pot of something hot appear at the gate every time they come back.','Lookout’s mug','pot']],
  ['Out of tune','{a} has written a song about {b}. The rhyme for “hero” is “zero”.',
   ['Keep the rhyme','The audience laughs in exactly the wrong place.','The song is a hit. The new verse counts down the number of monsters left on the beach.','Songbook',13],
   ['Try a duet','They spend the night picking out harmonies.','The whole inn takes the high part. The only low note is the creak of the old stairs.','Duet sheet',11]],
  ['The long way round','{b} has worn a hole through a boot. {a} offers a piggyback ride.',
   ['Take turns','They swap every third bend.','The schoolchildren now hold a relay in their honor. The prize is a pair of thick socks.','Relay prize',23],
   ['Make a raft','They lash two shields together and float downriver.','They name the raft Two Left Feet. The boatbuilder asks for the plans.','Two Left Feet','ferry']]
 ];
 const finds=[
  ['Fountain','A wooden fish turns upstream under the water. Underneath, someone has carved “TRY AGAIN”.','Wishing fish','f0','Look in the fountain.'],
  ['Breakwater','A crab has dressed itself in gilt. It lets you keep the crown when the tide turns.','Crab crown','crown','Look for a crab below the pier.'],
  ['Rain barrel','A boat folded from a shopping list is riding the runoff by the mill.','Grocery boat','ship','Look by the windmill in rain or a storm.'],
  ['Last light','A tiny moth is asleep behind the lantern. Its wings bear a map of the Sound.','Moth lamp','lite','Visit the lighthouse beam after dark.'],
  ['Morning ferry','A sailor leaves you a knot that comes undone at the sound of a bell.','Ferry knot','ferry','After recovering a bell, look out to sea by the dock in the morning.'],
  ['Storm glass','A wave pushes a glass whale up the steps. There is a smaller storm inside it.','Glass whale','whale','Check the steps below the garden during a storm.']
 ];
 const locals=[
  ['Mina','wants to give the last market stall to somebody new.',15,['The children','The children are selling stones by weight. Each has a name.','Pebble stall','stones'],['The night fishers','They open at dusk. The first bowl of chowder always goes to the lamp keeper.','Night stall','redtent']],
  ['The miller','has half a sail left over after the repairs.',12,['Make a kite','There goes the kite again. Half the town has had a turn at the string.','Mill kite',4],['Shade the steps','There is always somebody sitting in the cool patch, keeping an eye on the little ones.','Sail awning','hedge']],
  ['The ferryman','asks what he should call the morning crossing.',10,['The Sleepy Gull','He rings the bell very softly now. Nobody on board has the heart to wake the gull.','Gull feather','f7'],['The First Cup','Every passenger brings a mug. The ferry smells of tea all the way across.','Tea crossing','pot']]
 ];
 const state=()=>S.kettle;
 function init(){
  S.kettle??={shelf:['key',null,null,null],rug:0,notes:{},found:{},neighbors:{}};
  if(S.haptics===undefined)S.haptics=false
 }
 const night=()=>{const h=Math.floor(S.clock/15+7)%24;return h<6||h>=19};
 const morning=()=>{const h=Math.floor(S.clock/15+7)%24;return h>=6&&h<12};
 const available=h=>!h.away||!!h.retired;
 const home=()=>S.flags.outing;
 const button=(op,title,cls='',reason=false)=>b('L:'+op,title,-1,cls,reason);
 function icon(v,n=40){
  if(v==='key')return '<svg viewBox="0 0 48 48" width="'+n+'" height="'+n+'" aria-hidden="true"><g transform="rotate(35 24 24)" stroke="#70381d" stroke-linejoin="round" stroke-width="1.5"><path d="M21 17H27V30H34V35H30V39H34V44H21Z" fill="#e99728"/><circle cx="24" cy="12" r="10" fill="#ffce55"/><circle cx="24" cy="12" r="4" fill="#913c28"/><path d="M17 11Q19 4 26 5M23 23V40" stroke="#fff7b5" stroke-width="2" fill="none"/></g></svg>';
  return typeof v==='number'?ico(v,n):PaperArt.icon(v,n,n)
 }
 const complete=()=>Object.keys(state().found).length===finds.length;
 const pos=[[49,51],[93,62],[9,31],[89,12],[93,81],[17,91]];
 const shown=()=>[true,true,S.weather!=='Clear',night(),!!S.g.bells.length&&morning(),S.weather==='Storm'];
 function street(){
  if(!home())return '';
  const light=shown(),f=state().found;
  const badges=[[28,15],[14,41],[15,65],[82,68],[38,18],[79,15],[76,40],[69,68]];
  const sites=badges.map(([x,y],i)=>{
   const n=Math.ceil(S.x.lv[i]/3);
   if(!n)return '';
   return '<i class="lo-roof level'+n+'" style="left:'+x+'%;top:'+y+'%">'+[0,1,2].slice(0,n).map(()=>'<i></i>').join('')+'</i>'
  }).join('');
  const day=night()?'evening':morning()?'dawn':'day';
  return '<div class="lo-street '+day+' '+(S.weather==='Storm'?'squall':'')+'">'+sites+
   pos.map(([x,y],i)=>!light[i]?'':'<button type="button" class="clear lo-find item'+i+(f[i]?' known':'')+'" style="left:clamp(22px,'+x+'%,100% - 22px);top:clamp(22px,'+y+'%,100% - 22px)" data-do="L:find:'+i+'" aria-label="'+finds[i][0]+'">'+(i===1?icon('hermit',26):i===2?icon('ship',22):i===5?icon('whale',31):'')+'<i></i></button>').join('')+'</div>'
 }
 function stories(){
  const list=[],hs=S.heroes;
  const add=(key,people,index,progress)=>{
   const note=state().notes[key],pair=people.length===2;
   const script=(pair?pairs:tales)[note?.index??index];
   if(!script)return;
   const phrase=t=>t.replaceAll('{a}',esc(people[0].name)).replaceAll('{b}',esc(people[1]?.name||''));
   const text=note&&script[2+note.pick];
   const missing=people.filter(h=>!available(h)).map(h=>esc(h.name));
   const need=pair?8:1;
   const left=note&&!note.end&&!people.some(h=>h.retired)?Math.max(0,note.at+need-progress):0;
   const wait=note?.end?'':left?(pair?'Fight '+left+' more '+(left===1?'wave':'waves')+' together.':'Win another expedition with '+esc(people[0].name)+'.'):missing.length?missing.join(' and ')+' · Away until the trip ends.':'';
   list.push({key,index,progress,people,title:script[0],names:people.map(h=>esc(h.name)).join(' &amp; '),script,text,note,phrase,wait,ready:!wait&&!note?.end})
  };
  for(const h of hs){
   const key='h'+h.id,score=state().notes[key]?.returned?1:0;
   if(h.retired&&!state().notes[key])continue;
   add(key,[h],G.tale(h).index,score)
  }
  for(const a of hs)for(const b of hs){
   if(a.id>=b.id)continue;
   const id=a.id+':'+b.id,key='p'+id.replace(':','-'),score=S.a.bonds[id]||0;
   if(score>=8&&!a.retired&&!b.retired||state().notes[key])add(key,[a,b],(a.id+b.id+2)%pairs.length,score)
  }
  return list.sort((a,b)=>Number(b.ready)-Number(a.ready)||Number(!!b.note&&!b.note.end)-Number(!!a.note&&!a.note.end))
 }
 const localOpen=i=>[true,S.flags.bell,S.flags.hill][i];
 function goods(){
  const o=[['key','Brass Kettle key','key','The room above the inn is yours.']];
  for(const [i,t] of finds.entries())if(state().found[i])o.push(['f'+i,t[2],t[3],t[1]]);
  for(const [i,n] of locals.entries()){
   const choice=n[3+state().neighbors[i]];
   if(choice)o.push(['n'+i,choice[2],choice[3],choice[1]])
  }
  for(const s of stories())if(s.note?.end)o.push([s.key,s.text[3],s.text[4],s.names+' · '+s.title]);
  const trophies=['f0',9,'f11','f8',1,'lite','key',8,'mill','ferry',6,'cancrab',17,'hermit',20,'hedge',15,'rock',11,'crown','bell',13,'lite',19,4,1,3,7];
  for(const t of G.treasures)if(S.g.shelf[t.key])o.push(['t'+t.id,t.name,trophies[t.id]??23,t.goal]);
  for(const [i,[id,name,where]] of G.bells.entries())if(S.g.bells.includes(id))o.push(['b'+i,name+' bell','bell',where]);
  return o
 }
 function validate(ok){
  const a=state(),ids=S.heroes.map(h=>h.id);
  ok(typeof S.haptics==='boolean'&&a&&[0,1,2].includes(a.rug)&&Array.isArray(a.shelf)&&a.shelf.length===4);
  for(const obj of [a.notes,a.neighbors,a.found])ok(obj&&typeof obj==='object'&&!Array.isArray(obj));
  for(const [k,n] of Object.entries(a.notes)){
   const pair=k.startsWith('p'),people=k.slice(1).split('-').map(Number);
   ok((pair?/^p\d+-\d+$/:/^h\d+$/).test(k)&&people.every(h=>ids.includes(h))&&(!pair||people[0]<people[1])&&
    n&&[0,1].includes(n.pick)&&typeof n.end==='boolean'&&Number.isSafeInteger(n.at)&&n.at>=0&&(pair||n.at===0)&&typeof n.returned==='boolean'&&Number.isInteger(n.index)&&!!(pair?pairs:tales)[n.index])
  }
  for(const [k,n] of Object.entries(a.neighbors))ok(/^[0-2]$/.test(k)&&[0,1].includes(n));
  for(const [k,n] of Object.entries(a.found))ok(/^[0-5]$/.test(k)&&n===true);
  const allowed=goods().map(q=>q[0]),slots=a.shelf.filter(x=>x!==null);
  ok(slots.every(x=>allowed.includes(x))&&new Set(slots).size===slots.length)
 }
 // Any real victory counts, including expeditions outside the bell roads.
 function arrive(p){
  for(const u of p.units){
   const n=state().notes['h'+u.id];
   if(n&&!n.end)n.returned=true
  }
 }
 function visit(p){
  if(!home()||!p.done)return '';
  const visitor=stories().find(s=>s.ready&&s.note&&s.people.some(h=>p.units.some(u=>u.id===h.id)));
  if(visitor)return b('go:L:loft',visitor.names+' · Hear what happened',0,'wide mini lo-return');
  if(p.bell===0&&!Object.keys(state().notes).length)return b('go:L:loft','Your room is ready at the inn',0,'wide mini lo-return');
  return ''
 }
 function banner(){
  if(!home())return '';
  const v=stories().find(s=>s.ready);
  return b('go:L:loft','<span class="grow"><b>Your room</b><small>'+(v?v.names+' · '+v.title:'Display keepsakes above the inn')+'</small></span>›',0,'wide heading-link lo-link')
 }
 function room(){
  const a=state(),items=goods(),all=stories(),waiting=all.filter(t=>!t.note?.end),past=all.filter(t=>t.note?.end);
  const lit=night()?' dusk':S.weather==='Clear'?'':' gray';
  const mobile=complete()?'<div class="lo-mobile" aria-label="The six harbor lights">'+icon('whale',45)+[1,2,3,4,5,6].map(i=>'<i style="--i:'+i+'"></i>').join('')+'</div>':'';
  const art='<div class="lo-room'+lit+'">'+mobile+'<div class="lo-rug r'+a.rug+'"></div><div class="lo-glow"></div><canvas aria-hidden="true" width="690" height="232"></canvas><div class="lo-shelf">'+
    a.shelf.map((k,i)=>{
     const item=items.find(t=>t[0]===k);
     return b('L:slot:'+i,item?icon(item[2],44):'<span>+</span>',-1,'clear lo-slot',false,'Shelf '+(i+1)+' · '+(item?item[1]:'Choose an object'))
    }).join('')+'</div></div>';
  const entry=t=>button('talk:'+t.key,t.people.map(h=>face(h.face,32)).join('')+'<span class="grow"><b>'+t.names+'</b><small>'+t.title+(t.note&&!t.note.end?' · Return visit':'')+'</small>'+(t.wait&&!t.note?.end?'<small>'+t.wait+'</small>':'')+'</span>'+(t.ready?'Talk ›':'›'),'lo-entry wide');
  const visitors=waiting.filter(s=>s.ready),other=waiting.filter(s=>!s.ready);
  const letters=locals.map(([name],i)=>localOpen(i)?button('local:'+i,face(locals[i][2])+'<span class="grow">'+name+'<small>'+(a.neighbors[i]!=null?locals[i][3+a.neighbors[i]][1]:'Left you a note')+'</small></span>›','lo-entry wide'):'').join('');
  return panel('Your room','<div class="lo-layout"><div>'+art+
   '<div class="lo-tools">'+button('slot:0','Shelf · '+items.length)+button('rug','Rug · '+['Coral','Lagoon','Plum'][a.rug])+button('hints','Finds '+Object.keys(a.found).length+'/6')+'</div></div>'+
   '<div><h3>Above the Brass Kettle</h3><p>Tap a spot on the shelf to change it. Everything you put away stays yours.</p>'+
   (visitors.length?visitors.slice(0,3).map(entry).join('')+(visitors.length>3?'<details><summary>More visitors · '+(visitors.length-3)+'</summary>'+visitors.slice(3).map(entry).join('')+'</details>':''):'<p class="muted">A quiet room. The kettle ticks as it cools.</p>')+
   (other.length?'<details '+(!visitors.length?'open':'')+'><summary>Next visits · '+other.length+'</summary>'+other.map(entry).join('')+'</details>':'')+
   '<h3>Notes under the door</h3>'+letters+
   (past.length?'<details><summary>Stories to remember · '+past.length+'</summary>'+past.map(entry).join('')+'</details>':'')+
   '<p class="muted">Win eight waves with a pair to hear their story. The crew visits between trips.</p></div></div>',0)
 }
 function shelf(i){
  if(!Number.isInteger(i)||i<0||i>3)return;
  const a=state(),items=goods(),slot=a.shelf[i],now=items.find(t=>t[0]===slot);
  pop('Display shelf','<div class="lo-tools">'+a.shelf.map((k,j)=>button('slot:'+j,'Spot '+(j+1),i===j?'on':'')).join('')+'</div>'+
   (now?'<div class="lo-current">'+icon(now[2])+'<div class="grow"><b>'+now[1]+'</b><small>'+now[3]+'</small></div>'+button('put:'+i+':empty','Store')+'</div>':'<p>Choose a keepsake for spot '+(i+1)+'.</p>')+
   '<div class="lo-stock">'+items.map(([k,name,p])=>{
    const j=a.shelf.indexOf(k);
    return button('put:'+i+':'+k,icon(p,34)+'<span>'+name+(j>=0?'<small>'+(j===i?'On display':'Swap with '+(j+1))+'</small>':'')+'</span>',j===i?'on':'')
   }).join('')+'</div><p>Earn pieces from visitors, harbor discoveries, bells and trinkets. Display choices are cosmetic.</p>');
  modal.querySelector('.scroll').scrollTop=0
 }
 function conversation(t){
  if(!t)return;
  const {people,names,note,phrase,script,text,ready}=t;
  pop(t.title,'<div class="lo-by">'+people.map(h=>face(h.face,44)).join('')+'<b>'+names+'</b></div><p>'+phrase(script[1])+'</p>'+
   (note?'<div class="lo-letter"><b>'+text[0]+'</b><p>'+phrase(text[1])+'</p></div>':'')+
   (note?.end?'<p>'+phrase(text[2])+'</p>':t.wait?'<p class="muted">'+t.wait+'</p>':ready&&!note?'<p class="muted">They’ll remember your answer.</p>'+[0,1].map(i=>button('answer:'+t.key+':'+i,script[2+i][0],'wide')).join(''):button('end:'+t.key,'Hear what happened','wide primary')))
 }
 function local(i){
  const t=locals[i],n=state().neighbors[i];
  if(!t||!localOpen(i))return;
  pop('A note from the harbor','<div class="lo-by">'+face(t[2],48)+'<b>'+t[0]+'</b></div><p>'+t[0]+' '+t[1]+'</p>'+
   (n!=null?'<b>'+t[3+n][0]+'</b><p>'+t[3+n][1]+'</p>':[0,1].map(j=>button('reply:'+i+':'+j,t[3+j][0],'wide')).join('')))
 }
 function reward(key,body){
  const item=goods().find(t=>t[0]===key),a=state();
  if(key.startsWith('f')&&complete())body+=' All six lights found! Someone has hung a little whale and six stars above your shelf.';
  const i=a.shelf.indexOf(null);
  if(i!==-1)a.shelf[i]=key;
  closePop();render();if(page==='L:loft')view.querySelector('.scroll').scrollTop=0;
  pop(item[1],'<div class="lo-prize">'+icon(item[2],76)+'</div><p>'+body+'</p><p class="muted">'+(i===-1?'Kept with your souvenirs.':'Placed on shelf '+(i+1)+' in your room.')+'</p>'+
   (page==='L:loft'?b('close','Back to my room',0,'wide primary'):b('go:L:loft','Visit my room',0,'wide primary')+b('close','Stay here',-1,'wide')));
  Juice.celebrate?.('prize')
 }
 function act(cmd){
  const [,action,key,value]=cmd.split(':'),i=Number(key),j=Number(value),a=state();
  if(!home())return;
  if(action==='find'&&page==='town'&&shown()[i]){
   const t=finds[i];
   if(a.found[i]){pop(t[0],'<p>'+t[1]+'</p>'+banner());return}
   a.found[i]=true;reward('f'+i,t[1]);return
  }
  if(page!=='L:loft')return;
  if(action==='rug'){a.rug=(a.rug+1)%3;render();Juice.cue('wood',1.3,.5)}
  if(action==='slot')shelf(i);
  if(action==='put'&&Number.isInteger(i)&&i>=0&&i<4&&(value==='empty'||goods().some(t=>t[0]===value))){
   const old=a.shelf.indexOf(value);
   if(old>=0)a.shelf[old]=a.shelf[i];
   a.shelf[i]=value==='empty'?null:value;closePop();render();Juice.cue('wood')
  }
  if(action==='hints')pop('Harbor finds','<p>Look for glints around town. They return with the weather and time of day. Find all six to light up your room.</p><b>'+S.weather+' · '+(night()?'Night':morning()?'Morning':'Afternoon')+'</b>'+finds.map((t,k)=>'<div class="lo-current">'+(a.found[k]?icon(t[3],32):ico(1,28))+'<span>'+(a.found[k]?t[2]+' · Found':(shown()[k]?'<b>Here now</b> · ':'')+t[4])+'</span></div>').join('')+b('home','Explore the harbor',0,'wide'));
  if(action==='local')local(i);
  if(action==='reply'&&localOpen(i)&&[0,1].includes(j)&&a.neighbors[i]==null){
   a.neighbors[i]=j;reward('n'+i,locals[i][3+j][1]);return
  }
  if(!['talk','answer','end'].includes(action))return;
  const s=stories().find(t=>t.key===key);
  if(!s)return;
  if(action==='talk')return conversation(s);
  if(!s.ready)return;
  if(action==='answer'&&!s.note&&[0,1].includes(j)){
   a.notes[key]={pick:j,at:s.progress,index:s.index,end:false,returned:false};
   render();conversation(stories().find(t=>t.key===key));Juice.cue('wood',.8,.6)
  }
  if(action==='end'&&s.note){
   s.note.end=true;reward(s.key,s.phrase(s.text[2]))
  }
 }
 function memory(i){
  const n=state()?.neighbors[i];
  return n==null?'':'<p class="lo-letter"><b>'+locals[i][0]+'</b> · '+locals[i][3+n][1]+'</p>'
 }
 let roomCast;
 function mounted(){
  const c=$('.lo-room canvas');if(!c?.getContext)return;
  const visitor=stories().find(s=>s.ready);
  const cast=visitor?.people||[];
  roomCast={c,cast:cast.length?cast:[{id:0,job:'Founder'}],at:-1};
  draw(performance.now())
 }
 function draw(t){
  if(!roomCast)return;
  const {c,cast,at}=roomCast;
  if(page!=='L:loft'||!c.isConnected){roomCast=null;return}
  if(at>=0&&t-at<55)return;
  roomCast.at=t;
  const g=c.getContext('2d');g.clearRect(0,0,690,232);
  cast.forEach((h,i)=>{
   const x=cast.length===1?330:224+i*211;
   g.fillStyle='#49252470';g.beginPath();g.ellipse(x,208,66,13,0,0,Math.PI*2);g.fill();
   Paper.stamp(g,h,h,S.reduce||root.classList.contains('j-reduced')?0:t/1000,'',x,209,167,i?-1:1,3)
  })
 }
 return {init,validate,street,arrive,visit,banner,view:room,mounted,draw,act,memory,stories,goods}
})();
