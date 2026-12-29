// The far shore. Each chart has a fixed seed and a short, replayable move log.
// Saves never contain HTML, generated layouts, solver state or pending payouts.
'use strict';
const Horizons=(()=>{
const acts=[
 ['II','The Thousand Isles','Moss, the night postwoman, brings a letter with six stamps. It arrived wet. The ink is still running uphill.','The six stamps join into a postage stamp sized door. Moss opens it with her thumbnail. On the other side, a whole kingdom sleeps through the knocking.','Give the ferries to the crews','Keep a public fleet','The hands on the tiller now own the boat. The skippers send you a share of every crossing.','Every child in the Sound can ride for free. Your boats can put in for repairs anywhere.'],
 ['III','The Sleeping Kingdom','There is a warm egg in every nest. Every clock shows four minutes to dawn. The bells here have tongues of wool.','The minute hand shivers. A century of letters drops out of the postboxes at once. Somewhere beneath the street, an answering knock.','Wind the clocks','Let the town wake slowly','A hundred weddings start at once. The watch sends a troop to Port Minnow.','One house a night, a window lights. The first baker to wake feeds your entire crew.'],
 ['IV','The Hollow World','An upside down city hangs from the roots. The people here take the stars down each winter to wash them. This year they found rust.','The final star splits open. Inside it is a little iron boat, addressed to Moss in her own handwriting. Her hand finds an oar without looking.','Plant a star in the mines','Carry the light to sea','Green stems appear on the tunnel walls. The miners send crates of their first harvest.','The light bobs astern like a second boat. All the drowned can follow it home.'],
 ['V','The Sea of Stars','In the black water above the world drift all the letters that never arrived. Moss sees the names before you do. She rolls up her sleeves.','At the end of the last line is the harbor, as small as the period on a page. Inside the last envelope, an invitation to supper. It is still warm.','Stay on the night route','Take Moss home','There are two lanterns on the night boat now. Someone in a world you have never seen leaves the porch light on.','At the table every chair is taken. Moss folds her route into a paper boat and sets it in the soup. Everyone makes room.']
];
// Landmark, encounter, first clue, optional find, outcome, role, biome.
const sites=[
 ['Petal Narrows','Net Mender','A golden moth has sewn the mailbag shut. Follow its silk through the nets of Marigold Cay.','One cocoon holds a tiny brass thimble. Inside is a list of six names, all signed Moss.','The island children teach a thousand moths to sew sails. The first one fits a teacup.',11,0],
 ['The Anvil Cut','Iron Claw','Anvil Rock is moving. Hammer marks round the coast show where it used to fit.','A magnetic needle points to the last place its owner called home. It points down.','A copper fish lifts the rock on its back. For the first time in years the quarry goes on holiday.',1,1],
 ['Bluewick Bend','The Wick Thief','A lamp in Lantern Fen goes out each time you pass it. Somebody wants you to turn around.','A boat without a bottom carries the reflections of the passengers. They wave first.','The last lamp finds its place in the ferry window. A rumor of a road appears beneath the water.',3,2],
 ['The Glass Fleet','Crucible Hound','Emberglass blows bottles big enough to sail in. One of them has a ship inside, banging to get out.','A glassblower saved the very first breath of spring in a blue vial. Uncork it and the snow smells of lemons.','Moss cracks the bottle with a spoon. The captain of the little ship asks what century it is.',6,3],
 ['Kettle Strait','Winter Owl','The winter ships at Rimehaven are frozen bow to stern. Pass a hot kettle down the line.','At the stern a cook is knitting a scarf long enough for the entire crew. You hold the wool.','The cooks ladle a hole in the ice. A road of warm water stretches to the edge of the map.',10,4],
 ['The Sixth Light','Storm Collector','The child at Lastlight has been recording every flash. The lights are spelling a name.','A single sparrow has flown the entire route ahead of you, carrying one grain of rice.','Moss holds the lamp up to her face. The beam makes six perfect circles on the envelope.',7,5],
 ['Tallow Gate','The Bell Moth','A gate thick with candle wax. Behind it the sentries are dreaming of their last breakfast.','A drawing under a helmet shows the captain with two enormous front teeth. Someone added a crown.','As the gate thaws, the sentries finish chewing. One hands Moss the key to the town.',9,1],
 ['Orchard Court','The Pear Knight','Two branches of the royal family each claim the tree that bears their crowns. Protect both orchards.','The gardener has quietly grafted one branch onto the other. Every pear now has two flavors.','The young heirs cut the first pear in half. Nobody can tell which side belongs to whom.',2,2],
 ['The Folded Fort','Paper General','Wool soldiers climb the paper walls. Put a watch on the folds before the battlements tear.','The underside of the fort is covered in arithmetic. The young architect forgot to carry a one.','The general unfolds the fort into a map of the palace kitchens. There is a way in through the chimney.',11,3],
 ['The Bread Siege','Old Hunger','A smell of toast wakes the wolves under the pantry. Hold the line while the bakers raise the dough.','A flour print on the door marks the hand of a thief. A second print is suspiciously small and round.','Loaves roll down every street. The wolves fall in at the end of the queue.',5,0],
 ['The Empty Crown','Velvet Duke','Every courtier is waiting for someone else to sit down first. The empty throne is growing roots.','The first king left a note beneath the cushion. “Stand up and stretch once an hour.”','The youngest page drags the chair into the garden. A thrush takes the throne.',8,6],
 ['Four to Dawn','The Hush','Moss stands on the minute hand. The whole kingdom turns over in its sleep. Keep the stairs clear.','On the back of the clock is a child’s handprint in soot. It fits Moss exactly.','The bells spit out their wool. Three minutes to dawn, two, one.',7,5],
 ['Understreet','Root Eater','The knocking comes from the soles of a pair of shoes. A miner is walking on the other side of the street.','A dropped penny has landed on its edge between two worlds. Both sides show a head.','You shake hands across the pavement. The miner has six fingers on each hand and a good grip.',4,2],
 ['Rain Below','Stone Diver','Rain rises up the shaft in buckets. Free the wheel before the houses above float away.','Every drop holds a different sky. Moss picks one with a cloud shaped like a loaf.','The wheel turns. Down here the children call a clear day a break in the floor.',0,1],
 ['The Salt Archive','Salt Librarian','Every tear ever cried is filed here by date. Rust has eaten the drawers marked Tomorrow.','A teaspoon of salt in a folded letter. It is all that remains of an apology.','Moss leaves the drawers empty. “Let them write their own,” she says.',3,7],
 ['The Rust Garden','Oxide Queen','The rust flowers turn their faces to your lantern. Cut a path to the old iron pond.','A single clean nail keeps the gate together. A gardener polishes it every night.','A little iron fish bites the rust off your boots. The garden will have to learn to grow on stone.',4,3],
 ['Cinder Laundry','The Wash King','The stars are bundled in pillowcases. Free them before the old boilers scald away the light.','A mismatched pair of socks drifts past on a little raft. Even here there is no explanation.','The laundry line shines white. Far above you, a child makes a wish.',6,4],
 ['The Keel of Night','Blacksmith Sun','A hammer the size of a house is beating a star flat. Moss can hear something rattling inside.','The smith has carved tally marks in the anvil. Each row ends with a little drawing of a boat.','The hammer pauses. Moss knocks twice. Something small and metal knocks back.',1,8],
 ['The North Needle','Polecat','A constellation of cats plays with the loose end of the sky. Tie it back to the mast.','One kitten is asleep on the compass. You navigate by the direction of its whiskers.','The sky goes taut. All the laundry in the Hollow World lifts in the same breeze.',5,5],
 ['Lost Addresses','Ink Whale','A whale has swallowed a street. Line up the windows so the postwoman can read the numbers.','A door opens in the dark water. The woman inside asks if you are staying for tea.','The whale breathes out an avenue. Moss delivers the first letter to a very surprised fish.',8,7],
 ['The Long Table','Plate Spinner','A feast runs from one end of the sky to the other. The guests are sitting light years apart.','An extra plate is laid between every pair of chairs. The forks are still warm.','The table folds like an accordion. A hundred strangers pass each other the butter.',2,2],
 ['The Return Tide','Glass Twin','A second boat rows alongside you. Its crew is getting younger. Moss will not look across.','The other boat sends over a parcel. Inside are the boots Moss wore on her first round.','A child in a borrowed coat waves from the stern. This time Moss waves back.',10,4],
 ['Last Collection','The Stamp King','One envelope remains. The stamp shows your boat, and on the deck you are holding an envelope.','You look closer. In the smallest picture, barely visible, someone is opening the kitchen door.','The king puts away his stamp. In the sudden quiet you hear the clatter of pans.',9,6],
 ['Porch Light','Night Without End','There is a gap where the harbor should be. Stitch the last points of light together by hand.','A little paper boat comes alongside. In the bottom, a grain of rice has begun to sprout.','The last knot holds. The five bells of Port Minnow ring in the dark.',7,8]
];
const depths=[
 ['Old cistern','Bucket Knight','A copper coin lies heads up. Someone wished for a ladder.'],
 ['Flooded steps','Blind Perch','The fish have worn a path down the middle of the stairs.'],
 ['The underquay','Hull Spider','Every ship above casts a wooden shadow.'],
 ['Amber gears','Clock Crab','A crab turns a cog once every hour, right on time.'],
 ['Spore forest','Morel Monk','A path of mushrooms lights up a step ahead of you.'],
 ['Chalk teeth','Marrow Mole','The tunnel is a jaw. You walk very softly.'],
 ['Ice bells','Chime Wraith','A bell rings each time someone above tells a lie.'],
 ['Ruby pipes','Furnace Pup','Someone has tied a red ribbon to the hot tap.'],
 ['Root school','Tutor Toad','The pupils are practicing how to find water.'],
 ['Pocket sea','Reef Giant','In a spoonful of water a tiny ship signals for help.'],
 ['Old treasury','Coin Eater','The coins have worn holes in the stone.'],
 ['The spindle','Silk Witch','A thread of daylight runs through a needle.'],
 ['Moon mine','Crescent Ox','A moon grows back each night where the last one was cut.'],
 ['Whisper gallery','Echo Drake','Your footsteps keep walking after you stop.'],
 ['Sunken sky','Cloud Ray','There is a wind here that has never seen the sun.'],
 ['Torch grave','Black Lantern','Every torch burns for one more step.'],
 ['The white door','Ivory Beetle','No handle. A warm draft through the keyhole.'],
 ['Winter stars','Blue Comet','A flake of snow falls upward.'],
 ['The deep mirror','Your Shadow','You stand on the soles of your own feet.'],
 ['Wishing place','The First Wish','A child at the other end of the well is asking for a friend.']
];
const houses=[
 ['Pathfinders','HP',2,'Rope bridge','explore'],['Factors','MP',2,'Night market','trade'],
 ['Lamplighters','ATK',1,'Signal tower','alchemy'],['Wardens','DEF',1,'Stone ward','watch'],
 ['Shipwrights','HP',2,'Dry dock','fish']
];
const trials=['Pilot the cutter','Guard the walls','Mine the seam','Mend the stars'];
const state=()=>S.horizons;
const vec=(n,v=0)=>Array(n).fill(v);
const count=(a,f=Boolean)=>a.filter(f).length;
const total=a=>a.reduce((n,x)=>n+x,0);
const int=(n,max)=>Number.isInteger(n)&&n>=0&&n<=max;
const validList=(a,n,max)=>Array.isArray(a)&&a.length===n&&a.every(i=>int(i,max));
const star=()=>A.cleared(4);
const current=()=>state().won.findIndex(x=>!x);
function arc(){
 if(!star())return 1;
 const i=current(),a=state().ends.indexOf(0);
 return i<0?(a<0?6:a+2):Math.min(2+Math.floor(i/6),a<0?6:a+2)
}
function migrate(){
 S.horizons??={floor:0,won:vec(24),ends:vec(4),medals:vec(172),crowns:0,build:vec(5),
  ranks:vec(5),passed:vec(5),gold:vec(24),mail:[],last:[0,0],moves:{},hints:[],streak:0,cache:0}
}
function validate(){
 const s=state();
 const ok=cond=>{if(!cond)throw Error('Invalid horizons')};
 ok(validList(s.last,2,1e12));
 for(const p of [...S.a.list,...S.a.history]){
  const m=p?.mission;
  if(!m?.charted)continue;
  const i=p.horizon>=100&&p.horizon<124?p.horizon-100:-1;
  ok(m.charted===true&&m.story===i&&int(m.letter,8)&&int(m.gift,4)&&(!m.gift||m.gift===finds[i]))
 }
 ok(int(s.floor,100)&&validList(s.won,24,1e9)&&validList(s.ends,4,2)&&validList(s.medals,172,2));
 ok(int(s.crowns,1e9)&&validList(s.build,5,4)&&validList(s.ranks,5,1200)&&validList(s.passed,5,1));
 ok(validList(s.gold,24,1)&&Array.isArray(s.mail)&&s.mail.length<=3&&new Set(s.mail).size===s.mail.length&&s.mail.every(i=>int(i,23)&&s.won[i]&&side(i)));
 ok(int(s.streak,4)&&int(s.cache,10)&&s.moves&&typeof s.moves==='object'&&!Array.isArray(s.moves));
 const chart=i=>int(i,204)&&(i<100?i%5!==4:i<172||i>=200);
 ok(Array.isArray(s.hints)&&s.hints.length<=157&&new Set(s.hints).size===s.hints.length&&s.hints.every(chart));
 for(const [k,log] of Object.entries(s.moves))ok(String(+k)===k&&chart(+k)&&Array.isArray(log)&&log.length<=120&&validList(log,log.length,24));
 for(let i=0;i<24;i++)ok(!s.won[i]||(!i||s.won[i-1])&&(i%6||!i||s.ends[i/6-1]));
 for(let a=0;a<4;a++)ok(!s.ends[a]||s.won[a*6+5])
}
function boost(){
 const s=state();
 if(!s)return {hp:0,mp:0,atk:0,def:0};
 const bonus=i=>Math.floor(s.build[i]/4)+Math.floor(Math.min(s.ranks[i],12)/4);
 return {hp:Math.floor(s.floor/10)+2*(bonus(0)+bonus(4))+(s.ends[1]===2?4:0),
  atk:Math.floor(count(s.won)/6)+bonus(2)+(s.ends[1]===1?1:0),def:bonus(3)+(s.ends[2]===1?1:0),
  mp:Math.floor(count(s.medals,x=>x===2)/20)+bonus(1)*2+(s.ends[2]===2?4:0)}
}
const available=i=>int(i,23)&&star()&&(!i||!!state().won[i-1])&&(!i||i%6!==0||!!state().ends[i/6-1]);
const arcIndex=i=>Math.floor(i/6);
const route=i=>'H:site:'+i;
const side=i=>state().medals[102+i*3];
const grid=i=>state().medals[100+i*3];
function unlocked(id){
 if(!int(id,204))return false;
 if(id<100)return S.flags.bell&&id%5!==4&&state().floor>=id;
 if(id<172)return available(Math.floor((id-100)/3));
 return id>=200&&arc()===6&&state().ranks[id-200]<1200&&!state().passed[id-200]
}
const wellPower=[-36,-32,-27,-22,-17,-11,-5,1,7,14,21,29,37,45,53,61,70,79,88,99];
const powerOf=i=>Math.min(99,Math.floor(i*4.2));
// A crossing snapshots its discoveries at departure. An older party already
// at sea keeps its original foes and reward curve until it comes home.
const patterns=[
 'Arc the silk moths. Each gives the Mender +3 damage. Cut both threads to stun it.',
 'The shell opens every third round. Flare and a Breaker pierce it while shut.',
 'An unblocked pounce steals 3 MP. Block it to return 3 MP to everyone.',
 'At half HP the glass cracks. Armor falls away but bites hit 25% harder.',
 'Hits chill you and spells cost more. Block a pounce to thaw the party.',
 'Storm on turn 3, then every third. Guard it to stun the Collector or use Bash to halt it.',
 'The moth resists the first stun. Guard the first pounce to melt its armor.',
 'The knight heals after every hit it lands. Poison stops it. Bash buys a turn.',
 'Arc the paper towers. Each adds 3 damage. Both down breaks the wall and stuns the General.',
 'Hunger hunts the weakest. Heal to change its target or let a Knight cover them.',
 'The Duke steals HP on a pounce. Guard it to heal the whole party.',
 'The clock strikes every third turn. Guard that pounce to refill Link and recover 5% HP.',
 'Pounces poison. Block one to turn the poison on the Root Eater.',
 'It dives in armor on odd turns. Guard the dive, strike as it surfaces.',
 'Pounces cost you 3 MP. Let it drink or Guard to strip its armor for a turn.',
 'Thorns poison. Block a pounce to cut them back and heal the party.',
 'At half HP the boiler boils over. Stronger blows, but every other one can be blocked.',
 'Block a hammer blow for two rounds without armor. Flare always pierces it.',
 'It hunts the weakest. Cover them or block its pounce to send it tumbling.',
 'A pounce steals HP. At half HP it lunges twice as often. Save Link for the finish.',
 'Poison stops its healing. A blocked pounce drops its plates and stuns it.',
 'Hits chill. Ice shields it every other round. Flare can pierce the ice.',
 'The first stamp resists stun. Guard a pounce to give everyone 4 MP.',
 'Guard the third beat to open the sky. Below half HP the stars fall every other turn.'
];
// On floors 65–100 the keeper roles start repeating. Give the returning
// roles a twist from a crossing, even if the player found the Well first.
const echoes=[
 [13,'The crescent shields it on odd turns. Guard then, strike on even turns.'],
 [9,'It follows the weakest. Heal to move the target. It pounces on turn 1 and every third turn.'],
 [21,'Hits chill. Its cloud shield lifts on even turns. Flare pierces it.'],
 [14,'Each open pounce drains 3 MP. Block to dim the lantern and strip its armor for one turn.'],
 [19,'It drains life. At half HP it pounces twice as often. Save Link for that turn.'],
 [1,'The comet sheds its shell every third round. Flare and Breaker pierce it.'],
 [16,'At half HP it hits harder but pounces every other turn. Listen for the windup.'],
 [8,'Each echo adds 3 damage. Silence both to stun the First Wish.']
];
const keeperTip=i=>echoes[i-12]?.[1]||Atlas.roles[i*5%12][1];
// A small edge on the boss, earned by solving the optional chart. Hints work.
const gifts=['','The crew starts the boss with full Link.','The boss loses its first turn.',
 'Everyone standing recovers 15% HP at the boss.','The letter shows how to bypass the boss’s armor.'];
const finds=[1,4,1,3,2,3, 2,1,3,2,1,3, 2,1,4,2,1,4, 3,2,1,4,2,3];
const letters=[
 ['The ferry crews have painted a moth on every sail. Their whistles wake the watch.','+30 Link at the boss'],
 ['The first free ferry arrives full of children. One passes up a tin of biscuits.','Recover 10% HP at the boss'],
 ['The watch marches upside down on the tunnel roof. The miners salute.','+30 Link at the boss'],
 ['The baker packed six warm loaves. There is a tiny map baked into each crust.','Recover 10% HP at the boss'],
 ['Green shoots reach through the hull. Even here the miners can find you.','Recover 10% HP at the boss'],
 ['A line of little lights follows the mail boat. A drowned crew is pulling the oars.','+30 Link at the boss'],
 ['A lamp burns at the edge of each guild trial. Moss has already been this way.','+30 Link at the boss'],
 ['A place is set for you at the guild table. Someone has saved you a bowl.','Recover 10% HP at the boss']
];
function legacy(a){
 const choice=a>0?state().ends[a-1]:0;
 return choice?(a-1)*2+choice:0
}
function expedition(m,i,act){
 m.charted=true;
 m.story=i;
 m.letter=legacy(act);
 m.gift=i>=0&&side(i)?finds[i]:0;
 if(i>=0)m.tip=patterns[i];
 return m
}
// Crews encounter skirmishers, ambushes and lone sentries in a fixed order.
// Never change a launched party's enemies in response to gear or levels.
const escorts=['1231','21','2121','1312','12','2121','1212','12','2112','2211','21','1231',
 '2121','21','1221','3121','12','1212','2112','12','1321','2121','21','112112121'];
function pack(p,keys){
 const m=p.mission;
 if(!m?.charted||p.w===10||p.w===5)return keys;
 const k=m.story>=0?m.story:p.horizon%24;
 const order=m.story>=0?escorts[k]:m.waves===10?'112112121':m.waves===3?'21':['1221','2112','1321','2121'][k%4];
 return Array(Number(order[p.w+m.waves-11])||1).fill('wing')
}
function foe(p,f,j){
 const m=p.mission;
 if(!m?.charted)return;
 const i=m.story,n=rank(m),boss=p.w===10,guard=boss&&j>0;
 // At high ranks an extra round already costs a party several hits. Keep
 // the forecasts deterministic and put the largest hits on the boss.
 if(!boss){
  const v=(p.w+p.horizon)%4;
  const role=[[0,3,1],[1,4,0],[6,2,0],[9,10,5]][v][j];
  f.role=role;f.steady=role===9;
  f.arm=Math.floor(n/22)+(role===1?3:0);
  if(role===0)f.clock=1;
  if(role===2)f.name+=' healer'
 }
 if(i===8&&guard)f.name=j===1?'East tower':'West tower';
 const pressure=i<0?1+Math.max(0,n-65)/700:[11,17,18,23].includes(i)?.92:1;
 const hit=4+Math.min(n,38)*.58+Math.max(0,n-38)*.54;
 f.dmg=Math.round((hit+(boss?3:0))*pressure*(guard?.44:boss?1.15:1));
 if(n>30){
  const cut=Math.min(.20,(n-30)*.0015);
  f.hp=f.max=Math.ceil(f.max*(1-cut*(boss?.65:1)))
 }
}
function intent(p,f,team){
 const m=p.mission;
 if(!m?.charted||p.w!==10||p.foes[0]!==f||!f.hp)return;
 const r=p.round,i=echoes[p.horizon-12]?.[0]??m.story,half=f.hp<=f.max/2;
 const opened=f.blocks==null;
 const blocked=!opened&&p.blocks>f.blocks;
 f.blocks=p.blocks;
 const log=text=>{p.log.unshift(text);if(p.log.length>120)p.log.pop()};
 const link=n=>{p.link=Math.min(100,(p.link||0)+n)};
 const heal=n=>{for(const u of team)u.hp=Math.min(u.max,u.hp+Math.ceil(u.max*n/100))};
 const restore=n=>{for(const u of team)u.mp=Math.min(u.mana,u.mp+n)};
 if(r===1&&opened){
  if([1,3,6,7].includes(m.letter))link(30);
  if([2,4,5,8].includes(m.letter))heal(10);
  if(letters[m.letter-1])log('Moss · '+letters[m.letter-1][1]);
  if(m.gift===1)link(100);
  if(m.gift===2)f.stun=true;
  if(m.gift===3)heal(15);
  if(m.gift)log('Lost letter · '+gifts[m.gift])
 }
 if(i<0)return;
 const shell=Math.ceil(rank(m)/8)+6;
 switch(i){
  case 0:case 8:
   if(!f.folded&&p.foes.slice(1).every(v=>!v.hp)){
    f.folded=true;f.stun=true;f.arm=0;
    log(p.horizon===19?'The echoes fall silent. The First Wish is stunned.':i?'Both towers fall. The paper wall crumples.':'The moths drop their threads. Net Mender is tangled.')
   }
   break;
  case 1:f.arm=r%3===0?0:shell;break;
  case 2:if(blocked){restore(3);log('The stolen light returns · +3 MP each.')}break;
  case 3:if(half&&f.arm){f.arm=0;log('The glass cracks · no armor, bites hit harder.')}break;
  case 4:if(blocked){for(const u of team)u.chill=false;log('Hot tea · everyone thaws.')}break;
  case 5:case 11:case 23:{
   const storm=r%3===0;
   f.heavy=r===1||storm||i===23&&half&&r%2===0;
   if(blocked&&(r-1)%3===0&&r>1){
    if(i===11){link(100);heal(5);log('One minute to dawn · full Link and +5% HP.')}
    else {f.stun=true;f.arm=0;log(i===5?'Lightning strikes the Collector · stunned.':'The sky opens · stunned.')}
   }
   break
  }
  case 6:if(r===2&&(blocked||m.gift===2)){f.arm=0;log('Melted wax · armor gone.')}break;
  case 9:f.heavy=r===1||r%3===0;break;
  case 10:if(blocked){heal(7);log('The Duke spills his cup · party recovers 7% HP.')}break;
  case 12:if(blocked){f.venom=3;log('The roots bite back · poison.')}break;
  case 13:case 21:f.arm=r%2?shell:0;break;
  case 14:f.arm=blocked?0:shell;break;
  case 15:if(blocked){heal(8);log('A rust flower opens · party recovers 8% HP.')}break;
  case 16:case 19:if(half)f.heavy=r%2===1;break;
  case 17:
   f.heavy=r===1||r%3===0;
   if(blocked)f.openThrough=r+1;
   f.arm=r<=f.openThrough?0:shell;break;
  case 18:case 20:
   if(i===18)f.heavy=r===1||r%3===0;
   if(blocked){f.stun=true;log(i===18?'A tangle of tails · stunned.':'The plates shatter · stunned.')}break;
  case 22:if(blocked){restore(4);log('A fresh stamp · +4 MP each.')}break
 }
 if(m.gift===4)f.arm=0
}
function tell(p){
 const f=p.foes[0],m=p.mission,i=m.story;
 if(!f.hp)return i===8?'The General fell. Clear the paper towers.':'Finish the remaining guards.';
 if(f.stun){
  if(f.folded)return (i?'The wall folds.':'The net falls.')+' Stunned and unarmored this turn.';
  return 'Stunned · strike now or heal safely.'
 }
 if(i===8||i===0){
  const n=count(p.foes.slice(1),v=>v.hp>0);
  return n?'+'+n*3+' damage. Clear the '+(i?'towers':'moths')+' to stun '+f.name+'.':'No guards left. The boss lost its armor and attack bonus.'
 }
 if([1,13,14,17,21].includes(i)){
  if(!f.arm)return m.gift===4?'Moss found a gap · every hit pierces armor.':'Armor open · strike now or spend Link.';
  if(f.heavy&&[14,17].includes(i))return 'Guard this pounce to open the armor. Flare pierces it now.'
 }
 if(p.round%3===0&&[5,11,23].includes(i))return 'Third beat · Guard the target to '+(i===11?'refill Link.':'stun the boss.');
 if(i===3&&f.hp<=f.max/2)return 'Cracked · +25% damage, no armor. Try Link.';
 return m.tip
}
// A short crossing should still prepare the crew for the next one. Fixed XP
// per route, weighted toward the finish. Earlier waves still pay on a loss.
function reward(p){
 const m=p.mission;
 if(!m?.charted)return 1;
 if(p.horizon<20)return Math.max(1,Math.min(5,rank(m)/20));
 if(m.story<0)return 5;
 const first=!state().won[m.story],budget=first?67+Math.floor(m.power*.23):40;
 const wave=m.waves===10?3:5;
 return p.w===10?(budget-(m.waves===10?9.5:m.waves-1)*wave)/3:wave
}
function findHelp(p){
 const i=p?.horizon-100;
 if(!p?.failure||!available(i)||side(i))return null;
 return {title:'Find the lost letter',text:nameOf(102+i*3)+' before facing '+sites[i][1]+'. '+gifts[finds[i]]+' Hints still earn this help.',
  to:'go:H:play:'+(102+i*3),verb:'Explore',icon:11}
}
function training(p){
 if(!p?.mission||p.done==='Victory'||!p.units?.length||!state())return null;
 const lv=Math.floor(total(p.units.map(u=>S.heroes.find(h=>h.id===u.id)?.lv||u.end||u.lv))/p.units.length);
 const target=rank(p.mission);
 if(lv>=target)return null;
 const s=state(),options=[];
 function allow(id){
  if(id===p.horizon||S.a.list.some(q=>q&&!q.done&&q.horizon===id))return;
  const m=battle(id);
  if(m&&rank(m)<target&&rank(m)<=lv)options.push({name:m.name,lv:rank(m),waves:m.waves,to:'X:send:'+id+':'+p.i})
 }
 s.won.forEach((wins,i)=>{if(wins)allow(100+i)});
 for(let i=0;i<20&&s.floor>=(i+1)*5;i++)allow(i);
 const routes=[1,6,15,24,30];
 for(const [r,n] of routes.entries())if(n<=lv&&n<target&&A.open(r)&&A.cleared(r))options.push({name:A.routes[r],lv:n,waves:10,to:'A:route:'+p.i+':'+r});
 options.sort((a,b)=>b.lv-a.lv||a.waves-b.waves);
 const pick=options[0];
 if(!pick)return null;
 return {title:'Train at '+pick.name,text:'Party Lv '+lv+' · '+p.mission.name+' suggests Lv '+target+'. Earn XP on '+pick.waves+' familiar waves at '+pick.name+'.',to:pick.to,verb:'Train',icon:2}
}
function battle(id){
 const s=state();
 if(!s||!int(id,99999))return null;
 function make(name,boss,zone,power,role,back,waves){
  return {name,boss,zone,power,role,back,waves,tip:role===11?'Each living guard gives the boss +3 damage. Take them out first.':Atlas.roles[role][1]}
 }
 if(id<20&&S.flags.bell&&s.floor>=id*5+4){
  const [name,boss]=depths[id];
  const m=make('Well '+(id+1)*5+' · '+name,boss,id%9,wellPower[id],(id*5)%12,'H:well',id%2?5:3);
  m.tip=keeperTip(id);
  return expedition(m,-1,0)
 }
 const i=id-100;
 if(available(i)&&(s.won[i]||grid(i)&&s.medals[101+i*3])){
  const [name,boss,,,,role,zone]=sites[i];
  return expedition(make(name,boss,zone,powerOf(i),role,route(i),i===23?10:i%3===1?3:5),i,arcIndex(i))
 }
 const j=id-124;
 if(available(j)&&s.won[j]&&side(j)){
  const [name,boss,,,,role,zone]=sites[j];
  return expedition(make('Night mail · '+name,'Shadow '+boss,zone,Math.min(100,powerOf(j)+10),(role+5)%12,route(j),j%3?5:10),-1,arcIndex(j))
 }
 if(id>=200&&arc()===6){
  const h=(id-200)%5,r=Math.floor((id-200)/5);
  if(s.ranks[h]!==r||r>=1200||!s.passed[h])return null;
  const [,boss,,,,role,zone]=sites[(h*7+r*5)%24];
  return expedition(make(houses[h][0]+' · '+(r+1),boss,zone,Math.min(100,84+Math.floor(r*1.5)),(role+r+2*h)%12,'H:beyond',r%4===3?10:5),-1,4)
 }
 return null
}

// Board generation. The same seed always deals the same challenge, including
// after an undo, offline return, export or a change of expedition party.
function rng(seed){
 let s=Math.imul(seed+7181,1584563)>>>0;
 return n=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return Math.floor(s*n/4294967296)}
}
function shuffle(a,rand){
 for(let i=a.length-1;i>0;i--){const j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}
 return a
}
const sequence=n=>Array.from({length:n},(_,i)=>i);
const isSet=(mask,i)=>(mask>>i)&1;
function neighbors(i,n){
 return [i<n?-1:i-n,i%n===n-1?-1:i+1,i>=n*n-n?-1:i+n,i%n===0?-1:i-1]
}
const rotate=mask=>((mask<<1)&15)|(mask>>3);
const stamp=id=>id>=200?500+id+state().ranks[id-200]*5:id;
function kind(id){
 if(id<100)return (id+Math.floor(id/10))%4;
 if(id>=200)return (id+state().ranks[id-200])%4;
 const i=Math.floor((id-100)/3),j=(id-100)%3;
 return (arcIndex(i)+(j?j+(i%2):0))%4
}
const boards=new Map();
function board(id){
 const seed=stamp(id);
 if(boards.has(seed))return boards.get(seed);
 const k=kind(id),rand=rng(seed),level=id<100?id:id>=200?100:Math.floor((id-100)/3)%6*11+((id-100)%3)*18;
 const n=level<23?4:5,all=sequence(n*n);
 const p={id,k,n,all,near:all.map(i=>neighbors(i,n)),budget:0};
 if(k===0)makeTide(p,rand,level);
 if(k===1)makeKeep(p,rand,level);
 if(k===2)makeMine(p,rand,level);
 if(k===3)makeSky(p,rand,level);
 if(boards.size>30)boards.clear();
 boards.set(seed,p);
 return p
}

// Wind costs one sail with the current and two against. The route solver
// considers all uncollected cargo, so hints also recover from a detour.
function makeTide(p,rand,level){
 const {n,all}=p;
 p.pier=n-1;p.start=n*(n-1);
 for(let a=0;a<32;a++){
  const pool=shuffle(all.filter(i=>i!==p.pier&&i!==p.start),rand);
  p.cargo=pool.splice(0,level<20?2:level<65?3:4);
  p.rocks=pool.splice(0,a===31?0:Math.floor(n*n/5));
  p.wind=all.map(()=>rand(level<30?6:3)===0?rand(4):-1);
  for(const i of [...p.cargo,p.pier,p.start])p.wind[i]=-1;
  p.full=(1<<p.cargo.length)-1;
  p.init={at:p.start,bits:0,cost:0};
  const path=sailPath(p,p.init);
  if(path){p.budget=path.cost;return}
 }
}
function sail(p,s,i){
 const d=p.near[s.at].indexOf(i);
 if(d<0||p.rocks.includes(i))return null;
 const item=p.cargo.indexOf(i),extra=p.wind[i]>=0&&p.wind[i]!==d;
 return {at:i,bits:s.bits|(item<0?0:1<<item),cost:s.cost+(extra?2:1)}
}
function sailPath(p,s){
 const q=[s],seen=new Set();
 while(q.length){
  q.sort((a,b)=>b.cost-a.cost);
  const u=q.pop(),key=u.bits*25+u.at;
  if(seen.has(key))continue;
  seen.add(key);
  if(u.bits===p.full&&u.at===p.pier)return u;
  for(const i of p.near[u.at])if(i>=0){
   const t=sail(p,u,i);
   if(t)q.push({...t,first:u.first??i})
  }
 }
 return null
}

// Towers have a two-square reach along open lanes. Construct invaders from
// legal towers, then solve minimum cover independently for the gold medal.
const cover=(p,a)=>a.reduce((m,t)=>m|p.range[t],0);
function garrison(p,a,remaining){
 const seen=cover(p,a);
 if(seen===p.enemies)return [];
 if(!remaining)return null;
 const target=p.all.find(i=>isSet(p.enemies&~seen,i));
 for(const t of p.all)if(isSet(p.range[t],target)){
  const r=garrison(p,[...a,t],remaining-1);
  if(r)return [t,...r]
 }
 return null
}
function makeKeep(p,rand,level){
 const {n,all}=p,want=level<23?3:level<55?4:5;
 p.init={towers:[],cost:0};
 for(let trial=0;trial<48;trial++){
  const pool=shuffle([...all],rand),t=pool.splice(0,want);
  p.rocks=pool.splice(0,n-1);
  const lanes=all.map(i=>{
   let mask=0;
   for(let d=0;d<4;d++){
    let j=i;
    for(let r=0;r<2;r++){
     j=p.near[j][d];
     if(j<0||p.rocks.includes(j))break;
     mask|=1<<j
    }
   }
   return mask
  });
  p.enemies=pool.reduce((mask,i)=>t.some(j=>isSet(lanes[j],i))&&rand(5)?mask|1<<i:mask,0);
  if(!p.enemies)continue;
  p.range=all.map(i=>p.rocks.includes(i)||isSet(p.enemies,i)?0:lanes[i]&p.enemies);
  let need=1;
  while(need<want&&!garrison(p,[],need))need++;
  if(need===want||trial===47){p.budget=need;return}
 }
 // Every lane blocked is rare, but never ship an empty board.
 p.rocks=[];p.enemies=1;p.range=all.map(i=>p.near[i].includes(0)?1:0);p.budget=1
}

// A pocket consists of adjacent gems of the same color. Remaining gems
// fall vertically. Each layout is generated in reverse, then solved again
// because a newly inserted vein may have fused with a neighboring one.
function pocket(p,cells,i){
 if(!cells[i])return [];
 const a=[i];
 for(const j of a)for(const k of p.near[j])if(cells[k]===cells[i]&&!a.includes(k))a.push(k);
 return a
}
function drop(p,cells,a){
 const out=[...cells];
 for(const i of a)out[i]=0;
 for(let c=0;c<p.n;c++){
  let y=c+p.n*(p.n-1);
  for(let i=y;i>=0;i-=p.n)if(out[i]){
   const v=out[i];out[i]=0;out[y]=v;y-=p.n
  }
 }
 return out
}
function digPath(p,cells,seen=new Map()){
 if(!cells.some(Boolean))return [];
 const key=cells.join('');
 if(seen.has(key))return seen.get(key);
 let best=null;
 if(seen.size>8000)return null;
 const used=new Set();
 for(const i of p.all){
  if(!cells[i]||used.has(i))continue;
  const a=pocket(p,cells,i);a.forEach(j=>used.add(j));
  if(a.length<2)continue;
  const path=digPath(p,drop(p,cells,a),seen);
  if(path&&(!best||best.length>path.length+1))best=[i,...path]
 }
 seen.set(key,best);
 return best
}
function makeMine(p,rand,level){
 const {n,all}=p;
 for(let trial=0;trial<30;trial++){
  const blocks=vec(n*n);
  for(let c=0;c<n;c++){
   let r=n;
   while(r>=2){
    const size=r===3||r>3&&rand(2)?3:2,v=1+rand(level>=50?4:3);
    for(let i=0;i<size;i++)blocks[--r*n+c]=v
   }
  }
  // Break up the vertical repeats. Reject anything with no complete clear.
  for(let i=0;i<(trial>=24?0:n+rand(9));i++){
   const a=rand(all.length),b=rand(all.length);[blocks[a],blocks[b]]=[blocks[b],blocks[a]]
  }
  const path=digPath(p,blocks);
  if(path&&(path.length>=4||trial>=24)){
   p.init={cells:blocks,cost:0};p.budget=path.length;return
  }
 }
}

// Stars form a spanning tree. A solved board lights from the central sun.
function lit(p,cells){
 const a=[p.sun];
 for(const i of a)p.near[i].forEach((j,d)=>{
  if(j>=0&&isSet(cells[i],d)&&isSet(cells[j],(d+2)%4)&&!a.includes(j))a.push(j)
 });
 return a
}
function makeSky(p,rand,level){
 const {all,n}=p;
 p.sun=Math.floor(n/2)*(n+1);
 const w=vec(all.length),visited=[p.sun];
 while(visited.length<all.length){
  const i=visited[rand(visited.length)];
  const pool=p.near[i].filter(j=>j>=0&&!visited.includes(j));
  if(!pool.length)continue;
  const j=pool[rand(pool.length)];
  w[i]|=1<<p.near[i].indexOf(j);
  w[j]|=1<<p.near[j].indexOf(i);
  visited.push(j)
 }
 p.solution=w;
 const cells=[...w];
 for(const i of shuffle([...all],rand).slice(0,4+Math.floor(level/6))){
  for(let t=1+rand(3);t>0;t--)cells[i]=rotate(cells[i]);
  for(let v=cells[i];v!==w[i];v=rotate(v))p.budget++
 }
 if(!p.budget){
  const i=w.findIndex(m=>rotate(m)!==m);
  cells[i]=rotate(rotate(rotate(w[i])));p.budget=1
 }
 p.init={cells,cost:0}
}

function step(p,s,i){
 if(!int(i,p.all.length-1))return null;
 if(p.k===0)return sail(p,s,i);
 if(p.k===1){
  if(!p.range[i])return null;
  const a=s.towers.includes(i)?s.towers.filter(j=>j!==i):[...s.towers,i];
  return a.length>p.budget?null:{towers:a,cost:a.length}
 }
 if(p.k===2){
  const a=pocket(p,s.cells,i);
  return a.length<2?null:{cells:drop(p,s.cells,a),cost:s.cost+1}
 }
 const cells=[...s.cells];cells[i]=rotate(cells[i]);
 return {cells,cost:s.cost+1}
}
function replay(p){
 let s=p.init;
 for(const i of state().moves[p.id]||[])s=step(p,s,i)||s;
 return s
}
function solved(p,s){
 if(p.k===0)return s.at===p.pier&&s.bits===p.full;
 if(p.k===1)return cover(p,s.towers)===p.enemies;
 if(p.k===2)return !s.cells.some(Boolean);
 return lit(p,s.cells).length===p.all.length
}
function advice(p,s){
 if(p.k===0)return sailPath(p,s)?.first??-1;
 if(p.k===1){
  const towers=[...s.towers];
  if(towers.length&&!garrison(p,towers,p.budget-towers.length))return towers.at(-1);
  return garrison(p,towers,p.budget-towers.length)?.[0]??-1
 }
 if(p.k===2)return digPath(p,s.cells)?.[0]??-1;
 return s.cells.findIndex((v,i)=>v!==p.solution[i])
}

// A stamp is earned by completing an optional find and winning its chapter.
// Wear any three. Bonuses are paid once on expedition victory, including
// ordinary routes. A tougher return journey gilds that stamp permanently.
const materials=['wood','ore','shells','gold','fish','lunch','potions','rare'];
const yields=[6,4,4,30,6,2,2,1];
function stampKind(i){
 return (i%6+arcIndex(i)*3)%8
}
function linked(i){
 return i<6&&S.g.ports[i]?.home
}
function letter(i){
 const m=stampKind(i);
 return [materials[m],yields[m]*(1+state().gold[i])*(linked(i)?2:1)]
}
function mailbag(){
 const s=state(),bag={};
 function add(k,n){bag[k]=(bag[k]||0)+n}
 for(const i of s.mail)add(...letter(i));
 if(s.ends[0]===1)add('gold',16);
 if(s.ends[0]===2)add('wood',4);
 if(s.ends[2]===1)add('ore',3);
 if(s.ends[3]===1)add('shells',5);
 if(s.ends[3]===2)add('lunch',2);
 if(s.mail.length===3){
  const distinct=new Set(s.mail.map(arcIndex)).size;
  if(distinct===1)add('rare',1);
  if(distinct===3)add('shells',3);
  if(distinct===2)add('gold',25)
 }
 return bag
}
const lootText=bag=>Object.entries(bag).map(([k,n])=>'+'+n+' '+(k==='rare'?'rare fish':k)).join(' · ');
const activeStamp=i=>state().won[i]&&side(i);
function addStamp(i){
 const s=state();
 if(!activeStamp(i)||s.mail.includes(i))return '';
 if(s.mail.length<3){s.mail.push(i);return 'Stamp equipped. '+lootText(Object.fromEntries([letter(i)]))+' on victories.'}
 return 'New stamp for the Night Post.'
}
function pay(n){
 const s=state();
 s.crowns=Math.min(1e9,n+s.crowns);
 return '+'+n+(n===1?' crown':' crowns')
}
const bonuses=['+16 gold per victory','+4 wood per victory','+1 ATK','+4 HP','+1 DEF and 3 ore per victory','+4 MP','+5 shells per victory','+2 lunch per victory'];
function finish(p){
 if(!p?.done||!state()||p.mailHandled)return;
 const s=state(),id=p.horizon,won=p.done==='Victory';
 const note=text=>{(p.loot??=[]).push(text)};
 if(int(p.i,1)&&Number.isInteger(p.serial)){
  if(p.serial<=s.last[p.i])return;
  s.last[p.i]=p.serial
 }
 if(won){
  const bag=mailbag();
  if(s.build[1])bag.gold=(bag.gold||0)+5*s.build[1];
  for(const [k,n] of Object.entries(bag))S[k]+=n;
  if(Object.keys(bag).length)note('Deliveries · '+lootText(bag))
 }
 p.mailHandled=true;
 if(!Number.isInteger(id)||!battle(id))return;
 if(!won){
  if(id<20&&s.floor===id*5+4&&s.cache){
   const saved=Math.floor(s.cache*s.build[3]/5);
   note('The keeper took the unbanked haul. Your floor and medals are safe.'+(saved?' Wardens recovered '+pay(saved)+'.':''));
   s.cache=s.streak=0
  }
  return
 }
 if(id<20){
  if(s.floor===id*5+4){
   s.floor++;
   note('Keeper down · '+pay(3+Math.floor(id/3)+s.build[0])+(s.floor%10===0?' · Permanent +1 HP for all heroes.':''));
   if(s.cache){note('Risk paid off · Double haul · '+pay(s.cache*2));s.cache=s.streak=0}
   if(id===19){
    p.chapterEnding='You lower a rope. A child climbs down. The First Wish comes true.';
    report('At the bottom of the Well','Someone went all the way down to say hello. The rope is still there for whoever comes next.','H:well',true)
   }
  }else note('Keeper rematch · '+pay(1+s.build[0]))
 }else if(id<124){
  const i=id-100,first=!s.won[i];
  s.won[i]=Math.min(s.won[i]+1,1e9);
  note((first?'New route · ':'Return crossing · ')+pay(first?5:1));
  if(first){
   p.chapterEnding=sites[i][4];
   if(side(i))note(addStamp(i));
   if(i%6===5){
    note('Permanent +1 ATK. Continue to choose the ending.');
    report(acts[arcIndex(i)][1]+' · Choose an ending',acts[arcIndex(i)][3],'H:end:'+arcIndex(i),true)
   }
  }
 }else if(id<148){
  const i=id-124,first=!s.gold[i];
  s.gold[i]=1;
  note((first?'Gilded stamp · '+sites[i][0]+' · Doubled delivery · ':'Night crossing · ')+pay((first?6:2)+s.build[4]))
 }else{
  const h=(id-200)%5;
  s.ranks[h]++;s.passed[h]=0;
  const r=s.ranks[h];
  note(houses[h][0]+' · Ascension '+r+' · '+pay(5));
  if(r%4===0&&r<=12)note('Permanent +'+houses[h][2]+' '+houses[h][1]);
  if(r===12){
   note(houses[h][0]+' mastery. Your crest flies over the harbor.');
   if(s.ranks.every(x=>x>=12))report('The Last Post','All five crests fly above a kitchen table with one extra chair. Your name is on the place card.','H:beyond',true)
  }
  P.gain(houses[h][4],36)
 }
}
const hallPerks=['+1 crown per keeper','+5 gold per victorious party','+6 trade XP on new charts','Protect 20% of a dropped haul','+1 crown per night crossing'];
function upgradeCost(h){
 const s=state();
 return Math.max(2,[4,10,20,36][s.build[h]]-(typeof Saga!=='undefined'&&Saga.level?.([0,6,1,5,7][h])>=4?2:0))
}
function claimed(id){
 const s=state();
 return id>=200?s.passed[id-200]:s.medals[id]
}
function solvedTrial(p,next){
 const s=state(),id=p.id,clean=!s.hints.includes(id)&&next.cost<=p.budget;
 const prev=claimed(id),medal=clean?2:1;
 let reward='',story='',after=target(id);
 if(id>=200){
  s.passed[id-200]=1;
  reward=pay(clean?3:1)
 }else{
  s.medals[id]=Math.max(prev,medal);
  if(id<100&&id===s.floor){
   s.floor++;
   s.streak++;
   const extra=Math.min(s.streak,4);
   s.cache+=extra;
   reward='+'+extra+' in your haul · '+s.cache+' crowns at risk';
   story=s.floor%5===4?'A keeper guards the next floor. Bank now to save your haul on a loss.':'Your next floor is saved. Bank the haul now or keep diving for more.';
   if(clean)reward+=' · '+pay(1)
  }else if(id>=100){
   const i=Math.floor((id-100)/3),j=(id-100)%3;
   if(!prev){
    reward=pay([2,3,5][j]+(clean?1:0));
    if(j===2)story=sites[i][3]+' '+(s.won[i]?addStamp(i):gifts[finds[i]]+' Win to keep the stamp.');
    else story=j===0?'The main passage is open.':'Moss has a safe place to land.';
    if(j!==2&&grid(i)&&s.medals[101+i*3])story+=' '+sites[i][1]+' awaits. '+patterns[i]
   }else if(clean&&prev===1)reward=pay(1)
  }else if(clean&&prev===1)reward=pay(1)
 }
 if(!prev){
  P.gain(['fish','watch','smith','alchemy'][p.k],12+s.build[2]*6);G.rep(1)
 }
 reset(id);
 sound('win');
 go(after);
 pop(clean?'Gold chart':'Chart complete',
  '<div class="hz-receipt"><b>'+trials[p.k]+' · '+next.cost+' / '+p.budget+'</b><p class="gold">'+(reward||'Practice complete')+'</p>'+story+
  (!clean&&id<200?'<p class="muted">For gold, finish in '+p.budget+' or fewer without hints. Undo is free.</p>':'')+
  '</div>'+b('close',id<100?'Return to the Well':id>=200?'Plan ascension':'Back to '+sites[Math.floor((id-100)/3)][0],-1,'wide primary'))
}
function target(id){
 return id<100?'H:well':id<172?route(Math.floor((id-100)/3)):'H:beyond'
}
function reset(id){
 const s=state();
 delete s.moves[id];s.hints=s.hints.filter(x=>x!==id)
}
function act(cmd){
 const [,action,a,d,e]=cmd.split(':'),i=+a,j=+d,s=state();
 if((action==='end'||action==='choose')&&int(i,3)&&s.won[i*6+5]&&!s.ends[i]&&[1,2].includes(j)){
  if(action==='choose'){
   pop('Send Moss your answer?',card('<b>'+acts[i][3+j]+'</b>'+note(acts[i][5+j])+perks(i,j))+
    '<p>This decision is permanent.</p><div class="grid">'+b('close','Go back')+b('H:end:'+i+':'+j,'Send letter',11,'primary')+'</div>');
   return
  }
  s.ends[i]=j;pay(10);sound('win');
  report(acts[i][1],acts[i][5+j]+' '+bonuses[i*2+j-1]+'. '+letters[i*2+j-1][1]+' on the next crossing.','H:end:'+i);
  go('H:end:'+i);return
 }
 if(action==='mail'&&int(i,23)&&activeStamp(i)){
  if(s.mail.includes(i))s.mail=s.mail.filter(x=>x!==i);
  else if(s.mail.length<3)s.mail.push(i);
  else return toast('Unpin a stamp first.');
  sound('coin');render();return
 }
 if(action==='bank'&&s.cache&&S.flags.bell){
  if(S.a?.list?.some(p=>p&&!p.done&&p.horizon===Math.floor(s.floor/5)))return toast('Wait for the keeper battle to end.');
  const reward=pay(s.cache);
  s.cache=s.streak=0;
  sound('coin');render();toast(reward+' secured');return
 }
 if(action==='build'&&int(i,4)&&s.build[i]<4&&s.crowns>=upgradeCost(i)){
  s.crowns-=upgradeCost(i);
  const rank=++s.build[i];
  sound('win');render();
  toast(rank===4?'Permanent +'+houses[i][2]+' '+houses[i][1]:houses[i][3]+' · Rank '+rank);return
 }
 if(page!=='H:play:'+i||!unlocked(i))return;
 const p=board(i),s0=replay(p),log=s.moves[i]??=[];
 if(action==='reset')reset(i);
 if(action==='undo')log.pop();
 if(action==='how'){
  pop(trials[p.k],'<p>'+controls[p.k]+'</p><p>Gold for finishing within the displayed target without hints. Undo is always free.</p>'+b('close','Continue',-1,'wide primary'));
  return
 }
 if(action==='hint'&&!s.hints.includes(i))s.hints.push(i);
 if(action==='tap'&&int(j,p.all.length-1)&&+e===log.length){
  if(log.length>=120)return toast('Out of moves. Undo or restart.');
  const t=step(p,s0,j);
  if(!t&&p.k===1&&s0.towers.length===p.budget)return toast('All towers placed. Tap a tower to take it back.');
  if(!t)return toast(['Choose a neighboring open square.','Place on open ground in range. Tap a tower to take it back.','Tap two or more touching gems of one color.','Turn a star.'][p.k]);
  if(solved(p,t)){solvedTrial(p,t);return}
  log.push(j);
  sound(p.k===2||p.k===0&&s0.bits!==t.bits?'coin':'step');
  render();
  markTurn(p,j,s0,t);
  return
 }
 render()
}
// Repaint only the effect of the latest input. Motion never carries over into
// saved boards, hints, retries or an unrelated redraw of the harbor.
function markTurn(p,i,before,after){
 const tiles=$('.hz-grid')?.children;
 if(!tiles?.[i])return;
 const light=j=>tiles[j].classList.add('hz-flash');
 if(p.k===0){
  const dx=before.at%p.n-after.at%p.n,dy=Math.floor(before.at/p.n)-Math.floor(after.at/p.n);
  const boat=tiles[i].querySelector('svg');
  boat.style.setProperty('--dx',dx*120+'%');boat.style.setProperty('--dy',dy*120+'%');
  tiles[i].classList.add('hz-sail');
  if(before.bits!==after.bits)light(i)
 }else if(p.k===1){
  const changed=cover(p,before.towers)^cover(p,after.towers);
  p.all.filter(j=>isSet(changed,j)).forEach(light);
  tiles[i].classList.add('hz-place')
 }else if(p.k===2){
  pocket(p,before.cells,i).forEach(light);
  p.all.filter(j=>before.cells[j]!==after.cells[j]&&after.cells[j]).forEach(j=>tiles[j].classList.add('hz-place'))
 }else{
  const old=lit(p,before.cells);
  lit(p,after.cells).filter(j=>!old.includes(j)).forEach(light);
  tiles[i].classList.add('hz-spin')
 }
}

// Tiny cut-paper vistas. Drawn on a 128 by 31 pixel grid. Animation is
// confined to the boat and the stars, with a still version for reduced motion.
const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>';
const shape=(path,color)=>'<path d="'+path+'" fill="'+color+'"/>';
const svg=(body,w=16,h=16,cls='')=>'<svg aria-hidden="true" class="hz-art '+cls+'" viewBox="0 0 '+w+' '+h+'" shape-rendering="crispEdges">'+body+'</svg>';
const inks=['#091e39','#ffdb79','#8df3d1','#fff5de','#e06b64'];
const [ink,sun,mint,cream,red]=inks;
const boat=shape('M1 10h14v2h-2v2H4v-1H2v-1H1z',ink)+rect(3,11,10,1,red)+rect(7,1,1,10,ink)+shape('M8 2h1v1h1v1h1v2h1v1h1v2H8z',cream)+rect(4,1,4,2,red)+shape('M6 5v4H2V8h1V7h1V6h1V5z',sun);
const fort=shape('M1 2h3v2h2V2h4v2h2V2h3v5h-2v6h1v2H2v-2h1V7H1z',ink)+rect(4,6,8,8,cream)+rect(7,10,2,4,ink)+rect(3,4,10,2,sun)+rect(9,6,3,4,'#d39f77')+rect(4,8,2,1,'#d39f77');
const spark=shape('M7 1h2v4h2v2h4v2h-4v2H9v4H7v-4H5V9H1V7h4V5h2z',sun)+rect(6,6,4,4,cream);
// The previous letter leaves a mark on each view of the next route.
function landmark(letter){
 let art='';
 const lamp=(x,y)=>rect(x,y,3,5,ink)+rect(x+1,y+1,1,3,sun);
 switch(letter){
  case 1:case 2:{
   const color=letter===1?mint:sun;
   for(const x of letter===1?[39,78]:[78]){
    art+=rect(x,23,16,2,ink)+rect(x+2,25,12,1,ink)+rect(x+1,23,14,1,color)+rect(x+3,19,1,4,ink)+rect(x+4,19,4,2,color);
    for(let j=0;j<(letter===1?2:4);j++)art+=rect(x+5+j*2,21,1,2,j%2?cream:red)
   }
   break
  }
  case 3:case 4:
   for(const x of [9,20,31,103,118]){
    art+=rect(x,16,1,7,ink);
    art+=letter===3?rect(x+1,16,4,3,red)+rect(x+1,16,1,3,sun):lamp(x-1,14)
   }
   break;
  case 5:
   for(const [x,y] of [[6,16],[18,11],[34,17],[103,14],[117,10]]){
    art+=rect(x,y,1,22-y,mint)+rect(x-2,y,2,2,mint)+rect(x+1,y-2,3,2,mint)+rect(x,y-3,1,2,sun)
   }
   break;
  case 6:case 7:
   for(let i=0;i<6;i++)art+=lamp(69+i*5,22-i%2*2);
   break;
  case 8:art+=rect(78,24,18,1,cream)+rect(80,25,2,3,red)+rect(92,25,2,3,red)+rect(84,22,6,2,sun)+lamp(80,19)
 }
 return art
}
function picture(a,seed,letter=0){
 const rand=rng(724+seed),[sky,middle,front,water]=[
  ['#396c9d','#5da2af','#13495e','#277692'],['#655287','#b8798b','#403352','#59426d'],
  ['#172d46','#375361','#092536','#11435c'],['#241e50','#554488','#1e2858','#34346f']
 ][a];
 if(PaperArt.live)return svg(PaperArt.postcard(a,45+rand(14),'<g class="p-cut">'+landmark(letter)+'</g>'),128,31,'hz-scene');
 let art=rect(0,0,128,31,sky)+rect(0,15,128,9,middle)+rect(0,23,128,8,water);
 const mx=72+rand(26);
 art+=rect(mx,4,8,12,sun)+rect(mx-2,6,12,8,sun)+rect(mx,5,5,2,cream);
 if(a===3)art+=rect(mx-3,3,9,10,sky);
 art+='<g class="hz-stars">';
 for(let i=0;i<26;i++)art+=rect(rand(128),rand(14),a?1:rand(6)+1,1,cream);
 art+='</g>';
 for(let i=0;i<14;i++){
  const x=rand(120),h=2+rand(9);
  art+=rect(x,20-h,10,h,middle)+rect(x+3,18-h,5,3,middle)
 }
 for(let i=0;i<60;i++)art+=rect(rand(124),23+rand(8),1+rand(5),1,i%3===0?front:middle);
 for(const x of [1,14,26,98,113]){
  const h=6+rand(10);
  art+=rect(x,24-h,12,h,front)+rect(x-2,21,16,4,front);
  if(a===0){
   art+=rect(x+6,17-h,1,12,ink)+rect(x+2,17-h,9,2,mint)+rect(x+4,16-h,5,1,mint)+rect(x+1,19-h,3,2,mint)+rect(x+10,19-h,3,2,mint)
  }else if(a===1){
   art+=rect(x+2,22-h,7,h,ink)+rect(x+4,24-h,2,3,sun);
   for(let k=0;k<4;k++)art+=rect(x+1+k,21-h-k,9-2*k,1,red);
   art+=rect(x+5,13-h,1,6,ink)+rect(x+6,13-h,4,2,sun)
  }else{
   art+=rect(x+3,19-h,6,h,ink)+rect(x+5,17-h,2,h,a===2?mint:'#d78adc')+rect(x+4,20-h,1,5,cream)
  }
 }
 if(a===2)for(let i=0;i<28;i++)art+=rect(rand(128),0,3+rand(6),2+rand(8),front);
 for(let i=0;i<8;i++)art+=rect(mx+rand(7)-1,23+rand(8),rand(4)+1,1,sun);
 art+='<g transform="translate('+(45+rand(14))+' 11)"><g class="hz-bob">'+boat+'</g></g>';
 return svg(art+landmark(letter),128,31,'hz-scene')
}
const gemNames=['','Amber diamond','Blue drop','Pink square','Green triangle'];
function gem(i){
 if(!i)return '';
 const color=['','#ffc84a','#4fd3ff','#ff7795','#5be0ab'][i];
 const stone=['','M8 1L15 8L8 15L1 8Z','M8 1C8 1 14 7 14 10C14 17 2 17 2 10Q2 7 8 1Z','M4 2H12Q14 2 14 4V12Q14 14 12 14H4Q2 14 2 12V4Q2 2 4 2','M8 1L15 14H1Z'][i];
 const face=['','M1 8L8 4L15 8L8 15Z','M2 10Q7 12 14 8Q14 15 8 15Q2 15 2 10','M2 12L5 9L11 6L14 4V12L12 14H4Z','M1 14L8 8L15 14Z'][i];
 return shape(stone,color)+shape(face,'#542d553d')+shape('M8 4L10 9L8 11L6 9Z','#fff5daab')+shape('M8 4L6 9L5 8Z','#fffcea')
}
const quick=['Pick up every parcel and sail to the flag.','Place towers to cover all red invaders.','Clear groups of touching gems.','Turn each tile. Link all stars to the sun.'];
const controls=[
 'Sail one tile at a time. Take every parcel to the flag. Move with an arrow for 1 sail. Enter it from any other direction for 2.',
 'Cover every red invader. Tap a number to place a tower. It reaches two tiles in each straight direction. Rocks block it. Tap again to remove.',
 'Tap groups of matching gems that touch along an edge. Clear them all. Gems fall down. Undo if you leave one alone.',
 'Tap a star to turn its lines clockwise. Connect every star to the central sun. Lit lines glow green.'
];
const group=(body,rot)=>'<g transform="rotate('+rot+' 8 8)">'+body+'</g>';
const rocks=shape('M1 11h1V8h2V5h2V2h4v2h1v3h2v3h2v4H1z',ink)+rect(6,3,4,2,'#a3bdce')+rect(4,6,3,2,'#728aa9');
function paperTile(art,label){
 const prop={'Your cutter':'ship',Reef:'rock',Rock:'rock',Parcel:'chest',Invader:'cancrab','Take down tower':'lite'}[label.split(' · ')[0]];
 if(prop&&PaperArt.live)return PaperArt.icon(prop,44,44,'hz-art lo-piece');
 if(label==='Invader covered')art='<path d="M3 8L6 12L13 4" fill="none" stroke="#76ffca" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5"/>';
 if(label==='Finish flag')art=shape('M3 2H5V14H3Z','#ffde94')+shape('M5 2Q9 0 14 3L12 6L14 9Q10 7 5 9Z','#ff624a');
 if(label.startsWith('Current '))art=group(shape('M8 2L14 8H10V14H6V8H2Z',mint),90*['north','east','south','west'].indexOf(label.split(' ')[1]));
 return '<svg aria-hidden="true" class="hz-art lo-cut" viewBox="0 0 16 16">'+art+'</svg>'
}
function tile(p,s,i,glow,aim){
 let text='',art='',cls='',label='';
 if(p.k===0){
  const slot=p.cargo.indexOf(i),v=sail(p,s,i);
  if(i===s.at){art=boat;label='Your cutter';cls='hz-at'}
  else if(p.rocks.includes(i)){art=rocks;label='Reef'}
  else if(slot>=0&&!isSet(s.bits,slot)){
   art=rect(2,4,12,10,ink)+rect(3,5,10,8,sun)+rect(7,5,2,8,red)+rect(3,8,10,2,red);label='Parcel'
  }else if(i===p.pier){
   art=rect(3,2,2,11,ink)+rect(4,2,9,5,red)+rect(4,2,2,5,cream)+rect(2,12,12,2,sun);label='Finish flag'
  }else if(p.wind[i]>=0){
   label='Current '+['north','east','south','west'][p.wind[i]];
   art=group(shape('M7 3h2v2h2v2h2v2h-3v4H6V9H3V7h2V5h2z',mint),90*p.wind[i])
  }else {art=rect(5,9,5,1,'#68a6be');label='Sea'}
  if(v){cls+=' hz-near';text='<span class="hz-cost">'+(v.cost-s.cost)+'</span>';label+=' · '+(v.cost-s.cost)+' sails'}
 }else if(p.k===1){
  if(s.towers.includes(i)){art=fort;label='Take down tower';cls='hz-at'}
  else if(p.rocks.includes(i)){art=rocks;label='Rock'}
  else if(isSet(p.enemies,i)){
   const seen=isSet(glow,i);
   art=seen?shape('M2 6h2v2h2v1h1V8h1V7h1V6h1V5h1V4h3v3h-1v1h-1v1h-1v1h-1v1H9v1H8v1H5v-1H4v-1H3v-1H2z',mint):
    rect(2,5,12,8,red)+rect(2,3,2,3,red)+rect(12,3,2,3,red)+rect(4,7,3,3,ink)+rect(9,7,3,3,ink);
   cls=seen?'hz-lit':'hz-threat';label=seen?'Invader covered':'Invader'
  }else{
   const n=count(p.all,j=>isSet(p.range[i]&~glow,j));
   label='Tower site · '+n+' new targets';text=n?String(n):'·'
  }
 }else if(p.k===2){art=gem(s.cells[i]);label=gemNames[s.cells[i]]||'Empty'}
 else{
  const on=glow.includes(i);
  for(let d=0;d<4;d++)if(isSet(s.cells[i],d))art+=group(rect(7,0,2,9,on?mint:'#acc3e2'),d*90);
  if(i===p.sun)art+=shape('M8 0L10 3L14 2L13 6L16 8L13 10L14 14L10 13L8 16L6 13L2 14L3 10L0 8L3 6L2 2L6 3Z',sun)+'<circle cx="8" cy="8" r="3.4" fill="#fffbcb"/>';
  else art+=shape('M8 3L9.6 6.4L13 8L9.6 9.6L8 13L6.4 9.6L3 8L6.4 6.4Z',on?mint:cream);
  cls=on?'hz-lit':'';label=(i===p.sun?'Sun':on?'Lit star':'Star')+' · '+['north','east','south','west'].filter((x,d)=>isSet(s.cells[i],d)).join(' ')
 }
 return b('H:tap:'+p.id+':'+i+':'+(state().moves[p.id]?.length||0),paperTile(art,label)+text,-1,
  'hz-tile '+cls+(aim===i?' hz-aim':''),false,(aim===i?'Hint · ':'')+label)
}
const nav=(to,title,cls='',reason=false,icon=-1)=>b('go:H:'+to,title,icon,cls,reason);
const action=(cmd,title,cls='',reason=false)=>b('H:'+cmd,title,-1,cls,reason);
const jump=(p,title,cls='',icon=-1)=>b('go:'+p,title,icon,cls);
const foot=(to='home',title='Beyond Starfall')=>nav(to,title,'wide');
const card=body=>'<div class="card">'+body+'</div>';
const pill=body=>'<small class="hz-kicker">'+body+'</small>';
const note=body=>'<p class="muted">'+body+'</p>';
function play(id){
 const p=board(id),s=replay(p),st=state(),n=st.moves[id]?.length||0,hint=st.hints.includes(id);
 const aim=hint?advice(p,s):-1;
 const glow=p.k===3?lit(p,s.cells):p.k===1?cover(p,s.towers):0;
 const status=p.k===0?count(p.cargo,(_,j)=>isSet(s.bits,j))+' / '+p.cargo.length+' parcels':
  p.k===1?count(p.all,i=>isSet(p.enemies&~glow,i))+' invaders left':p.k===2?count(s.cells)+' gems':glow.length+' / '+p.all.length+' lit';
 const unit=['sails','towers','taps','turns'][p.k];
 const stuck=p.k===2&&!p.all.some(i=>pocket(p,s.cells,i).length>1);
 const blocked=stuck||hint&&aim<0;
 const guide=blocked?'Undo or restart to free the gems.':hint?(
  p.k===1&&s.towers.includes(aim)?'Remove the marked tower.':'Tap the gold border.'):
  p.k===1&&s.cost===p.budget?'Move a tower by tapping it first.':
  s.cost>p.budget?'Over gold target. Undo or finish for silver.':'Gold for '+p.budget+' '+unit+' or fewer without hints.';
 const assist=guide+(hint&&!blocked?' Restart to try for gold.':p.k===1&&!hint?' Numbers count new targets.':'');
 return panel(trials[p.k],
  '<div class="hz-trial"><div class="row" aria-live="polite"><b class="grow">'+status+'</b><b class="gold">'+s.cost+' / '+p.budget+' '+unit+'</b></div>'+
  '<p class="hz-full">'+controls[p.k]+'</p><p class="hz-short">'+quick[p.k]+'</p><div class="hz-grid" style="--hz-n:'+p.n+'">'+p.all.map(i=>tile(p,s,i,glow,aim)).join('')+'</div>'+
  '<p class="hz-help hz-full" aria-live="polite">'+assist+'</p><p class="hz-short hz-help">'+
  guide+'</p></div>',1,
  '<div class="hz-turns">'+action('how:'+id,'Rules','hz-short')+action('undo:'+id,'Undo','',!n&&'Take a turn first.')+action('reset:'+id,'Restart')+
  action('hint:'+id,hint?'Hints on':'Hint',hint?'on':'',hint&&'Restart for a fresh attempt without hints.')+
  jump(target(id),'Save & exit')+'</div>')
}

// Journal pages. Use the same destinations in the harbor guide, the chapter
// list and the battle return, so even a party arriving offline has a next step.
const rank=m=>Math.round(m.power<0?4+(40+m.power)*.65:30+m.power*1.3);
const tip=m=>m.waves+' waves · Suggested Lv '+rank(m);
const chapter=n=>acts[n][0]+' · '+acts[n][1];
const goldCount=()=>count(state().medals,x=>x===2);
const nameOf=id=>trials[kind(id)];
function next(){
 if(!state()||!star())return null;
 const i=current(),n=arc()-2;
 if(n>=4){
  if(state().ranks.every(x=>x>=12))return null;
  return {title:'Five guild crests',text:count(state().ranks,x=>x>=12)+' / 5 paths mastered. Finish a trial and its battle to ascend.',to:'go:H:beyond',verb:'Ascend',icon:13}
 }
 if(state().won[6*n+5])return {title:acts[n][1],text:'Moss has a decision to make. Both endings unlock the next crossing.',to:'go:H:end:'+n,verb:'Decide',icon:11};
 const m=battle(100+i);
 return {title:sites[i][0],text:m?'Defeat '+m.boss+' · '+tip(m):nameOf(100+i*3+(grid(i)?1:0))+' to reach '+sites[i][1]+'.',to:'go:'+route(i),verb:m?'Prepare':'Explore',icon:1}
}
function lead(){
 const v=next();
 return !v?'':card('<div class="row"><b class="grow">'+v.title+'</b>'+b(v.to,v.verb,v.icon,'primary')+'</div>'+note(v.text))
}
function row(dest,title,detail,reason=false){
 return nav(dest,'<span class="grow"><b>'+title+'</b><small>'+detail+'</small></span><i class="chevron onward"></i>','wide hz-row',reason)
}
function send(id,label='Plan battle',cls='wide primary'){
 const m=battle(id),live=S.a?.list?.some(p=>p&&!p.done&&p.horizon===id);
 return m?b('X:send:'+id,live?'Join party':label,2,cls):''
}
function support(){
 return '<h3>Strengthen your party</h3>'+note('Pick a class and fit runes in Heroes. Build up the town or spend crowns on permanent bonuses.')+
  '<div class="grid">'+jump('C:home','Classes','',2)+jump('F:home','Willowbank','',23)+jump('X:town','Townscape','',12)+nav('work','Charter hall','',false,13)+'</div>'
}
function home(){
 const s=state(),a=arc()-2;
 return panel('Beyond Starfall',
  picture(Math.min(Math.max(a,0),3),count(s.won))+pill('Beyond Starfall')+
  (a<0?card('<b>The coast is only the beginning.</b>'+note('Defeat the dragon on Starfall Peak to receive a wet envelope with six stamps.')+jump('map','Return to the Sound','wide primary',1)):lead())+
  '<div class="hz-list">'+acts.map((entry,i)=>{
   const n=count(s.won.slice(i*6,i*6+6));
   return row('act:'+i,chapter(i),i>a?(i?'Complete '+acts[i-1][1]:'Reach Starfall Peak'):n+' / 6 crossed'+(s.ends[i]?' · Ending chosen':''),i>a&&(i?'Finish the previous crossing first.':'Defeat the dragon on Starfall Peak first.'))
  }).join('')+
  row('beyond','Beyond · Five guilds',a>=4?total(s.ranks)+' ascensions':'Deliver the last letter',a<4&&'Finish the Sea of Stars first.')+'</div>'+
  '<h3>Other routes</h3><div class="hz-list">'+row('well','Ancient Well',s.floor+' / 100 floors saved · +1 HP every 10')+
  row('work','Charter hall',s.crowns+' crowns · '+goldCount()+' gold charts')+
  row('post','Night Post',count(sequence(24),activeStamp)+' / 24 stamps · '+s.mail.length+' equipped')+'</div>'+
  support(),1)
}
function reply(a){
 const letter=legacy(a);
 if(!letter)return '';
 const [story,perk]=letters[letter-1];
 return '<div class="hz-letter">'+postage((a-1)*6+5)+'<div>'+pill('Mail from '+acts[a-1][1])+story+'<p>'+perk+' on this route.</p></div></div>'
}
function perks(a,choice){
 const i=a*2+choice-1;
 return '<p class="gold">Permanent · '+bonuses[i]+'</p><p>'+letters[i][1]+' in '+(a<3?acts[a+1][1]:'guild ascensions')+'.</p>'
}
function actBook(a){
 const s=state(),i=a*6;
 return panel(acts[a][1],picture(a,i,legacy(a))+card(pill('Act '+acts[a][0])+'<p>'+acts[a][2]+'</p>')+reply(a)+
  '<div class="hz-list">'+sequence(6).map(k=>{
   const j=i+k,m=battle(100+j);
   return row('site:'+j,(k+1)+'. '+sites[j][0],s.won[j]?'Crossed · '+(s.gold[j]?'Gilded stamp':side(j)?'Stamp found':'Optional find remains'):
    !available(j)?'Finish '+sites[j-1]?.[0]:m?'Defeat '+m.boss+' · '+tip(m):'Surveys · '+count(s.medals.slice(100+j*3,102+j*3))+' / 2',!available(j)&&'Finish the previous chapter.')
  }).join('')+'</div>'+
  (s.won[i+5]?nav('end:'+a,s.ends[a]?'Read ending':'Choose the ending',s.ends[a]?'wide':'wide primary'):'')+
  (a===0?jump('G:sea','Visit the six partner ports','wide',1):''),
  1,foot())
}
const surveyNames=[['Sail the passage','Clear a landing','Search a wreck'],['Hold the approach','Feed the town','Scout the courtyard'],['Cut a tunnel','Secure the lift','Dig for a relic'],['Light the route','Seal a breach','Look for lost mail']];
function trialButton(id,label,primary=false){
 const s=state(),complete=claimed(id),n=s.moves[id]?.length;
 return nav('play:'+id,'<span class="grow"><b>'+(complete===2?'★ ':complete?'✓ ':'')+label+'</b><small>'+nameOf(id)+(n?' · Resume':complete===2?' · Gold':complete?' · Replay':'')+'</small></span><i class="chevron onward"></i>','wide hz-row '+(primary?'primary':''))
}
function site(i){
 const s=state(),a=arcIndex(i),[name,boss,intro,find,outcome]=sites[i],m=battle(100+i),j=100+i*3;
 const won=!!s.won[i],newAct=i%6===0,done=i%6===5;
 const nextPage=done?'end:'+a:'site:'+(i+1);
 const port=i<6&&G.open(i),focus=s.medals[j]?1:0;
 const main=won?nav(nextPage,done?s.ends[a]?'Read ending':'Choose ending':'Next · '+sites[i+1][0],'wide primary'):
  m?send(100+i,'Plan battle · '+boss):
  '<div class="grid hz-surveys">'+[0,1].map(n=>trialButton(j+n,surveyNames[a][n],n===focus)).join('')+'</div>';
 let body=picture(a,i,legacy(a))+pill(chapter(a)+' · '+(i%6+1)+' / 6');
 if(won)body+=card('<p>'+outcome+'</p>');
 else if(m)body+=card('<h3>'+boss+'</h3><p class="gold">'+tip(m)+'</p>'+note(m.tip)+
  (m.letter?'<small class="hz-gift">Moss · '+letters[m.letter-1][1]+'</small>':'')+
  (m.gift?'<small class="hz-gift">Found · '+gifts[m.gift]+'</small>':''));
 else{
  if(newAct)body+='<p>'+acts[a][2]+'</p>'+reply(a);
  body+=card('<p>'+intro+'</p><b>Complete both surveys to face '+boss+'.</b>'+note(patterns[i]))
 }
 body+='<h3>Lost letter · Optional</h3>'+card((side(i)?'<p>'+find+'</p>':(won?'':'<p class="gold">'+gifts[finds[i]]+'</p>')+note('Find the letter and win this crossing for a delivery stamp. Hints are welcome.'))+
  trialButton(j+2,surveyNames[a][2])+(activeStamp(i)?'<p class="gold">'+(s.gold[i]?'Gilded stamp':'Stamp')+' · '+lootText(Object.fromEntries([letter(i)]))+' per victory when pinned</p>'+
  nav('post','Manage stamps','wide')+(s.gold[i]?'':note('Win the night crossing to double this stamp’s delivery. '+tip(battle(124+i)))+send(124+i,'Plan night crossing','wide good')):''));
 if(i<6)body+=note(linked(i)?'Restored port · Double deliveries from this stamp.':'Restore '+G.islands[i].name+' in the Islands to double this stamp’s deliveries.')+
  jump(port?'G:port:'+i:'G:sea',port?'Visit '+G.islands[i].name:'Partner ports','wide',1);
 body+=support();
 if(m)body+='<h3>Replay</h3>'+note(intro)+'<div class="hz-list">'+[0,1].map(n=>trialButton(j+n,surveyNames[a][n])).join('')+'</div>'+
  (won?send(100+i,'Fight '+boss+' again','wide')+(s.gold[i]?send(124+i,'Night crossing','wide'):''):'');
 return panel(name,'<div class="grid hz-chapters">'+nav('act:'+a,'Chapters')+nav('home','All crossings')+'</div>'+body,1,main)
}
function end(a){
 const s=state(),v=acts[a],choice=s.ends[a];
 return panel(v[1],picture(a,81+a,choice?2*a+choice:legacy(a))+pill('Act '+v[0]+' · Last letter')+'<p>'+v[3]+'</p>'+
  (choice?card('<b>'+v[3+choice]+'</b><p>'+v[5+choice]+'</p>'+perks(a,choice))+
   (a<3?nav('act:'+(a+1),'Next · '+acts[a+1][1],'wide primary'):nav('beyond','Beyond · Five guilds','wide primary'))+
   (a===3?note('The last letter has arrived. Your crew, your home and every chart stay with you. The five guilds have opened their doors.'):''):
   '<h3>What would you tell Moss?</h3>'+note('Choose once. Both paths grant 10 crowns. Moss will bring help on your next journey.')+
   [1,2].map(k=>card('<p>'+v[5+k]+'</p>'+perks(a,k)+action('choose:'+a+':'+k,v[3+k],'wide good'))).join('')),11,foot())
}
function well(){
 const s=state(),id=s.floor,k=Math.min(Math.floor(id/5),19),[name,boss,story]=depths[k],fight=id%5===4;
 if(!S.flags.bell)return panel('Ancient Well',picture(2,6)+card(pill('Ancient Well')+'<b>The rope is missing.</b>'+note('Recover the ferry bell on Gull Beach to borrow a rope from the ferryman.')+jump('A:route:0','Gull Beach','wide primary')),22);
 const m=battle(k),level=rank({power:wellPower[k]});
 const bank=action('bank','Bank '+s.cache+' crowns','wide good');
 const keeper=s.cache?'<div class="grid">'+bank+send(k,'Fight · Risk '+s.cache)+'</div>':send(k,'Face '+boss);
 return panel('Ancient Well',picture(2,k)+pill('Ancient Well · Floor '+Math.min(100,id+1)+'/100 · +'+Math.floor(s.floor/10)+' HP')+
  '<h3>'+name+'</h3>'+bar(id,100)+
  (id===100?card('<b>All 100 floors cleared</b><p>Wishes still come down the well. Now you know where to send the answers.</p>'):
   card(fight?'<h3>'+boss+'</h3><p class="gold">'+tip(m)+'</p>'+note(m.tip)+'<p>'+story+'</p>':
    '<p>'+story+'</p>'+note('Floor '+(k*5+5)+' · '+boss+' · Suggested Lv '+level+'. '+keeperTip(k))))+
  (s.cache?card('<b>'+s.cache+' crowns at risk</b>'+note(fight?'Win for '+(2*s.cache)+' crowns. Lose and keep '+Math.floor(s.cache*s.build[3]/5)+'. The floor is always saved.':'Leave them in the haul to add '+Math.min(s.streak+1,4)+' next floor. Bank now to keep them safe and restart at +1.')+(fight?'':bank)):'')+
  note('Each floor saves. Every fifth floor has a keeper. Every ten, all heroes gain 1 HP permanently. Beat the keeper with a haul to double it.')+
  nav('work','Spend crowns · '+s.crowns,'wide',false,13)+
  (id?'<h3>Return to a floor</h3><div class="hz-list">'+depths.map(([n],j)=>j*5>=id?'':row('deep:'+j,(j*5+1)+'–'+(j*5+5)+' · '+n,count(s.medals.slice(j*5,j*5+4),x=>x===2)+' / 4 gold')).reverse().join('')+'</div>':''),
  22,id===100?'':fight?keeper:trialButton(id,'Descend · Floor '+(id+1),true))
}
function deep(j){
 const id=j*5,s=state();
 return panel(depths[j][0],picture(2,j)+card(depths[j][2])+
  '<div class="hz-list">'+sequence(4).map(n=>s.floor>=id+n?trialButton(id+n,'Floor '+(id+n+1)):'').join('')+'</div>'+
  send(j,'Floor '+(id+5)+' · '+depths[j][1],'wide good'),22,foot('well','Ancient Well'))
}
function work(){
 const s=state(),v=boost();
 return panel('Charter hall',card('<h3>'+s.crowns+' crowns</h3><b class="gold">'+Object.entries(v).map(([k,n])=>'+'+n+' '+k.toUpperCase()).join(' · ')+'</b>'+
  note('Your permanent chart bonuses apply to both parties at departure. Each rank adds the listed benefit. Rank 4 also grants a party bonus. Matching town buildings at level 4 cut costs by 2.')+
  '<b>'+goldCount()+' / 152 gold charts</b>'+note('Each 20 gold charts grants +1 MP. Earn crowns from the Well, new charts and battles beyond Starfall.'))+
  houses.map(([name,stat,n,house],i)=>{
   const rank=s.build[i],price=upgradeCost(i);
   return card('<div class="row"><div class="grow"><b>'+house+' · '+rank+' / 4</b><p class="muted">'+name+' · +'+n+' '+stat+'</p><p>'+hallPerks[i]+' per rank</p>'+bar(rank,4)+'</div>'+
    (rank===4?'<b class="gold">Built</b>':action('build:'+i,price+' crowns','',s.crowns<price&&'Earn '+(price-s.crowns)+' more crowns.'))+'</div>')
  }).join('')+nav('well','Explore the Well','wide'),13,foot())
}
function postage(i){
 const a=arcIndex(i),edge=state().gold[i]?sun:cream;
 const frame=rect(1,0,18,20,edge)+rect(0,1,20,18,edge);
 const paper=rect(2,2,16,16,['#36758e','#794756','#174956','#493f7f'][a]);
 const mark=[boat,fort,spark,gem(2),gem(3),gem(4)][i%6];
 const teeth=sequence(6).map(j=>rect(2+j*3,0,1,1,ink)+rect(2+j*3,19,1,1,ink)+rect(0,2+j*3,1,1,ink)+rect(19,2+j*3,1,1,ink)).join('');
 return svg(frame+paper+teeth+'<g transform="translate(2 2)">'+mark+'</g>',20,20,'hz-stamp')
}
function post(){
 const s=state(),owned=sequence(24).filter(activeStamp);
 return panel('Night Post',card('<b>'+s.mail.length+' / 3 stamps pinned</b><p class="gold">'+(lootText(mailbag())||'No deliveries yet')+'</p>'+
  note('Every victorious party brings this home. Win chapters and complete the optional finds for stamps. Night crossings double their yield. Restore an island port to double its stamp again.')+
  '<small>Pin three stamps from one act for +1 rare fish, two acts for +25 gold, or three for +3 shells.</small>')+
  (owned.length?owned.map(i=>card('<div class="row">'+postage(i)+'<div class="grow">'+pill(acts[arcIndex(i)][0]+' · '+(s.gold[i]?'Gilded':'Stamp'))+
    '<h3>'+sites[i][0]+'</h3><small>'+lootText(Object.fromEntries([letter(i)]))+'</small></div>'+
    action('mail:'+i,s.mail.includes(i)?'Unpin':'Pin',s.mail.includes(i)?'good':'',!s.mail.includes(i)&&s.mail.length>=3&&'Unpin a stamp first.')+
    nav('site:'+i,'Visit','mini')+'</div>')).join(''):note('Find your first stamp in Petal Narrows.'))+
  (owned.length===24?'<h3>All 24 stamps collected</h3>':'<h3>Missing stamps</h3>')+'<div class="hz-list">'+sequence(24).filter(i=>available(i)&&!activeStamp(i)).map(i=>row('site:'+i,sites[i][0],side(i)?'Win the crossing':'Complete the optional find')).join('')+'</div>',11,foot())
}
function beyond(){
 const s=state(),mastered=count(s.ranks,x=>x>=12);
 return panel('Beyond',picture(3,100,legacy(4))+reply(4)+card(pill(mastered+' / 5 guild crests')+
  '<h3>'+(mastered===5?'The Last Post':'Five ways home')+'</h3>'+
  (mastered===5?'<p>Five crests fly above a kitchen table with one extra chair. Your name is on the place card. Beside it lies a blank sheet of paper and a new pen.</p>':'')+
  note('Pick any guild. Solve its trial, then win the voyage to ascend. Keep all your heroes and buildings. Ranks 4, 8 and 12 grant permanent bonuses. At 12 the guild flies its crest. Later ranks pay crowns and trade XP.'))+
  houses.map(([name,stat,n],i)=>{
   const r=s.ranks[i],trial=200+i,id=trial+5*r,m=battle(id);
   return card('<h3>'+(r>=12?'★ ':'')+name+' · '+r+'</h3>'+bar(r,12)+
    (r<12?note('Rank '+(4+4*Math.floor(r/4))+' · +'+n+' '+stat):'')+
    (r>=1200?'<b>All crossings complete</b>':m?'<p>'+m.boss+' · '+tip(m)+'</p>'+note(m.tip)+send(id,'Plan ascent','wide good'):trialButton(trial,'Trial '+(r+1))))
  }).join('')+nav('work','Charter hall · '+s.crowns+' crowns','wide'),13,foot())
}
function view(){
 const [,k,a]=page.split(':'),i=+a;
 if(k==='well')return well();
 if(k==='deep'&&int(i,19)&&S.flags.bell&&state().floor>=i*5)return deep(i);
 if(k==='work')return work();
 if(k==='play'&&unlocked(i))return play(i);
 if(k==='act'&&int(i,3)&&available(i*6))return actBook(i);
 if(k==='site'&&available(i))return site(i);
 if(k==='end'&&int(i,3)&&state().won[i*6+5])return end(i);
 if(k==='post')return post();
 if(k==='beyond'&&arc()===6)return beyond();
 return home()
}
return {view,act,migrate,validate,finish,battle,boost,arc,next,training,pack,foe,intent,reward,tell,findHelp}
})();
