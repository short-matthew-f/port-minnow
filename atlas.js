// The missing coast. These charts have private records and never advance the
// original six roads or the six island ports. IDs are stable across exports.
'use strict';
const Atlas=(()=>{
const chapters=[
 ['Breadwind Bay',3,'The first page of the school atlas washes up inside a loaf. The children have drawn an entire coastline beyond the edge of town.','The postmaster turns the page. There is an address on the other side.','Sand eel|Kettle crab|Sugar gull|Yeastling|Roller','Marmalade Jack|The Oven King|Old Breadwind','ffd793 f68e55 465e85 185878 71b964',[
 'Crumb Beach|Follow the little footprints in the flour.',
 'The Blue Oar|Carry a bent paddle back to the boat school.',
 'Picnic Rock|Get the lunch baskets back from Jack.',
 'Apron Creek|A baker is hanging across the water by his apron strings.',
 'Whisk Mill|Free a family of mice from the big sieve.',
 'Coal Pantry|Bring back the coal before the ovens go cold.',
 'Wakewater|A sail sewn from tea towels is heading out to sea.',
 'The Last Loaf|Pass a hot loaf from boat to boat without dropping it.',
 'Baker’s Light|Ring the dinner bell loud enough for every child to hear.']],
 ['The Post Roads',8,'A letter has waited eighty years for a road that no longer exists. An old post runner offers her shoes.','The letter carries a pressed flower that still smells of rain.','Wax beetle|Ink imp|Envelope bat|Road snail|Red fox','The Stamp Baron|Nine Lives Nellie|Express No. 8','ffdfc2 e498ae 724e69 468f91 83b762',[
 'Bootlace Lane|Match a pair of shoes by the sound of their steps.',
 'Parcel Steps|Find where the youngest runner dropped his bag.',
 'Wax Seal|Retrieve the town stamp before the ferry departs.',
 'Copper Turn|A toll box has swallowed a wedding invitation.',
 'Rosemile|Deliver three seeds to a village without a garden.',
 'Catbridge|Persuade a terrible cat to release the mail cart.',
 'Hare Station|A boy is still waiting on an abandoned platform.',
 'Signal Hill|Line up the lanterns along the old rail bed.',
 'Dead Letter End|Run alongside the ghost train to deliver the last envelope.']],
 ['Glass Orchards',14,'The school flower guide says the bloom belongs to a tree made of windowpanes. It grows only where two seasons overlap.','A seed from the orchard casts the shadow of a suspended city.','Prism moth|Pip mouse|Glass asp|Apple ogre|Wasp swarm','Mayglass|The Root Doctor|Pearlwing','ffc8ef bcc5f0 8d74ae 23545d 6fa64e',[
 'Raindrop Gate|Catch the rain before it shatters on the paving stones.',
 'Pear Row|One tree makes a different sound from all the rest.',
 'May Market|Trade a thorn for a promise of summer.',
 'Honey Stair|Rescue a beekeeper trapped behind a curtain of gold.',
 'Branch School|The saplings have wandered off after class.',
 'The Graft House|Take a wounded branch to the orchard surgeon.',
 'Mirror Pond|A second party is waving from under the ice.',
 'Lantern Grove|Guide the hives home by the light of the apples.',
 'First Blossom|Bring one seed safely through the autumn swarm.']],
 ['The Kite Republic',22,'An entire town flies on a hundred kites. It needs a new knot each morning or it drifts another mile from home.','The children spot a tiny yellow door cut into the mountainside.','Silk kite|Sparrow|Sky ray|Balloon cub|Bobbin','Captain Tangle|Windwright|The Paper Regent','b2f7ff 5ca4dc 6689c0 566fa3 558875',[
 'String Quay|Tie the guest pier to a passing cloud.',
 'Cloud Yard|Catch a runaway cart full of bright wool.',
 'Sky Customs|Show the captain a passport made of paper boats.',
 'Windward|Send a warning to the seamstresses above.',
 'Hook Street|Find the last safe place to anchor a rope.',
 'Gale Factory|Turn off the fans before the town comes apart.',
 'Freefall Hall|Collect a hat from each of the floating councillors.',
 'Banner Square|A flag is tangled around the weather vane.',
 'Parliament Pier|Set the new knot before the houses drift away.']],
 ['Candle Mountain',32,'Every wick in the mining village goes out at once. A small brass bird taps insistently at the yellow door.','A tiny river runs under the floor. It carries a single burning candle downstream.','Pit mole|Torch fly|Wax wolf|Tin canary|Kiln slug','Sootfoot|Copperwing|Mountain Warden','f5bc69 b36558 733d51 341f39 874350',[
 'The Yellow Door|Find a key in a bucket of identical keys.',
 'Black Stair|Keep the little bird in sight past the coal face.',
 'Mine Cart Run|Recover a cart hurtling downhill without a driver.',
 'Waxworks|Carry a bundle of tapers through knee-deep wax.',
 'Bellows Shaft|Climb the ropes between two gusts of hot air.',
 'Canary Choir|Return the brass bird to its anxious flock.',
 'Loam Chapel|An unlit wick is still casting a shadow.',
 'Mica Vein|Follow the reflections of a lamp that is not there.',
 'Daybreak Mine|Light the deep furnace beneath the town.']],
 ['The Inkwater',44,'Downstream the map begins to write itself. As each new river appears, a street in the harbor fades.','A printer has set the school atlas upside down on a press. The real map is on the ceiling.','Pen nib|Ink carp|Rag golem|Type lice|Bleach bat','Blue Blot|Chief Compositor|Floodprinter','85efef 4687b5 4d557a 132f51 29938a',[
 'Margin Ferry|Find a line of type pointing to the lost streets.',
 'Spilled Lake|A school of fish is learning the alphabet.',
 'The Stain|Chase a moving stain across the harbor map.',
 'Paper Weir|Lift the screen before the pulp begins to set.',
 'Turncoat Bank|The river has changed direction twice since lunch.',
 'Lettersmith|Find the missing letter in the village name.',
 'Flooded Press|Climb the machine as the water rises.',
 'Backwards Run|Carry the first proof to the mirror maker.',
 'Overleaf|Turn the great press over and restore the coast.']],
 ['The Upside Town',57,'The ceiling map shows people living on the far side of a roof. Their rain is falling into our chimneys.','A sailor steps through the rain with a compass that points to music.','Tile crab|Gutter eel|Roof goat|Chimney imp|Storm hen','The Sweep|Rain Duchess|Keelhouse','ffa29b 8d8cda 644676 422e61 d26772',[
 'Eavesdrop|Listen for footsteps on the other side of the tiles.',
 'Pigeon Walk|Attach a message to the wrong side of a pigeon.',
 'Soot Tower|Pull the chimney brush out of the clock.',
 'Rain Barrel|Float a toy boat to the other side of gravity.',
 'Cloud Plumbing|Clear the pipe that feeds the floating fountain.',
 'Gargoyle Mouth|Wake the stone faces before the next storm.',
 'Attic Dock|Unload a ship that sails upside down.',
 'Tilting Street|Hold the market together as the world rights itself.',
 'House Afloat|Tow the largest house clear of the harbor mouth.']],
 ['The Singing Sea',72,'The compass needle swings to the rhythm of a lullaby. It is the tune the founder used to hum while polishing his sword.','The last note cracks a frozen window far to the north.','Harp seal|Choir ray|Bass drum|Bell jelly|Flute worm','Understudy|Low C|The Conductor','e9bcff 6e70bd 54487f 2c2c66 7570a3',[
 'Hushwater|Silence the rowlocks before entering the bay.',
 'Whistle Bar|Find a tune trapped inside a corked bottle.',
 'Shell Theater|Reunite an understudy with his missing costume.',
 'Reed Harbor|A flute maker has lost the bottom half of a scale.',
 'Drumhead|Follow the huge ripples out past the reefs.',
 'Bass Channel|Free the deep divers from a humming current.',
 'Tuning Fork|A lighthouse is flashing out of time.',
 'The Last Rest|Keep the audience safe through the long silence.',
 'Night Concert|Give the conductor the final page of the score.']],
 ['Northwindow',88,'Behind the broken pane waits a winter that has forgotten to end. The windowsill is as wide as a road.','In the frost, someone has written the founder’s childhood nickname.','Snow lantern|Frost pup|Ice owl|Tundra bull|Silver fox','Hearth Thief|Winter Captain|Lady Thaw','e4faff 93d6ed 729abd 29547c b1e1ec',[
 'Frosted Pane|Walk a line through a forest of ice flowers.',
 'Blue Chimney|Follow a thread of smoke into a snowdrift.',
 'Hearth Patrol|Take the last ember back to the kitchen.',
 'Sled Square|Cut a path for a team of tiny sled dogs.',
 'Whiteout|Stay close to the sound of the ship bell.',
 'The Ice Fleet|Find a path through ships frozen nose to tail.',
 'Long Shadow|Reach the sundial before the pale sun sets.',
 'Dripping Cave|Count the drops until the first spring tide.',
 'The Open Window|Bring a warm wind through the broken pane.']],
 ['Small Hours',106,'A kitchen clock is counting backward. Each time it strikes, a younger version of the founder passes the school gate.','The youngest founder points to a paper model of the old capital.','Minute hand|Tick mouse|Toy knight|Brass cog|Sleep ewe','The Watchmaker|Clockwork Lad|Midnight','ebb374 92598d 562b65 231535 9e5165',[
 'A Quarter Past|Get tomorrow’s bread out of yesterday’s oven.',
 'Pendulum|Cross the hallway between chimes.',
 'Seconds Out|Stop the watchmaker winding the hands too tight.',
 'After School|Walk a young swordsman home from class.',
 'Tin Parade|Pick a real soldier out of a line of toy guards.',
 'Spare Parts|Return a winding key to its nervous owner.',
 'Last Minute|Deliver one final message before the day resets.',
 'Lost Hour|Look for an hour between the numbers on the dial.',
 'Twelve Bells|Let the kitchen clock finish a whole day.']],
 ['The Folded Crown',126,'The paper model opens into a full kingdom. Its queen is cutting the coast into strips to build an escape boat.','The queen folds a small boat for every family. One last fold reveals an empty harbor.','Card guard|Paper wyvern|Scissor beak|Glue slime|Gold rook','White Bishop|Queen of Folds|The Seam','fff4c2 f3a658 957087 662d4e 9c9152',[
 'Cardboard Gate|Duck under the gate before the glue dries.',
 'Checker Lawn|A page boy has stepped on the wrong color.',
 'Paper Chapel|Find the hidden crease beneath the altar.',
 'Gilded Row|Peel a sheet of gold from the burning roof.',
 'Scissor Bridge|Hold the two banks together for the royal party.',
 'The Cutting Room|Ask the queen why the map is shrinking.',
 'Boat School|Teach the palace children to make a keel.',
 'The First Fold|Launch a paper boat large enough for a house.',
 'The Final Fold|Open the seam between the kingdom and the sea.']],
 ['Homeward Sound',148,'There is Port Minnow, just as it was before anyone lived there. Someone must draw the very first street.','Pip draws a line from the school to the pier. The next child draws a longer one. By evening there is a town.','Star pup|Seedling|Salt knight|Dawn moth|Sea serpent','First Fisher|The Cartographer|Tomorrow','ffd4a6 f37e7b 7167a4 295179 6d9195',[
 'Empty Mooring|Tie up at the pier that is not built yet.',
 'A Single Hook|Cast the first line into the new harbor.',
 'The Small Catch|Help the first fisher land a star.',
 'Town Line|Carry a chalk line from the well to the shore.',
 'A Little Square|Make room for a tree beside the guild.',
 'The Blank Map|Ask the cartographer to leave a page for the children.',
 'Dragon’s Wake|Follow three ripples out toward the horizon.',
 'Back to Class|Bring the school atlas home past the waiting families.',
 'Tomorrow’s Pier|Take one more step beyond the edge of the map.']]
];
const families=[
 'snake crab wing slime ram','beetle shade wing slime ram','wing ram snake giant wing',
 'wing wing ray giant shade','ram wing ram wing slime','shade ray giant beetle wing',
 'crab snake ram shade wing','ram ray giant slime snake','shade ram wing giant ram',
 'shade ram giant beetle ram','giant dragon wing slime wing','ram slime giant wing snake'
];
const roles=[
 ['Rusher','Pounces every other round.'],
 ['Carapace','Heavy armor. Flare or a Breaker pierces it.'],
 ['Restorer','Heals the weakest foe each turn unless stunned or poisoned.'],
 ['Siphon','Steals 3 MP on unguarded pounces.'],
 ['Spitter','Poisons on an unguarded pounce.'],
 ['Hunter','Always aims at the least healthy ally.'],
 ['Enraged','At half health, strikes deal 25% more.'],
 ['Chanter','Bursts every third round. Guard on the red signal.'],
 ['Scavenger','An unguarded pounce steals HP.'],
 ['Sentinel','Opens with a stun ward. Flare still gets through.'],
 ['Frostbite','A direct hit chills the target.'],
 ['Pack leader','Surviving allies make each attack stronger.']
];
const names=['Daybreak','Squall','Eclipse','Night watch'];
const paths=['Old jetty','Boot slide','Glass chute','Tailwind','Mine cart','Millrace','Rain gutter','Fast current','Ice slip','Clock hand','Folded bridge','Gull flight'];
const ridges=['Bread trail','Post road','Orchard walk','Grand parade','Lantern walk','Ink canal','Roof walk','Concert tour','Sled trail','Slow lane','Palace steps','Home road'];
const hazards=['swarm','armor','drain','rage','frost','storm'];
const events=[
 ['Stranded tailor','Patch coats · +8 HP each','Carry the silk · extra foes'],
 ['Lost courier','Share tea · +5 MP each','Carry parcels · armor'],
 ['The last boat','Rest here · full HP','Tow it home · MP theft'],
 ['A cracked bell','Ring softly · +40 Link','Ring for help · rising damage'],
 ['Campfire','Warm soup · +8 HP each','Guide walkers · chill'],
 ['Signal mast','Trim the lamp · +5 MP each','Relight beacon · storm']
];
const riddles=[
 ['Use the long path from wave one.',p=>p.path==='cliff'&&!p.skipped],
 ['Take the short path and keep all allies standing.',p=>p.path==='sand'&&!p.fallen],
 ['Finish with no potion used.',p=>!p.pots],
 ['Block three heavy hits.',p=>p.blocks>=3],
 ['Cast two different spells or job skills.',p=>(p.casts||[]).length>=2],
 ['Interrupt a foe twice.',p=>p.interrupts>=2],
 ['Use a Link attack.',p=>p.links>=1],
 ['Bring a pair of heroes, no third member.',p=>p.units.length===2],
 ['Escort the travelers from wave one.',p=>p.escort&&!p.skipped]
];
const chaptersById=chapters.map(([name,from,opening,ending,fam,leaders,palette,stops],region)=>({
 region,name,from,opening,ending,stops,colors:palette.split(' ').map(c=>'#'+c),leaders:leaders.split('|'),
 foes:fam.split('|').map((name,i)=>({name,key:families[region].split(' ')[i],role:(region*5+i)%roles.length}))
}));
const trails=chaptersById.flatMap((zone,region)=>zone.stops.map((s,i)=>{
 const [name,scene]=s.split('|'),id=region*9+i,next=chaptersById[region+1]?.from||170;
 const leader=zone.leaders[Math.floor(i/3)],boss=i%3===2;
 const local=zone.foes[(i+2)%5];
 return {name,scene,id,region,i,boss,leader:boss?leader:local.name+' chief',
  level:Math.round(zone.from+(next-zone.from)*i/9),event:(i+region)%6,secret:(i+2*region)%9}
}));
const data=()=>S.a.atlas;
const regionFor=id=>chaptersById[Math.floor(id/9)];
const valid=id=>Number.isInteger(id)&&!!trails[id];
const level=(id,rank=0)=>Math.min(200,Math.round([0,65,105,149][rank]+trails[id].level*[1,.78,.6,.32][rank]));
const key=(id,rank=0)=>id+':'+rank;
const won=(id,rank=0)=>data()?.records[key(id,rank)]?.win||0;
const record=(id,rank=0)=>data().records[key(id,rank)]??={win:0,far:0};
// Fourth and fifth errands in the middle of each chapter can be tackled in either order.
const gate=id=>id%9===4?id-2:id-1;
// The atlas follows Starfall Peak. Opened after the first outing, its early roads
// leveled a party past the Keep and Peak before anyone had to change a tactic.
// A guild that already started its atlas keeps it.
function ready(){
 return !!S.flags.outing&&(S.a.stats[4].win>0||Object.values(data()?.records||{}).some(v=>v.win)||
  S.a.plans.some(p=>p.chart>=0)||S.a.list.some(p=>p?.chart>=0))
}
const sealed=()=>panel('The school atlas',card('<p>A second map of the Sound, missing its cover. Pip thinks the key is painted on the bell above the clouds.</p>'+note('Clear Starfall Peak to open the school atlas.')),1);
function open(id,rank=0){
 if(!valid(id)||!ready()||!names[rank])return false;
 if(rank===3)return !!won(107)&&!!won(id,2);
 if(rank)return !!won(id,rank-1);
 const n=id%9;
 if(n===5&&!won(id-2))return false;
 return id===0||!!won(gate(id))
}
function progress(){
 const entries=data()?.records||{};
 let stars=0,cleared=0;
 for(const [k,v] of Object.entries(entries))if(v.win){stars++;if(k.endsWith(':0'))cleared++}
 const next=trails.find(t=>!won(t.id)&&open(t.id))?.id??(cleared===108?107:0);
 return {stars,cleared,total:trails.length,region:trails[next].region,next,name:trails[next].name,secrets:Object.keys(data()?.secrets||{}).length}
}
function learn(h){
 h.talents??=[];h.calling??=-1;h.program??=0;h.programs??=[];
}
function migrate(){
 S.a.atlas??={};
 const s=data();s.records??={};s.secrets??={};s.escorts??={};s.nights??=0;
 for(const plan of S.a.plans){
  if(!valid(plan.chart))plan.chart=-1;
  plan.rank??=0;plan.escort??=false
 }
 for(const p of S.a.list)if(p){p.chart??=-1;p.rank??=0;p.escort??=false}
 if(S.a.hire)learn(S.a.hire);
 for(const h of S.heroes)learn(h)
}
const isAtlas=p=>valid(p?.chart);
const active=p=>isAtlas(p)&&trails[p.chart];
const track=(p,long)=>(long?ridges:paths)[active(p).region];
function risks(id,rank,escort){
 const t=trails[id],out=[];
 if(rank>0)out.push(hazards[(id+1)%6]);
 if(rank>1)out.push(hazards[(id+4)%6]);
 if(rank===3)out.push(hazards[(id+3)%6]);
 if(escort)out.push(hazards[t.event]);
 return [...new Set(out)]
}
function arrive(p,add){
 const t=active(p),ev=events[t.event];
 if(p.w!==3)return;
 if(p.escort){add(p,ev[0]+' · '+ev[2]);return}
 if(t.event===3)p.link=Math.min(100,p.link+40);
 for(const u of p.units.filter(u=>u.hp>0)){
  if(t.event===2)u.hp=u.max;
  else if([0,4].includes(t.event)){u.hp+=8;u.max+=8}
  else if([1,5].includes(t.event)){u.mp+=5;u.mana+=5}
 }
 add(p,ev[0]+' · '+ev[1])
}
// Each position selects a local family, not a sprite. The family supplies
// intent, silhouette and name. The paired routes share two hazards at most.
const patrols=[
 ['0','1','02','23','4','14','12','04','031','2'],
 ['2','3','23','04','1','21','03','31','142','3'],
 ['1','0','34','24','3','40','01','42','132','4'],
 ['3','2','11','13','0','34','40','02','241','0'],
 ['0','4','42','43','1','00','41','32','024','1'],
 ['4','1','10','32','2','33','42','30','043','3'],
 ['2','4','40','42','0','41','13','23','104','1'],
 ['3','1','31','22','4','12','24','14','213','0'],
 ['4','0','32','01','1','20','42','13','041','4']
];
const threat=(id,rank)=>Math.min(26,.42+Math.pow(level(id,rank),.69)*.55+rank*.72);
function encounters(p){
 const t=active(p),zone=regionFor(p.chart);
 let pattern=patrols[t.i][p.w-1];
 if(p.w===8&&p.path==='sand')pattern+='3';
 if(p.w===9&&t.boss&&p.rank>1)pattern='402';
 if(p.rank>=1&&p.w===2)pattern+='1';
 if(p.rank>=2&&p.w===4)pattern+='4';
 if(p.rank===3&&p.w===5)pattern+='0';
 return [...pattern].map(n=>zone.foes[(+n+t.region)%5])
}
function bossRole(id){
 const ordinal=Math.floor(id/3);
 return (trails[id].boss?ordinal*5:id+ordinal)%roles.length
}
const styles=['The first strike is always a pounce.','Every fifth turn, gain a stun ward.','Every fifth turn, target the wounded.'];
function foe(p,f,j,pack,v){
 const t=active(p),final=p.w===10,mid=p.w===5,zone=regionFor(p.chart);
 const spec=pack[j]||zone.foes[(p.w+1)%5];
 f.name=final?t.leader:mid?spec.name+' guard':spec.name;
 f.role=final?bossRole(t.id):spec.role;
 if(final&&t.boss)f.style=Math.floor(t.region/4);
 f.hue=zone.colors[(j+p.w+t.i)%3];
 f.shade=zone.colors[3];
 const rank=p.rank,cap=final&&t.boss;
 const mult=cap?1.14:1;
 f.max=f.hp=Math.max(1,Math.round(f.max*mult*(1+rank*.40)));
 f.dmg=Math.max(2,Math.round(f.dmg*(1+rank*.15)*(cap?1.04:1)));
 if(f.role===1)f.arm+=2+Math.floor(v/5);
 if(f.role===9)f.steady=1;
 if(f.role===0)f.clock=1
}
function intent(p,f,team){
 if(f.role===0)f.heavy=f.clock%2===1;
 if(f.style===1&&p.round%5===0)f.steady=1;
 if(f.role===5||f.style===2&&p.round%5===0)f.target=team.reduce((a,v)=>v.hp/v.max<a.hp/a.max?v:a).id;
 if(f.role===7&&p.round%3===0)f.heavy=true
}
function extra(p,f){
 if(f.role===6&&f.hp<=f.max/2)return Math.ceil(f.dmg*.25);
 if(f.role===7&&p.round%3===0)return 6;
 if(f.role===11)return Math.max(0,p.foes.filter(v=>v.hp).length-1)*3;
 return 0
}
function reaction(p,f,u,blocked,immune){
 if(f.role===2&&!f.venom){
  const friend=p.foes.filter(v=>v.hp).sort((a,b)=>a.hp/a.max-b.hp/b.max)[0];
  if(friend)friend.hp=Math.min(friend.max,friend.hp+Math.ceil(f.max*.015))
 }
 if(blocked)return;
 if(f.role===10)u.chill=true;
 if(!f.heavy)return;
 if(f.role===3)u.mp=Math.max(0,u.mp-3);
 if(f.role===4&&!immune)u.poison=3;
 if(f.role===8)f.hp=Math.min(f.max,f.hp+Math.ceil(f.dmg*.7))
}
function rewards(p){
 const t=active(p),l=level(p.chart,p.rank),milestone=p.w===10?2:p.w===5?1.5:1;
 const bonus=1+(p.escort?.16:0)+p.rank*.12+(t.boss?.12:0);
 return {gold:(6+l*1.7)*milestone*bonus,xp:(12+3*l+1.4*Math.max(0,l-6)**2)*milestone*bonus/(l<20?9:l<60?15:25)}
}
function win(p){
 const t=active(p),s=data(),first=won(p.chart,p.rank)===1;
 const tell=line=>p.loot.push(line);
 const star=t.id+':'+p.rank;
 if(first){
  tell(names[p.rank]+' seal · '+t.name);
  if(t.i===8&&p.rank===0)tell(regionFor(t.id).ending);
  if(t.id===107&&p.rank===0)tell('Night watch opens. Brave any Eclipse road to relight its lantern.');
 }
 if(p.escort&&!p.skipped&&!s.escorts[star]){
  s.escorts[star]=true;S.ore+=14;S.wood+=18;
  tell(events[t.event][0]+' is safe. +14 ore, +18 wood.')
 }
 if(!s.secrets[t.id]&&riddles[t.secret][1](p)){
  s.secrets[t.id]=true;
  const shells=10+5*t.region;S.shells+=shells;
  tell('Secret found · '+t.name+' · +'+shells+' shells.')
 }
 if(p.rank===3){
  s.nights++;
  tell('Night watch · '+s.nights+' fires lit. +3 potions.');S.potions+=3
 }
 const rep=first?6:1; if(typeof G!=='undefined')G.rep?.(rep);
 if(typeof P!=='undefined'&&P.perk?.('explore',0)){S.shells++;tell('Explorer · +1 shell.')}
 tell('Guild +'+rep+' reputation.')
}
// Calling IDs extend the command list. The six core jobs stay unchanged for
// off-duty work and old saves. A calling adds one command while at home.
const callings=[
 ['Trailblazer',0,-1,'Dash',3,'Hit twice as hard on the first round. Gain 18 Link.',22],
 ['Vanguard',1,-1,'Hold',4,'Strike and Guard, covering a threatened ally.',7],
 ['Saint',2,-1,'Light',7,'Restore a fallen ally at 25% HP or heal everybody for 15%.',15],
 ['Falconer',3,-1,'Dive',5,'Deal double damage to one foe. Poison interrupts healing.',20],
 ['Banqueter',4,-1,'Toast',5,'Restore 4 MP to the others and rally everyone for +6 damage.',24],
 ['Archmage',5,-1,'Nova',8,'Blast every foe through armor for 150% damage.',21],
 ['Paladin',1,2,'Vow',5,'Cover the team and restore 15% HP to the weakest ally.',7],
 ['Nightblade',3,5,'Hex',6,'Poison the pack. Double damage to poisoned targets.',20],
 ['Field nurse',2,4,'Brew',6,'Remove all poison and chill. Heal 12% HP per ally.',15],
 ['Spellguard',1,5,'Seal',5,'Guard yourself and blast an armored target for double damage.',21],
 ['Pathfinder',0,3,'Flank',4,'Hit two foes. Stun one who is about to pounce.',22],
 ['Storyteller',0,4,'Tale',5,'Gain 55 Link and restore 12 HP to the party.',13]
];
const talentRows=[
 [5,'Stout heart','+8 max HP','Deep breath','+5 max MP'],
 [15,'First light','+3 opening damage','Firm grip','+1 defense'],
 [30,'Side by side','+5 Link per attack','True edge','+2 attack'],
 [55,'Second wind','+3 HP after a wave','Still water','+1 MP after a wave'],
 [85,'Riposte','+25% counter damage','Herbalist','+18% healing received'],
 [120,'Twin sparks','+15% Link damage','Shipwright','+20 max HP'],
 [155,'Night sight','+6 attack','Keel plate','+4 defense'],
 [185,'Stormglass','+15% spell damage','Long watch','+32 max HP']
];
const chosen=(h,row,side)=>h.lv>=talentRows[row][0]&&h.talents?.[row]===side;
function eligible(h,j){
 const c=callings[j],xp=h.mastery||{};
 return c&&(xp[c[1]]||0)>=(c[2]<0?30:60)&&(c[2]<0||(xp[c[2]]||0)>=60)
}
const command=h=>eligible(h,h.calling)?10+h.calling:-1;
const multi=[12,14,15,16,17,18,20,21];
function cast(k,p,u,x,d,{standing,live,hurt,heal,restore,cover,charge}){
 const party=standing(p),all=live(p),weak=party.slice().sort((a,b)=>a.hp/a.max-b.hp/b.max)[0];
 const buff=()=>{for(const v of party){v.buff=2;v.boost=6}};
 const hit=(f,n)=>hurt(f,Math.round(n*100)/100);
 switch(k){
  case 10:hit(x,d*(p.round===1?2:1));charge(p,u,18);return ' · +18 Link';
  case 11:cover(p,u);hit(x,d);return ' · brace';
  case 12:{
   const down=p.units.find(v=>!v.hp);
   if(down){down.hp=Math.ceil(down.max*.25);return ' · revived'}
   for(const v of party)heal(v,Math.ceil(v.max*.15));return ' · +15% HP'
  }
  case 13:hit(x,d*2);x.venom=2;return ' · poisoned';
  case 14:for(const v of party)if(v!==u)restore(v,4);buff();return ' · +4 MP';
  case 15:for(const f of all)hit(f,d*1.5);return ' · burst';
  case 16:cover(p,u,true);heal(weak,Math.ceil(weak.max*.15));return ' · cover';
  case 17:for(const f of all){hit(f,d*(f.venom?2:1));f.venom=2}return ' · venom';
  case 18:for(const v of party){v.poison=0;v.chill=false;heal(v,Math.ceil(v.max*.12))}return ' · cleanse';
  case 19:u.guard=true;hit(x,d*(x.arm?2:1));return ' · brace';
  case 20:{
   const windup=all.find(f=>f.heavy&&!f.steady);
   if(windup)windup.stun=true;
   for(const f of all.slice(0,2))hit(f,d);
   return windup?' · stunned':' · flank'
  }
  case 21:charge(p,u,55);for(const v of party)heal(v,12);return ' · +55 Link'
 }
}
const home=(id,t,i=-1,cls='',off=false)=>b('go:A:'+id,t,i,cls,off);
const action=(id,t,i=-1,cls='',off=false)=>b('A:'+id,t,i,cls,off);
const card=s=>'<div class="card">'+s+'</div>';
const grid=s=>'<div class="grid">'+s+'</div>';
const note=s=>'<small class="muted">'+s+'</small>';
const title=s=>'<h3 class="gold">'+s+'</h3>';
const banner=(id,text)=>'<div class="atlas-cover"><canvas width="180" height="80" data-atlas="'+id+'"></canvas><b>'+text+'</b></div>';
const badge=(n,den)=>'<span class="a-pill">'+n+' / '+den+'</span>';
function talents(h){
 const spares=talentRows.filter(([lv],i)=>h.lv>=lv&&!h.talents?.[i]).length;
 return panel(h.name+' · Talents',card(title(h.job+' · Lv '+h.lv)+'<p>Pick one talent per row. Switch for free at home.</p>'+
 note(spares?spares+' available':h.away?'Find this hero at '+h.away:'All current talents chosen'))+
 talentRows.map(([lv,a,desc,c,text],i)=>card(title('Level '+lv)+grid([a,c].map((t,j)=>
 action('talent:'+h.id+':'+i+':'+(j+1),'<span>'+t+'<br>'+note(j?text:desc)+'</span>',-1,chosen(h,i,j+1)?'on':'',(h.lv<lv||!!h.away)&&(h.away?unavailable(h):'Reach level '+lv+' first.'))).join('')))).join(''),4)
}
function calling(h,jobs){
 return panel(h.name+' · Callings','<div class="picks">'+b('tab:A:mastery:'+h.id,'Jobs',2)+b('tab:A:calling:'+h.id,'Callings',21,'on')+'</div>'+card(title(h.calling>=0?callings[h.calling][0]:'Choose a calling')+
 '<p>Advanced jobs need 30 mastery. Hybrids need 60 in both jobs. Bring one extra command into battle alongside your main and borrowed skills.</p>')+
 callings.map(([name,j,q,move,cost,desc,icon],i)=>{
  const req=q===-1?30:60;
  const study=[j,q].filter(v=>v>=0).map(v=>jobs[v]+' '+Math.min(req,h.mastery?.[v]||0)+'/'+req).join(' · ');
  return card(title(name)+note(study)+'<p>'+move+' · '+cost+' MP · '+desc+'</p>'+
   action('calling:'+h.id+':'+i,h.calling===i?'Remove':'Choose '+move,icon,'wide '+(h.calling===i?'on':''),(!!h.away||!eligible(h,i))&&(h.away?unavailable(h):'Mastery required · '+study)))
 }).join(''),21)
}
function shelf(r){
 if(!ready())return sealed();
 if(r!==undefined&&chaptersById[r])return chapter(r);
 const p=progress(),next=p.next,count=p.cleared;
 const hero=count===108?'The atlas is whole':'Continue · '+p.name;
 return panel('The school atlas',banner(next,hero)+
 card(title(regionFor(next).name+' · '+routeIds(p.region).filter(i=>won(i)).length+' / 9')+
 bar(routeIds(p.region).filter(i=>won(i)).length,9,'#f3bc67')+
 '<details><summary>Collection totals</summary><p>'+p.stars+' / 432 seals · '+p.secrets+' / 108 secrets</p></details>'+
 (count===108?'<p>'+p.stars+' seals charted. Win under Eclipse to unlock that road’s Night watch. '+data().nights+' watch fires lit.</p>':
 '<p>'+regionFor(next).opening+'</p>')+
 home(count===108?'atlas:11':'trail:'+next,hero,1,'wide primary')+b('go:D:pages','Missing pages · '+Object.values(S.d?.books||{}).filter(n=>n>=3).length+' / 12',13,'wide'))+
 chaptersById.map(({name,region,from},n)=>{
  const count=routeIds(n).filter(i=>won(i)).length;
  const ready=open(n*9);
  return home('atlas:'+n,'<span class="atlas-swatch" style="background:'+chaptersById[n].colors[1]+'"></span>'+
   '<span class="grow">'+(region+1)+' · '+name+'<br>'+note(ready?'Lv '+from+'+ · '+(count===9?'Charted':'In progress'):'Finish '+chaptersById[n-1].name)+'</span>'+badge(count,9),-1,'wide atlas-row',!ready&&'Finish '+chaptersById[n-1].name+' first.')
 }).join(''),1)
}
const routeIds=r=>Array.from({length:9},(_,j)=>r*9+j);
function chapter(r){
 const ch=chaptersById[r],ids=routeIds(r),complete=!!won(ids[8]);
 return panel(ch.name,banner(ids[0],'Chapter '+(r+1))+card(title(ch.name)+
 '<p>'+ch.opening+'</p>'+(complete?'<p class="gold">'+ch.ending+'</p>':'')+
 note('Win a road to play its Squall and Eclipse tiers. ★ marks a secret.'))+
 ids.map((id,i)=>{
  const t=trails[id],ready=open(id),seals=names.filter((_,j)=>won(id,j)).length;
  return home('trail:'+id,'<span class="grow">'+(i+1)+' · '+t.name+(data().secrets[id]?' ★':'')+'<br>'+note(ready?'Lv '+t.level+' · '+(t.boss?t.leader:t.scene):'Clear '+trails[(i===5&&!won(id-2))?id-2:gate(id)]?.name)+'</span>'+badge(seals,4),t.boss?22:1,'wide atlas-row '+(seals?'':'primary'),!ready&&'Clear '+trails[(i===5&&!won(id-2))?id-2:gate(id)]?.name+' first.')
 }).join('')+grid(home('atlas','All chapters',1)+(complete&&r<11?home('atlas:'+(r+1),'Next chapter',4):'')),1)
}
function preview(id,rank,idle){
 const t=trails[id];
 if(!t||!open(id,rank))return shelf();
 const ch=regionFor(id),event=events[t.event];
 const stats=data().records[key(id,rank)],habit=roles[bossRole(id)];
 return panel(t.name,banner(id,'Lv '+level(id,rank)+' · '+names[rank])+
 card(title(t.name)+'<p>'+t.scene+'</p>'+
 grid(names.map((n,q)=>home('trail:'+id+':'+q,n+(won(id,q)?' ✓':''),-1,q===rank?'on':'',!open(id,q)&&'Clear the preceding tier first.')).join(''))+
 '<p>'+note(rank===3?'Night watch · Three dangers.':rank>0?'Dangers · '+risks(id,rank,false).join(', '):'Clear each tier to unlock the next.')+'</p>'+
 grid([0,1].map(i=>action('chart:'+i+':'+id+':'+rank,'Send '+A.crews[i],2,i===A.availableParty()?'primary':'',!idle(i)&&'Wait for this crew to return.')).join(''))+
 note('Choose a free party. '+(stats?'Best wave '+stats.far+' · '+stats.win+' wins.':'No visits yet.')))+
 card(title(t.leader)+'<p>'+habit[0]+' · '+habit[1]+(t.boss?' '+styles[Math.floor(t.region/4)]:'')+'</p>'+note('Also here · '+ch.foes.map(x=>x.name).join(', ')))+
 card(title((data().secrets[id]?'★ ':'')+'Secret')+'<p>'+riddles[t.secret][0]+'</p>'+note('First discovery · '+(10+t.region*5)+' shells'))+
 card(title('Wave 3 · '+event[0])+'<p>'+event[1]+' or '+event[2]+'.</p>'+note('Choose before departure. Escort from wave one for bonus materials.'))+
 home('atlas:'+t.region,ch.name,1,'wide'),1)
}
function orders(i,q){
 const t=active(q),ev=events[t.event];
 return card(title(t.name+' · Lv '+level(t.id,q.rank))+'<p>'+t.scene+'</p>'+
 grid(home('trail:'+t.id+':'+q.rank,names[q.rank],1)+action('unchart:'+i,'Story roads',0))+
 '<p>'+ev[0]+' · '+(q.escort?ev[2]:ev[1])+'</p>'+
 action('escort:'+i,q.escort?'Escort · +16%':'Accept help',11,'wide '+(q.escort?'on':''),q.checkpoint&&'Start at wave 1 to escort a traveler.')+
 note(q.checkpoint?'Start at wave one for the encounter.':'Tap to change. Escort for more gold and XP, plus first-clear supplies.')+
 '<p class="gold">Secret · '+riddles[t.secret][0]+'</p>')
}
// One shared 4 × 3 texture for chapter covers and battlefields. Never scale
// the whole sheet into a canvas, where interpolation would bleed across tiles.
function draw(canvas,id){
 const t=trails[id];if(!t)return;
 const sheet=document.getElementById('atlasArt');
 if(!sheet.complete){sheet.addEventListener('load',()=>{if(canvas.isConnected)draw(canvas,id)},{once:true});return}
 if(!sheet.naturalWidth)return;
 const cover=!!canvas.closest('.atlas-cover'),r=t.region;
 const w=sheet.naturalWidth/4,h=sheet.naturalHeight/3;
 const cw=canvas.clientWidth,ch=canvas.clientHeight;
 const aspect=cover?2.25:Math.max(.73,Math.min(1.65,cw/(ch||1)));
 const width=Math.min(w-6,(h-6)*aspect),height=width/aspect;
 const x=w*(r%4)+(w-width)/2,y=h*Math.floor(r/4)+3+(h-height-6)*(cover?.45:.94);
 canvas.width=Math.round(width);canvas.height=Math.round(height);
 const c=canvas.getContext('2d');
 c.imageSmoothingEnabled=false;c.drawImage(sheet,x,y,width,height,0,0,canvas.width,canvas.height);
 if(!cover){
  const p=S.a.list[+page.slice(-1)];
  // A change of tide distinguishes the advanced patrols at a glance.
  if(p?.rank){
   const gradient=c.createLinearGradient(0,0,0,height);
   gradient.addColorStop(0,['','#142c648c','#3f0a6399','#0a0b48bb'][p.rank]);gradient.addColorStop(1,'#11294a13');
   c.fillStyle=gradient;c.fillRect(0,0,width,height)
  }
 }
}
function validate(d=S){
 const good=x=>{if(!x)throw Error('Invalid school atlas save')};
 const n=(v,m)=>Number.isInteger(v)&&v>=0&&v<=m;
 const book=d.a.atlas;
 if(!book)return;
 good(n(book.nights,1e9));
 for(const k of ['records','secrets','escorts'])good(book[k]&&typeof book[k]==='object'&&!Array.isArray(book[k]));
 const validKey=k=>/^([0-9]{1,3}):[0-3]$/.test(k)&&valid(Number(k.split(':')[0]));
 for(const [k,v] of Object.entries(book.records))good(validKey(k)&&n(v?.win,1e9)&&n(v.far,10));
 good(Object.keys(book.escorts).every(validKey)&&Object.keys(book.secrets).every(k=>valid(Number(k))));
 const ruleSet=rs=>Array.isArray(rs)&&rs.length<=10&&rs.every(r=>Array.isArray(r)&&r.length===3&&n(r[0],3029)&&r[0]%100<30&&n(r[1],21)&&n(r[2],6));
 for(const h of d.heroes){
  good(n((h.calling??-1)+1,callings.length)&&n(h.program??0,2));
  good(Array.isArray(h.talents)&&h.talents.length<=talentRows.length&&h.talents.every(x=>x==null||x===1||x===2));
  good(Array.isArray(h.programs)&&h.programs.length<=3&&h.programs.every(v=>v==null||ruleSet(v))&&ruleSet(h.rules))
 }
 for(const q of [...d.a.plans,...d.a.list].filter(Boolean))good((q.chart===-1||valid(q.chart))&&n(q.rank,3))
}
return {ready,sealed,validate,chapters:chaptersById,trails,names,roles,callings,talentRows,multi,learn,chosen,command,eligible,cast,talents,calling,valid,level,won,record,open,progress,migrate,isAtlas,active,track,risks,arrive,threat,encounters,foe,intent,extra,reaction,rewards,win,shelf,preview,orders,draw}
})();
