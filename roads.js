// The bell roads use the expedition resolver. Records are independent of bells,
// voyages, and atlas seals. A road ID never changes when the party levels up.
'use strict';
const Roads=(()=>{
// Region, local threats, short & long camp routes, sky / haze / ink / accent,
// standard, traveler's note, keeper, choice of class that scouts the camp.
const lands=[
 ['Cider Vale','Pip moth|Sapling|Apple thief','Barrel run','Orchard wall','79ccea ffc489 52405a e85746','Red kite','The apple crates keep walking back uphill. The miller has stopped laughing.','The crates had legs because a dozen mice were saving their winter stores. The miller leaves them every fifth sack.','Ranger'],
 ['Spool Marsh','Thread eel|Bell gnat|Spindle','Reed raft','Towpath','619b98 fbd585 264761 ff946b','Reed boat','Someone has sewn the river shut. Ferry crews are carrying their boats across the mud.','The last stitch gives. Two bells ring underwater and the waiting boats lift off the mud.','Mage'],
 ['Hollow Orchard','Ash crow|Wickling|Burrower','Root chute','Lantern row','604488 fb9980 272146 a5eb66','Firefly','A hundred lanterns burn in an orchard where the sun never rises. One goes out every hour.','Morning finds the trees covered in green glass pears. The nearest one rings in answer to Briar Wood.','Medic'],
 ['Saltworks','Brine imp|Crust crab|Salt kite','Sluice','Pan wall','65bad4 f8deb5 3e5365 56efdf','Salt glass','In the drying pans every shadow points west, even at sunset.','The shadows belonged to miners trapped in salt. They draw a staircase down to the old sea road.','Knight'],
 ['Pearl Arcade','Lamp ray|Coin leech|Blue tiler','Coin slide','Shop roofs','1f6591 69cbd3 192951 f2a8dc','Pearl fan','The arcade opens for one hour at low tide. The same hour has passed here thirty times.','The clocks agree at last. Beneath every shop counter is a tiny door, open to the same blue room.','Cook'],
 ['Drowned Choir','Choir eel|Echo mask|Deep usher','Bell rope','Upper stalls','182a62 9f83d1 142139 7ce8fd','Tuning fork','The choir has forgotten the last line. It takes a breath and the whole sea falls quiet.','Nell sings a marching song into the quiet. The choir takes up the tune, and the Keep opens its eyes.','Apprentice'],
 ['Copper Pass','Cinder crow|Gear ox|Kiln wisp','Ore cart','Survey line','863c5c fba450 342337 fbd16a','Kiln coal','The summit lifts have fallen silent. The cables are still warm.','Three whistles sound from above. An empty gondola comes down with snow on the seats.','Mage'],
 ['Kitebreak','Slipstream|Cloud ram|Snow owl','Kite rail','Windbreak','547fca f5b6bb 363969 98eae9','Wind vane','A school of paper kites is spelling out the names of people who never came home.','Pip ties new strings to the kites. They settle gently into the hands of their owners.','Ranger'],
 ['Night Observatory','Dusk lens|Orbit wyrm|Moon husk','Comet tail','Star walk','141845 6655a6 151834 ffb35a','Pole star','The telescope points down at your house. There is a tiny red light above the mantel.','Through the lens Pip sees a dusty sword. It is humming the same note as the mountain.','Knight']
];
// Name, keeper, portrait, combat behavior, piece of the local story.
const tales=[
 ['Fallen Fence','Fence Hopper','hare',0,'Catch the bouncing fence posts before they reach town.'],
 ['Sugar Press','The Wax Baron','beetle',1,'Free the press from a hard shell of amber.'],
 ['Windfall','Nurse Nettle','moth',2,'Find who has been nursing the windfalls back to health.'],
 ['Cider Mill','Old Redcap','owl',5,'Follow tiny footprints through the flour.'],
 ['Needle Fen','Threadbare','snake',4,'Bring the ferryman a needle full of green poison.'],
 ['Dyewater','Indigo Thief','ray',3,'Recover three stolen colors from the bottom of the river.'],
 ['Thimble Quay','Brass Button','helm',9,'Get the brass ferrule before the guard recovers.'],
 ['Weaver Lock','Mother Loom','spider',7,'Unpick the great knot to let the ferry through.'],
 ['West Lantern','Scissorwing','wing',0,'Take a light to the last house on the hill.'],
 ['Hush Nursery','Pale Gardener','shade',8,'Dig up the roots drinking the lantern oil.'],
 ['Glass Bough','Crown Ant','beetle',11,'Separate the queen from her glittering guard.'],
 ['Daybreak Pit','Last Wick','sun',6,'Pour the saved oil into the cold lamp beneath the tree.'],
 ['Low Basins','Brineback','crab',1,'Find where the first shadow went missing.'],
 ['Six Evaporators','Thirst','shade',8,'Get drinking water to the stranded workers.'],
 ['Salt Stair','The White Ox','ram',0,'Clear the narrow steps one charge at a time.'],
 ['Mirror Quarry','Suncatcher','sun',7,'Break the mirror that holds the miners.'],
 ['Toll Window','Penny Dread','helm',3,'Pay the toll with a song and catch the change.'],
 ['Silk Market','Seamstress','spider',2,'Unravel a cloak that keeps repairing itself.'],
 ['Blue Clock','Second Hand','owl',5,'Catch the smallest hand before it gets away.'],
 ['Pearl Treasury','Lord Lustre','ray',9,'Stop the pendulum inside the pearl.'],
 ['Orchestra Pit','Pitch Eater','shade',3,'Retrieve the note hiding in the brass section.'],
 ['Balcony','Cold Soprano','moth',10,'Warm the pipes so the organ can play again.'],
 ['Choir Steps','Bellows','giant',6,'Silence the rush of air beneath the seats.'],
 ['Sunken Stage','Conductor','helm',7,'Keep time with a baton made of shipwrecks.'],
 ['Ash Ladder','Stoke','hare',6,'Find the footprints crossing a bed of coals.'],
 ['Wire Foundry','Lockjaw','beetle',1,'Recast the bronze teeth of the drive wheel.'],
 ['Flue Walk','Soot Flight','moth',11,'Draw the chimney swarm out into daylight.'],
 ['Lift House','The Boiler','giant',7,'Release the pressure and start the first lift.'],
 ['Paper Channel','Cold Snap','snake',10,'Reel in the frozen strings.'],
 ['White Flags','Flag Thief','wing',5,'Take back the missing names one by one.'],
 ['Storm Loft','Nimbus','owl',2,'Chase the mender away from the weather vane.'],
 ['Wind Gates','High Shepherd','ram',0,'Turn the flock into the wind.'],
 ['Lens Garden','Black Iris','spider',4,'Pull the poisonous weeds out of the telescope.'],
 ['Meridian','The Hunger','dragon',8,'Walk between the stars without feeding the dark.'],
 ['Darkroom','Negative','shade',9,'Develop a photograph of the keeper’s key.'],
 ['The Orrery','Little Eclipse','sun',7,'Stop the little moon in the teeth of the great wheel.']
];
const ranks=['Trail','Tempest','Midnight'];
const suits=['+8 max HP','+5 MP','+2 sweep damage','+2 armor','+5 healing','+20 opening Link','+3 damage vs armor','+3 opening damage','+2 damage to bosses'];
const paths=[
 ['Gain 3 attack in the opening round.','Recover 3 HP after waves.'],
 ['Start each wave with 2 extra MP.','Start each wave with 20 extra Link.'],
 ['Poison enemies at the start of each wave.','Cure poison each round.'],
 ['Ignore 3 points of armor.','Reduce incoming hits by 2.'],
 ['Get an opening stun on the last foe in each pack.','Make potions restore 12 more HP.'],
 ['Start the boss with full Link.','Regain 2 MP per round.'],
 ['Add 4 damage when hitting a lone foe.','Start each wave with 5 HP restored.'],
 ['All foes start with 12% less health.','Block all first-round pounces.'],
 ['Deal 5 extra damage to the keeper.','Halve damage from ordinary hits in the first three rounds.']
];
const roster=['moth beetle hare','snake wing spider','wing shade beetle','slime crab ray','ray snake helm','snake shade giant','wing ram shade','moth ram owl','owl dragon helm'];
const patterns=[
 ['0','1','02','12','2','11','02','01','201','0'],
 ['1','00','2','21','0','02','22','20','110','1'],
 ['2','1','11','02','1','20','02','12','102','2'],
 ['01','2','20','12','1','02','11','22','012','0']
];
// Trail chiefs rehearse their captain’s rhythm at camp. ! is a pounce,
// . an ordinary attack. The second rhythm starts at half health. The last
// column adds a wingman to the actual duel. Rematches keep their Atlas roles.
const lessons=[
 ['!.','open','Guard every other round. Strike after a block.'],
 ['.!','crack','Guard to crack the shell, or pierce it with Flare.'],
 ['!..','poison','Bash stops healing. Blocking poisons the nurse.'],
 ['!.','open','Protect the weakest hero. Stop the healer first.',2],

 ['!..','clean','Pounces poison. Guard to cleanse the party.'],
 ['.!','mana','A pounce steals MP. Guard to refill everyone instead.'],
 ['..!','stun','Bash between wards. A blocked pounce stuns the captain.'],
 ['..!/!.!','mana','Every third round hits hard. At half HP, guard against MP theft.'],

 ['..!/!.','open','Pounces speed up at half HP. Block, then strike.'],
 ['!..','poison','Poison wears down its armor. Guard to turn its bite against it.'],
 ['.!','open','Each guard adds damage. Sweep with Arc or Ambush.',0,1],
 ['..!/!.','heal','Stop the healer. At half HP the flame flares up. Block to heal.',2],

 ['..!','crack','Armor thickens until the charge. Pierce it or guard to shatter it.'],
 ['!..','heal','Pounces drain the weakest hero. Block to share the stolen water.'],
 ['!!..','stun','Two charges, then two hits. Block once to stop the second charge.'],
 ['..!/!.!','crack','Pierce the mirror. At half HP, block its double flash to crack it.'],

 ['..!','link','Pounces target the hero with most MP. Guard turns the toll into Link.'],
 ['.!','poison','Two healers. Sweep them together or poison one and Bash the other.',2],
 ['.!!','link','Two pounces target the weakest. Guard to fill Link fast.'],
 ['..!/!!..','stun','Hunts the weakest. Guard to stop the clock, or Bash on even rounds.'],

 ['!.!','mana','Silence the drain with Bash. Block a pounce to refill MP.'],
 ['..!','clean','Chill makes skills cost more. Guard on the high note to thaw everyone.'],
 ['..!/!.','link','Save Link for the angry second half. Blocks refill it faster.'],
 ['..!/!.!','mana','Guard the third beat. At half HP the choir steals MP instead.',10],

 ['.!/!!.','open','Armor while calm. Strike after a block when Stoke gets angry.'],
 ['!..','crack','Stun for +4 damage per hit. Guard to break the armor.'],
 ['..!','open','The swarm shields its leader. Sweep the wings away with Arc.',0,2],
 ['..!/!.!','stun','Pressure peaks every third round. Block to vent it and stop the next attack.'],

 ['.!.','clean','Cold hits raise spell costs. Block to thaw everyone before casting.'],
 ['!..','heal','Guard the weakest hero. A block heals the crew and redirects the next hit.'],
 ['..!!','poison','Sweep the icy escort. A blocked pounce poisons the healer.',10],
 ['!.!/!!..','open','Arc hits both rams. The shepherd targets one hero for three rounds at a time.',0],

 ['.!','clean','Watch the hero with most MP. Guard to clear the poison.'],
 ['!!.','heal','Two hungry bites. Block to heal the crew before the dark closes in.'],
 ['.!/!..','crack','A ward when exposed, armor otherwise. Block or pierce with Flare.'],
 ['..!/!.!','open','Pierce the eclipse. Block the third beat to expose the core. At half HP it hunts the weakest.']
];
const assist=n=>n%4===1?'Block for +4 damage per hit next round':'Block to heal each ally by 3 HP';
const stage=['Start','Path A','Path B','Keeper'];
const valid=n=>Number.isInteger(n)&&n>=0&&n<tales.length;
const zone=n=>Math.floor(n/4),route=n=>2+Math.floor(n/12);
const key=(n,g=0)=>n+':'+g;
const state=()=>S.roads;
const on=p=>valid(p?.road);
const record=(n,g=0)=>state().entries[key(n,g)]??={win:0,far:0};
const won=(n,g=0)=>state()?.entries[key(n,g)]?.win||0;
const count=(z,g=0)=>[0,1,2,3].filter(j=>won(z*4+j,g)).length;
function migrate(){
 if(!S.roads){
  const already=[2,3,4].map(r=>!!(S.a.stats[r].far||S.a.stats[r].win||S.a.list.some(p=>p?.r===r&&!(p.chart>=0))));
  S.roads={entries:{},prior:already,thread:Array(9).fill(0),stars:Array(9).fill(0)};
 }
}
function validate(){
 const d=state(),check=x=>{if(!x)throw Error('Invalid bell roads')};
 check(d.entries&&typeof d.entries==='object'&&Array.isArray(d.prior)&&d.prior.length===3&&d.prior.every(v=>typeof v==='boolean'));
 for(const [k,r] of Object.entries(d.entries)){
  const [n,g]=k.split(':').map(Number);
  check(valid(n)&&k===key(n,g)&&ranks[g]&&Number.isSafeInteger(r.win)&&r.win>=0&&Number.isInteger(r.far)&&r.far>=0&&r.far<=10)
 }
 for(const a of [d.thread,d.stars])check(Array.isArray(a)&&a.length===9&&a.every(v=>Number.isSafeInteger(v)&&v>=0));
 check(d.stars.every(n=>n<=3));
 check(d.mail==null||Number.isInteger(d.mail)&&d.mail>=0&&d.mail<=lands.length);
 for(const p of [...S.a.plans,...S.a.list,...S.a.history])if(p){
  check(p.road==null||p.road===-1||valid(p.road)&&!!ranks[p.grade]);
  check(p.flag==null||Number.isInteger(p.flag)&&p.flag>=-1&&p.flag<9)
 }
}
const access=r=>r>=2&&r<=4&&A.open(r);
function open(n,g=0){
 if(!valid(n)||!access(route(n))||!ranks[g])return false;
 if(g)return !!won(n,g-1);
 const j=n%4;
 return j===0?n%12===0||!!won(n-1):j===3?!!(won(n-1)||won(n-2)):!!won(n-j)
}
// IDs, camp starts and rank marks stay attached to individual roads. Only
// the story path skips the other fork, whichever side the player took.
const branch=n=>valid(n)&&n%4===0&&!!won(n)&&!won(n+1)&&!won(n+2);
const detour=n=>[1,2].includes(n%4)&&!won(n)&&!!won(n%4===1?n+1:n-1);
function aid(p){
 if(!on(p)||p.grade||p.road%4!==3||won(p.road))return;
 const side=[p.road-2,p.road-1].find(detour);
 if(side!=null&&open(side))return {title:'Get help from '+name(side),text:'Clear the other path first. Against '+captain(p)+' · '+assist(side)+'.',verb:'Plan',to:'A:road:'+p.i+':'+side+':0',icon:1}
}
const next=r=>!access(r)||state().prior[r-2]||A.cleared(r)?-1:unfinished(r);
function unfinished(r){
 const start=12*(r-2);
 for(let n=start;n<start+12;n+=4){
  if(!won(n))return n;
  if(branch(n))return n+1;
  if(!won(n+3))return n+3
 }
 return -1
}
function prepare(q){
 if(q.horizon!=null||q.chart>=0||!access(q.route)){q.road=-1;return}
 if(!on(q)||route(q.road)!==q.route||!open(q.road,q.grade)){
  q.road=next(q.route);q.grade=0
 }
}
const land=n=>lands[zone(n)];
const name=n=>tales[n]?.[0];
const role=p=>(tales[p.road][3]+(p.grade||0)*5)%12;
const captain=p=>tales[p.road][1];
function tip(p){
 if(p.foes?.[0]?.hp===0)return 'The captain is down. Finish the escort.';
 return p.grade?Atlas.roles[role(p)][1]:lessons[p.road][2]
}
const tracks=(p,long)=>land(p.road)[long?3:2];
const fork=p=>paths[zone(p.road)];
const veteran=p=>p.units.some(u=>S.heroes.find(h=>h.id===u.id)?.job===land(p.road)[8]);
const emblem=(p,id)=>p?.flag===id?p.stitch||0:0;
const choice=(p,z,long)=>on(p)&&zone(p.road)===z&&p.path===(long?'cliff':'sand');
const bannerValue=z=>state().stars[z]||0;
// A complete set of harder routes benefits every recruit, including successors.
const keepsakes=()=>lands.reduce((c,_,z)=>[c[0]+Number(count(z,1)===4),c[1]+Number(count(z,2)===4)],[0,0]);
function embark(p,q){
 p.flag=bannerValue(q.flag)?q.flag:-1;p.stitch=bannerValue(p.flag);
 [p.endurance,p.keen]=keepsakes();
 if(!on(p))return;
 p.scoutBonus=veteran(p);
 if(p.scoutBonus)p.gains.push(land(p.road)[8]+' guide · +5 maximum HP each')
}
function pack(p){
 const id=p.road,z=zone(id),group=roster[z].split(' '),names=lands[z][1].split('|');
 let order=patterns[id%4][p.w-1];
 if(p.w===8&&p.path==='sand'||p.w===4&&p.grade>0||p.w===2&&p.grade===2)order+=String((id+p.grade)%3);
 const escort=p.w===10&&!p.grade?lessons[id].slice(3):[];
 if(escort.length)order+=escort.length===1?'1':'12';
 else if(p.w===10&&role(p)===11)order+='1';
 return [...order].map((str,j)=>{
  const n=+str,big=p.w===10&&!j,chief=p.w===5&&!p.grade;
  const member=escort[j-1]??(z*3+n+(p.w===5?id:0)+p.grade)%12;
  return {key:big?tales[id][2]:group[n],name:big?captain(p):names[n]+(p.w===5?' chief':''),role:big||chief?role(p):member}
 })
}
function foe(p,f,j,spec,size){
 const n=p.road,z=zone(n),end=p.w===10,keeper=end&&!j,mid=p.w===5,g=p.grade;
 const colors=land(n)[4].split(' ');
 f.name=spec.name;f.role=spec.role;f.hue='#'+colors[keeper?3:(j+p.w)%2];f.shade='#'+colors[2];
 const power=1+n*.083+g*(1.35+z*.1);
 const bulk=keeper?94+n*4:mid?49+n*1.4:12+n*.67;
 // Shorter Trail duels and lighter late crowds keep the focus on the
 // captain's pattern. Leave the old Tempest and Midnight curves intact.
 const last=keeper&&n%4===3;
 const weight=g?(last?1.95:1):last?(z>=7?1.28:1.38)-z*.035:keeper?.99-z*.02:mid?.98-z*.01:.94-z*.014;
 f.hp=f.max=Math.round(bulk*(1+.34*z)*(1+.42*g)*weight*(choice(p,7,false)?.88:1));
 f.dmg=Math.round((keeper?7:mid?6:4.1)+power*3.3+z*1.3+(z>=1&&z<=5?3:0)+g*1.8+(keeper&&n%4===3?6:0));
 if(!g){
  if(n>=2&&z<3)f.dmg+=n%4===3?[11,8,7][z]:4;
  if(n===16||n===26)f.dmg-=2;
  // The clock and the flock signal which hero needs protecting.
  if(keeper&&n===19)f.dmg+=3;
  if(keeper&&n===31)f.dmg+=6;
  if(z>=6&&(!keeper||n===26||n===35))f.dmg-=z===8&&!keeper?8:2
 }
 f.arm=(p.hazards?.includes('armor')?3:0)+(f.role===1?3+Math.floor(z/2)+g:0);
 if(!g&&(keeper||mid)){
  f.lesson=true;
  f.shell=f.arm;
  // One fork protects, the other hits back. Capture on spawn so replay
  // and saved battles don't change if the other crew clears a road.
  if(keeper&&n%4===3){
   f.counter=!!won(n-2);
   f.mend=!!won(n-1)
  }
 }
 if(f.role===9)f.steady=1;
 if(f.role===0)f.clock=1;
 if(choice(p,2,false))f.venom=2;
 if(choice(p,4,false)&&j===size-1)f.surprise=true
}
function rehearse(p,f,team){
 const n=p.road,[beat]=lessons[n],half=f.hp<=f.max/2,round=p.round;
 const [start,late]=beat.split('/'),cycle=half&&late?late:start;
 if(half&&!f.change)f.change=round;
 f.role=role(p);
 f.arm=f.shell;
 const open=f.blocked===round-1;
 if([7,23].includes(n)&&half)f.role=3;
 // Chanters keep the downbeat of their original three-round rhythm.
 const first=half&&late&&f.role!==7?f.change:1;
 f.heavy=cycle[(round-first)%cycle.length]==='!';
 if(n===13||n===19||n===35&&half)f.target=team.reduce((a,b)=>b.hp/b.max<a.hp/a.max?b:a).id;
 if(n===31)f.target=team[Math.floor((round-1)/3)%team.length].id;
 if(n===16&&f.heavy||n===32)f.target=team.reduce((a,b)=>b.mp>a.mp?b:a).id;
 if(n===29&&open)f.target=team.reduce((a,b)=>b.hp/b.max>a.hp/a.max?b:a).id;
 if(n===6)f.steady=+f.heavy;
 if(n===19)f.steady=round%2;
 if(n===9&&!f.venom)f.arm+=5;
 if(n===12)f.arm+=2*((round-1)%3);
 if(n===15||n===35||n===24&&!half)f.arm+=5;
 if(n===26&&p.foes.slice(1).some(x=>x.hp))f.arm+=8;
 if(n===34){f.steady=+open;if(!open)f.arm+=8}
 if(open&&(lessons[n][1]==='crack'||n===35))f.arm=0;
 if(open&&lessons[n][1]==='stun')f.stun=true
}
function intent(p,f,team){
 Atlas.intent(p,f,team);
 if(f.lesson)rehearse(p,f,team);
 if(f.surprise&&p.round===1)f.stun=true;
 if(choice(p,7,true)&&p.round===1&&f.heavy)team.find(u=>u.id===f.target).covered=team[0].id+1
}
function react(p,f,_target,blocked){
 if(!f.lesson||!blocked)return;
 const kind=lessons[p.road][1];
 f.blocked=p.round;
 if(kind==='poison')f.venom=3;
 if(kind==='link')p.link=Math.min(100,p.link+24);
 for(const hero of p.units)if(hero.hp){
  if(kind==='clean'){hero.poison=0;hero.chill=false}
  if(kind==='mana')hero.mp=Math.min(hero.mana,hero.mp+3);
  const hp=(f.mend?3:0)+(kind==='heal'?4:0);
  if(hp)hero.hp=Math.min(hero.max,hero.hp+hp)
 }
}
function opening(p,f){
 if(!f.lesson)return 0;
 const blocked=f.blocked===p.round-1;
 const vulnerable=blocked&&['open','crack'].includes(lessons[p.road][1])||p.road===25&&f.stun;
 return (blocked&&f.counter?4:0)+(vulnerable?4:0)
}
const responses={open:'Expose foe',crack:'Break armor',stun:'Stun foe',link:'+24 Link',poison:'Poison foe',mana:'+3 MP',clean:'Cleanse crew',heal:'Heal crew'};
function signal(p){
 const f=p.foes[0];
 if(!f?.lesson||!f.hp)return '';
 const n=p.road,kind=lessons[n][1],extra=opening(p,f);
 const guards=p.foes.slice(1).filter(v=>v.hp);
 const sign=extra?'Opening · +'+extra+' per hit':f.stun?'Stunned · strike now':
  guards.some(v=>v.role===2)?'Healer alive · Bash or sweep':
  guards.length&&f.role===11?'Guards · +'+Atlas.extra(p,f)+' damage':
  n===31?'Pursuit '+(1+(p.round-1)%3)+'/3 · '+(f.heavy?'Guard':'Heal or Bash'):
  f.heavy?'Block · '+responses[kind]:
  f.arm?'Armor '+f.arm+' · pierce or wait':
  f.role===2?f.venom?'Healing stopped':'Bash to stop healing':
  f.role===6&&f.hp<=f.max/2?'Enraged · +25% damage':
  f.steady?'Stun ward':'Next block · '+responses[kind];
 return '<div class="a-pack">'+sign+'</div>'
}
function round(p){
 if(!on(p))return;
 if(p.round===1){
  if(choice(p,5,false)&&p.w===10)p.link=100;
  if(choice(p,1,true))p.link=Math.min(100,p.link+20);
  for(const u of p.units)if(u.hp){
   if(choice(p,1,false))u.mp=Math.min(u.mana,u.mp+2);
   if(choice(p,6,true))u.hp=Math.min(u.max,u.hp+5)
  }
 }
 if(choice(p,5,true))for(const u of p.units)u.mp=Math.min(u.mana,u.mp+2);
 if(choice(p,2,true))for(const u of p.units)u.poison=0
}
function bonus(p,f){
 return opening(p,f)+(p.keen||0)+(choice(p,0,false)&&p.round===1?3:0)+(choice(p,6,false)&&p.foes.filter(x=>x.hp).length===1?4:0)+
 (choice(p,8,false)&&p.w===10?5:0)+emblem(p,6)*(f.arm?3:0)+emblem(p,7)*(p.round===1?3:0)+emblem(p,8)*(p.w===10?2:0)
}
// Each fork offers two local favors. They can be earned on any full trip.
// The chapter's 12 first-clear threads plus both favors buy the second rank.
const favors=[
 ['Seal the barrels','Block 3 heavy hits.',p=>p.blocks>=3],
 ['Gentle landing','Finish with the whole crew standing.',p=>p.units.every(u=>u.hp)],
 ['Dye the silk','Use 3 different spells or skills that cost MP.',p=>(p.casts||[]).length>=3],
 ['Race the tide','Take the reed raft and use at most one potion.',p=>p.path==='sand'&&p.pots<=1],
 ['Protect the light','Reach the keeper without anyone falling.',p=>!p.casualties?.some(v=>v.w<10)],
 ['Glass wings','Use a Link attack.',p=>p.usedLink],
 ['Share the water','Leave all potions for the workers.',p=>!p.pots],
 ['Shield wall','Block at least half of all heavy hits.',p=>p.blocks>0&&p.blocks>=p.pounces],
 ['Mend the lining','Take the shop roofs with a Cook in the party.',p=>p.path==='cliff'&&veteran(p)],
 ['Beat the clock','Take the coin slide and beat the keeper in 5 rounds.',p=>p.path==='sand'&&p.round<=5],
 ['Warm the pipes','Use Flare or Arc.',p=>p.casts?.some(k=>k===2||k===7)],
 ['Duet','Use a Link attack against Bellows.',p=>p.bossLink],
 ['Hold the line','Block 8 heavy hits.',p=>p.blocks>=8],
 ['Survey the flue','Take the survey line and bring a Mage.',p=>p.path==='cliff'&&veteran(p)],
 ['Return the names','Win without a single knockout.',p=>!p.fallen],
 ['Break the wind','Take the windbreak and block 6 heavy hits.',p=>p.path==='cliff'&&p.blocks>=6],
 ['Star reading','Use 4 different spells or skills that cost MP.',p=>(p.casts||[]).length>=4],
 ['The last flash','Win with a Link attack as the final blow.',p=>p.linkFinish]
];
const favor=n=>[1,2].includes(n%4)?favors[zone(n)*2+n%4-1]:null;
function request(n){
 const f=favor(n);
 return f?'<p class="r-errand"><b>'+f[0]+'</b> · '+f[1]+'<br>'+note('Optional · +1 thread from wave 1')+'</p>':''
}
function reward(p){
 // Three story roads now carry the old chapter's four roads of supplies.
 const n=p.road,g=p.grade,boost=(p.w===10?2:p.w===5?1.5:1)*(g?1+.48*g:4/3)*(1+.15*(p.hazards?.length||0));
 return {gold:(7+n*1.18)*boost,xp:(6+n*.54+n*n*.061)*boost}
}
function win(p){
 const n=p.road,g=p.grade,z=zone(n),s=state(),first=won(n,g)===1;
 const f=favor(n);
 p.favor=!!(f&&!p.skipped&&f[2](p));
 const gain=(p.skipped?1:2)+g+(first?1:0)+(p.favor?1:0);
 p.threadGain=gain;s.thread[z]+=gain;p.loot.push('+'+gain+' thread · '+lands[z][0]);
 if(first){
  if(g&&count(z,g)===4)p.loot.push(lands[z][0]+' complete · '+(g===1?'+4 max HP':'+1 attack')+' for all heroes forever.');
  p.pagePrize=g?['','Tempest mark','Midnight mark'][g]+' · '+name(n):n%4===3?lands[z][7]:'Road cleared · '+name(n);
  if(n%4===3&&!g){
   const firstBanner=!s.stars.some(Boolean);
   s.stars[z]=1;
   p.loom=z;
   p.loot.push('New banner · '+lands[z][5]);
   const blueprint=[3,7,15,19,27,31].indexOf(n);
   if(blueprint>=0)p.loot.push('Smithy plan · '+A.weapons[15+blueprint][0]);
   if(firstBanner)for(const plan of S.a.plans)if(plan.flag==null)plan.flag=z;
   report(lands[z][5]+' banner',suits[z]+' · '+(firstBanner?'Check each crew’s banner before leaving.':'Choose it before setting out.'),'A:roads:'+z,true)
  }
 }
 if(typeof P!=='undefined')P.gain('explore',p.skipped?6:12);
 G.rep(first?3:1);
 if(choice(p,0,true))p.loot.push('Orchard wall · the crew shared a basket of apples.')
}
// The post follows the keepers in order. Veterans can send from the guild
// without repeating fights. The chapter id also guards against double taps.
const letters=[
 ['Five tiny pawprints','Miller, have you seen a boy with a red scarf?', 'The mice sent back a scrap of flour sack. Three little crosses in red wool. “Try the woman who sews rivers.”'],
 ['Needle and thread','Did you mend a scarf for my brother?', '“Nine times,” writes the weaver. “I charged him a song each time. He went on to look for a light that never goes out.”'],
 ['The last pear','Lamplighter, which way did he go?', 'Seven brings a glass pear wrapped in a page of sums. Nell knows those crooked fours. A salt merchant signed the bottom.'],
 ['A sailor’s debt','How much does my brother owe you?', '“One left boot. He lent me his right when we broke through the crust. He took the other off to empty it at the arcade.”'],
 ['A minute hand','Has a barefoot boy been through?', 'A clockmaker replies, “He spent the same hour here thirty times. By the end he could play every song I know.”'],
 ['The rest of the tune','Do you know who taught him that marching song?', 'A note in Nell’s own handwriting comes back. She sent it years ago. On the back, in red pencil, “You did, Nell. I’m working the lifts.”'],
 ['Above the snow line','Can I get you a ticket home?', '“I’ve got one. The wind took the cable. I can see your lighthouse from here. Will you light it twice for me?”'],
 ['A new string','We lit it twice. Did you see us?', '“Yes.” The word is sewn into a kite. Its tail is a long piece of red wool, pulled tight all the way to the observatory.'],
 ['A place at the table','We saved you a seat. What shall I make?', 'Seven comes back on a familiar shoulder. “I was hoping for soup,” says Nell’s brother. Nell hugs him so hard that Seven slides into the breadbasket.']
];
const nextPost=()=>state().mail||0;
const stamp=()=>S.lunch>0?{k:'lunch',n:1,label:'1 lunch'}:{k:'fish',n:S.smokeLocation==='inn'?2:3,label:(S.smokeLocation==='inn'?2:3)+' fish'};
function deliver(z){
 if(!Number.isInteger(z)||!letters[z]||z!==nextPost()||!S.t?.starts||!won(z*4+3))return;
 const {k,n}=stamp();
 if(S[k]<n)return;
 S[k]-=n;state().mail=z+1;state().thread[z]+=2;
 report('Seven · '+letters[z][0],letters[z][2],'G:tales');
 sound('win');toast('+2 thread · '+lands[z][0])
}
function post(z,archive=false){
 if(!letters[z]||!won(z*4+3))return '';
 const sent=z<nextPost(),[title,question,reply]=letters[z];
 if(sent)return '<div class="home-letter"><b>'+lands[z][0]+' · '+title+'</b><p>'+reply+'</p>'+note('Seven delivered · +2 thread')+'</div>';
 if(z>nextPost())return archive?'':b('go:G:tales','Seven · Continue Nell’s letters',11,'wide mini');
 if(!S.t?.starts)return '<div class="home-letter"><b>Mail for Nell · '+lands[z][0]+'</b><p>Finish a race with Seven to deliver letters. Each reply earns two local threads.</p>'+b('go:T:race','Meet the mail snail',4,'wide')+'</div>';
 const {k,n,label}=stamp();
 return '<div class="home-letter"><b>Seven’s post · '+(z+1)+' of 9</b><p>Nell writes, “'+question+'”</p>'+
  (S[k]>=n?b('A:mail:'+z,'Send · '+label+' for 2 thread',11,'wide good'):
    b('go:W:pier','Fish for postage · '+label,9,'wide'))+'</div>'
}
function mailbag(){
 const z=nextPost();
 if(!z&&!won(3))return '';
 const trail=letters.slice(0,Math.max(0,z-1)).map((_,j)=>post(j,true)).join('');
 return '<h3>Seven’s post · '+z+' / 9</h3>'+(z?post(z-1,true):'')+
  (z===letters.length?'':post(z,true)||note('Defeat '+tales[z*4+3][1]+' in '+lands[z][0]+' to send the next letter.'))+
  (trail?'<details class="trial"><summary>Earlier replies</summary>'+trail+'</details>':'')
}
// Region art doubles as the back layer of each battlefield.
function draw(el){
 if(Paper.scene(el,'land',+el.dataset.land))return;
 const z=Number(el.dataset.land),[sky,haze,ink,glow]=lands[z][4].split(' ').map(k=>'#'+k);
 const ctx=el.getContext('2d'),moon='#fff4c0',rock='#242339';
 const box=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.floor(x),Math.floor(y),w,h)};
 const dot=(x,y,r,c)=>{for(let i=-r;i<=r;i++){const a=Math.floor(Math.sqrt(r*r-i*i));box(x-a,y+i,a*2+1,1,c)}};
 const peak=(x,y,r,h,c)=>{for(let i=1;i<=h;i++){const a=Math.ceil(r*i/h);box(x-a,y+i,2*a,1,c)}};
 const line=(x,y,u,v,c)=>{const d=Math.hypot(u-x,v-y);for(let i=0;i<=d;i+=.6)box(x+(u-x)*i/d,y+(v-y)*i/d,1,1,c)};
 for(let y=0;y<90;y+=3){
  box(0,y,180,3,sky);ctx.globalAlpha=y/92;box(0,y,180,3,haze);ctx.globalAlpha=1
 }
 for(let i=1;i<33;i++)box(i*107%179,i*i*23%45,1+i%2,1,moon);
 dot(126,26,z===8?17:10,moon);
 if(z===8){dot(122,23,15,ink);line(19,26,45,10,glow);line(45,10,75,21,glow);dot(45,10,2,moon)}
 ctx.globalAlpha=.47;
 for(let i=0;i<12;i++)peak(i*19,33+(i*17)%23,28,39,ink);
 ctx.globalAlpha=1;
 box(0,71,180,40,ink);
 for(let i=0;i<44;i++)box(i*17%180,72+(i*41)%19,i%9+1,1,i%3?sky:glow);
 for(let j=0;j<3;j++){
  const x=22+j*66,y=34+(j===1?-7:4);
  if(z<3){
   box(x-3,y,6,49,rock);
   for(let a=0;a<6;a++)dot(x-12+(a*23%25),y+5-(a*11%16),12,a%2?ink:rock);
   for(let k=0;k<13;k++)dot(x-18+k*15%35,y-12+k*17%24,1+(k%2),k%3?glow:moon);
   if(z===1){line(x-6,y,x+15,y+37,haze);line(x+16,y-2,x-16,y+37,haze)}
   if(z===2){box(x+9,y,1,23,rock);dot(x+9,y+25,4,glow);box(x+8,y+23,3,5,moon)}
  }else if(z<6){
   box(x-18,y,36,45,ink);peak(x,y-13,21,14,z===5?rock:glow);
   box(x-19,y,38,3,moon);dot(x,y+20,10,sky);box(x-10,y+20,21,29,sky);
   for(let a=-1;a<=1;a+=2){box(x+a*14,y+4,2,37,haze);box(x+a*12,y+5,2,2,moon)}
   if(z===4)dot(x,y+8,3,moon);
   if(z===5)for(let a=-2;a<=2;a++)box(x+3*a,y+29-Math.abs(a)*4,2,18,glow)
  }else if(z===6){
   box(x-15,y+13,36,32,rock);box(x-9,y-12,9,28,ink);box(x-11,y-12,13,3,rock);
   for(let k=0;k<5;k++)box(x-13+k*7,y+20,3,11,glow);
   for(let a=0;a<5;a++)dot(x+a*4-4,y-16-a*4,3,a%2?ink:haze);
   line(x-60,y-2,x+55,y-7,rock)
  }else if(z===7){
   peak(x,y-10,42,59,ink);peak(x,y-10,14,19,moon);
   line(x-5,y+45,x+21,y-14,ink);
   peak(x+21,y-20,6,6,glow);peak(x+21,y-14,5,5,moon)
  }else{
   dot(x,y+23,17,ink);box(x-17,y+23,35,31,rock);
   for(let k=0;k<4;k++)box(x-13+k*8,y+27,3,9,glow);
   for(let k=0;k<7;k++)line(x-2,y+12+k,x+19,y-3+k,k<2?glow:ink)
  }
 }
 box(0,89,180,41,rock);box(0,89,180,3,glow);
 for(let i=0;i<90;i++)box((i*37)%179,94+((i*i*7)%35),i%8+2,2,ink);
 for(let x=0;x<180;x+=4){const h=x%9;box(x,89-h,3,h,rock);box(x,88-h,2,1,glow)}
}
const art=z=>'<canvas class="r-sky" data-land="'+z+'" width="180" height="130" aria-hidden="true"></canvas>';
const btn=(act,label,cls='',why)=>b('A:'+act,label,-1,cls,why);
const nav=(z,label,cls='')=>b('go:A:roads:'+z,label,1,cls);
const card=s=>'<div class="card">'+s+'</div>';
const note=s=>'<small class="muted">'+s+'</small>';
const marks=(z,g)=>[0,1,2,3].map(j=>won(z*4+j,g)?'◆':'◇').join(' ');
const fee=z=>state().stars[z]===1?14:32;
function weave(z){
 const s=state();
 if(!s.stars[z]||s.stars[z]>=3||s.thread[z]<fee(z))return;
 s.thread[z]-=fee(z);s.stars[z]++;sound('win');toast(lands[z][5]+' · Rank '+s.stars[z])
}
function book(z){
 const r=2+Math.floor(z/3);
 if(!lands[z]||!access(r))return panel('Bell roads',b('go:map','Return to the Sound',1,'wide'));
 const x=lands[z],focus=unfinished(r),banners=state().stars[z],n=count(z),start=z*4;
 const cleared=won(start+3),story=cleared?x[7]:x[6],party=A.availableParty();
 const chapters=lands.map(([label],j)=>Math.floor(j/3)!==Math.floor(z/3)?'':nav(j,label+'<br>'+count(j)+' / 4',j===z?'on':'')).join('');
 const here=focus>=start&&focus<start+4;
 const plan=id=>btn('road:'+(party??0)+':'+id+':0','<span>'+name(id)+'<br><small>'+(id%4===1?'Block → +4 damage':'Block → heal 3 each')+'</small></span>','grow good',party==null&&'Wait for a crew to return.');
 const nextStep=branch(start)?'<div class="row">'+plan(start+1)+plan(start+2)+'</div>':
   here?btn('road:'+(party??0)+':'+focus+':0','Plan · '+name(focus),'wide primary',party==null&&'Wait for a crew to return.'):
   focus>=0?nav(zone(focus),'Continue to '+land(focus)[0],'wide primary'):b('go:A:route:'+r,'Visit '+A.routes[r],1,'wide primary');
 return panel(A.routes[r]+' · Roads',
  '<div class="r-tabs">'+chapters+'</div><div class="r-band">'+art(z)+'<div><small>CHAPTER '+(z+1)+' · '+marks(z,0)+'</small><strong>'+x[0]+'</strong></div></div>'+
  (typeof Saga==='undefined'?'':Saga.areaLink(z))+card(story+'<p>'+note((cleared?'Keeper beaten. ': 'Win either middle road. Your choice helps when you block a keeper’s pounce. ')+x[8]+' in party · +5 HP each.')+'</p>')+
  (z<nextPost()?'<details class="trial"><summary>Seven · Read the reply</summary>'+post(z)+'</details>':post(z))+[0,1,2,3].map(j=>{
   const id=start+j,yes=open(id),done=won(id),t=tales[id];
   const label=stage[j]+' · ';
   if(!yes)return card(note(label+t[0]+' — '+(j===3?'Win path A or B.':'Clear '+name(j===0?id-1:start)+'.')));
   return '<div class="card r-stop"><b class="gold">'+(done?'◆ ':detour(id)?'Optional · ':label)+t[0]+'</b><p>'+t[4]+'</p>'+
    note(t[1]+' · '+tip({road:id}))+(favor(id)?'<p>Trail keeper · '+assist(id)+'</p>':'')+request(id)+
    '<div class="row">'+ranks.map((rank,g)=>!open(id,g)?'':btn('road:'+(party??0)+':'+id+':'+g,(won(id,g)?'✓ ':'')+rank,'grow mini',party==null&&'Both crews are busy.')).join('')+'</div></div>'
  }).join('')+
  card('<b>Full chapter rewards</b><p>Tempest · '+marks(z,1)+' · +4 max HP</p><p>Midnight · '+marks(z,2)+' · +1 attack</p>'+note('Clear all four roads at a rank for a permanent bonus to every party. A win unlocks the next rank of that road.'))+
  card('<b>'+x[5]+' banner'+(banners?' · Rank '+banners:'')+'</b><p>'+suits[z]+' per rank. Choose one banner per party.</p>'+
   (banners===3?'<b class="gold">Fully woven</b>':!banners?note('Defeat '+tales[start+3][1]+' to earn this banner.'):btn('weave:'+z,'Weave · '+state().thread[z]+' / '+fee(z)+' thread','wide good',state().thread[z]<fee(z)&&'Win roads in '+x[0]+' to collect more thread.'))+
   '<p>'+note('Every win earns local thread. Full trips give 2, or 1 from camp. Tempest adds 1 and Midnight adds 2. First wins earn 1 more.')+'</p>')+
   b('go:A:route:'+r,'All roads to '+A.routes[r],1,'wide'),1,nextStep)
}
function links(r){
 const focus=next(r);
 return '<h3>Bell roads</h3>'+lands.map(([title],z)=>{
  if(route(z*4)!==r)return '';
  const lock=!open(z*4),mark=focus>=0&&zone(focus)===z?'Up next · ':'';
  return b('go:A:roads:'+z,'<span class="grow">'+mark+title+'<br>'+note(lock?'Clear '+lands[z-1][0]:marks(z,0)+' · '+(won(z*4+3)&&count(z)<4?'Optional road left':count(z)+'/4'))+'</span>',1,'wide'+(mark?' good':''))
 }).join('')+note(focus<0?'Bell route open. Return for harder ranks and banner thread.':'Finish the three chapters to reach '+A.routes[r]+'.')
}
function briefing(q){
 const id=q.road,x=land(id);
 return '<div class="r-brief">'+note(x[0]+' · '+ranks[q.grade]+' · '+(detour(id)?'Optional road':stage[id%4]))+
  '<p><b>'+captain(q)+'</b> · '+tip(q)+'</p>'+note(x[8]+' in party gives everyone +5 HP. '+(q.grade?'Extra enemy strength and thread.':tales[id][4]))+
  (!q.grade&&favor(id)&&!won(id)?'<p class="gold">At the keeper · '+assist(id)+'</p>':'')+
  (!q.grade&&id%4===3?[id-2,id-1].map(i=>won(i)?'<p class="gold">'+assist(i)+'</p>':'').join(''):'')+(!q.checkpoint?request(id):'')+'</div>'
}
function banner(q){
 const z=q.flag,rank=bannerValue(z);
 const progress=!rank?'<p class="gold">No banner packed. Choose one above for a free bonus.</p>':rank===3?note('Fully woven'):
   btn('weave:'+z,'Weave · '+state().thread[z]+' / '+fee(z)+' thread','grow mini good',state().thread[z]<fee(z)&&'Win roads in '+lands[z][0]+' for more thread.');
 const options=lands.map((x,z)=>bannerValue(z)?'<option value="'+z+'" '+(z===q.flag?'selected':'')+'>'+x[5]+' · '+bannerValue(z)+'</option>':'').join('');
 return !options?'':card('<div class="row"><b class="grow">Banner'+(rank?'<br>'+note(suits[z]+' × '+rank):'')+'</b><select aria-label="Party banner" data-a="flag"><option value="-1">None</option>'+options+'</select></div>'+
  (rank?'<div class="row r-loom">'+progress+nav(z,'Find thread','mini')+'</div>':progress))
}
function camp(p,fast){
 const z=zone(p.road);
 if(!p.grade&&branch(p.road))return '<div class="forks"><p>Win either to face the keeper.</p><div class="grid">'+[p.road+1,p.road+2].map(id=>
  btn((fast?'onward:':'road:')+p.i+':'+id+(fast?'':':0'),'<span><b>'+(fast?'Depart · ':'Plan · ')+name(id)+'</b><small>'+assist(id)+'</small></span>','')).join('')+'</div></div>';
 const other=!p.grade&&[z*4+1,z*4+2].find(detour);
 const banner=p.loom!=null?'<p class="gold">'+lands[z][5]+' banner · '+suits[z]+'</p>':'';
 const award=p.threadGain?'<small class="thread-note">+'+p.threadGain+' thread · Weave at the chapter map</small>':'';
 return (p.pagePrize?'<p class="gold">'+p.pagePrize+'</p>':'')+banner+award+(p.road%4===3&&!p.grade?post(z):'')+(other?btn('road:'+p.i+':'+other+':0','Optional · '+name(other)+' · 3 thread + favor','wide mini'):'')
}
function result(p,archived,fast){
 const z=zone(p.road),f=favor(p.road);
 const choices=!archived&&!p.grade&&branch(p.road);
 const fork=choices?'<h3>Which road?</h3>'+note('Win either to face the keeper. Return for the other whenever you like.')+[1,2].map(j=>{
  const id=p.road+j;
  return btn('road:'+p.i+':'+id+':0','<span><b>'+name(id)+'</b><br>'+note(tip({road:id}))+'<br>Keeper · '+assist(id)+'</span>','wide')+
   (fast?btn('onward:'+p.i+':'+id,'Depart · '+name(id),'wide good'):'')
 }).join(''):'';
 const other=!archived&&!p.grade&&[z*4+1,z*4+2].find(detour);
 const side=other?btn('road:'+p.i+':'+other+':0','Optional · '+name(other)+' · 3 thread + favor','wide mini'):'';
 const help=!p.grade&&f&&p.pagePrize?'<p class="gold">At the keeper · '+assist(p.road)+'</p>':'';
 const bonus=!f||p.skipped?'':'<p class="r-errand">'+f[0]+(p.favor?' · Earned 1 extra thread':' · Missed bonus. '+f[1])+'</p>';
 return '<div class="card r-win">'+(p.pagePrize?'<p>'+p.pagePrize+'</p>':'')+
  (p.loom!=null?'<h3 class="gold">'+lands[z][5]+' banner · '+suits[z]+'</h3>':'')+
  help+bonus+fork+side+nav(z,land(p.road)[0]+' · '+marks(z,p.grade)+' · '+state().thread[z]+' thread','wide mini')+(fast?'<p>'+note('Depart uses the same crew and orders.')+'</p>'+btn('road:'+p.i+':'+p.road+':'+p.grade,'Replay '+name(p.road),'wide mini'):'')+'</div>'
}
return {mailbag,deliver,camp,on,migrate,validate,route,record,won,open,next,branch,aid,unfinished,prepare,pack,foe,intent,react,signal,round,bonus,choice,emblem,embark,reward,win,links,book,tracks,fork,tip,captain,name,zone,land,briefing,banner,result,weave,draw,art}
})();
