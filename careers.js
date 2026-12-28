// A hero can switch disciplines without losing the jobs that supply their moves.
// Progress belongs to the hero. Engravings belong to the actual dropped item.
'use strict';
const Careers=(()=>{
 const schools=['Apprentice','Knight','Medic','Ranger','Cook','Mage','Corsair','Navigator'];
 const colors=['#9ee4f4','#ffba84','#99efc3','#c1de86','#ffdf7c','#d6b8ff','#ff97a4','#91bbff'];
 const schoolsFor=[0,1,2,3,4,5,3,0];
 const path=(name,text,hit=null,stats={},guard=null)=>({name,text,hit,stats,guard});
 // Damage modifiers may run on every target. Party effects use once() to
 // fire just once per move, including Volley and Arc.
 const paths=[
  path('Scout','+3 damage in round one.',x=>{if(x.p.round===1)x.add(3)}),
  path('Page','+6 HP. Perfect guard gives 2 MP.',null,{hp:6},x=>x.mp(2)),
  path('Relay runner','Basic attacks add 12 Link.',x=>{if(!x.k)x.link(12)}),
  path('Squire','A perfect guard adds 14 damage to your next strike.',null,{},x=>x.u.vow=14),
  path('Polymath','Switch offensive moves for +40% damage.',x=>{if(x.u.prevMove!=null&&x.u.prevMove!==x.k)x.scale(.4)}),
  path('Chronicler','Every third move repeats the power of your last hit, up to double damage.',x=>{if(x.n%3===0)x.add(Math.min(x.u.prevHit||0,x.base))}),

  path('Lancer','+3 against foes targeting you.',x=>{if(x.f.target===x.u.id)x.add(3)}),
  path('Bulwark','+1 DEF. Perfect guard heals 3 HP.',null,{def:1},x=>x.heal(3)),
  path('Paladin','Perfect guard heals the whole party for 6.',null,{hp:8},x=>x.team(6)),
  path('Crusher','Bash deals +50% and restores 3 MP.',x=>{if(x.k===4){x.scale(.5);x.mp(3)}}),
  path('Ironclad','+20 HP. Hit harder by 12% of current HP.',x=>x.add(Math.floor(x.u.hp*.12)),{hp:20}),
  path('Oathkeeper','Perfect guard reflects double damage to all foes and fills 25 Link.',null,{},x=>{x.blast(2*x.dmg);x.link(25)}),

  path('Apothecary','Poison your target on each third move.',x=>{if(x.n%3===0)x.poison()}),
  path('Orderly','Basic attacks restore 2 MP.',x=>{if(!x.k)x.mp(2)}),
  path('Surgeon','Deal +35% below half health and heal yourself for 6.',x=>{if(x.low){x.scale(.35);x.heal(6)}}),
  path('Herbalist','Strike poisoned foes for +35%. Clear poison from allies.',x=>{if(x.f.venom)x.scale(.35);x.once(()=>x.living.forEach(v=>v.poison=0))}),
  path('Blood priest','Heal the weakest ally for 25% of your hit.',x=>x.aid(.25)),
  path('Phoenix','Revive one fallen ally at half HP on your first chance each wave.',x=>x.raise(.5)),

  path('Lookout','+4 against targets winding up a heavy hit.',x=>{if(x.f.heavy)x.add(4)}),
  path('Falconer','Basic attacks splash 2 damage to other foes.',x=>{if(!x.k)x.splash(2)}),
  path('Sniper','+40% against lone foes.',x=>{if(x.lone)x.scale(.4)}),
  path('Outrider','Volley deals +30% and grants 20 Link.',x=>{if(x.k===5){x.scale(.3);x.link(20)}}),
  path('Huntsman','The same foe takes +20% more per hit from you, up to +100%.',x=>x.hunt()),
  path('Star archer','Basic attacks rain 70% damage on the other foes.',x=>{if(!x.k)x.splash(x.base*.7)}),

  path('Baker','+8 HP. With lunch, add 3 damage.',x=>{if(x.u.lunch)x.add(3)},{hp:8}),
  path('Cellarer','Gain 2 HP on basic attacks. +10% healing received.',x=>{if(!x.k)x.heal(2)},{heal:10}),
  path('Spice trader','Burn foes with the first move of each wave.',x=>{if(x.opener)x.poison()}),
  path('Camp steward','The first move each wave feeds all allies 3 MP.',x=>{if(x.opener)x.teamMP(3)}),
  path('Feast keeper','Each third move heals the party by 12% of your max HP.',x=>{if(x.n%3===0)x.team(Math.ceil(x.u.max*.12))}),
  path('Royal taster','When lunch is packed, each strike gains 50% power and gives the party 4 HP.',x=>{if(x.u.lunch){x.scale(.5);x.team(4)}}),

  path('Conjurer','Arc or Flare deals +3. +4 MP.',x=>{if(x.magic)x.add(3)},{mp:4}),
  path('Sage','Basic attacks add half your missing MP as damage.',x=>{if(!x.k)x.add(Math.floor((x.u.mana-x.u.mp)/2))}),
  path('Hexer','Arc and Flare deal +55% to poisoned or stunned foes.',x=>{if(x.magic&&(x.f.venom||x.f.stun))x.scale(.55)}),
  path('Channeler','Perfect guard restores 5 MP to every ally.',null,{mp:8},x=>x.teamMP(5)),
  path('Tempest','Every third move deals double damage to every target.',x=>{if(x.n%3===0)x.scale(1)}),
  path('Astronomer','Arc and Flare add your current MP as damage. Perfect guard fills MP.',x=>{if(x.magic)x.add(x.u.mp)}, {mp:16},x=>x.mp(x.u.mana)),

  path('Smuggler','Finish foes below one quarter HP with +8 damage.',x=>{if(x.f.hp<=x.f.max*.25)x.add(8)}),
  path('Privateer','+25% counter damage. Perfect guard poisons the foe.',null,{counter:25},x=>x.poison()),
  path('Swashbuckler','While unhurt, gain +45% damage.',x=>{if(x.u.hp===x.u.max)x.scale(.45)}),
  path('Cutlass master','Basic attacks add 15 damage every other move.',x=>{if(!x.k&&x.n%2===0)x.add(15)}),
  path('Raider','Strike each wave’s fresh targets for +80%.',x=>{if(x.f.hp===x.f.max)x.scale(.8)}),
  path('Ghost captain','Strike twice as hard with an ally down. Perfect guard revives one ally per wave at full HP.',x=>{if(x.dead.length)x.scale(1)},{},x=>x.raise(1)),

  path('Lamplighter','Each opening move grants 8 Link. +12% Link damage.',x=>{if(x.opener)x.link(8)},{link:12}),
  path('Pilot','+4 damage during waves 5 and 10.',x=>{if(x.p.w%5===0)x.add(4)}),
  path('Tide reader','Gain +30% damage in even rounds and 3 MP in odd rounds.',x=>x.p.round%2?x.mp(3):x.scale(.3)),
  path('Signal keeper','Strike with at least 50 Link for +25%. Guard adds 20 Link.',x=>{if(x.p.link>=50)x.scale(.25)},{},x=>x.link(20)),
  path('Harbormaster','Every fourth move rallies all allies for 8 HP, 3 MP and 35 Link.',x=>{if(x.n%4===0){x.team(8);x.teamMP(3);x.link(35)}}),
  path('World walker','Gain +10% per wave number. On wave 10, also share 5 MP per move.',x=>{x.scale(x.p.w*.1);if(x.p.w===10)x.teamMP(5)})
 ];
 const runes=[
  ['Flint','+3 ATK',{atk:3}],['Oak','+18 HP',{hp:18}],['Rain','+9 MP',{mp:9}],
  ['Rose','+35% counter',{counter:35}],['Moon','+30% Link power',{link:30}],['Sun','+24% healing received',{heal:24}]
 ];
 const links=[
  ['Wildfire','Flint + Oak','Burn every third move.',0,1],
  ['Orchard','Oak + Rain','Perfect guard heals allies for 10.',1,2],
  ['Brambles','Rain + Rose','Perfect guard splashes 20 damage.',2,3],
  ['Beacon','Rose + Moon','Perfect guard fills 35 Link.',3,4],
  ['Eclipse','Moon + Sun','Basic attacks heal the weakest ally by 12% of damage.',4,5],
  ['Daybreak','Sun + Flint','First move each wave deals +50%.',5,0]
 ];
 const evolutions=[
  ['Fang','Sacrifice 10 max HP for +25% damage.'],
  ['Root','Grow 30 max HP. Every third move heals you for 12.'],
  ['Wing','Gain double rune stats and 4 Link per move.']
 ];
 const relics=[
  ['Mirrorplate','Reflect every perfect block back at the attacker for 3× the hit.'],
  ['Undertaker’s Bell','Fallen friends strike with you for half your damage each.'],
  ['Hungry Sword','Feed it spare weapons for up to +30 ATK.'],
  ['Bottled Thunder','Every fifth offensive move chains 2× damage across the field.'],
  ['King’s Last Stand','Each fallen ally adds +65% damage. Gain 30 max HP.'],
  ['Pocket Volcano','Arc and Flare ignite foes. Already burning foes take +90%.'],
  ['Mimic','Copy the first relic of your chosen companion. The copy cannot copy itself.'],
  ['Everything Bagel','Packed lunch grants 12 HP instead of 6. Strike after lunch to feed everyone 2 HP.']
 ];
 // Diaries are indexed by recruit ID, never by roster order. The heroes
 // share activities, but nobody asks for the same favour.
 const diaries=[
  ['Earnest','I want the kids to practise with wooden shields on the pier. What if somebody slips?','Rope off a ring','Teach them to roll','The smallest shield has a star painted on it now.'],
  ['Protective','My brother sent his red scarf home. Who’s going to break the news to Mum?','Walk home together','Raise it at the gate','Mum knits us a scarf so long we have to share.'],
  ['Restless','There’s a stretch of cliff missing from my map. The gulls nest there.','Chart it from a boat','Climb after dusk','A tiny feather marks the safest way across.'],
  ['Generous','I can stretch the stew to feed the night shift. That leaves no supper for me.','Set a place for him','Start a soup kitchen','Half the port shows up with their own spoons.'],
  ['Curious','I hear a bell inside the old well. Could it be a ship?','Send down a lamp','Lower me in','We hoist a ship’s bell barely as big as an egg.'],
  ['Shy','I could call the races if I didn’t have to face the crowd.','Build a booth','Call in pairs','A photo finish. Nobody needs to lean in to hear the result.'],
  ['Proud','The fastest boat in the bay has my name on it. I can’t swim.','Learn in the shallows','Race in a life belt','Somebody paints a little fish beside my name.'],
  ['Cautious','The lighthouse goes dark for one breath at midnight.','Keep a night watch','Light a second fire','A moth as big as my palm blinks awake.'],
  ['Patient','Dad’s old ferry has one sound plank. Is it enough?','Build a dinghy','Make a new keel','The first fare pays with a whole lemon.'],
  ['Brave','I want to ring the fog bell out on the reef.','Tie a safety line','Go before dawn','The bell swings and a dozen seals sing back.'],
  ['Precise','The toll ledger is short a silver coin. They blame the new kid.','Check every receipt','Search the floor','We find a mouse sitting on a little fortune.'],
  ['Sunny','Our garden turned to salt. What grows in salt?','Try sea beans','Plant a kelp bed','The first harvest feeds three streets.'],
  ['Homesick','The wind makes our shutters sound like the train back home.','Fix the hinges','Keep the rhythm','A letter arrives on that very train.'],
  ['Inventive','I built a pair of wings. Where do I test them?','Above a haystack','Off the low pier','A long glide and a very short landing.'],
  ['Resolute','The west stair is all rubble. I promised to get Gran to the top.','Clear a path','Build a lift','Gran beats us up there.'],
  ['Dreamy','My kite got tangled in the weather vane years ago.','Climb the tower','Fly a second kite','Two bright tails cross in the wind.'],
  ['Meticulous','I need to draw the harbour as it looked before the storm.','Ask the elders','Trace the ruins','The old harbour fits on a postcard.'],
  ['Mischievous','The watch confiscated my fireworks. They’re for a wedding.','Invite the watch','Light lanterns instead','The bride gets to pick the colours.'],
  ['Quiet','I know where the great whales sleep. So do the hunters.','Guard the channel','Divert the fleet','A calf surfaces close enough to touch.'],
  ['Frank','My sister says I owe her an apology and a boat.','Repair the wreck','Share our ferry','She says I still owe her an apology.'],
  ['Loyal','An old dog waits at the quay for a ship that never came home.','Build a kennel','Take him aboard','He picks the warmest bunk.'],
  ['Resourceful','The school has no books left after the flood.','Dry the pages','Draw new stories','Every page smells faintly of the sea.'],
  ['Superstitious','A black cat has crossed my path every morning this week.','Follow the cat','Bring breakfast','The kittens have learned the route too.'],
  ['Ambitious','I want to see the whole world from one place.','Climb the lookout','Make a globe','There’s room on the map for one more island.'],
  ['Gentle','The pier boards squeak and wake the babies.','Oil the boards','Play a lullaby','By noon the whole pier is asleep.'],
  ['Fierce','A stranger challenges me to a duel every spring.','Choose chess','Use wooden blades','This year we trade addresses.'],
  ['Nostalgic','The last dancing hall in town is falling apart.','Patch the floor','Dance in the square','Three generations remember the steps.'],
  ['Hopeful','I found a message in a bottle with no return address.','Post a reply','Ask every ship','A second bottle carries a thank-you note.'],
  ['Watchful','Something steals one glove from every washing line.','Stand guard','Leave a spare','A gull has made the softest nest in town.'],
  ['Fearless','There’s treasure under the breakers. I saw it flash.','Dive in pairs','Wait for low tide','A silver shoal runs through our fingers.'],
  ['Tender','My favourite tree is dying. I planted it with my mother.','Save a cutting','Build a bench','Two green leaves in the morning sun.'],
  ['Cheerful','I want to hold a concert for everyone at sea.','Sing from the cape','Hire a barge','Sailors whistle the tune for weeks.'],
  ['Stubborn','The mill wheel won’t budge. The baker needs flour.','Dredge the brook','Turn it by hand','Fresh bread for the morning watch.'],
  ['Adventurous','A cave opens on the beach once a year.','Sketch the entrance','Carry a torch','A thousand stone stars shine back.'],
  ['Playful','The harbour needs a mascot. How about a crab?','Sew a costume','Train a real crab','The new mascot refuses to walk straight.'],
  ['Sincere','I need to tell a friend I lost their compass.','Find a replacement','Tell the whole story','We agree to get lost together.'],
  ['Careful','The post boat sank with a hundred letters aboard.','Salvage the mail','Visit each family','Only the love letters need rewriting.'],
  ['Driven','I want to forge a blade light enough for my little sister.','Use silver','Hollow the spine','She tests the edge on my best hat.'],
  ['Kind','I promised everyone a blanket before winter.','Knit together','Collect old sails','The town sleeps under a patchwork ocean.'],
  ['Sceptical','The oracle says our next voyage is doomed.','Pack spare rope','Invite the oracle','The oracle gets seasick in calm water.'],
  ['Perceptive','The tide is leaving little glass beads on shore.','Follow the current','Ask a glassblower','We string the beads into a tide clock.'],
  ['Daring','The old mine is singing again.','Listen at the gate','Explore the shaft','The wind plays the pipes of a buried organ.'],
  ['Practical','The town clock loses a minute every time it rains.','Seal the roof','Replace the gears','For once, the ferry and the baker arrive together.'],
  ['Patient','A strange egg washed up in my net this morning.','Keep it warm','Find its nest','A webbed foot peeks out of the shell.'],
  ['Inquisitive','Somebody left a trail of coins to the edge of town.','Follow the trail','Ask the market','A hole in a pocket solves the mystery.']
 ];
 const otherEnd=[
  'By sundown the kids can tumble down the whole pier. They teach me next.',
  'Mum sees the red scarf from the market and comes running.',
  'We climb by moonlight. At the top, a beak pokes out of an egg.',
  'Every street sends a cook. Nobody remembers whose pot is whose.',
  'Down in the dark I touch a tiny mast. We haul up a toy ship.',
  'When my voice falters, my friend catches the next name.',
  'The belt holds. We cross the line with the boat upside down.',
  'The keeper lights our fire every night now, just in case.',
  'Dad’s name is on the one old plank, deep under the water.',
  'For one breath before sunrise, even the gulls are quiet.',
  'A coin shines in a crack under the clerk’s chair.',
  'The tide comes in and the garden starts to dance.',
  'At night the whole house rocks like a sleeper car.',
  'The first landing makes a wave big enough to wash the pier.',
  'Gran rides up and down six times before she’ll get off.',
  'The new line catches the old one. We bring them both home.',
  'The streets we trace end at our own front door.',
  'Little paper moons drift all the way out to sea.',
  'A rumour about sea gold sends the hunters three bays east.',
  'My sister hands me an oar. We’re square by sunset.',
  'The old dog comes alive the moment the anchor lifts.',
  'The children draw themselves into every story.',
  'The doorstep fills with hungry black kittens.',
  'I put a red pin through the port. It holds the two halves together.',
  'Somebody hums along from every open window.',
  'Halfway through the duel, both swords turn into fishing poles.',
  'The moon comes out for the very last dance.',
  'A deckhand recognises the handwriting. It’s his mother’s.',
  'The next morning a single glove lies on my pillow.',
  'At low tide the sand is silver with tiny mirrors.',
  'The bench looks out on the garden she loved.',
  'The whole fleet follows us back to port in harmony.',
  'By sunrise we have blisters and enough flour for a feast.',
  'A torch lights the names of a hundred earlier visitors.',
  'The mascot escapes. The crowd gives chase, laughing.',
  'My friend laughs and admits the compass never pointed north.',
  'We knock on a hundred doors and hear a hundred stories.',
  'The blade whistles when she swings. She starts to play a tune.',
  'Sail numbers stitched onto the blankets tell us which ships have come home.',
  'The oracle says the sea will be rough. We hand over a bucket.',
  'The glassblower shows me the blue sand she uses for beads.',
  'The buried pipes sing louder when we sing back.',
  'One missing tooth turns up inside a sparrow’s nest.',
  'Two bright eyes stare down from the nest. We leave quietly.',
  'A merchant has lost his week’s takings. We retrace his steps together.'
 ];
 const ending=(h,q)=>q.choice===1?otherEnd[h.id]:diaries[h.id][4];
 const state=()=>S.careers;
 const hero=i=>S.heroes.find(h=>h.id===+i);
 const item=i=>S.kit?.bag.find(a=>a.id===+i);
 const worn=h=>(S.kit?.bag||[]).filter(a=>a.owner===h.id);
 const bond=(i,j)=>S.a.bonds?.[Math.min(i,j)+':'+Math.max(i,j)]||0;
 const empty=()=>({track:-1,echo:-1,friend:-1,choice:-1,house:-1,anchor:0,xp:{},waves:0,wins:0,work:0,trust:0,lessons:0,crews:[0,0]});
 const entry=h=>state()?.book[h.id]||empty();
 const piece=a=>a&&state()?.items[a.id];
 const focus=h=>{
  const anchor=state()?.book[h.id]?.anchor;
  if(anchor){
   const a=item(anchor);if(a?.owner===h.id&&piece(a))return a
  }
  // The combat resolver asks for equipment frequently. Avoid scanning the
  // entire bag on every stat check when the guild has awakened nothing.
  if(Object.keys(state()?.items||{}).length)return S.kit.bag.find(a=>a.owner===h.id&&piece(a))
 };
 const mark=h=>piece(focus(h));
 const mentor=h=>S.heroes.filter(m=>m.retired?.student===h.id);
 const xp=(q,i)=>q.xp[i]||0;
 const cost=i=>[45,45,90,90,145,210][i%6];
 const mastered=(q,i)=>xp(q,i)>=cost(i);
 const stars=q=>Object.keys(q.xp).map(Number).filter(i=>mastered(q,i));
 const family=h=>{
  const queue=mentor(h),line=[];
  // A hero can have had more than one teacher. The retirement record
  // preserves older branches even if the newest tutor replaced h.mentor.
  for(const v of queue)if(!line.includes(v)&&v!==h){line.push(v);queue.push(...mentor(v))}
  return line
 };
 const inheritance=h=>[...new Set(family(h).flatMap(v=>stars(entry(v))))];
 const job=(h,s)=>Math.max(h.mastery?.[schoolsFor[s]]||0,...(s>=6?Object.values(h.mastery||{}):[]));
 const tasks=[
  ['Win with two or more heroes',3,p=>p.units.length>=2],
  ['Perfect guards on victories',8,p=>p.blocks||0],
  ['Win by the longer camp route',3,p=>p.path==='cliff'],
  ['Win with lunch packed',3,(p,u)=>!!u.lunch],
  ['Win with two different skills cast',3,p=>p.casts?.length>=2],
  ['Win with everyone standing',4,p=>p.units.every(v=>v.hp>0)],
  ['Win without potions',4,p=>!p.pots],
  ['Win using Link',2,p=>!!p.usedLink]
 ];
 // A different answer changes the objective as well as its outcome.
 const task=(h,choice=0)=>tasks[(h.id+(choice===1?5:0))%8];
 const pacts=[
  ['Sworn siblings','Perfect guard heals your companion for 9 HP, then 18.'],
  ['Rivals','Separate crews teach each other 5 more career XP per victory, then 10.'],
  ['Sweethearts','With your companion standing, gain 10% damage, then 20%.']
 ];
 const pact=q=>q.pacts?.[q.friend]??-1;
 const choices=[
  ['Hold fast','+14 HP',{hp:14}],['Dare','+3 ATK',{atk:3}],['Hope','+8 MP',{mp:8}],
  ['Speak up','+20% Link damage',{link:20}],['Protect','+25% counter',{counter:25}],['Care','+20% healing received',{heal:20}]
 ];
 const prize=(h,k)=>choices[(Math.floor(h.id/6)+h.id+k+Math.floor(h.id/3))%choices.length];
 const houses=[
  ['Hearth','+18 HP. A student of this house gains another 9 HP.',{hp:18},{hp:9}],
  ['Beacon','+3 ATK. A student of this house gains another 2 ATK.',{atk:3},{atk:2}],
  ['Gale','+10 MP. A student of this house gains another 5 MP.',{mp:10},{mp:5}]
 ];
 const firstGoal=(h,q)=>Math.max(q.waves,Math.min(25,Math.floor(job(h,6)/2)));
 const storyReady=(h,q)=>q.choice<0?firstGoal(h,q)>=25:q.house<0&&q.work>=task(h,q.choice)[1]&&q.trust>=30;
 const skillGate=(h,q,i)=>{
  if(xp(q,i)>0||i===q.track||inheritance(h).includes(i))return '';
  const s=Math.floor(i/6),r=i%6,from=s*6,level=job(h,s);
  const need=[30,30,75,75,120,150][r];
  if(level<need)return (s<6?schools[s]:'Any job')+' mastery · '+level+' / '+need;
  if(s===6&&q.wins<10)return 'Win outings · '+q.wins+' / 10';
  if(s===7&&Math.min(...q.crews)<3)return 'Win 3 with each crew · '+q.crews.join(' & ');
  if(r>=2&&!mastered(q,from+r%2))return 'Master '+paths[from+r%2].name;
  if(r>=4&&!mastered(q,from+2+r%2))return 'Master '+paths[from+2+r%2].name;
  if(r===5){
   if(q.house<0)return 'Finish this hero’s request and found a house.';
   const other=[7,2,4,5,0,6,1,3][s];
   if(!stars(q).some(j=>Math.floor(j/6)===other))return 'Also master any '+schools[other]+' career.';
   if(stars(q).length<5)return 'Master any 5 careers · '+stars(q).length+' / 5'
  }
  return ''
 };
 const emptyItem=()=>({exp:0,runes:[],evo:-1,relics:[],fed:0});
 const prices=[4,12,24];
 const locks=[0,50,160];
 const forgeBonus=()=>typeof Saga==='undefined'?0:Math.floor(Saga.level(1)/3);
 const synergy=a=>links.filter(([, , ,i,j])=>a.runes.includes(i)&&a.runes.includes(j));
 const activeRelics=(h,a)=>{
  const out=[...a.relics],ally=hero(entry(h).friend);
  if(out.includes(6)&&ally){
   const copy=mark(ally)?.relics.find(i=>i!==6&&!out.includes(i));
   if(copy!=null)out.push(copy)
  }
  return out
 };
 const hunger=a=>a.slot===0&&a.owner<0&&!a.locked&&a.tier<=2&&!piece(a)&&a.enchant<0&&!a.rank&&!a.stones.some(g=>g>=0);
 const order=[0,1,2,3,4,5,6,7];
 function salvage(a){
  const c=state();if(!c?.items[a.id])return;
  delete c.items[a.id];
  for(const q of Object.values(c.book))if(q.anchor===a.id)q.anchor=0
 }
 function migrate(){
  S.careers??={book:{},items:{},last:[0,0]};
  const c=state();c.book??={};c.items??={};c.last??=[0,0];
  // Salvage removes an item from the bag. Its ID is never reused.
  for(const i of Object.keys(c.items))if(!item(i))delete c.items[i]
 }
 function validate(){
  const valid=(n,max=1e9,min=0)=>Number.isSafeInteger(n)&&n>=min&&n<=max;
  const check=ok=>{if(!ok)throw Error('Invalid career or rune data')};
  const obj=x=>x&&typeof x==='object'&&!Array.isArray(x);
  const seen=(a,max,m)=>Array.isArray(a)&&a.length<=m&&a.every(n=>valid(n,max))&&a.length===new Set(a).size;
  const c=state();
  check(obj(c.book)&&obj(c.items)&&Array.isArray(c.last)&&c.last.length===2&&c.last.every(n=>valid(n)));
  for(const [id,q] of Object.entries(c.book)){
   const h=hero(id);check(h&&String(h.id)===id&&obj(q)&&obj(q.xp)&&valid(q.track,47,-1)&&valid(q.echo,47,-1));
   check(q.friend===-1||valid(q.friend,44)&&q.friend!==h.id&&hero(q.friend));
   if(q.studied!=null)check(typeof q.studied==='boolean');
   if(q.prompted!=null)check(typeof q.prompted==='boolean');
   if(q.trustBy!=null){
    check(obj(q.trustBy));
    for(const [peer,v] of Object.entries(q.trustBy))check(String(hero(peer)?.id)===peer&&peer!==id&&valid(v))
   }
   if(q.pacts!=null){
    check(obj(q.pacts));
    for(const [peer,v] of Object.entries(q.pacts))check(String(hero(peer)?.id)===peer&&peer!==id&&valid(v,2))
   }
   check(valid(q.choice,1,-1)&&valid(q.house,2,-1)&&valid(q.anchor));
   check(Array.isArray(q.crews)&&q.crews.length===2&&q.crews.every(n=>valid(n)));
   check(['waves','wins','work','trust','lessons'].every(k=>valid(q[k])));
   for(const [k,n] of Object.entries(q.xp))check(valid(+k,47)&&String(+k)===k&&valid(n,cost(+k)))
  }
  for(const [id,z] of Object.entries(c.items)){
   check(obj(z)&&valid(z.exp)&&valid(z.fed,30)&&valid(z.evo,2,-1)&&String(item(id)?.id)===id);
   check(seen(z.runes,5,3)&&seen(z.relics,7,2))
  }
  return true
 }
 function finish(p){
  const c=state(),won=p.done==='Victory';
  if(!c||!p.done||!Number.isInteger(p.serial)||!(p.serial>c.last[p.i]))return;
  c.last[p.i]=p.serial;
  // Camp exits, checkpoint starts and the short route have fewer real waves.
  const camp=p.done==='Returned at camp'||p.done.endsWith('shells gathered');
  const skipped=p.mission?10-p.mission.waves:p.skipped?5:0;
  const waves=Math.max(0,p.w-(won||camp?0:1)-skipped-(p.path==='sand'&&p.w>=8?1:0)-(p.boon?.trail&&p.w>=4?1:0));
  if(!waves)return;
  const notes=[];
  for(const u of p.units){
   const h=hero(u.id);if(!h||h.retired)continue;
   const q=c.book[h.id]??=empty(),before=storyReady(h,q),friend=hero(q.friend);
   const together=friend&&p.units.some(v=>v.id===friend.id);
   const split=won&&friend&&!together&&S.a.history?.some(prev=>prev.i!==p.i&&prev.done==='Victory'&&prev.units.some(v=>v.id===q.friend)&&Math.abs(p.serial-prev.serial)<=4);
   const id=q.track,boost=Number.isInteger(p.horizon)&&p.horizon>=0?6:p.road>=0||p.chart>=0?3:0;
   let grant=waves+(won?3+boost:0);
   if(friend&&(together||split)){
    const prev=q.trust;
    q.trust+=waves*(split?2:1);
    grant+=Math.ceil(waves*(split?.5:.25));
    if(prev<90&&q.trust>=90)notes.push(h.name+' · choose a relationship');
    if(prev<360&&q.trust>=360&&pact(q)>=0)notes.push(h.name+' · '+pacts[pact(q)][0]+' strengthened')
   }
   q.waves+=waves;
   if(won){
    q.wins++;q.crews[p.i]++;
    if(q.choice>=0)q.work+=Number(task(h,q.choice)[2](p,u)||0)
   }
   if(q.choice<0&&!q.prompted&&storyReady(h,q)){
    q.prompted=true;notes.push(h.name+' · Heroes › Paths · request ready')
   }else if(q.choice>=0&&!before&&storyReady(h,q))notes.push(h.name+' · house ready');
   if(id>=0&&!mastered(q,id)){
    if(inheritance(h).includes(id))grant*=2;
    q.xp[id]=Math.min(cost(id),xp(q,id)+grant);
    if(mastered(q,id))notes.push(h.name+' mastered '+paths[id].name)
   }
   const a=mark(h);
   if(a){
    const old=a.exp;a.exp+=grant+(won?forgeBonus():0);
    if([50,100,160,300,600].some(n=>old<n&&a.exp>=n))notes.push(h.name+' · new engraving ready')
   }
   // Run a second party to train a protégé without benching either hero.
   if(won&&split){
    const v=c.book[friend.id];
    if(v?.track>=0&&!mastered(v,v.track)){
     const j=v.track,bonus=pact(q)===1?(q.trust>=360?10:5):0,add=Math.min(5+bonus,cost(j)-xp(v,j));
     v.xp[j]=xp(v,j)+add;v.lessons+=add;
     if(mastered(v,j))notes.push(friend.name+' mastered '+paths[j].name)
    }
   }
  }
  if(notes.length){
   p.loot?.push(notes.join(' · '));
   report('Hero careers',notes.join(' · '),'C:home')
  }
 }
 function stats(h,base={}){
  if(!h||!state())return base;
  const q=state().book[h.id],a=mark(h);
  if(!q&&!a)return base;
  const res={...base},m=q||empty(),relicList=a?activeRelics(h,a):[];
  const add=(d,mult=1)=>{for(const [k,n] of Object.entries(d))res[k]=(res[k]||0)+n*mult};
  const roles=[...new Set([m.track,m.echo].filter(i=>i>=0))];
  roles.forEach(i=>add(paths[i].stats));
  if(m.choice>=0)add(prize(h,m.choice)[2]);
  if(m.house>=0)add(houses[m.house][2]);
  if(m.studied){
   const tutors=new Set(family(h).map(v=>entry(v).house).filter(i=>i>=0));
   for(const i of tutors)add(houses[i][3])
  }
  if(a){
   for(const i of a.runes)add(runes[i][2],a.evo===2?2:1);
   if(a.evo===0)add({hp:-10});if(a.evo===1)add({hp:30});
   if(relicList.includes(2))add({atk:a.relics.includes(2)?a.fed:mark(hero(m.friend)).fed});
   if(relicList.includes(4))add({hp:30})
  }
  if(roles.length||a||m.friend>=0)res.career={roles,friend:m.friend,trust:m.trust,pact:pact(m),relics:relicList,evo:a?.evo??-1,links:a?synergy(a).map(r=>r[3]):[]};
  return res
 }
 // Combat is wholly replay-local. Unit counters, not a global turn number,
 // keep a replay starting midway through a fight deterministic.
 const round=n=>Math.round(n*100)/100;
 const hurt=(v,n)=>v.hp=Math.max(0,round(v.hp-n));
 const heal=(v,n)=>{if(v.hp)v.hp=Math.min(v.max,round(v.hp+n))};
 const restore=(v,n)=>{if(v.hp)v.mp=Math.min(v.mana,v.mp+n)};
 const note=(p,s)=>{if(p.log){p.log.unshift(s);if(p.log.length>120)p.log.length=120}};
 function move(p,u,f,k,amount){
  const guarding=k===1,key=p.w+':'+p.round;
  const first=guarding||u.moveKey!==key;
  if(first&&!guarding){
   u.moveKey=key;u.moves=(u.moves||0)+1;
   u.opened=u.lastWave!==p.w;u.lastWave=p.w;
   u.prevMove=u.lastMove;u.lastMove=k;
   u.prevHit=u.lastHit;
   u.vowHit=u.vow||0;u.vow=0
  }
  const living=p.units.filter(v=>v.hp),dead=p.units.filter(v=>!v.hp);
  const x={p,u,f,k,living,dead,base:amount,dmg:amount,first,guarding,
   lone:p.foes.filter(v=>v.hp).length===1,low:u.hp<u.max/2,n:u.moves,opener:u.opened,magic:k===2||k===7,
   once(fn){if(first)fn()},
   add(n){x.dmg+=n},scale(n){x.dmg*=1+n},
   link(n){if(first)p.link=Math.min(100,(p.link||0)+n)},
   heal(n){if(first)heal(u,n)},mp(n){if(first)restore(u,n)},
   team(n){if(first)living.forEach(v=>heal(v,n))},
   teamMP(n){if(first)living.forEach(v=>restore(v,n))},
   poison(){f.venom=Math.max(f.venom||0,2)},
   blast(n){if(first)for(const v of p.foes)if(v.hp)hurt(v,n)},
   splash(n){if(first)for(const v of p.foes)if(v.hp&&v!==f)hurt(v,n)},
   aid(scale){if(first&&living.length)heal(living.reduce((a,b)=>a.hp/a.max<b.hp/b.max?a:b),Math.max(1,Math.floor(scale*x.dmg)))},
   hunt(){
    const hunt=f.hunted??={};x.scale(Math.min(5,hunt[u.id]||0)*.2);
    hunt[u.id]=(hunt[u.id]||0)+1
   },
   raise(scale){
    if(first&&dead.length&&u.rescue!==p.w){
     u.rescue=p.w;const v=dead[0];v.hp=round(v.max*scale);v.poison=0;
     note(p,'A fallen ally rises · +'+v.hp+' HP')
    }
   }
  };
  return x
 }
 function strike(p,u,f,k,gear,amount){
  const c=gear.career;if(!c)return amount;
  const x=move(p,u,f,k,amount),relic=i=>c.relics.includes(i);
  if(u.vowHit)x.add(u.vowHit);
  if(c.trust>=30&&x.living.some(v=>v.id===c.friend)){
   x.link(c.trust>=90?8:4);
   if(c.pact===2)x.scale(c.trust>=360?.2:.1)
  }
  if(c.evo===0)x.scale(.25);
  if(c.evo===1&&x.n%3===0)x.heal(12);
  if(c.evo===2)x.link(4);
  if(c.links.includes(0)&&x.n%3===0)x.poison();
  if(c.links.includes(5)&&x.opener)x.scale(.5);
  for(const i of c.roles)paths[i].hit?.(x);
  if(relic(1)&&x.dead.length){
   x.scale(x.dead.length*.5);
   if(x.first)note(p,'Undertaker’s Bell · '+x.dead.length+' spirit strike'+(x.dead.length>1?'s':''))
  }
  if(relic(4)&&x.dead.length)x.scale(.65*x.dead.length);
  if(relic(5)&&x.magic){
   if(f.venom)x.scale(.9);x.poison()
  }
  if(relic(7)&&u.lunch)x.team(2);
  if(relic(3)&&x.n%5===0){
   // AoE spells already visit every foe. Only single-target moves also
   // splash so a grouped target never takes the chain twice.
   if(k!==2&&k!==5)x.splash(2*x.dmg);
   x.scale(1);
   if(x.first)note(p,'Bottled Thunder · chain lightning')
  }
  if(c.links.includes(4)&&!k)x.aid(.12);
  if(x.first)u.lastHit=round(x.dmg);
  return round(x.dmg)
 }
 function block(p,u,f,gear,dmg){
  const c=gear.career;if(!c)return;
  const x=move(p,u,f,1,dmg);
  if(c.pact===0){
   const friend=x.living.find(v=>v.id===c.friend);
   if(friend)heal(friend,c.trust>=360?18:9)
  }
  for(const i of c.roles)paths[i].guard?.(x);
  if(c.links.includes(1))x.team(10);
  if(c.links.includes(2))x.blast(20);
  if(c.links.includes(3))x.link(35);
  if(c.relics.includes(0)){
   hurt(f,3*dmg);note(p,'Mirrorplate reflects '+round(3*dmg))
  }
 }
 // UI
 const card=(s,css='')=>'<div class="card '+css+'">'+s+'</div>';
 const small=s=>'<small class="muted">'+s+'</small>';
 const row=s=>'<div class="row">'+s+'</div>';
 const col=s=>'<span class="grow">'+s+'</span>';
 const grid=s=>'<div class="grid">'+s+'</div>';
 const stack=s=>'<div class="stack">'+s+'</div>';
 const gold=s=>'<b class="gold">'+s+'</b>';
 const para=s=>'<p>'+s+'</p>';
 const link=(to,text,css='wide')=>b('go:'+to,text,-1,css);
 const btn=(h,key,text,css='wide',reason='')=>{
  const [verb,...args]=key.split(':');
  return b(['C',verb,h.id,...args].join(':'),text,-1,css,reason)
 };
 const tab=(to,label,selected)=>b('tab:C:'+to,label,-1,'mini'+(selected?' on':''));
 const head=s=>'<h3>'+s+'</h3>';
 const progress=(v,n,label)=>'<div class="cc-meter">'+row(col(label)+gold(Math.min(v,n)+' / '+n))+bar(v,n,v>=n?'#8fe1b7':'#f3c878')+'</div>';
 // Pixel insignia for the eight schools, also used by the forge.
 const seals=[
  'M2 3h4v1h2V3h4v8H8v1H6v-1H2zM3 4v6h3V5H5V4zm5 1v5h3V4H9v1z',
  'M3 3h3V2h2v1h3v6h-1v1H9v1H8v1H6v-1H5v-1H4V9H3zm4 1v6h1V9h1V8h1V4z',
  'M5 2h4v3h3v4H9v3H5V9H2V5h3z',
  'M2 2h5v1h2v1h1v1h1v2h1v5h-1v-1H3V3H2zm2 3v5h6V7H9V5H7V4H4zm3 2H6v1H5v1H4V8h1V7h1V6h1z',
  'M2 6h10v3h-1v1h-1v1H4v-1H3V9H2zM4 2h1v3H4zm3-1h1v3H7zm3 1h1v3h-1z',
  'M6 1h2v3h1v1h1v1h3v2h-3v1H9v1H8v3H6v-3H5V9H4V8H1V6h3V5h1V4h1zM6 6v2h2V6z',
  'M4 2h6v1h1v5h-1v1H9v2H8v-1H7v1H6v-1H5V9H4V8H3V3h1zm0 3v2h2V5zm4 0v2h2V5z',
  'M6 1h2v1h1v2H8v3h4v1h-1v2h-1v1H8v1H6v-1H4v-1H3V8H2V7h4V4H5V2h1zm0 1v1h2V2zm-1 6v1h1V8zm3 0v1h1V8z'
 ];
 const relicSeals=[
  'M5 2h4v1h1v1h1v5h-1v1H9v1H8v2H6v-2H5v-1H4V9H3V4h1V3h1zm0 2v2h1V5h1V4zm2 2v1H6v1H5v1h2V8h1V7h1V5H8v1z',
  'M6 2h2v1h2v1h1v4h1v2H2V8h1V4h1V3h2zm-1 3v2h1V5zm1 6h2v1H6z',
  'M10 2h2v3h-1v1h-1v1H9v1H8v1H7v1h1v1H6v-1H5v1H4v1H2v-2h1V9h1V8H3V6h1v1h1V6h1V5h1V4h1V3h2z',
  'M5 2h4v1H8v2h2v1h1v5h-1v1H4v-1H3V6h1V5h2V3H5zm1 5v1H5v1h2v2h1v-1h1V8H7V7h1V6H6z',
  'M2 4h1v1h1v1h1V5h1V3h2v2h1v1h1V5h1V4h1v4h-1v2H3V8H2zm1 7h8v1H3z',
  'M3 2h1v1H3zm6 0h1v1H9zM6 3h2v2H6zm-1 3h4v2h1v1h1v1h1v2H2v-2h1V9h1V8h1zm1 1v1h2V7z',
  'M3 3h8v1h1v7H2V4h1zm0 3v2h1v1h1V8h1V7h2v1h1v1h1V8h1V6z',
  'M5 2h4v1h2v2h1v4h-1v2H9v1H5v-1H3V9H2V5h1V3h2zm1 4v2h2V6zM4 4v1h1V4zm5 4v1h1V8zM6 10v1h1v-1z'
 ];
 const seal=(i,n=34,relic=false)=>'<svg aria-hidden="true" viewBox="0 0 14 15" fill="'+colors[i]+'" shape-rendering="crispEdges" width="'+n+'" height="'+n+'" class="cc-seal"><path fill="#102239" d="M1 1h12v11h-2v1H9v1H5v-1H3v-1H1z"/><path fill-rule="evenodd" d="'+(relic?relicSeals:seals)[i]+'"/></svg>';
 const bestSchool=h=>order.slice(0,6).sort((a,b)=>job(h,b)-job(h,a))[0];
 const current=(h,q)=>q.track>=0?Math.floor(q.track/6):bestSchool(h);
 const summary=(h,q)=>h.retired?'Mentor · '+esc(h.away):storyReady(h,q)?gold(q.choice<0?'Choose an answer':'Found a house'):q.track<0?job(h,bestSchool(h))<30?'Earn 30 job mastery':gold('Pick a career'):paths[q.track].name+' · '+(mastered(q,q.track)?'★ Mastered':xp(q,q.track)+' / '+cost(q.track));
 function home(){
  const list=S.heroes.slice().sort((a,b)=>Number(!!a.retired)-Number(!!b.retired)||Number(storyReady(b,entry(b)))-Number(storyReady(a,entry(a))));
  const total=new Set(list.flatMap(h=>stars(entry(h)))).size;
  return panel('Hero careers','<div class="cc">'+card(
   row(seal(0,48)+col(head('The guild register')+small(list.length+' of 45 heroes · '+list.filter(h=>entry(h).house>=0).length+' houses')))+
   para('Fight to master a job, then choose a career. Help each hero keep a promise and pass their craft to a new generation.')+
   progress(total,48,'Careers mastered by the guild'),'cc-cover')+
   stack(list.map(h=>{const q=entry(h);return link('C:hero:'+h.id,face(h.face,44)+col('<b>'+esc(h.name)+'</b> · '+esc(h.job)+'<br>'+small(summary(h,q)))+seal(current(h,q)),'cc-list')}).join(''))+
   para(link('A:heroes','Recruit more heroes'))+'</div>',4)
 }
 function story(h,q){
  const [trait,dream,left,right]=diaries[h.id],ready=storyReady(h,q),busy=unavailable(h),end=ending(h,q);
  let body='<div class="cc-quote">'+gold(trait)+'<p>“'+dream+'”</p></div>';
  if(q.choice<0){
   body+=progress(firstGoal(h,q),25,'Clear 25 waves or earn 50 job mastery')+
    para('Choose how to help. This answer stays in the family journal and grants a permanent bonus.')+
    stack([left,right].map((s,i)=>btn(h,'answer:'+i,col(s+' · '+gold(prize(h,i)[1])+'<br>'+small(task(h,i)[0]+' × '+task(h,i)[1])),'cc-list',busy||(!ready&&'Clear 25 waves or earn 50 mastery with one job.'))).join(''))
  }else{
   const [title,goal]=task(h,q.choice);
   body+=para('✓ '+[left,right][q.choice]+' · '+gold(prize(h,q.choice)[1]));
   if(q.house<0){
    body+=progress(q.work,goal,title)+progress(q.trust,30,'Trust with a companion')+
     (ready?para('“'+end+'”')+head('Choose a house')+para('Your hero keeps this gift for life. Their students can inherit it when they retire.')+
      stack(houses.map(([name,bonus],i)=>btn(h,'house:'+i,seal([4,1,7][i])+col(name+'<br>'+small(bonus)),'cc-list',busy)).join('')):
      q.friend<0?link('C:kin:'+h.id,'Choose a companion','primary wide'):
      para(small('Earn trust by sending these companions out together or leading separate crews.'))+b('party:0','Prepare an outing',-1,'wide'))
   }else body+=para('“'+end+'”')+head('House of '+houses[q.house][0])+para(houses[q.house][1])+link('C:kin:'+h.id,'See the family tree')
  }
  const jobLink=link('A:mastery:'+h.id,'Base jobs',''),kitLink=link('K:hero:'+h.id,'Equip gear','');
  return card(head(q.choice<0?'A favour':q.house<0?'Keep the promise':'Family journal')+body)+grid(jobLink+kitLink)
 }
 function training(h,q,s){
  const i=q.track,mentors=inheritance(h),known=[...new Set([...stars(q),...mentors])],busy=unavailable(h);
  const prompt=i<0?'Choose one career. You keep your job and all its moves. Switch freely at home.':paths[i].text;
  const desc=i<0?head('Train beside your job'):head(paths[i].name+(mastered(q,i)?' ★':''))+progress(xp(q,i),cost(i),'Career XP');
  const currentCard=card(desc+para(prompt)+
   (known.length?row(col('Carry a second career<br>'+small(q.echo<0?'Choose a mastered or inherited path.':paths[q.echo].name+' · '+paths[q.echo].text))+btn(h,'echoes','Change','mini',busy)):'')+
   para(small('Every wave earns 1 career XP, even on defeat. Win for 3 more. Master a career to carry it alongside your next one.'))+
   (i<0&&job(h,s)<30?link('A:mastery:'+h.id,'Train a job to 30 mastery','good wide'):''));
  const nav='<div class="cc-schools">'+schools.map((name,j)=>tab('study:'+h.id+':'+j,seal(j,26)+name,s===j)).join('')+'</div>';
  const top=row(col(head(schools[s]))+link('A:mastery:'+h.id,'Jobs','mini'));
  return currentCard+nav+top+para(small((s<6?schools[s]:'Highest job')+' mastery · '+job(h,s)+' / 150 · '+stars(q).filter(n=>Math.floor(n/6)===s).length+' of 6 careers'))+
   paths.slice(s*6,s*6+6).map(({name,text},j)=>{
    const id=s*6+j,reason=skillGate(h,q,id),on=id===i,star=mastered(q,id),secret=j===5&&reason;
    const label=on?'Training':q.echo===id?'Swap careers':star?'Use career':'Train';
    return card(row(col('<b>'+(star?'★ ':'')+(secret?'Hidden career':name)+'</b><br>'+small(mentors.includes(id)?'Inherited · double XP':(['First path','Second path','First path II','Second path II','Master','Secret'][j])))+
      btn(h,'train:'+id,label,'mini '+(on?'on':reason?'':'good'),busy||reason||(on&&'Already training this career.')))+
      para(secret?'A secret shared with another school. '+text:text)+
      (reason?gold(reason):progress(xp(q,id),cost(id),star?'Mastered':'Career XP')),on?'cc-focus':'')
   }).join('')
 }
 function kin(h,q){
  const friend=hero(q.friend),tutors=family(h),v=inheritance(h),busy=unavailable(h);
  const active=S.heroes.filter(a=>a!==h&&!a.retired).sort((a,b)=>bond(h.id,b.id)-bond(h.id,a.id));
  const familyCard=card(head('Family tree')+
   (tutors.length?stack(tutors.map(m=>{
    const z=entry(m);return row(face(m.face)+col(esc(m.name)+' → '+esc(hero(m.retired.student)?.name||'Student')+'<br>'+small((z.house>=0?'House of '+houses[z.house][0]+' · ':'')+stars(z).length+' careers')))
   }).join(''))+para('Inherited careers earn double XP and can be carried immediately. Each distinct family house also gives a gift.')+
    (q.studied?gold('Family gifts active'):btn(h,'study','Accept family gifts','wide good',busy))+
    (v.length?para(link('C:study:'+h.id,'Use an inherited career')):''):
    para('After Starfall Peak, retiring heroes can teach a student every career they mastered. Found a house to pass a gift to each generation.'))+
    para(link('G:crew','Retirement & students')));
  const desc=friend?row(face(friend.face,42)+col(head(esc(friend.name))+small('Shared waves · '+bond(h.id,q.friend)))):'';
  const deal=friend&&!friend.retired&&q.trust>=90?card(head('What are we to each other?')+
   para(small('Choose a bond for '+esc(h.name)+'. Switch freely. Its effect doubles at 360 trust.'))+
   stack(pacts.map(([name,text],i)=>btn(h,'pact:'+i,col(name+'<br>'+small(text)),'cc-list '+(pact(q)===i?'on':''),busy)).join(''))):'';
  return card(head('Companion')+desc+
   para('Fight together for 25% extra career XP and 1 trust per wave. Win with separate crews within four outings for 50% extra, double trust and 5 career XP for your partner.')+
   progress(q.trust,q.trust>=90?360:90,'Trust')+para(small('At 30 trust, moves together add 4 Link. At 90, add 8 and choose your relationship. Switching partners keeps your old trust.'))+
   (q.lessons?para(gold(q.lessons+' XP received from other crews')):''))+
   deal+familyCard+(active.length?card(head('Pick a companion')+stack(active.map(a=>btn(h,'friend:'+a.id,face(a.face)+col(esc(a.name)+'<br>'+small('Bond '+bond(h.id,a.id)+' · '+(a.away?esc(a.away):esc(a.job))))+(friend===a?gold('Chosen'):'Choose'),'cc-list '+(friend===a?'on':''),busy||(friend===a&&'Already chosen.'))).join(''))):link('A:heroes','Recruit a partner'))
 }
 const anchorName=a=>Kit.find(a.id).name;
 const shards=n=>n?(n+' shards'):'Free';
 const short=n=>S.kit.shards<n?'Need '+(n-S.kit.shards)+' more shards. Win outings or salvage spare items.':'';
 const charge=(a,key,i)=>{
  if(key==='wake')return 6;
  if(key==='rune')return i<a.runes.length?0:prices[i];
  if(key==='relic')return i<a.relics.length?0:[30,75][i];
  return a.evo<0?18:0
 };
 const wait=(a,key,i)=>{
  if(key==='wake')return '';
  const n=(key==='rune'?locks[i]:key==='relic'?[300,600][i]:100);
  if(a.exp<n)return 'Earn '+(n-a.exp)+' more XP with this item active.';
  if(key==='relic'&&i>a.relics.length||key==='rune'&&i>a.runes.length)return 'Use the previous slot first.';
  if(key==='relic'&&a.evo<0)return 'Evolve this item first.';
  return ''
 };
 const candidates=(a,key)=>key==='rune'?runes:key==='relic'?relics:evolutions;
 const filled=(z,key)=>key==='rune'?z.runes:key==='relic'?z.relics:[z.evo];
 function seat(h,a,key,i,title){
  const z=piece(a),catalog=candidates(z,key),now=filled(z,key)[i],existing=catalog[now];
  const price=charge(z,key,i),lock=wait(z,key,i);
  return btn(h,'offer:'+a.id+':'+key+':'+i,
    existing?seal(now,34,key==='relic')+col(existing[0]+'<br>'+small(existing[1]))+'›':
    col(title+'<br>'+small(lock||shards(price)))+'+','cc-list',unavailable(h)||lock||short(price))
 }
 function gear(h,q){
  const a=focus(h),z=piece(a),list=worn(h),busy=unavailable(h);
  const lead=row(col(head('Awakening'))+gold(num(S.kit.shards)+' shards'));
  const guide=para('Awaken one piece of worn gear for 6 shards. Earn XP by taking it along. Its runes, evolution and relics stay with the item, even when passed down.');
  if(!list.length)return card(lead+guide+para('Equip a find from an outing first.')+link('K:hero:'+h.id,'Equip a find','primary wide'));
  const selector=stack(list.sort((a,b)=>b.tier-a.tier).map(v=>{
   const gear=Kit.find(v.id),on=v===a;
   return btn(h,'pick:'+v.id,Kit.sprite(v.id)+col(gear.name+'<br><small style="color:'+gear.color+'">'+gear.rarity+'</small>')+
    (on?'Active':piece(v)?'Activate':'Awaken'),'cc-list '+(on?'on':''),busy||(on?'Already active.':piece(v)?'':short(6)))
  }).join(''));
  const stock=card(head('Worn gear')+guide+selector+para(link('K:hero:'+h.id,'Change equipment')));
  if(!z)return card(lead+small('Win outings or salvage spares to get shards.'))+stock;
  const base=Kit.find(a.id),n=[50,100,160,300,600].find(v=>v>z.exp);
  const menu=card(lead+row(Kit.sprite(a.id)+col(head(base.name)+small(base.rarity+' · '+(z.evo<0?'Awake':evolutions[z.evo][0]))))+(
   n?progress(z.exp,n,'Next '+({50:'rune',100:'evolution',160:'rune',300:'relic',600:'relic'})[n]):gold('All slots unlocked'))+
   small('Only your active piece grants these bonuses. Unlock a slot once, then swap freely. '+(forgeBonus()?'Forge · +'+forgeBonus()+' item XP per win.':'Every 3 town forge levels add 1 item XP per win.')),'cc-cover');
  const combos=synergy(z);
  const bonus=combos.map(([name,,text])=>para(gold(name)+' · '+text)).join('');
  const support=card(row(col(head('Runes'))+btn(h,'combos','See pairs','mini'))+
   stack([0,1,2].map(j=>seat(h,a,'rune',j,'Rune '+(j+1))).join(''))+bonus);
  const active=activeRelics(h,z);
  const extras=(z.relics.includes(2)?para(gold('Hungry Sword · +'+z.fed+' ATK'))+btn(h,'feed:'+a.id,'Feed a spare weapon','wide',busy||
   (z.fed>=30?'The sword is full.':'')):'')+
   (active.includes(6)?para(active.length>z.relics.length?'Copying '+gold(relics[active.at(-1)][0]):'Choose a companion with a different relic to copy it.')+link('C:kin:'+h.id,'Choose companion'):'');
  return menu+support+card(head('Evolution')+seat(h,a,'evo',0,'Choose a form'))+
   card(row(col(head('Relics'))+btn(h,'list','All relics','mini'))+stack([0,1].map(j=>seat(h,a,'relic',j,'Relic '+(j+1))).join(''))+extras)+stock
 }
 const retired=h=>{
  const q=entry(h),pupil=hero(h.retired.student);
  return card(head('Retired · '+esc(h.away))+
   para(q.house>=0?'House of '+houses[q.house][0]+' · '+ending(h,q):'Serving the town.')+
   para('Taught '+esc(pupil?.name||'a student')+' '+stars(q).length+' careers.')+
   (pupil?link('C:kin:'+pupil.id,'Visit '+esc(pupil.name)):''))
 };
 function view(){
  const [,room,id,school]=page.split(':'),h=hero(id);if(!h)return home();
  const q=entry(h),s=schools[school]?+school:current(h,q);
  const tabs='<div class="cc-tabs">'+[['hero','Request'],['study','Careers'],['kin','Family'],['gear','Runes']].map(([slug,t])=>tab(slug+':'+h.id,t,room===slug)).join('')+'</div>';
  const top=card(row(face(h.face,52)+col(head(esc(h.name)+' · Lv '+h.lv)+small(summary(h,q)))+seal(current(h,q),42))+
   (h.away&&!h.retired?para(small(esc(unavailable(h)))):''),'cc-cover');
  const body=h.retired?retired(h):tabs+(room==='study'?training(h,q,s):room==='kin'?kin(h,q):room==='gear'?gear(h,q):story(h,q));
  return panel('Hero careers','<div class="cc">'+top+body+para(link('C:home','All heroes'))+'</div>',4)
 }
 function offer(h,a,key,i){
  const z=piece(a),existing=filled(z,key),cost=charge(z,key,i);
  return pop(key==='rune'?'Choose a rune':key==='relic'?'Bind a relic':'Evolution',
   '<div class="cc">'+para((cost?'Unlock for '+shards(cost)+'. ':'')+'Switch freely once unlocked.')+
   stack(candidates(z,key).map(([name,text],j)=>btn(h,'set:'+a.id+':'+key+':'+i+':'+j,
    seal(j,34,key==='relic')+col(name+'<br>'+small(text)),'cc-list '+(existing[i]===j?'on':''),existing.includes(j)?'Already active. Choose a different one.':'')).join(''))+'</div>')
 }
 function announce(h,s){
  report(h.name+' · '+s,'Visit Hero careers to see your choices.','C:hero:'+h.id)
 }
 function act(cmd){
  const [,verb,id,one,two,three,four]=cmd.split(':'),h=hero(id);
  if(!h)return;
  const c=state(),q=c.book[h.id]??=empty(),i=+one,j=+two,k=+three,index=+four;
  const a=item(i),z=piece(a),price=verb==='wake'?6:0;
  const active=a&&a.owner===h.id&&focus(h)===a;
  const allowed=['rune','evo','relic'].includes(two)&&Number.isInteger(k)&&k>=0&&k<({rune:3,evo:1,relic:2})[two];
  if(verb==='combos')return pop('Rune pairs',para('Any two runes below activate a bonus, in any order. You can activate two pairs with three runes.')+links.map(([name,pair,text])=>card(gold(name)+' · '+pair+para(text))).join(''));
  if(verb==='list')return pop('Relics',para('Evolve your gear and reach 300 item XP to bind one. At 600 XP you can bind two.')+relics.map(([name,text],n)=>card(row(seal(n,34,true)+col(gold(name)+'<br>'+text)))).join(''));
  if(unavailable(h))return toast(unavailable(h));
  const options=[...new Set([...stars(q),...inheritance(h)])];
  let msg='';
  switch(verb){
   case 'train':
    if(!paths[i]||skillGate(h,q,i)||i===q.track)return;
    if(q.echo===i)q.echo=options.includes(q.track)?q.track:-1;
    q.track=i;msg='Training · '+paths[i].name;break;
   case 'echoes':
    return pop('Carry a second career',para('Add its whole effect alongside your current career.')+stack(
     options.map(n=>btn(h,'echo:'+n,col(paths[n].name+'<br>'+small(paths[n].text)),'cc-list '+(n===q.echo?'on':''),n===q.track?'Already training. Start a different career first.':'')).join('')+
     btn(h,'echo:-1','Carry none')));
   case 'echo':
    if(i===q.track||!(options.includes(i)||i===-1))return;
    q.echo=i;msg=i>=0?'Carrying '+paths[i].name:'Second career cleared';break;
   case 'friend':
    if(!hero(i)||hero(i).retired||i===h.id||q.friend===i)return;
    q.trustBy??={};
    if(q.friend>=0)q.trustBy[q.friend]=q.trust;
    q.friend=i;q.trust=q.trustBy[i]??Math.min(30,bond(h.id,i));
    msg=hero(i).name+' chosen';break;
   case 'pact':
    if(q.trust<90||!hero(q.friend)||hero(q.friend).retired||!pacts[i])return;
    q.pacts??={};q.pacts[q.friend]=i;msg=pacts[i][0];break;
   case 'answer':case 'house':{
    if(!storyReady(h,q)||verb!==(q.choice<0?'answer':'house')||!Number.isInteger(i)||i<0||i>(verb==='answer'?1:2))return;
    const yes=verb==='answer',name=yes?diaries[h.id][2+i]:'House of '+houses[i][0],gift=yes?prize(h,i)[1]:houses[i][1];
    if(two!=='yes')return pop(name,para(gift)+para('Keep this choice permanently for '+esc(h.name)+'?')+
     grid(b('close','Cancel')+btn(h,verb+':'+i+':yes','Confirm','primary')));
    if(yes)q.choice=i;else q.house=i;
    msg=name;announce(h,msg);break
   }
   case 'study':if(!family(h).length)return;q.studied=true;msg='Family gifts active';break;
   case 'pick':
    if(!a||a.owner!==h.id)return;
    if(!z)return pop('Awaken '+anchorName(a),para('Pay 6 shards and lock this item against salvage. It keeps its runes and XP when you switch pieces. Salvaging it later loses those upgrades.')+
     grid(b('close','Cancel')+btn(h,'wake:'+i,'Awaken','primary',short(6))));
    q.anchor=i;msg=anchorName(a)+' active';break;
   case 'wake':
    if(!a||a.owner!==h.id||z||short(price))return;
    c.items[i]=emptyItem();q.anchor=i;S.kit.shards-=price;a.locked=true;msg='Awakened '+anchorName(a);break;
   case 'offer':case 'set':{
    if(!active||!z||!allowed||wait(z,two,k))return;
    const n=charge(z,two,k);if(short(n))return toast(short(n));
    if(verb==='offer')return offer(h,a,two,k);
    const result=candidates(z,two)[index];
    if(!result||filled(z,two).includes(index))return;
    if(two==='evo')z.evo=index;else filled(z,two)[k]=index;
    S.kit.shards-=n;msg=result[0]+' active';break
   }
   case 'feed':case 'consume':{
    if(!active||!z||z.fed>=30||!z.relics.includes(2))return;
    const menu=S.kit.bag.filter(hunger);
    if(verb==='feed')return pop('Feed a weapon',para('Only plain spare weapons through Rare qualify. Ranks, enchantments, gems, runes and locks protect your gear.')+
     (menu.length?stack(menu.map(v=>btn(h,'consume:'+a.id+':'+v.id,Kit.sprite(v.id)+col(anchorName(v)+'<br>'+small(Kit.find(v.id).rarity))+'+'+Math.min(30-z.fed,3+3*v.tier)+' ATK','cc-list')).join('')):link('K:bag','No eligible weapons · View bag')));
    const spare=item(j);if(!spare||!hunger(spare))return;
    const n=Math.min(30-z.fed,3+spare.tier*3);
    if(three!=='yes')return pop('Consume '+anchorName(spare)+'?',para('Permanently destroy this '+Kit.find(j).rarity+' weapon for +'+n+' ATK on the Hungry Sword in '+anchorName(a)+'.')+grid(b('close','Cancel')+btn(h,'consume:'+i+':'+j+':yes','Consume','bad')));
    z.fed+=n;S.kit.bag.splice(S.kit.bag.indexOf(spare),1);if(S.kit.latest===j)S.kit.latest=null;
    msg='Hungry Sword · +'+z.fed+' ATK';break
   }
   default:return
  }
  closePop();save();render();sound('coin');if(msg)toast(msg)
 }
 return {migrate,validate,view,act,finish,stats,strike,block,salvage}
})();
