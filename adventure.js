// Port Minnow • Co-operative battles. A single turn resolver serves manual,
// guided and unattended expeditions. The saved party is also its own snapshot.
const A = (()=>{
const arts={
 bell:['   ###   ','  #ywy#  ',' #ypwpp# ',' #ypwpp# ',' #yppph# ','#yppppph#','#########','   #h#   ','    #    '],
 slime:[
  '       ###  ',
  '      #ywy# ',
  '     #wyoy# ',
  '    ##oyy#  ',
  '   #pwwpp## ',
  '  #pwwppppp#',
  ' #pppppppppp#',
  '#php##ppp##ph#',
  '#php##ppp##ph#',
  '#hpssp###pssh#',
  ' #hhppprpphh# ',
  '  ##hhhhhh##  ',
  '    ######    '],
 crab:[
  '  #        #  ',
  ' #p#  ##  #p# ',
  '#wp# #pw# #pp#',
  '#pp##pwhp##pp#',
  ' #hh#pwhp#hh# ',
  '  #pp###ppp#  ',
  ' #pppppppppp# ',
  '#hp#wwppww#ph#',
  '#hph##pp##hph#',
  ' #hpoyyyyo ph#',
  '  ##pooopp##  ',
  ' #ph######hp# ',
  ' ## #p#  #p###'],
 wing:[
  '  ##        ##  ',
  ' #ph#      #ph# ',
  '#php# #### #php#',
  '#whhp#pppp#phhw#',
  '#wp#ppwwpppp#pw#',
  '#p##h#yypp#h##p#',
  ' # #hh###phh# # ',
  '   #hhwwwwhh#   ',
  '    ##hhhh##    ',
  '      ####      '],
 ram:[
  '   ##     ##  ',
  ' ##pp## ##pp##',
  '#pphhpp#pwhhpp#',
  '#ph##hwww##hhp#',
  '#php#wwwww#php#',
  ' ##wwwwwwwww## ',
  '  #wooooooow#  ',
  ' #ww##ooo##ww# ',
  ' #whoo###oohw# ',
  '  #whoyyyo hw# ',
  '   ##hhhhh##   ',
  '   #p#   #p#   ',
  '   ###   ###   '],
 sky:[
  '                          ##',
  '              ##         #y#',
  '              #y#      ##yp#',
  '              #yp#   ##yppp#',
  '      #    ## #hpp###ypp#ppp#',
  '      ##  #y#  #hppyppp#hppp#',
  '  #   #y##y#   #hppppp#hhhpp#',
  '  #y###ypp#   ##h#ppp#hhh#ppp#',
  '   #pppppy####hpp#pp#hhh# #pp#',
  '   #ypppyyppp#h#ppp#hh##   #p#',
  '  #p#pppphpphp##pp#hh#      ##',
  ' ##pp#w#ppphhpp#p#h##',
  '#pyyyp##phhhppppp##',
  '#p#pppph#yhhpppppp#    ##',
  '#hhhh###y#yhppphppp#  #y#',
  ' ##w#  #yoyhppphhppp##pp#',
  ' #r#  #yyohhhpph#ppp#hph#',
  '  ##w##yyohhp#hhhpppphp#',
  '  #pph#yyo#ppp#hhpppph#  ##',
  '   ### #yo#phpph#hppph###yp#',
  '    ## #oo##hpphh#hhhhpppp#',
  '   #yp#phh#  #hhh# #######',
  '  #wwppph#  #yppph#',
  '  #######  #wwppph#',
  '           ########'
 ],
 dragon:[
  '    #        #  ',
  '  ##p##    ##p# ',
  ' #ppyy#####yp#  ',
  ' #hpyppppppp#   ',
  ' #hhp##wpppwp#  ',
  '  ###oy#ww##ph# ',
  '   #hpyy##yyph# ',
  '  #ppppppppph## ',
  ' #pp#pp#pphppp# ',
  ' #hhhhhhhhpp#p# ',
  '  #ww#ww##hhpp# ',
  ' ##pprrr##yhph# ',
  '#hh######yohph# ',
  ' #####ppyoohh#  ',
  '    #phh#hhph#  ',
  '    ####  ###   '],
 hero:[
  '      ##  #',
  '   #####p#p##',
  '    #pppypyp##',
  '   #pypyypppp#',
  '  #hpppp#pphp#',
  '   #hp#sps#s#',
  '    #hsso#ss#    #',
  ' ##  #oss#ss#   #w#',
  '#pr##pr#ooo#   #wb#',
  ' #rrr##rrr#   #wb#',
  '  ###yy#pb####wb#',
  '   #yoby#bpso#y#',
  '   #yboy#hh##p#',
  '    #yy#bbb###',
  '    #hh##bh#',
  '   #ph# #hp#',
  '   #### ####']
};
Object.assign(arts,{
 snake:['     ####   ','    #pppp#  ','   #pwpwp#  ','   #p#p#h#  ','    #pph#   ','##   #rh#   ','#p#  #ph#   ','#ph##pphh#  ',' #pppphhph# ','  ######hh# ','       ###  '],
 ray:['       ##       ','#     #pp#     #','#p#  #pppp#  #p#','#ph##ppyyp##hhp#',' #pppppppppppp# ','  #hpp#pp#pph#  ','   ##ppwwpp##   ','     #hhhh#     ','      #pp#      ','       #h#      ','        ##      '],
 beetle:[' #        # ','  #  ##  #  ','   ######   ','  #w#pp#w#  ','  #hh##hh#  ',' #pph##hpp# ','##ppy##ypp##',' #ppp##ppp# ','##hhp##phh##','  ########  ',' ##      ## '],
 giant:['   ######   ','  #pppppp#  ','  #h#yy#h#  ','  #hhhhhh#  ','###ppwwpp###','#pphyyyyhpp#','#pphpyyphpp#','#hhhpppphhh#',' ##h####h## ',' #pp#  #pp# ',' ####  #### '],
 shade:['    ##   ','   #pp#  ','  #pppp# ',' #pppppp#','#p#wwww#p#','#p##yy##p#','#hh####hh#','#hppyypph#',' #hpppph# ',' #hh##ph# ','#h##  ### ','##        ']
});
Object.assign(arts,{
 hare:[' ##     ## ','#wp#   #pw#','#yp#   #py#','#pp#####pp#',' #ppppppp# ','#p#wpppw#p#','#ph#pyp#hp#',' #hppwpph# ',' #phhhphp# ',' ##yy#yy## '],
 owl:['##       ##','#p#######p#','#pypppppyp#','#wwwwpwwww#','#w#wwyww#w#','#hwwyyywwh#',' #pphhppp# ',' #hypppyh# ','  #hhhhh#  ','  ##   ##  '],
 moth:['#    # #    #','##   # #   ##','#p## ### ##p#','#ywp#pwp#pwy#','#ppph#y#hppp#',' #hhp#p#phh# ','  #pp#y#pp#  ',' #pyh#p#hyp# ',' #hh# # #hh# ','  ##     ##  '],
 helm:['   ###y#   ','  #ppyp#   ',' #wwpppp#  ','#pppppppp# ','#hhyyyyhh# ','#h##ww##h# ','#p#y##y#p# ',' #h####h#  ','##ppyypp## ','#h######h# '],
 spider:[' # ##   ## # ','# # ##### # #','#  #pwwp#  # ',' ##pwppwp##  ','#ppphyyhppp# ','###hhpphh### ','  #ywyywy#   ','##h######h## ','# #      # # ','# #      # # '],
 sun:['     #     ',' #  #y#  # ',' #y#####y# ','  #pwwwp#  ',' ##wy#yw## ','#yy#yyy#yy#',' ##pyhyp## ','  #hppph#  ',' #y#####y# ',' #  #y#  # ','     #     ']
});
const artCache={};
// Pass animals share ordinary combat roles, so orders, saved fights and
// practice replays use the same rules as the creatures on the beach.
Object.assign(arts,{
 pika:[
  '   ##    ##    ',
  '  #pp#  #pp#   ',
  '  #psp##psp#   ',
  '   #ppppph#    ',
  '  #pppppppp##  ',
  ' #pw#pp#wpwpp# ',
  ' #swwoowwppph# ',
  '#swwwwwwphpph##',
  ' ##hwywwphhh#w#',
  '  #hwwwwhhh### ',
  '  #oo###ooo#   ',
  '   ##   ###    '],
 snowOwl:[
  '       #     #       ',
  ' #    #p#####p#    # ',
  ' #b#  #ppppppp#  #b# ',
  ' #pb##hpwwpwwph##bp# ',
  ' #bpp#pwywywywp#ppb# ',
  '  #bp#pw#wo#wwp#pb#  ',
  '  #hbphwwyoywwhpb#   ',
  '   #bhhhwwwwwhhh#    ',
  '    ##phwswswhp#     ',
  '      #hwwwwwh#      ',
  '      #ohhhho#       ',
  '       ##pp##        ',
  '         ##          '],
 hog:[
  '      ##  #####     ',
  '     #pp##hhppp##   ',
  '     #hhphpphhppp#  ',
  '  ###hpppppypphphh# ',
  ' #hphpphppphppppph# ',
  ' ##ph#phhhphpphphh##',
  ' #ssphhhwwhhhhhph#p#',
  '#ooshhhwwhphhhhhh## ',
  '#sswwwwwphhhhhhhh#  ',
  ' ##hhphhhhphhphh#   ',
  '   #oh####hh#oh#    ',
  '   ###    ### ##    ']
});
function sprite(key,primary,shade,accent='#e53c39'){
 const id=key+primary+shade+accent;
 if(artCache[id])return artCache[id];
 const palette={'#':'#200f1e',p:primary,h:shade,r:accent,w:'#fff8eb',o:'#c6743d',y:'#ffd872',b:'#719bcb',s:'#ffcca4'};
 let paths={};
 arts[key].forEach((line,y)=>[...line].forEach((k,x)=>{if(k!==' ')paths[k]=(paths[k]||'')+'M'+x+' '+y+'h1v1h-1Z'}));
 const w=Math.max(...arts[key].map(s=>s.length));
 return artCache[id]='<svg aria-hidden="true" shape-rendering="crispEdges" viewBox="0 0 '+w+' '+arts[key].length+'">'+
 Object.keys(paths).map(k=>'<path fill="'+palette[k]+'" d="'+paths[k]+'"/>').join('')+'</svg>';
}
const shortcuts=['Sandbar','Rope bridge','Bramble gate','Flood tunnel','Ice ladder','Riptide'];
const detours=['Cliffs','Goat trail','Moss road','Gallery','Serpent stairs','Shell shelf'];
const routes=['Gull Beach','Old Pass','Briar Wood','Sunken Keep','Starfall Peak','Endless Reef'];
const short=['Beach','Pass','Briar','Keep','Peak','Reef'],boss=['Bell Jelly','Boulder Ram','Briar Drake','Sunken King','Sky Dragon','Siren Queen'];
const ranks=['Apprentice','Knight','Medic','Ranger','Cook','Mage'];
const skills=['Attack','Guard','Arc','Cure','Bash','Volley','Supper','Flare','Potion','Link'];
const costs=[0,0,4,5,3,5,6,5,0,0],icons=[22,7,21,15,12,20,24,21,15,4],jobs=[2,4,3,5,6,7];
const info=['Strike one foe','Block pounces. Halve a normal hit','Sweep every enemy','Heal one hero','Strike and stun a foe','Fast opening sweep & interrupt','Feed the whole team','Blast one foe through armor','Drink a potion','Team up with a bonded ally'];
const pre=['HP below 30%','Pounce targets me','2+ foes & MP above 6','Heavy hit targets me','Ally below 45%','First round','Boss present','Ambush','Always','Link ready','Ally poisoned','Boss winding up','Low MP (3 or less)','Hit would drop me','Ally faces a pounce'];
pre.push('An ally has fallen','Enemy healer present','Target has armor','No heavy hits','At least half MP','Foe is poisoned','First two rounds','Foe below 25%','Link below 50','Ally below 70%','I am chilled','Only one foe','Three enemies','Every third round','At least 2 allies hurt');
const tar=['Weakest','Strongest','Incoming','Healer first','Most armor','Attacking an ally','Poisoned first'],modes=['Manual','Suggest','Auto'];
const weapons=[
 ['Tin sword',0,'Starter blade'],
 ['Harbor saber',1,'+1 damage'],
 ['Buckler',0,'Counter a blocked pounce'],
 ['Reef mail',0,'−2 damage taken'],
 ['Tower shield',0,'Cover one ally against a pounce'],
 ['Moon rod',1,'+1 damage, spells cost 1 less'],
 ['Breaker',3,'+3 damage, pierce armor'],
 ['Dawn mail',0,'−3 damage, +4 HP'],
 ['Tide mirror',0,'Counter and gain 1 MP on a pounce'],
 ['Spark pike',4,'Arc hits poisoned targets twice'],
 ['Night cap',0,'Resist poison, +2 DEF, +6 MP'],
 ['Viper knife',3,'Attack and counters poison for two rounds'],
 ['Storm guard',0,'Pounce counters splash every foe'],
 ['Star coat',0,'−4 damage, recover 2 HP on stun'],
 ['Twin saber',5,'Link deals +50% and refills 25 charge'],
 ['Windfall bow',3,'+3 attack. Opening sweeps hit for 4 more.'],
 ['Pearl mantle',0,'3 DEF. +10 HP and +5 MP.'],
 ['Starlit aegis',0,'Counter and restore 3 HP per perfect block.'],
 ['Meridian lens',6,'+6 attack. Flare and Arc ignore 2 armor and cost 1 less MP.'],
 ['Aurora plate',0,'6 DEF and 18 extra HP.'],
 ['Dawn flint',8,'+8 attack. A lone foe takes 4 more damage.']
];
const prices=[0,26,26,30,55,70,140,140,160,320,280,300,520,560,660,280,580,870,1540,2750,4200];
const slots=['blade','blade','shield','mail','shield','blade','blade','mail','shield','blade','mail','blade','shield','mail','blade','blade','mail','shield','blade','mail','blade'];
const clones=x=>JSON.parse(JSON.stringify(x));
const kids=['Orris','Rin','Theo','Kiki','Yara','Hector','Fen','Cress','Tam','Rosie','Lin','Rosa','Taro','Rune','Milo','Penny','Bram','Cora','Alf','Sage','Pike','Sol','Ludo','Momo','Wren','Blue','Iris','Lark','Arlo','Robin','Dale','Etta','Kai','Nico','Ember','Uma','Hugo','May','Demi','Gus','Oz','Sid'];
// An equipped keepsake, unlocked job paths and a single cross-job passive
// are separate from the native + borrowed skills a hero can actually cast.
let practice=null, catchingUp=false;
// The two parties. “Port” used to name one of them and the town.
const crews=['Terns','Gulls'],plural=(n,word)=>n+' '+word+(n===1?'':word.endsWith('ch')?'es':'s');
const atlas=()=>typeof Atlas==='undefined'?null:Atlas;
const charted=p=>!!atlas()?.isAtlas(p);
const onMap=q=>q.route===0&&charted(q);
const biome=plan=>Math.min(5,Math.floor(Atlas.active(plan).region/2));
const roads=()=>typeof Roads!=='undefined'?Roads:null;
const road=p=>roads()?.on(p);
const flag=(p,z)=>roads()?.emblem(p,z)||0;
const pathPerk=(p,z,long)=>roads()?.choice(p,z,long);
const wave=p=>p.mission?p.w+p.mission.waves-10:p.w;
const progressText=p=>wave(p)+' / '+(p.mission?.waves||10);
const records=p=>p.horizon!=null?Saga.record(p.horizon):road(p)?Roads.record(p.road,p.grade):charted(p)?Atlas.record(p.chart,p.rank):S.a.stats[p.r];
const track=(p,long)=>road(p)?Roads.tracks(p,long):charted(p)?Atlas.track(p,long):(long?detours:shortcuts)[p.r];
const trained=(h,row,choice)=>atlas()?.chosen(h,row,choice);
const kit=h=>practice?(practice.kits?.[h.id]||{}):typeof Kit!=='undefined'?(typeof Careers!=='undefined'&&S.careers?Careers.stats(h,Kit.stats(h)):Kit.stats(h)):{};
const effects=()=>!practice&&!awayNow()&&typeof Juice!=='undefined';
function chartSetup(){
 if(!atlas())return;
 Atlas.migrate();roads()?.migrate();
 if(skills.length===10)for(const [,,,move,mp,desc,icon] of Atlas.callings){
  skills.push(move);costs.push(mp);info.push(desc);icons.push(icon)
 }
}
const guildApi=()=>typeof G==='undefined'?null:G;
const bonus=kind=>practice?(practice.bonuses?.[kind]??1):(guildApi()?.bonus?.(kind)??1);
const artifact=h=>practice?(practice.artifacts?.[h.id]??-1):(guildApi()?.gear?.(h)??-1);
const get=id=>(practice?.heroes||S.heroes).find(h=>h.id===+id);
const courses=[
 ['Adventurer','Deal +2 on opening attacks.','Open with +5 instead.'],
 ['Mentor','All allies gain 1 extra class mastery per wave.','Also restore 1 extra MP to all allies per wave.'],
 ['Guardian','Guard covers one ally on heavy hits.','Recover 4 HP per timely block.'],
 ['Duelist','Counter on pounces, even without a buckler.','Double the counter damage.'],
 ['Cleric','Cure and Supper heal 4 extra HP.','Also clear poison.'],
 ['Alchemist','Items heal everyone.','Items also grant 3 MP each.'],
 ['Sharpshooter','Attack ignores armor.','Also add 5 damage to Attack.'],
 ['Trapper','Volley always interrupts.','Volley poisons all foes.'],
 ['Provisioner','Recover 2 HP each wave.','Restore 4 HP to everyone each wave.'],
 ['Battle Chef','Supper adds 3 damage to allies next round.','Instead add 7.'],
 ['Elementalist','Arc and Flare deal +3.','Also burn targets for 4.'],
 ['Spellbinder','Gain 1 MP when you stun a foe.','Also regain 2 MP after a kill.']
];
const branch=(h,j=ranks.indexOf(h.job))=>h.paths?.[j]??-1;
const jobXP=(h,j=ranks.indexOf(h.job))=>h.mastery?.[j]??0;
function master(h,n){
 if(!h||h.retired||n<=0)return 0;
 const j=ranks.indexOf(h.job);
 h.mastery??={};
 const prev=jobXP(h,j);
 h.mastery[j]=Math.min(150,prev+Math.floor(n));
 return h.mastery[j]-prev
}
function pathRank(h,id){
 const j=Math.floor(id/2);
 if(branch(h,j)!==id)return 0;
 const xp=jobXP(h,j);
 if(xp<30||h.job!==ranks[j]&&(xp<75||h.passive!==id))return 0;
 return xp>=150?2:1
}
const pairKey=(a,b)=>a<b?a+':'+b:b+':'+a;
const bond=(a,b)=>(practice?.bonds??S.a.bonds)?.[pairKey(a,b)]||0;
const partners=(p,u)=>standing(p).filter(v=>v.id!==u.id&&bond(u.id,v.id)>=8).sort((x,y)=>bond(u.id,y.id)-bond(u.id,x.id));
const linked=(p,u)=>partners(p,u)[0];
const linkTalent=['Restore 4 MP each','Block all pounces this round','Heal the party','Interrupt the pack','Clear poison and buff allies','Hit all foes'];
const talent=(h)=>linkTalent[ranks.indexOf(h.job)];
function charge(p,u,n){
 if(linked(p,u))p.link=Math.min(100,(p.link||0)+n+(p.boon?.harmony||0))
}
function bondWave(p){
 for(const u of p.units)for(const v of p.units)if(u.id<v.id){
  const key=pairKey(u.id,v.id),score=bond(u.id,v.id)+1;
  S.a.bonds[key]=score;
  if([8,30,90].includes(score)){
   const note=get(u.id).name+' & '+get(v.id).name+' · '+(score===8?'Link unlocked!':'Link strengthened!');
   add(p,note);p.gains.push(note);
   if(score===8)report(note,'A paired attack. Attacks and perfect blocks charge Link. At 100, tap Link above your moves to team up.','A:hero:'+u.id,true)
  }
 }
}
const seaBoss=['Cicada Empress','The Iron Hull','Fen Lamplighter','Coalheart','Winter Matron','Stormcaller'];
const body=['wing','crab','slime','dragon','ram','wing'];
const islandColors=['#ffee66','#ff9d63','#8cf475','#fb5e4b','#6cd2ff','#a187ff'];
const captain=p=>p.mission?p.mission.boss:road(p)?Roads.captain(p):charted(p)?Atlas.active(p).leader:seaBoss[p.voyage?.id]||boss[p.r];
const adviceBoss=p=>p.mission?p.mission.tip:road(p)?Roads.tip(p):charted(p)?Atlas.roles[p.foes[0].role][1]:p.voyage?traits[p.voyage.trait]:threats[p.r];
const objectiveNames=['No challenge','No potions','3 perfect blocks','Nobody falls','Manual only','Whole route','Recover a relic','Two heroes','Link finisher'];
const objectiveDetail=['','Win without drinking a potion.','Block three pounces and win.','Win without anyone falling, even before camp.','Win using only your own commands.','Start at wave 1 and take the long path.','Take the long path. Beat the relic guardian on wave 8 and bring the relic home.','Win with only two heroes.','Finish the boss with a Link attack.'];
const prizeFor=(r,goal)=>(28+r*30)*(goal>=6?2:1);
const objectiveMet=p=>[false,p.pots===0,p.blocks>=3,!p.fallen,!p.usedAuto,!p.skipped&&p.path==='cliff',p.relic,p.units.length===2,p.linkFinish][p.goal||0];
const traits={
 swarm:'Small packs gain a half-health flier. Open with Arc.',
 armor:'Thick armor. Flare or Breaker can pierce it.',
 drain:'Heavy hits steal 3 MP. Guard the windup.',
 rage:'Each pounce makes the next hit stronger.',
 frost:'Hits chill you for a round. Skills cost +1 MP.',
 storm:'A bolt strikes on every third round. Guard its target.'
};
const modifiers={ferry:'frost',hedge:'swarm',drowned:'drain',sky:'storm',deep:'rage'};
const voyageAt=i=>guildApi()?.voyage?.(i)||null;
const isles=p=>p.mission?p.mission.name:road(p)?Roads.name(p.road):charted(p)?Atlas.active(p).name:p.voyage?.name||routes[p.r];
const habit=(p,name)=>p.hazards?.includes(name);
const awayNow=()=>catchingUp||guildApi()?.away;
const journal=(...args)=>{if(!awayNow()&&!practice)report(...args)};
const lessonDefs=[
 ['The old shield','Block a slime to learn how to guard any pounce.',[1,1,0]],
 ['Overwatch','Guard a pounce or burst.',[3,1,0]],
 ['One clean sweep','Cut through a group with Arc.',[2,2,0]],
 ['Just in time','Cast Cure on an ally below 45% HP.',[4,3,0]],
 ['First strike','Open with Volley.',[5,5,0]],
 ['Partners','Use a Link attack.',[9,9,0]],
 ['Belltower','Stun a boss using Bash.',[6,4,0]],
 ['Last rations','Use a healing potion below 30%.',[0,8,0]],
 ['Close call','Guard a hit that would drop you.',[13,1,0]]
];
function discover(p,id){
 if(practice||S.a.book[id])return;
 S.a.book[id]=true;
 const line='New lesson · '+lessonDefs[id][0];
 (p.discoveries??=[]).push(id);add(p,line)
}
const ambushNote='Try Ambush in Tansy’s Rules. Auto checks it on round 1 of waves 6–9.';
const usesAmbush=([c])=>c%100===7||Math.floor(c/100)===8;
function migrate(){
 chartSetup();
 for(const entry of S.log||[])if(entry.link==='A:rules:2'&&entry.title==='Tansy joined'&&entry.text?.includes('Tactics'))entry.text=ambushNote;
 S.a.book??={};S.a.counts??={};S.a.bonds??={};
 if(S.a.lesson)S.a.book[0]=true;
 for(const plan of S.a.plans){
  plan.ids=plan.ids.filter(id=>!get(id)?.retired);
  if(![1,2].includes(plan.campOrder))plan.campOrder=0
 }
 for(const h of S.heroes){
  h.paths??={};h.mastery??={};h.passive??=-1;
  if(h.id===2&&h.spd<7)h.spd=7;
 }
 for(const p of S.a.list)if(p){
  if(p.pause==='camp'&&!p.replenished){refill(p);p.a=0}
  p.foes??=[];p.gains??=[];p.link??=0;p.saves??={};p.hazards??=[];
  p.depth??=p.r===5?S.a.stats[5].win:0;
 }
}

function create(id){
 const j=id===0?0:id===1?1:id===2?3:id===3?4:1+Math.floor(Math.random()*5);
 const borrow=id===0?3:0;
 return {id,name:['Pip','Nell','Tansy'][id]||kids[id-3],face:id<3?id+1:id===3?10:4+Math.floor(Math.random()*12),lv:1,xp:0,job:ranks[j],learned:[jobs[j],...(borrow?[borrow]:[])],borrow,
 talents:[],calling:-1,program:0,programs:[],mastery:{},paths:{},passive:-1,spd:id===3?10:id===0?5:id===1?3:id===2?7:4+Math.floor(Math.random()*6),away:'',blade:0,shield:0,mail:0,bag:[],
 rules:id===0?[[0,3,0],[2,2,0],[8,0,0]]:[[1,1,0],[3,1,0],[j===2||j===4?4:j===3?5:j===1?6:2,jobs[j],0],[8,0,0]]}
}
function init(){
 S.heroes.push(create(0));
 S.a={list:[null,null],plans:[0,1].map(i=>({ids:i?[]:[0],route:0,mode:0,checkpoint:false,campOrder:0,stop:0,potions:2})),stats:routes.map(()=>({far:0,win:0})),hire:create(3),lesson:false,history:[],preset:null,bonds:{},book:{},counts:{}};
 chartSetup();
}
function cleared(i){return !!S.a.stats[i]?.win}
function open(i){return i===0||i===1&&S.flags.bell||i===2&&S.flags.hill||i>2&&cleared(i-1)}
const native=h=>jobs[ranks.indexOf(h.job)];
const skillset=h=>{
 const extra=atlas()?.command(h)??-1;
 return [0,1,native(h),...(h.borrow?[h.borrow]:[]),...(extra>=10?[extra]:[])]
};
const missing=(h,k)=>k!==8&&k!==9&&!skillset(h).includes(k);
const need=h=>18+4*h.lv+Math.round(1.53*Math.max(0,h.lv-6)**2);
// Hundredths keep even the first trinket meaningful on Pip's four-point hit.
const exact=n=>Math.round(n*100)/100;
const display=n=>Math.ceil(n);
const power=h=>exact((4+(kit(h).atk||0)+(trained(h,2,2)?2:0)+(trained(h,6,1)?6:0)+(h.temper||0)+weapons[h.blade][1]+Math.floor(h.lv/5)+(h.job==='Ranger'?1:0))*bonus('damage'));
const protection=id=>({3:2,7:3,10:2,13:4,16:3,19:6})[id]||0;
const armor=h=>(kit(h).def||0)+(trained(h,1,2)?1:0)+(trained(h,6,2)?4:0)+protection(h.mail)+(h.job==='Knight'?1:0);
const hp=h=>exact((22+(kit(h).hp||0)+(trained(h,0,1)?8:0)+(trained(h,5,2)?20:0)+(trained(h,7,2)?32:0)+2*(h.temper||0)+Math.floor(h.lv*1.6)+(h.mail===19?18:h.mail===16?10:h.mail===7?4:0)+(h.job==='Knight'?6:0)+(artifact(h)===4?8:0))*bonus('hp'));
const mp=h=>10+(kit(h).mp||0)+(trained(h,0,2)?5:0)+(h.mail===10?6:h.mail===16?5:0)+Math.floor(h.lv*.6)+(h.job==='Mage'||h.job==='Medic'?5:0);
const cost=(h,k,u)=>costs[k]?Math.max(1,costs[k]-(h.blade===5||h.blade===18&&[2,7].includes(k)?1:0)+(u?.chill?1:0)):0;
function addXP(h,n){
 if(h.lv>=200)return;
 h.xp+=n;
 while(h.lv<200&&h.xp>=need(h)){h.xp-=need(h);h.lv++}
 if(h.lv===200)h.xp=0
}
function status(i){
 const p=S.a.list[i],plan=S.a.plans[i],busy=p&&!p.done;
 const h=get((busy?p.units[0].id:plan.ids[0]))||S.heroes[0];
 return {face:!busy&&!plan.ids.length?0:h.face,label:busy?(p.mission?'Quest':road(p)?'Road':charted(p)?'Atlas':short[p.r]):p?.unread?'Report':crews[i],hp:busy?sum(p.units,'hp'):hp(h),max:busy?sum(p.units,'max'):hp(h),wave:p?wave(p):0,total:p?.mission?.waves||10,busy:!!busy,waiting:!!(busy?p.pause:p?.unread),manual:!!(busy&&p.mode!==2)}
}
// Prefer a crew that can actually depart. An empty or busy lineup still
// allows planning, but is never the suggested launch when everyone is out.
function freeHeroes(){return S.heroes.filter(h=>!h.retired&&!h.away)}
function availableParty(){
 const free=freeHeroes();
 if(!free.length)return;
 const score=i=>{
  const ids=S.a.plans[i].ids,home=ids.filter(id=>free.includes(get(id))).length;
  return home===ids.length&&home?10+home:home-ids.length
 };
 return (typeof Hearth==='undefined'||Hearth.two()?[0,1]:[0]).filter(i=>!status(i).busy).sort((i,j)=>score(j)-score(i))[0]
}
function attention(i){
 const p=S.a.list[i];if(!p)return;
 const to='party:'+i,route=isles(p),crew=crews[i];
 if(p.done){
  if(!p.unread)return;
  const lost=['Party fell','An ally fell'].includes(p.done);
  return {title:p.nell?'Nell joined · '+p.done:crew+' · '+p.done,text:route+' · Wave '+wave(p)+' · '+(lost&&p.failure?p.failure:'+'+p.gold+' gold'),to,verb:'Report',icon:11,brief:p.nell?p.done+' · Nell joined':lost?crew+' fell · Report':crew+' · '+p.done,priority:2}
 }
 if(p.pause==='crossfire')return {title:'Two hits aimed at '+get(active(p).id).name,text:'Gull Beach · Choose how to answer.',to,verb:'Look',icon:7,brief:'Crew in danger',priority:0};
 if(p.pause==='night')return {title:'Ring a bell at Starfall',text:'Nightfall · Choose how the crew answers.',to,verb:'Choose',icon:10,brief:'Nightfall · Ring a bell',priority:0};
 if(p.pause==='learn')return {title:'Teach Pip to guard',text:'This blocks pounces from every enemy.',to,verb:'Teach',icon:13,brief:'Pip · Learn Guard',priority:0};
 if(p.pause)return {title:crew+' · '+(p.pause==='camp'?'Choose a path':'Meet '+captain(p)),text:route+' · Wave '+wave(p),to,verb:'Decide',icon:2,brief:crew+(p.pause==='camp'?' · Camp choice':' · Boss waiting'),priority:0};
 if(p.mode!==2){
  const name=get(active(p)?.id)?.name||crew;
  return {title:'Resume '+route,text:name+'’s turn · Wave '+wave(p)+' · '+modes[p.mode],to,verb:'Resume',icon:2,brief:name+'’s turn · '+progressText(p),priority:1}
 }
}
function locate(h){
 if(h.retired)return 'G:crew';
 if(h.away==='Apprentice')return 'D:study';
 if(h.away==='Outrider')return 'X:crew';
 if(h.away==='Training')return 'G:training';
 let i=S.a.list.findIndex(p=>p&&!p.done&&p.units.some(u=>u.id===h.id));
 return i>=0?'A:fight:'+i:h.away==='Defense'?'W:defense':h.away?'T:jobs':'A:hero:'+h.id
}
function sum(a,k){return a.reduce((n,x)=>n+x[k],0)}
function active(p){return p.units[p.a]}
function standing(p){return p.units.filter(u=>u.hp>0)}
function add(p,line){
 p.log.unshift(line);
 if(p.log.length>120)p.log.pop()
}
const passRoad=p=>p.r===1&&!p.voyage&&!p.mission&&!charted(p)&&!road(p);
const shepherd=p=>passRoad(p)&&p.w===10;
function spawn(p){
 const {r,w}=p,stats=records(p),chart=charted(p);
 const v=chart?Atlas.threat(p.chart,p.rank):[0,1,3,5,6,7][r]+(p.voyage?p.voyage.level:r===5?Math.floor(p.depth/3):0);
 const cliff=p.path==='cliff',mid=w===5,fin=w===10,elite=mid||fin;
 const forms=['slime','ram','wing','crab','dragon','slime'];
 let keys=fin?[body[p.voyage?.id]||forms[r]]:["crab"];
 if(!elite)keys=[['slime'],['slime'],['slime','slime'],['crab','slime'],[],['wing','wing'],cliff?['wing','crab']:['slime','slime','slime'],cliff?['slime','wing']:['slime','slime','slime'],['crab','wing','slime']][w-1];
 const pack=road(p)?Roads.pack(p):chart?Atlas.encounters(p):null;
 if(fin&&p.mission?.role===11)keys.push('wing','wing');
 if(p.mission&&Horizons.pack)keys=Horizons.pack(p,keys);
 if(road(p))keys=pack.map(x=>x.key);
 if(chart){keys=pack.map(f=>f.key);Atlas.arrive(p,add)}
 const extraWing=!elite&&habit(p,'swarm')&&keys.length<3;
 if(extraWing)keys.push('wing');
 if(p.voyage&&!elite)keys[0]=body[p.voyage.id];
 const relic=p.goal===6&&cliff&&w===8;
 if(relic)keys[0]='ram';
 p.target=null;
 p.foes=keys.map((key,j)=>{
  const name=pack?'':fin?captain(p):relic&&!j?'Relic guard':p.voyage&&!j?p.voyage.enemy||'Outrider':mid?['Hermit Crab','Road Warden','Thorn Claw','Gatekeeper','Star Husk','Cloud Claw'][r]:
  ({slime:['Slime','Pebble','Dewdrop','Foam','Meteor','Pearl'],wing:['Gull','Finch','Hornet','Ray','Kite','Harpy'],crab:['Crab','Claw','Weevil','Warden','Husk','Lobster']})[key][r];
  let max=(r===5?p.depth%3*(fin?12:2):0)+(fin?42:mid?21:w<=2?8:w===3?5:key==='crab'?9:key==='wing'?7:8)+(fin?18:mid?10:2)*v+Math.round((fin?5.7:mid?1.8:.36)*v*v);
  max=Math.round(max*(1+Math.min(3,r)*0.25)*(relic&&!j?2:1));
  if(extraWing&&j===keys.length-1)max=Math.ceil(max/2);
  const f={key,name,hp:max,max,arm:(key==='crab'&&w!==5?1:0)+(habit(p,'armor')?3:0),dmg:(elite?5:w===1?2:w<=3?3:key==='crab'?5:w===8&&!cliff?5:4)+v+Math.floor(v*0.9)+r,
   clock:w===2||fin?1:j,heavy:false};
  if(passRoad(p)&&!relic){
   if(fin)f.turns=0;
   else{
    const [shape,label,hue,shade]={
     slime:['pika','Pika','#efae56','#a15147'],
     wing:['snowOwl','Snow Owl','#b8dcf4','#584286'],
     crab:['hog','Boar','#976094','#583464']
    }[key];
    Object.assign(f,{shape,name:mid?'Ridge Tusker':label,hue:mid?'#d64b47':hue,shade});
    if(key==='wing'&&w===6)f.clock=1 // two owls dive together, at separate targets
   }
  }
  if(chart)Atlas.foe(p,f,j,pack,v);
  if(road(p)){
   Roads.foe(p,f,j,pack[j]||{name:'Stray',role:0},keys.length);
   if(extraWing&&j===keys.length-1)f.max=f.hp=Math.ceil(f.hp/2)
  }
  if(p.mission)Saga.foe(p,f,j);
  else if(!road(p)&&!chart&&r>=2&&r<=4&&S.roads&&!S.roads.prior[r-2]){
   // The Bell bosses spend their budget on signature attacks. They have
   // fixed stats on each road, independent of levels, losses and equipment.
   f.hp=f.max=Math.round(f.max*(fin?[1,1,2.2,1.82,2.04]:[1,1,1.65,1.52,1.7])[r]);
   f.dmg+=fin?[0,0,6,6,7][r]:[0,0,2,3,5][r];
  }
  if(relic&&!j)f.name='Relic guard';
  return f
 });
 p.round=1;
 stats.far=Math.max(stats.far,w);
 p.tide=0;
 if(fin&&bellFork(p)&&p.path==='sand'){
  if(p.r===2)p.foes[0].venom=5;
  if(p.r===3)p.link=100
 }
 if(fin){p.reel=[];p.rematch=!!stats.met;stats.met=true}
 intent(p);
 add(p,'Wave '+w+' · '+p.foes.map(f=>f.name).join(' + '));
 const seen=p.voyage?S.g?.ports?.[p.voyage.id]?.wins:stats.win;
 if(fin&&!seen&&p.mode===2){p.pause='boss';journal(p.rematch?'Rematch':'First sighting',captain(p)+' is waiting.','A:fight:'+p.i)}
}
function intent(p){
 p.a=p.units.findIndex(u=>u.hp>0);
 const team=standing(p);
 p.units.forEach(u=>{u.guard=false;u.guardAuto=false;u.covered=false;u.buff=Math.max(0,(u.buff||0)-1)});
 const burst=!p.mission&&!road(p)&&p.w===10&&p.r>=4&&!charted(p)&&p.round%3===0;
 p.burst=burst;
 p.foes.forEach((f,j)=>{
  f.heavy=p.burst||f.clock%(p.w===10&&p.r===1&&!charted(p)?2:4)===1;f.stun=false;
  f.target=team[(p.round+j-1)%team.length].id;
  if(road(p))Roads.intent(p,f,team);else if(charted(p)||p.mission)Atlas.intent(p,f,team);
  if(p.mission)Horizons.intent?.(p,f,team)
 });
 if(p.w===10&&bellFork(p)){
  if(p.r===3&&p.path==='cliff')for(const u of team)restore(u,2);
  if(p.r===4&&p.path==='sand'&&p.round===3)for(const f of p.foes)f.stun=true
 }
 if(!practice&&p.r===4&&p.w===10&&bellFork(p))nightfall(p);
 roads()?.round(p);
 noteSigns(p)
}
function first(h){const max=hp(h);return {id:h.id,max,hp:max,bonusHP:exact(max-max/bonus('hp')),mp:mp(h),mana:mp(h),lv:h.lv}}
function provision(u,p){
 const health=4*(p.endurance||0)+8*flag(p,0)+(p.scoutBonus?5:0)+(p.boon?.hp||0),mana=5*flag(p,1)+(p.boon?.mp||0);
 if(health)u.hp=u.max=exact(u.max+health);
 if(mana)u.mp=u.mana+=mana;
 return u
}
function launch(i,initial=false){
 roads()?.prepare(S.a.plans[i]);
 const plan=S.a.plans[i],map=onMap(plan)&&!initial;
 const chart=map?plan.chart:-1,rank=map?plan.rank:0;
 const r=map?biome(plan):plan.route;
 const team=plan.ids.map(get),voyage=!map&&r===5?voyageAt(i):null;
 if(!team.length||team.some(h=>!h||h.away||h.retired)||status(i).busy)return false;
 const mission=plan.horizon!=null?Horizons.battle(plan.horizon):null;
 if(plan.horizon!=null?(!mission||S.a.list.some(x=>x&&!x.done&&x.horizon===plan.horizon)):map?!Atlas.open(chart,rank):!open(r))return false;
 const {road:rid,grade=0}=plan;
 const stats=records({horizon:plan.horizon,chart,rank,r,road:rid,grade});
 const escort=map&&plan.escort&&!plan.checkpoint;
 S.a.serial=(S.a.serial||0)+1;
 const p=S.a.list[i]={serial:S.a.serial,i,r,chart,rank,road:rid,grade,escort,w:plan.checkpoint&&stats.camp?6:1,depth:!map&&r===5&&!voyage?stats.win:0,voyage:voyage?clones(voyage):null,
  bells:initial?[]:guildApi()?.tide?.()||[],hazards:initial||mission?[]:hazardsFor(r,voyage,map?plan:null),
  foes:[],link:0,gains:[],saves:{},goal:plan.goal||0,skipped:!!(plan.checkpoint&&stats.camp),units:team.map(first),mode:initial?0:plan.mode,log:[],gold:0,shells:0,pots:0,hits:0,damage:0,pounces:0,lost:0,blocks:0,saved:0,xp:0,turns:0,elapsed:0,pauses:0};
 if(mission){
  Object.assign(p,{horizon:plan.horizon,mission:clones(mission),w:11-mission.waves,path:'cliff',skipped:false});
  delete plan.horizon;
  if(!open(plan.route))plan.route=0
 }
 if(!mission&&r===4&&!map&&!road(p)&&plan.encore){
  p.encore=true;plan.encore=false
 }
 roads()?.embark(p,plan);
 p.link=flag(p,5)*20;
 if(!initial&&typeof Saga!=='undefined')Saga.embark(p);
 p.units.forEach(u=>provision(u,p));
 for(const h of team){h.away=isles(p);if(S.lunch>0){S.lunch--;const u=p.units.find(x=>x.id===h.id);u.lunch=kit(h).career?.relics?.includes(7)?12:6;u.hp=u.max=exact(u.max+u.lunch);add(p,h.name+' ate a lunch (+'+u.lunch+' HP).')}}
 if(!mission&&p.w===6)campStop(p);else spawn(p);
 return true
}
function start(){return launch(0,true)}
function repeat(i){
 const prev=S.a.list[i],plan=S.a.plans[i];
 if(!prev||prev.mission||plan.horizon!=null||prev.done!=='Victory'||prev.voyage||voyageAt(i)||plan.mode!==2)return false;
 if(prev.units.map(u=>u.id).join()!==plan.ids.join())return false;
 if(road(prev)&&(prev.road!==plan.road||prev.grade!==plan.grade))return false;
 if(onMap(plan)?prev.chart!==plan.chart||prev.rank!==plan.rank:charted(prev)||plan.route!==prev.r)return false;
 return launch(i)
}
function learnPounce(h){
 h.rules=h.rules.filter(r=>r[0]!==1).slice(0,6);
 h.rules.unshift([1,1,0]);S.a.lesson=true
}
function finish(p,reason,win=false){
 if(practice){p.done=reason;return}
 if(reason==='Party fell'||reason==='An ally fell'||reason==='Turn limit reached'){
  p.failure=reason==='Turn limit reached'?'The battle ran out of turns.':p.log[0];
  p.bag=S.potions;p.cap=S.a.plans[p.i].potions;
 }
 else {delete p.check;delete p.firstFall}
 if(p.firstFall?.check.battle.w===p.check?.battle.w&&p.firstFall?.check.battle.round===p.check?.battle.round)delete p.firstFall;
 const rec=records(p);
 p.units.forEach(u=>{u.end=get(u.id).lv;get(u.id).away=''})
 p.done=reason;p.pause='';p.unread=true;
 p.loot=[...(p.gains||[])];
 if(!S.flags.outing&&p.units.some(u=>u.id===0)){
  S.flags.outing=true;
  if(S.gold<26){p.loot.push('The guild covers the difference for a first weapon.');S.gold=26}
  p.nell=true;S.heroes.push(create(1));if(!S.a.plans[1].ids.length)S.a.plans[1].ids=[1];
 }
 if(win){
  if(p.guidedRam&&!S.flags.ramBounty){
   S.flags.ramBounty=p.ramBounty=true;
   S.gold+=90;p.gold+=90;
   p.loot.push('Shepherd’s reward · +90 gold for guiding the ram home.')
  }
  if(!p.voyage){rec.win++;rec.best=Math.min(rec.best??Infinity,exact(p.damage))}
  if(!p.mission&&!road(p)&&atlas()&&p.r===4&&!p.voyage&&rec.win===1)report('A second map','Open Map › Destinations › School atlas for the next 108 roads. Start on the first trail and clear each tier to unlock the next.','A:atlas',true);
  if(p.goal){
   if(objectiveMet(p)){
    const reward=payout('gold',prizeFor(p.r,p.goal));
    S.gold+=reward;p.gold+=reward;
    p.loot.push('Challenge met · '+objectiveNames[p.goal]+' · +'+reward+' gold')
   }else p.loot.push('Missed challenge · '+objectiveNames[p.goal])
  }
  S.ore+=4;S.wood+=6;p.loot.push('Found 4 ore and 6 wood.');
  if(p.mission)p.loot.push(p.mission.boss+' defeated.');
  else if(road(p))Roads.win(p);
  else if(charted(p)){
   Atlas.win(p);
   if(typeof P!=='undefined')P.gain('explore',p.skipped?12:24)
  }else if(p.voyage)p.loot.push(p.voyage.name+' charted.');
  else if(p.r===0&&!S.flags.bell){
   S.flags.bell=true;p.loot.push('The ferry floats! Mark the channel to sail to Hillpost, or take another crossing. A deeper bell answers beneath the pier.')
  }else if(p.r===1&&!S.crossings.includes('pass')){
   cross('pass');p.loot.push('The ram follows you home. The mountain shortcut to Hillpost opens.')
  }else p.loot.push(['The ferryman polishes the bell.','The pass is safe again.','A thorn splits open, revealing the Sunken Keep.','The old king gives you his chart to Starfall Peak.','A comet lands offshore. The Endless Reef rises.','Reef depth '+(rec.win+1)+' awaits.'][p.r])
 }
 if(win){
  if(!p.mission&&!charted(p)&&!road(p)){
   const bell=!p.voyage&&rec.win===1?[0,-1,1,2,3][p.r]:-1;
   if(bell>=0&&guildApi()?.bells&&!G.known(G.bells[bell][0]))p.bell=bell;
   guildApi()?.victory?.(p)
  }
 }
 else if(!p.mission)guildApi()?.defeat?.(p);
 if(typeof Kit!=='undefined')Kit.loot?.(p);
 if(typeof Saga!=='undefined')Saga.finish(p);
 if(win&&typeof District!=='undefined')District.record?.(p);
 if(win&&typeof Kettle!=='undefined')Kettle.arrive(p);
 if(p.failure)p.loadout=JSON.parse(loadout(p.i));
 const fact=p.pounces?p.pounces+(p.pounces===1?' pounce cost ':' pounces cost ')+display(p.lost)+' HP.':p.hits+(p.hits===1?' hit cost ':' hits cost ')+Math.round(p.damage)+' HP.';
 p.fact=fact+' Blocked '+p.blocks+(p.blocks===1?' heavy hit.':' heavy hits.')+' Guards saved '+display(p.saved)+' HP in all.';
 add(p,reason);S.a.history.unshift(clones(p));S.a.history.length=Math.min(S.a.history.length,12);
 journal(isles(p)+' · '+reason,p.fact+' +'+p.gold+' gold · +'+p.xp+' XP','A:logbook:'+p.serial);
 if(!awayNow()&&page==='A:fight:'+p.i){
  sound(win?'win':'bad');
  if(p.bell!=null&&typeof Hearth!=='undefined')Hearth.chime()
 }
}
// Earn on each wave even when the team falls. Difficult routes add a bounty
// for defeating the boss, halved for those starting at the checkpoint.
function payout(kind,base){
 const carry=S.a.fractions??={};
 const cents=Math.round(100*base*(bonus(kind)+(typeof District!=='undefined'?District.bonus(kind)/100:0)))+(carry[kind]||0);
 carry[kind]=cents%100;
 return Math.floor(cents/100)
}
function clearWave(p){
 if(practice){p.done='Wave cleared';return}
 const scale=(p.voyage?1+.18*p.voyage.level:1+.04*(p.depth||0))*(1+.15*(p.hazards?.length||0));
 const r=p.r;
 const bounty=p.w===10?[0,10,165,550,1310,1800][r]*(p.skipped?.5:1):0;
 const award=p.mission?Saga.reward(p):road(p)?Roads.reward(p):charted(p)?Atlas.rewards(p):null;
 const loot=payout('gold',award?award.gold:([6,11,20,34,66,115][r]+(p.w%5===0?[9,15,30,58,120,208][r]:0)+bounty)*scale);
 const xp=payout('xp',award?award.xp:(5+2*r+r*r*.3+(p.w%5===0?8+2*r:0))*scale*[1,1.4,2.8,5.15,8.9,11.5][r]);
 S.gold+=loot;p.gold+=loot;p.shells+=p.foes.length;S.shells+=p.foes.length;
 S.ore+=p.w%2;S.wood++;
 p.xp+=xp;
 bondWave(p);
 const mentor=Math.max(...p.units.map(u=>pathRank(get(u.id),1)));
 const meal=p.units.some(u=>pathRank(get(u.id),8)===2);
 for(const u of p.units){
  const h=get(u.id),prev=jobXP(h);
  addXP(h,xp);master(h,1+(p.w%5===0?2:0)+(mentor?1:0));
  for(const [step,text] of [[30,'specialization'],[75,'passive'],[150,'mastery']]){
   if(prev<step&&jobXP(h)>=step)p.gains.push(h.name+' · '+h.job+' '+text+' ready!')
  }
  u.mp=Math.min(u.mana,u.mp+(mentor===2?2:1)+(trained(h,3,2)?1:0));
  if(u.hp)u.hp=Math.min(u.max,exact(u.hp+(pathPerk(p,0,true)?3:0)+(trained(h,3,1)?3:0)+(meal?4:pathRank(h,8)?2:0)));
  u.poison=0;u.chill=false
 }
 if(!charted(p)&&p.r===0&&p.w===8&&p.path==='cliff'&&!get(2)){
  S.heroes.push(create(2));S.flags.scout=true;add(p,'Tansy reaches the pier safely.');
  p.scout=true;
  p.gains.push('Tansy joined! Ambush unlocked in Rules.');
  report('Tansy joined',ambushNote,'A:rules:2',true)
 }
 if(p.goal===6&&p.path==='cliff'&&p.w===8){p.relic=true;add(p,'Relic secured. Reach the end to claim your bonus.')}
 if(p.w===10)return finish(p,'Victory',true);
 let camp=!p.mission&&p.w===5;
 if(p.boon?.trail&&p.w===2){p.w++;add(p,'Tansy’s map bypassed wave 3.')}
 if(camp)records(p).camp=true;
 const plan=S.a.plans[p.i];
 if(camp&&plan.stop===1)return finish(p,'Returned at camp');
 if(plan.stop===2&&p.shells>=10)return finish(p,'10 shells gathered');
 if(plan.stop===4&&p.shells>=15)return finish(p,'15 shells gathered');
 if(p.w===6&&p.path==='sand')p.w++;
 p.w++;
 if(camp)campStop(p);else spawn(p)
}
function campStop(p){
 const order=S.a.plans[p.i].campOrder;
 if(p.mode===2&&(order===1||order===2))return takePath(p,order===2);
 refill(p);p.pause='camp';p.a=0;
 journal('Camp reached',isles(p)+' · Choose a path.','A:fight:'+p.i)
}
function takePath(p,long){
 p.path=long?'cliff':'sand';p.pause='';
 refill(p);spawn(p)
}
function refill(p){
 if(p.replenished)return;
 p.replenished=true;
 p.units=p.units.map(v=>{
  const u=provision(first(get(v.id)),p);u.lv=v.lv;u.counters=v.counters||0;u.lunch=v.lunch||0;
  u.moves=v.moves||0;u.lastMove=v.lastMove;u.lastHit=v.lastHit;u.vow=v.vow||0;
  u.hp=u.max=exact(u.max+(v.lunch||0));return u
 });
}
const live=p=>p.foes.filter(f=>f.hp>0);
const danger=(p,u)=>live(p).some(f=>!f.stun&&f.target===u.id&&f.heavy);
const potion=p=>p.goal!==1&&(practice?practice.potionOK>0:!awayNow()&&S.a.plans[p.i].potions>p.pots&&S.potions>0);
function reason(h,u,k,p){
 if(k===9)return p.link>=100&&linked(p,u)?'':'Link not ready';
 if(k===8)return potion(p)?'':'Potion limit reached';
 if(!skillset(h).includes(k))return 'Skill missing';
 if(k===5&&p.round>1)return 'Opener only';
 if(u.mp<cost(h,k,u))return 'Needs '+cost(h,k,u)+' MP';
 return ''
}
// Preserve the three-number program format. Existing conditions below 100
// are unchanged. The hundreds part names the optional second test plus one.
const conditionLabel=c=>pre[c%100]+(c>=100?' + '+pre[Math.floor(c/100)-1]:'');
function decide(h,p,u){
 const con=[u.hp<.3*u.max,live(p).some(f=>f.target===h.id&&!p.burst&&f.heavy&&!f.stun),live(p).length>=2&&u.mp>6,danger(p,u),
 standing(p).some(a=>a.hp<a.max*.45),p.round===1,p.w%5===0,p.round===1&&p.w>=6&&p.w<=9,true,p.link>=100,standing(p).some(v=>v.poison),p.w%5===0&&live(p).some(f=>f.heavy),u.mp<=3,
 live(p).filter(f=>f.target===u.id&&!f.stun).reduce((n,f)=>n+blow(p,f,h),0)>=u.hp,
 standing(p).some(v=>v!==u&&danger(p,v)),
 p.units.some(v=>!v.hp),live(p).some(f=>f.role===2),live(p).some(f=>f.arm),
 !live(p).some(f=>f.heavy&&!f.stun),u.mp>=u.mana/2,live(p).some(f=>f.venom),
 p.round<=2,live(p).some(f=>f.hp<=f.max/4),p.link<50,standing(p).some(v=>v.hp<v.max*.7),
 u.chill,live(p).length===1,live(p).length>=3,p.round%3===0,standing(p).filter(v=>v.hp<v.max).length>=2];
 // An explicit item program takes full control. Otherwise the trip budget
 // supplies a safety net, without displacing a timely block.
 const rescue=u.hp<u.max*.30&&!h.rules.some(r=>r[1]===8)&&potion(p);
 let notes=[];
 for(let i=0;i<h.rules.length;i++){
  const [c,k,t]=h.rules[i];
  if(!con[c%100]||c>=100&&!con[Math.floor(c/100)-1])continue;
  const why=reason(h,u,k,p);
  if(why){notes.push('#'+(i+1)+' '+skills[k]+' skipped · '+why);continue}
  if(rescue&&k!==1)return {k:8,t:0,notes,index:-1,c:0};
  return {k,t,notes,index:i,c}
 }
 return {k:rescue?8:0,t:0,notes,index:-1}
}
const strike=f=>f.heavy?f.dmg+5:f.dmg;
const blow=(p,f,h)=>{
 const n=(charted(p)||road(p)||p.mission?Atlas.extra(p,f):0)+Math.max(1,strike(f)-armor(h)-(p.boon?.def||0)-flag(p,3)*2-(pathPerk(p,3,true)?2:0))+(!charted(p)&&p.r===0&&p.w===10&&f.heavy?Math.min(4,p.tide||0):0)+(p.burst?bellFork(p)&&p.path==='cliff'?-2:6:0)+(habit(p,'storm')&&p.round%3===0?4:0);
 return Math.max(1,pathPerk(p,8,true)&&p.round<=3&&!f.heavy?Math.ceil(n/2):n)
};
const threats=['Arc the bell on a pounce to stun.','Block two pounces to guide the ram home, or fight it head on.','Pounce poisons you and heals the drake.','The king steals 3 MP per pounce.','Dragon grows stronger. Burst every third round.','Queen leeches HP and MP. Burst every third round.'];
function remember(p,h,k,n){
 if(practice)return;
 const key=h.id+':'+k;
 const stats=S.a.counts[key]??={uses:0,hp:0};
 if(n){
  stats.hp+=n;p.saves[key]=(p.saves[key]||0)+n
 }else stats.uses++
}
function projected(p,u){
 return live(p).filter(f=>!f.stun&&f.target===u.id).reduce((sum,f)=>{
  const n=blow(p,f,get(u.id));
  if(f.heavy&&(u.guard||u.covered))return sum;
  return sum+(u.guard?Math.ceil(n/2):n)
 },0)
}
const shielded=(p,f)=>f.heavy&&p.units.some(v=>v.id===f.target&&(v.guard||v.covered));
const atRisk=(p,f)=>p.units.some(v=>v.id===f.target&&v.hp&&projected(p,v)>=v.hp);
function strikeText(p,f){
 const target=p.units.find(u=>u.id===f.target);
 const amount=blow(p,f,get(f.target));
 const ward=target.guard||target.covered&&f.heavy;
 return f.stun?'Stunned':shielded(p,f)?'Blocked · '+get(f.target).name:(f.steady?'Steady · resists stun · ':'')+(p.burst?'Burst ':f.heavy?'Pounce ':'Hit ')+display(ward?f.heavy?0:Math.ceil(amount/2):amount)+' → '+get(f.target).name
}
function damage(p,u,n,via){
 if(effects())Juice.hurt(p,u,n,via);
 const hpLost=Math.min(n,u.hp);
 if(hpLost===u.hp&&!practice&&!(p.boon?.rope&&p.w>=6)){
  if(!p.firstFall&&p.check)p.firstFall={id:u.id,check:p.check};
  p.lastFall={via,id:u.id,hp:display(u.hp),n:display(n),mp:u.mp,heavy:via.endsWith(' pounce')};
  (p.casualties??=[]).push({id:u.id,w:p.w,via})
 }
 u.hp=exact(u.hp-hpLost);p.damage=exact(p.damage+hpLost);p.hits++;
 if(!p.worst||n>p.worst.n)p.worst={n,via,id:u.id,heavy:via.endsWith(' pounce'),w:p.w};
 add(p,via+' hit '+get(u.id).name+' for '+display(n)+' HP.');
 if(!u.hp&&p.boon?.rope&&p.w>=6){
  p.boon.rope=false;u.hp=Math.ceil(u.max*(p.boon.extraRope ? .6 : .45));add(p,'Rescue line · '+get(u.id).name+' pulled back to safety.')
 }else if(u.hp&&u.hp<=u.max/4&&p.boon?.pie){
  p.boon.pie=false;heal(u,Math.ceil(u.max*(p.boon.extraPie ? .6 : .45)));add(p,'Windfall pie · '+get(u.id).name+' recovers '+(p.boon.extraPie?60:45)+'% HP.')
 }
 if(!u.hp){
  p.fallen=true;
  if(!standing(p).length){finish(p,'Party fell');return true}
  if((practice?practice.stop:S.a.plans[p.i].stop)===3){finish(p,'An ally fell');return true}
 }
 return false
}
const restore=(u,n)=>{u.mp=Math.min(u.mana,u.mp+n)};
const heal=(u,n)=>{
 const h=get(u.id),scale=1+((kit(h).heal||0)+(trained(h,4,2)?18:0))/100;
 if(u.hp)u.hp=Math.min(u.max,exact(u.hp+n*scale))
};
const hurt=(f,n)=>{f.hp=Math.max(0,exact(f.hp-n))};
function cover(p,u,all=false){
 u.guard=true;
 const targets=standing(p).filter(v=>v.id!==u.id&&!v.guard&&!v.covered&&danger(p,v)).sort((a,b)=>a.hp-b.hp);
 for(const v of targets.slice(0,all?3:1))v.covered=u.id+1
}
function foeTurn(p){
 let lesson=false;
 for(const f of live(p)){
  if(!f.hp)continue;
  if(f.venom>0){f.venom--;hurt(f,4);add(p,f.name+' suffers 4 poison damage.');if(!f.hp)continue}
  if(f.stun){
   if(p.w%5===0&&p.r>=1)f.steady=1;
   add(p,f.name+' is stunned.');continue
  }
  f.steady=0;
  const u=p.units.find(a=>a.id===f.target&&a.hp)||standing(p)[0];
  if(!u)break;
  const h=get(u.id);
  const dmg=blow(p,f,h);
  const timely=f.heavy&&(u.guard||u.covered);
  if(effects())Juice.strike(p,f,u,dmg,timely);
  if(charted(p)||road(p)||p.mission)Atlas.reaction(p,f,u,timely,h.mail===10);
  else if(p.w===10&&f.heavy){
   if(shepherd(p)){
    if(timely){
     f.turns=(f.turns||0)+1;
     if(f.turns>=2){
      f.hp=0;p.guidedRam=true;
      add(p,'Through the gate! The ram trots down to the harbor.')
     }else add(p,'The ram turns toward the gate. Block one more pounce.')
    }else if(p.path==='sand'&&f.turns){
     f.turns=0;add(p,'The ram doubles back across the bridge.')
    }
   }
   if(p.r===0)p.tide++;
   if(p.r===4)f.dmg++;
   if(!timely){
    if(p.r===2||p.r===5&&!p.voyage||p.voyage?.trait==='drain')f.hp=Math.min(f.max,exact(f.hp+10));
    if(p.r===2&&h.mail!==10&&!(bellFork(p)&&p.path==='cliff'))u.poison=3;
    if(p.r===3||p.r===5&&!p.voyage)u.mp=Math.max(0,u.mp-(p.r===3?3:2))
   }
  }
  if(road(p))Roads.react?.(p,f,u,timely);
  if(timely&&p.w===10&&bellFork(p)){
   if(p.r===2){
    const n=Math.ceil(f.max*.055);
    hurt(f,n);add(p,'Thorns reflected · −'+n+' HP')
   }else if(p.r===3){
    for(const v of standing(p))restore(v,2);
    charge(p,u,25);add(p,'The stolen tide returns · 2 MP each · +25 Link')
   }else if(p.burst){
    f.steady=0;const n=Math.ceil(f.max*.065);hurt(f,n);
    add(p,'Burst reflected · −'+n+' HP')
   }
  }
  if(f.heavy&&habit(p,'rage'))f.dmg++;
  if(timely){
   const defender=u.guard?u:p.units.find(v=>v.id===u.covered-1);
   const g=get(defender.id),shield=g.shield;
   p.saved+=dmg;p.blocks++;
   const duel=pathRank(g,3);
   const gear=kit(g);
   if(gear.career)Careers.block(p,defender,f,gear,dmg);
   const ret=[2,8,12,17].includes(shield)||duel?exact(power(g)*(duel===2?2:1)*(1+((gear.counter||0)+(trained(g,4,1)?25:0))/100)):0;
   restore(defender,(shield===8?1:0)+(artifact(g)===0?2:0));
   if(pathRank(g,2)===2)heal(defender,4);
   if(shield===17)heal(defender,3);
   if(ret){
    if(shield===12)for(const enemy of live(p))hurt(enemy,ret);
    else hurt(f,ret);
    if(g.blade===11)f.venom=2;
    if(gear.echo){
     defender.counters=(defender.counters||0)+1;
     const echo=p.echoes?.find(spell=>spell.id!==g.id);
     if(defender.counters%3===0&&echo){
      const group=live(p);
      const victims=echo.all?group:[f.hp?f:group[0]].filter(Boolean);
      for(const victim of victims)hurt(victim,echo.n);
      if(victims.length)add(p,'Returning Tide · '+skills[echo.k]+' −'+echo.n)
     }
    }
   }
   if(defender.guardAuto){
    remember(p,g,1,dmg);
    if(!practice&&!g.firstBlock){
     const memory={id:g.id,foe:f.name,hp:display(dmg),day:S.day,route:isles(p)};
     g.firstBlock=memory;p.remembered=memory;
     journal(g.name+' remembered',f.name+' · Blocked '+memory.hp+' HP on Auto.','A:hero:'+g.id);
     if(!awayNow()&&typeof Hearth!=='undefined')toast(g.name+' remembered · '+memory.hp+' damage blocked!')
    }
   }
   discover(p,1);if(f.key==='slime')discover(p,0);
   charge(p,defender,32);
   add(p,g.name+' blocked '+dmg+' from '+f.name+(ret?' · riposte '+ret:'')+'.');
   if(!road(p)&&!charted(p)&&f.key==='slime'&&!S.a.lesson&&!p.offered&&g.id===0&&p.mode!==2&&!practice)lesson=true
  }else{
   const n=u.guard?Math.ceil(dmg/2):dmg;
   if(u.guard){
    p.saved+=dmg-n;
    if(u.guardAuto&&dmg>n)remember(p,h,1,dmg-n)
   }
   if(f.heavy){p.pounces++;p.lost+=n;if(habit(p,'drain'))u.mp=Math.max(0,u.mp-3)}
   if(habit(p,'frost'))u.chill=true;
   if(damage(p,u,n,f.name+(f.heavy?' pounce':'')))return
  }
 }
 for(const v of standing(p))if(v.poison>0){v.poison--;if(damage(p,v,3,'Poison'))return}
 if(!live(p).length)return clearWave(p);
 p.foes.forEach(f=>f.clock++);p.round++;intent(p);
 if(lesson){p.pause='learn';p.offered=true}
}
// Save the board before the whole friendly round. Training reuses this exact
// snapshot and combat resolver with local copies of gear, HP, MP and bonuses.
function snapshot(p){
 const heroes=p.units.map(u=>{
  const {drill,...h}=get(u.id);
  return clones(h)
 });
 const {foes,units,a,w,round,i,r,tide,link,pots,burst,hazards,voyage,chart,rank,echoes,road,grade,flag,stitch,path,goal,keen,boon,mission,horizon}=p;
 return {battle:clones({foes,units,a,w,round,i,r,tide,link,pots,burst,hazards,voyage,chart,rank,echoes,road,grade,flag,stitch,path,goal,keen,boon,mission,horizon}),
  heroes,moves:[],stop:S.a.plans[p.i].stop,potionOK:potion(p)?Math.min(S.a.plans[p.i].potions-p.pots,S.potions):0,bonds:Object.fromEntries(units.flatMap(u=>units.map(v=>[pairKey(u.id,v.id),bond(u.id,v.id)]))),
  bonuses:{heal:bonus('heal'),damage:bonus('damage')},
  kits:Object.fromEntries(heroes.map(h=>[h.id,clones(kit(h))])),
  artifacts:Object.fromEntries(heroes.map(h=>[h.id,artifact(h)]))}
}
function retry(check,original=false,presetID=-1,trial=null){
 const sample=clones(check);
 if(!original)for(const h of sample.heroes)h.rules=clones(h.id===presetID&&S.a.preset?S.a.preset:get(h.id).rules);
 if(trial)sample.heroes.find(h=>h.id===trial.id).rules=trial.rules;
 const p={...sample.battle,turns:0,damage:0,hits:0,lost:0,pounces:0,saved:0,blocks:0,log:[]};
 if(p.mission?.charted&&p.foes[0])p.foes[0].blocks=0;
 practice=sample;
 try{
  for(let i=0;i<p.units.length&&p.round===check.battle.round&&!p.done;i++){
   const move=original&&sample.moves?.[i];
   if(move){p.target=move.selected;turn(p,move.k,move.t,false,move.recipient)}
   else turn(p,null,0,true)
  }
  return p
 }finally{practice=null}
}
function teamMove(p,u,h,x){
 const v=linked(p,u),g=get(v.id),score=bond(h.id,v.id);
 const powerFactor=(score>=90?2:score>=30?1.5:1)*(h.blade===14?1.5:1);
 const n=exact((power(h)+power(g))*powerFactor*(1+((kit(h).link||0)+(trained(h,5,1)?15:0))/100));
 p.links=(p.links||0)+1;
 p.link=h.blade===14?25:0;
 for(const f of g.job==='Mage'?live(p):[x])hurt(f,n);
 if(g.job==='Ranger')for(const f of live(p))f.stun=true;
 if(g.job==='Knight')cover(p,u,true);
 for(const a of standing(p)){
  if(g.job==='Apprentice')restore(a,4);
  if(g.job==='Medic')heal(a,12);
  if(g.job==='Cook'){a.poison=0;a.buff=2;a.boost=6}
 }
 discover(p,5);
 return ' + '+g.name+' −'+display(n)+' · '+talent(g)
}
function turn(p,k,t=0,auto=false,recipient=null){
 if(!p||p.done||p.pause)return;
 const u=active(p),h=get(u.id);
 if(!practice&&(!p.check||p.round!==p.check.battle.round||p.w!==p.check.battle.w))p.check=snapshot(p);
 let lessonRule=null;
 if(auto){
  p.usedAuto=true;
  const a=decide(h,p,u);k=a.k;t=a.t;lessonRule=h.rules[a.index];
  a.notes.forEach(n=>add(p,n))
 }
 const why=reason(h,u,k,p);
 if(why){if(!auto)toast(why);return}
 if(!auto&&p.mode===2&&k!==9&&k!==8){p.mode=0;if(!practice)toast('Manual control · Tap Auto to resume')}
 if(!practice)p.check.moves.push({k,t,recipient,selected:auto?null:p.target});
 if(++p.turns>(charted(p)?720:350))return finish(p,'Turn limit reached');
 p.elapsed=0;
 if(auto)remember(p,h,k);
 if(!practice&&lessonRule&&h.apprentice&&!h.apprentice.first&&h.apprentice.rule.join()===lessonRule.join()){
  const first={day:S.day,route:isles(p),id:h.id,skill:skills[k]};
  h.apprentice.first=first;p.student=first;
  journal(h.name+' tried Pip’s lesson',skills[k]+' on Auto · '+first.route,'A:hero:'+h.id)
 }
 if(!practice)h.drill={...clones(p.check.battle),a:p.a,units:clones(p.units),foes:clones(p.foes),used:k};
 const critical=auto&&!practice?standing(p).filter(v=>projected(p,v)>=v.hp):[];
 let effect='';
 const xs=live(p),d=power(h)+(p.boon?.atk||0)+(p.round===1&&trained(h,1,1)?3:0)+(p.round===1?[0,2,5][pathRank(h,0)]:0)+(u.buff?u.boost:0)+(artifact(h)===2&&p.w%5===0?2:0);
 u.mp-=cost(h,k,u);u.chill=false;
 const byHP=xs.slice().sort((a,b)=>a.hp-b.hp);
 const target=t===1?xs.reduce((a,b)=>b.hp>a.hp?b:a):t===2?xs.find(f=>f.target===h.id&&f.heavy)||xs[0]:
  t===3?xs.find(f=>f.role===2)||byHP[0]:t===4?xs.slice().sort((a,b)=>b.arm-a.arm)[0]:
  t===5?xs.find(f=>f.target!==h.id&&f.heavy)||byHP[0]:t===6?xs.find(f=>f.venom)||byHP[0]:byHP[0];
 const selection=p.foes[p.target],chosen=!auto&&selection?.hp?selection:target;
 if(k===9){p.usedLink=true;if(p.w===10)p.bossLink=true}
 if(k>=2&&k!==8&&k!==9){p.casts??=[];if(!p.casts.includes(k))p.casts.push(k)}
 const stunned=xs.filter(f=>f.stun).length;
 let echoDamage=0;
 if(k>=10){
  const amount=exact(d*(trained(h,7,1)&&[15,17].includes(k)?1.15:1));
  effect=Atlas.cast(k,p,u,chosen,amount,{standing,live,hurt,heal,restore,cover,charge});
  if(u.guard)u.guardAuto=auto;
  if(k===15||k===17)echoDamage=exact(amount*(k===15?1.5:1));
 }else if(k===1){
  u.guard=true;u.guardAuto=auto;
  if(projected(p,{...u,guard:false})>=u.hp)discover(p,8);
  if(h.shield===4||pathRank(h,2))cover(p,u);
  effect=danger(p,u)?' · brace':' · halve incoming'
 }else if(k===9)effect=teamMove(p,u,h,chosen);
 else if([3,6,8].includes(k)){
  const targets=k===6||k===8&&pathRank(h,5)?standing(p):recipient!==null?[p.units.find(v=>v.id===recipient)]:k===8||t===1?[u]:[standing(p).sort((a,b)=>a.hp/a.max-b.hp/b.max)[0]];
  if(k===8){
   if(u.hp<u.max*.3)discover(p,7);
   if(!practice)S.potions--;else practice.potionOK--;
   p.pots++
  }
  if(k===3&&targets[0].hp<targets[0].max*.45)discover(p,3);
  const n=exact(((k===8?16+(pathPerk(p,4,true)?12:0):k===6?7:11)+flag(p,4)*5+Math.floor(h.lv/3)+(pathRank(h,4)&&k!==8?4:0))*bonus('heal')*(artifact(h)===1?1.25:1));
  for(const v of targets){
   heal(v,n);
   if(k===8&&pathRank(h,5)===2)restore(v,3);
   if(k!==8&&pathRank(h,4)===2||k===3&&artifact(h)===3)v.poison=0;
   if(k===6&&pathRank(h,9)){v.buff=2;v.boost=pathRank(h,9)===2?7:3}
  }
  if(k===3&&artifact(h)===3){
   const second=standing(p).filter(v=>v!==targets[0]).sort((a,b)=>a.hp-b.hp)[0];
   if(second)heal(second,4)
  }
  effect=' · +'+display(n)+' HP'
 }else{
  if(k===2&&xs.length>1)discover(p,2);
  if(k===5)discover(p,4);
  if(k===4&&!chosen.steady&&p.w%5===0)discover(p,6);
  for(const f of k===2||k===5?xs:[chosen]){
   const pierce=k===7||h.blade===6||k===0&&pathRank(h,6);
   let n=Math.max(1,d+[0,0,1,0,-1,-1,0,6][k]-(pierce?0:Math.max(0,f.arm-(pathPerk(p,3,false)?3:0)-(h.blade===18&&k===2?2:0))));
   if(h.blade===15&&[2,5].includes(k)&&p.round===1||h.blade===20&&xs.length===1)n+=4;
   n+=(roads()?.bonus(p,f)||0)+([2,5].includes(k)?2*flag(p,2):0);
   if((k===2||k===7)&&pathRank(h,10))n+=3;
   if(k===0&&pathRank(h,6)===2)n+=5;
   if(k===2&&f.venom&&h.blade===9)n*=2;
   if(!f.steady&&(k===4||k===5&&(h.spd>=6||pathRank(h,7))||!charted(p)&&p.r===0&&p.w===10&&f.heavy&&k===2)){
    f.stun=true;effect=' · stunned';
    if(h.mail===13)heal(u,2);
    if(pathRank(h,11))restore(u,1)
   }
   if(k===0&&h.blade===11||k===5&&pathRank(h,7)===2||[2,7].includes(k)&&pathRank(h,10)===2)f.venom=2;
   if(k===2||k===7){
    if(trained(h,7,1))n=exact(n*1.15);
    echoDamage=Math.max(echoDamage,exact(n))
   }
   const equipment=kit(h);
   if(equipment.career)n=Careers.strike(p,u,f,k,equipment,n);
   hurt(f,n);effect+=' −'+display(n);
   if(!f.hp&&pathRank(h,11)===2)restore(u,2)
  }
  charge(p,u,10+(trained(h,2,1)?5:0)+(artifact(h)===5?8:0))
 }
 if(echoDamage){
  p.echoes=[{id:h.id,k,n:echoDamage,all:k!==7},...(p.echoes||[]).filter(s=>s.id!==h.id)]
 }
 const stops=xs.filter(f=>f.stun).length-stunned;
 p.interrupts=(p.interrupts||0)+stops;
 const ambush=lessonRule&&usesAmbush(lessonRule);
 if(!practice&&ambush&&h.id===2&&!S.a.ambushFirst){
  S.a.ambushFirst={serial:p.serial,w:p.w,k,stops};
  p.gains.push(ambushReceipt())
 }
 if(critical.length){
  const count=critical.filter(v=>projected(p,v)<v.hp).length;
  if(count){
   const rec=S.a.counts[h.id+':'+k];
   rec.rescues=(rec.rescues||0)+count;
   if(lessonRule){
    const journal=S.a.diary??={},key=[h.id,...lessonRule].join(':');
    const lesson=journal[key]??={day:S.day||1,route:isles(p),wave:wave(p),count:0};
    lesson.count+=count;
    const line=h.name+' · '+conditionLabel(lessonRule[0])+' → '+skills[k];
    if(lesson.count===count)p.gains.push('First rescue · '+line);
    if(p.w===10)p.memory=line
   }
   add(p,skills[k]+' averted '+count+' knockout'+(count===1?'':'s')+'.')
  }
 }
 if(effects())Juice.move(p,u,k,chosen,effect);
 add(p,h.name+' · '+(ambush?'Ambush → ':'')+skills[k]+effect);
 p.target=null;
 if(p.reel&&p.reel.length<350)p.reel.push({
   label:p.log[0],enemy:p.foes[0].hp,allies:p.units.map(v=>v.hp),incoming:p.foes[0].target,blocked:p.foes[0].stun||p.units.find(v=>v.id===p.foes[0].target)?.guard
 });
 if(!live(p).length){
  if(k===9&&p.w===10)p.linkFinish=true;
  return clearWave(p)
 }
 const next=p.units.findIndex((v,j)=>v.hp&&j>p.a);
 if(next>=0)p.a=next;else foeTurn(p)
}
function offline(seconds){
 const ran=[];
 catchingUp=true;
 try{
  for(const p of S.a.list){
   if(!p||p.done||p.pause||p.mode!==2)continue;
   let left=Math.max(0,seconds)+p.elapsed;
   const before=p.turns;
   while(left>=1.55&&!p.done&&!p.pause){
    left-=1.55;
    turn(p,null,0,true)
   }
   p.elapsed=p.done||p.pause?0:left;
   if(p.turns!==before)ran.push({i:p.i,turns:p.turns-before,reason:p.done||p.pause||'traveling'})
  }
  return ran
 }finally{catchingUp=false}
}

// Only interrupt a live, guided outing once. Prove both outcomes with
// the same turn resolver, including what the other heroes do afterwards.
function crossfire(p){
 if(S.coach||S.flags.bell||S.flags.sawCrossfire||!S.flags.firstPair||p.r!==0||p.w>=10||p.w<6||charted(p)||p.mission)return false;
 const u=active(p);
 if(live(p).filter(f=>!f.stun&&f.target===u.id).length<2||projected(p,u)<u.hp)return false;
 const check=snapshot(p),hpAfter=trial=>retry(check,false,-1,trial).units.find(v=>v.id===u.id).hp;
 if(hpAfter()||!hpAfter({id:u.id,rules:[[8,1,0]]}))return false;
 S.flags.sawCrossfire=true;p.pause='crossfire';p.elapsed=0;
 journal('Two hits at once',get(u.id).name+' needs your call.','A:fight:'+p.i);
 return true
}
function tick(dt){
 for(const p of S.a.list){
  if(!p||p.done||p.pause||p.mode!==2)continue;
  if(modal.open&&page==='A:fight:'+p.i)continue;
  if((p.elapsed+=dt)<(S.fast?.78:1.55))continue;
  if(!crossfire(p))turn(p,null,0,true);
  if(page==='A:fight:'+p.i)render();
  chrome();save()
 }
}
const link=(id,t,k=-1,cls='',d=false)=>b('go:A:'+id,t,k,cls,d);
const btn=(id,t,k=-1,cls='',d=false,title='')=>b('A:'+id,t,k,cls,d,title);
const card=t=>'<div class="card">'+t+'</div>';
const row=t=>'<div class="row">'+t+'</div>';
const sub=t=>'<small class="muted">'+t+'</small>';
const grid=t=>'<div class="grid">'+t+'</div>';
const stack=t=>'<div class="stack">'+t+'</div>';
const title=t=>'<h3 class="gold">'+t+'</h3>';
const pick=(name,val,list)=>'<select aria-label="'+name+'" data-a="'+name+'">'+list.map((t,i)=>t?'<option value="'+i+'" '+(+val===i?'selected':'')+'>'+t+'</option>':'').join('')+'</select>';
function unit(h,label='',size=42){
 return face(h.face,size)+'<span class="grow"><b>'+h.name+'</b> · Lv '+h.lv+' '+h.job+'<br>'+sub(label||h.away||'Home')+'</span>'
}
function roster(list,action=h=>'go:A:hero:'+h.id){
 return stack(list.map(h=>b(action(h),unit(h),-1,'a-unit')).join('')||sub('Nobody here yet.'))
}
function hirePrice(){return 18+Math.floor(S.a.hire.id*1.8)}
const trainingHeadstart=()=>6*(guildApi()?.rank?.()||0);
// The roster and the guild hall are one page. Recruiting sits above the people
// it adds to.
function heroes(){
 const a=S.a,filter=a.filter||0,h=a.hire;
 const list=S.heroes.filter(h=>!filter||filter===1&&!h.away||filter===2&&h.away||h.job===ranks[filter-3]);
 const wanted=h?card(row(unit(h,'Speed '+h.spd+' · '+skills[native(h)]+(trainingHeadstart()?' · '+trainingHeadstart()+' mastery':'')))+
  grid(btn('seek:-1','‹ Prev class')+btn('seek:1','Next class ›'))+
  btn('hire','Hire '+h.name+' · '+hirePrice()+'g',19,'primary wide',S.gold<hirePrice()&&'Need '+(hirePrice()-S.gold)+' more gold.') ):sub('Every applicant has joined. Story recruits have reserved places.');
 return panel('Heroes · '+S.heroes.length,wanted+row('<b class="grow">Roster · '+S.heroes.length+' / 45</b>'+pick('roster',filter,['Everyone','At home','Away',...ranks]))+
  '<div class="a-roster">'+stack(list.map(h=>{const n=needs(h)[0];return b('go:A:hero:'+h.id,unit(h,n?'<b class="gold">'+n.text+'</b>':''),-1,'a-unit')}).join('')||sub('Nobody here yet.'))+'</div>',2)
}
const totals=h=>display(hp(h))+' HP · '+mp(h)+' MP · '+display(power(h))+' ATK · '+armor(h)+' DEF';
function hero(h){
 if(!h)return heroes();
 const label=h.lv===200?'Mastered':h.xp+' / '+need(h)+' XP';
 const fight=S.a.list.find(p=>p&&!p.done&&p.units.some(u=>u.id===h.id));
 const u=fight?.units.find(u=>u.id===h.id);
 const waits=needs(h);
 return panel(h.name,card(row(unit(h,(h.away||'Home')+' · '+label,56))+bar(h.xp,need(h))+
 '<p>'+[u?display(u.hp)+'/'+display(u.max):display(hp(h)),'HP ·',u?u.mp+'/'+u.mana:mp(h),'MP ·',display(power(h)),'ATK ·',armor(h),'DEF ·',h.spd,'SPD'].join(' ')+'</p>'+
 (h.away?b('go:'+locate(h),'Find at '+h.away,1,'wide'):'')+
 waits.slice(0,1).map(n=>b('tab:'+n.room+':'+h.id,n.text,4,'wide good')).join(''))+
 grid(b('tab:A:mastery:'+h.id,'Classes · '+jobXP(h)+' mastery',2)+b('tab:A:talents:'+h.id,'Talents',4))+
 (h.id&&S.built.includes('yard')?link('lessons:'+h.id,'Learn from Pip',13,'wide'):'')+
 (h.apprentice?.first?'<p class="memory">“I used '+esc(h.apprentice.first.skill)+' at '+esc(h.apprentice.first.route)+', just like Pip taught me.”</p>':'')+
 (h.firstBlock?'<p class="memory">“My first block on Auto? Day '+h.firstBlock.day+' at '+esc(h.firstBlock.route)+'. '+esc(h.firstBlock.foe)+', '+h.firstBlock.hp+' damage. I still remember.”</p>':'')+
 (typeof Careers!=='undefined'&&Hearth.openSea()?grid(b('go:C:hero:'+h.id,Careers.request(h),11)+b('go:C:kin:'+h.id,'Family & friends',2)):'')+
 card(title('Skills')+'<p>'+h.job+' · '+skills[native(h)]+' · '+info[native(h)]+'</p>'+sub('Borrow one more from any class this hero has learned.')+
 grid(h.learned.filter(k=>k!==native(h)).map(k=>btn('borrow:'+h.id+':'+k,skills[k],icons[k],h.borrow===k?'on':'',unavailable(h))).join('')||sub('Learn a second class under Classes.')))+
 relationships(h),4)
}
function build(k){
 return card('<p>'+(S.flags.outing?'Restore the '+(k==='yard'?'training yard':'smithy')+' in town.':'Complete your first outing to restore this building.')+'</p>'+b('go:build','Build',12,'wide'))
}
// What each hero is waiting for you to decide, and the room where you do it.
function needs(h){
 const list=[];
 if(!h||h.retired||h.away)return list;
 const rows=atlas()?atlas().talentRows.filter(([lv],i)=>h.lv>=lv&&!h.talents?.[i]).length:0;
 if(rows)list.push({room:'A:talents',text:plural(rows,'talent')+' to choose',token:'t'+h.id+'x'+rows});
 if(branch(h)<0&&jobXP(h)>=30)list.push({room:'A:mastery',text:'Choose a specialty',token:'p'+h.id+'x'+ranks.indexOf(h.job)});
 return list
}
function ready(){
 const a=S.a,last=a.history[0],out={'A:heroes':S.heroes.flatMap(h=>needs(h).map(n=>n.token)),'A:yard':Object.keys(a.book).map(j=>'l'+j)};
 if(a.hire&&S.gold>=hirePrice())out['A:heroes'].push('$h'+a.hire.id);
 if(last?.check)out['A:yard'].push('d'+last.serial);
 if(S.built.includes('smith'))out['A:smith']=weapons.map((_,j)=>j).filter(j=>j&&available(j)&&S.gold>=prices[j]&&!S.heroes.some(h=>h.bag.includes(j))).map(j=>'$w'+j);
 out.map=routes.map((_,r)=>r).filter(r=>r&&open(r)&&!cleared(r)).map(r=>'r'+r);
 if(atlas()?.ready())out['A:atlas']=['open'];
 return out
}
// Class, technique and long-term training share one school selector. Old
// action IDs still work, so a saved order never loses its learned attack.
const trainedForDash=h=>S.built.includes('yard')&&atlas()?.command(h)===10&&!h.rules.some(r=>r[1]===10)&&h.rules.length<roomFor(h);
function mastery(h,school){
 if(!h||h.retired)return heroes();
 const active=ranks.indexOf(h.job),paths=typeof Careers!=='undefined'&&S.careers?Careers:null;
 const schools=paths?.schools||ranks,j=schools[school]?+school:active;
 const xp=jobXP(h,active),course=courses[branch(h)],move=atlas()?.callings?.[h.calling]?.[3];
 const target=xp<30?'At 30 mastery, choose a specialty and learn a new move.':!course?'Choose your specialty below.':!move&&atlas()?'Equip a signature move below.':xp<75?'At 75, carry this specialty to another class.':xp<150?'At 150, strengthen '+course[0]+'.':course[2];
 const header=card(row(unit(h,[course?.[0],move,paths?.track(h)].filter(Boolean).join(' · ')||'1 mastery per wave'))+
  row('<span class="grow">'+bar(xp,150,'#f6bd50')+'</span>'+sub(xp+' / 150'))+
  '<p>'+(j===active?target:'Viewing '+schools[j]+'. '+h.name+' still fights as '+h.job+'.')+'</p>'+grid(b('tab:A:talents:'+h.id,'Talents',4,'mini')+
    (j!==active?b('tab:A:mastery:'+h.id,'Current class',2,'mini'):move&&trainedForDash(h)?btn('opening:'+h.id,'Plan '+move,13,'good mini'):link('rules:'+h.id,'Use in tactics',13,'mini'))));
 const menu='<details class="cc a-schools"><summary>Browse classes · '+schools[j]+'</summary><div class="cc-schools">'+schools.map((t,n)=>b('tab:A:mastery:'+h.id+':'+n,(active===n?'★ ':'')+t,-1,'mini '+(j===n?'on':''))).join('')+'</div></details>';
 const trained=S.built.includes('yard'),known=h.learned.includes(jobs[j]),level=j<6?jobXP(h,j):0,selected=branch(h,j);
 const skillsHere=j>=6?'':card(row(ico(icons[jobs[j]],30)+'<span class="grow"><b class="gold">'+ranks[j]+' · '+skills[jobs[j]]+'</b><br>'+sub(info[jobs[j]])+'</span>'+
  (active===j?'<b class="a-pill">Active</b>':btn('job:'+h.id+':'+j,known?'Switch':'Learn · 18g',-1,known?'good':'',(!trained||!!h.away||!known&&S.gold<18)&&(!trained?'Restore the practice yard.':unavailable(h)||'A new class costs 18 gold.'))))+
  '<p>'+sub(active===j?'Switch freely at home. Keep all learned skills.':level+' mastery · Switching keeps all your skills and training.')+'</p>'+
  (level>=30?'<div class="a-branches">'+[j*2,j*2+1].map(id=>{
   const [name,desc,ult]=courses[id],on=id===selected;
   return '<div>'+btn('special:'+h.id+':'+id,(on?'✓ ':'')+name,-1,'mini wide '+(on?'on':''),unavailable(h))+
    '<p>'+desc+'</p>'+sub('150 · '+ult)+(on&&active!==j&&level>=75?btn('passive:'+h.id+':'+id,h.passive===id?'Carried':'Carry passive',-1,'wide mini '+(h.passive===id?'good':''),unavailable(h)):'')+'</div>'
  }).join('')+'</div>':'<p class="gold">30 mastery · '+courses[j*2][0]+' or '+courses[j*2+1][0]+'</p>'));
 const techniques=atlas()&&j<6?Atlas.syllabus(h,ranks,j):'';
 const study=paths?paths.study(h,j):'';
 const lessons=techniques+study;
 return panel(h.name+' · Classes',header+(trained?'':build('yard'))+menu+skillsHere+
  (j<6&&level<30&&lessons?'<details class="card"><summary>Preview advanced training</summary>'+lessons+'</details>':lessons),13)
}
function relationships(h){
 const team=S.heroes.filter(g=>g!==h&&(!g.retired||bond(h.id,g.id))).sort((a,b)=>bond(h.id,b.id)-bond(h.id,a.id));
 return title('Bonds')+card('<b>Link attack</b>'+'<p>Share 8 waves to unlock a joint attack. At 30 it deals ×1.5 damage. At 90, double damage.</p>'+
 '<p>Attacks charge 10 and perfect blocks 32. At 100, Link with your closest standing partner. Their class adds a bonus.</p>'+sub('As partner · '+talent(h)))+
 (()=>{
  // Closest three first. A full guild has 44 more.
  const lines=team.map(g=>{
   const score=bond(h.id,g.id),next=score<8?8:score<30?30:90;
   return card(row(unit(g,talent(g))+'<b class="gold">'+score+' / '+(score<90?next:'★')+'</b>')+bar(Math.min(score,next),next,'#fa8e99'))
 });
  return lines.slice(0,3).join('')+(lines.length>3?'<details class="card"><summary>All bonds · '+lines.length+'</summary>'+lines.slice(3).join('')+'</details>':'')||sub('Recruit a teammate to start a bond.')
 })()
}
function lessons(h){
 const learned=S.a.book;
 const diary=Object.entries(S.a.diary||{}).filter(([k])=>+k.split(':')[0]===h.id);
 const memories=diary.map(([key,l])=>{
  const [,c,k]=key.split(':');
  return '<p>'+conditionLabel(c)+' → '+skills[k]+' · '+l.count+' saved<br>'+sub('First rescue · Day '+l.day+' · '+l.route+' · Wave '+l.wave)+'</p>'
 }).join('');
 const personal=h.id>0&&!h.retired&&S.built.includes('yard')?card(title('Study with Pip')+sub('Copy a single rule to the top of your program. Missing skills are skipped.')+
  get(0).rules.map(([c,k,t],j)=>btn('study:'+h.id+':'+j,conditionLabel(c)+' → '+skills[k],icons[k],'wide mini',h.rules.some(r=>r[0]===c&&r[1]===k&&r[2]===t)&&'This hero already knows that rule.')).join('')):'';
 return panel('Lesson Book',card(row(unit(h,'Teach a tactic · '+Object.keys(learned).length+' / '+lessonDefs.length+' found'))+
 '<p>Discover lessons in battle. Teaching adds one to the top of the hero’s program.</p>'+
 link('rules:'+h.id,'Check program',13,'wide'))+
 (S.flags.scout&&get(2)&&!get(2).retired?link('rules:2','Tansy’s lesson · Ambush',13,'wide'):'')+(memories?card(title('Lessons that saved someone')+memories):'')+personal+lessonDefs.map(([name,desc,[c,k]],j)=>{
  if(!learned[j])return card(sub('Locked · '+desc));
  const has=h.rules.some(rule=>rule[0]===c&&rule[1]===k);
  return card(row('<span class="grow"><b class="gold">'+name+'</b><br>'+sub(conditionLabel(c)+' → '+skills[k])+'</span>'+
   btn('learn:'+h.id+':'+j,has?'Known':'Teach',icons[k],has?'on':'good',(has||!!h.retired||!S.built.includes('yard'))&&(has?'Already learned. Edit it under Rules.':h.retired?'Choose an active hero.':'Restore the practice yard.')))+
   (missing(h,k)?sub('Borrow or learn '+skills[k]+' to use it.'):''))
 }).join('')+card(title('Auto record · '+h.name)+sub('A close call means this action prevented a predicted knockout.')+
 (skills.map((skill,k)=>{
  const rec=S.a.counts[h.id+':'+k];
  return rec?'<p>'+skill+' · '+rec.uses+' uses'+(rec.hp?' · '+display(rec.hp)+' HP saved':'')+(rec.rescues?' · '+rec.rescues+' close calls':'')+'</p>':''
 }).join('')||sub('Auto tracks uses, guards and close calls when a skill averts a lethal hit.'))),13)
}
function drill(p,presetID=-1,early=false){
 if(early&&p?.firstFall)p={...p,check:p.firstFall.check,failure:get(p.firstFall.id).name+' fell here. Try another response.'};
 if(!p?.check)return panel('Training yard',link('yard','Choose a lesson',13),13);
 const {units,foes,round,w}=p.check.battle;
 const names=units.filter(u=>u.hp).map(u=>get(u.id));
 const saved=S.a.preset&&names.find(h=>h.id===presetID);
 const fallen=early&&get(p.firstFall?.id);
 const lesson=fallen&&!S.coach&&!fallen.retired&&fallen.rules.length<10&&!fallen.rules.some(([c,k])=>c===13&&k===1);
 const alternative=lesson&&retry(p.check,false,-1,{id:fallen.id,rules:[[13,1,0],...fallen.rules]});
 const hpAfter=alternative&&alternative.units.find(v=>v.id===fallen.id)?.hp;
 const option=hpAfter&&!retry(p.check).units.find(v=>v.id===fallen.id)?.hp?
  '<div class="charter"><b>'+fallen.name+' survives with '+display(hpAfter)+' HP</b><p>“What if I guard when all the hits together would knock me down?”</p>'+
  btn('coach:'+fallen.id+':8','Teach Close call · Guard',7,'wide good')+'</div>':'';
 const replay=(original)=>{
  const sim=retry(p.check,original,presetID);
  const out=sim.done||(standing(sim).length?'Still standing':'Party fell');
  return card(title(original?'As played':saved?'Saved program · '+saved.name:'With today’s tactics')+row('<b class="grow">'+out+'</b>'+sub(display(sim.damage)+' HP lost'))+
   sim.units.map(v=>row(face(get(v.id).face,26)+'<span class="grow">'+bar(v.hp,v.max)+'</span>'+display(v.hp)+' HP')).join('')+
   sim.log.reverse().map(l=>'<small class="muted a-line">'+l+'</small>').join(''))
 };
 return panel('Training yard',card(title(isles(p)+' · Wave '+w+' · Round '+round)+
  '<p>'+p.failure+'</p>'+sub(foes.filter(f=>f.hp).map(f=>f.name+' '+display(f.hp)+' HP → '+get(f.target).name).join(' · '))+
  '<p>Try a different program. Same gear, skills and supplies as that round. Nothing earned or spent.</p>'+
  grid(names.map(h=>link('rules:'+h.id,h.name,13,'')).join(''))+
  (S.a.preset?'<p>Test your saved program without replacing any rules.</p>'+grid(names.map(h=>link((early?'fall:':'drill:')+p.serial+(saved===h?'':':'+h.id),saved===h?'Undo test':'Test · '+h.name,-1,saved===h?'on':'')).join('')):''))+
  option+replay(false)+replay(true)+link('logbook:'+p.serial,'Full report',11,'wide'),13)
}
const reefWeather=['swarm','armor','drain','frost','rage','storm'];
function hazardsFor(r,voyage,plan=null){
 if(plan)return [...new Set([...Atlas.risks(plan.chart,plan.rank,plan.escort&&!plan.checkpoint),...(guildApi()?.tide?.()||[]).map(k=>modifiers[k]).filter(Boolean)])];
 const region=voyage?.trait||(r===5?reefWeather[S.a.stats[5].win%reefWeather.length]:null);
 return [...new Set([...(guildApi()?.tide?.()||[]).map(k=>modifiers[k]),region].filter(Boolean))]
}
function hazardsText(hazards){
 return hazards.length?title('Rough water · +'+hazards.length*15+'% gold & XP')+hazards.map(k=>'<p>'+traits[k]+'</p>').join(''):''
}
const available=j=>j>=15?!!roads()?.won([3,7,15,19,27,31][j-15]):j>=12?cleared(4):j>=9?cleared(2):j>=6?S.flags.hill:j===5?S.flags.bell:true;
function smithChoice(h){
 for(const slot of ['blade','shield','mail']){
  const now=h[slot]||0,j=weapons.map((_,id)=>id).filter(id=>id&&slots[id]===slot&&available(id)&&!h.bag.includes(id)&&
   prices[id]>prices[now]&&prices[id]<=S.gold&&(slot!=='blade'||weapons[id][1]>weapons[now][1])&&
   (slot!=='mail'||protection(id)>protection(now)||id===16&&now===7))
   .sort((a,b)=>weapons[b][1]-weapons[a][1]||protection(b)-protection(a)||prices[b]-prices[a])[0];
  if(j>0)return j
 }
 return -1
}
function proposal(h,j){
 const slot=slots[j],next={...h,[slot]:j},now=h[slot];
 const stats=[['ATK',power],['DEF',armor],['HP',hp],['MP',mp]].map(([name,f])=>{
  const a=display(f(h)),b=display(f(next));
  return b===a?'':'<b>'+name+' '+a+' → '+b+'</b>'
 }).filter(Boolean);
 const compare=now||slot==='blade'?'Replaces '+weapons[now][0]+' · '+weapons[now][2]+'. Switch back for free.':'Fills an open slot.';
 return card(row(face(h.face,36)+'<b class="gold grow">'+h.name+' · '+weapons[j][0]+'</b><b>'+prices[j]+'g</b>')+
  '<p>'+weapons[j][2]+'</p>'+stats.join(' · ')+'<p>'+sub(compare)+'</p>')
}
function fittings(i){
 let left=S.gold;
 const batch=[];
 for(const id of S.a.plans[i].ids){
  const h=get(id);
  if(!h||h.away||h.retired)continue;
  const j=smithChoice(h);
  if(j<=0||prices[j]>left)continue;
  batch.push({h,j});left-=prices[j]
 }
 return batch
}
// Freeze both the item list and price. An expedition can finish while the
// preview is open. A second tap on the receipt cannot repeat the order.
let order;
function quote(items){
 if(!items.length||!S.built.includes('smith')||items.some(({h,j})=>!h||h.away||h.retired||!available(j)||h.bag.includes(j)))return;
 const total=items.reduce((n,{j})=>n+prices[j],0);
 const key=items.map(({h,j})=>h.id+'-'+j).join('_')+':'+total;
 order={items,total,key};
 pop(items.length===1?'Fit for '+items[0].h.name:'Fit the crew',items.map(({h,j})=>proposal(h,j)).join('')+
  '<p>'+S.gold+' → '+(S.gold-total)+' gold · Gear binds to its owner.</p>'+
  grid(b('close','Cancel')+btn('order:'+key,'Buy & equip · '+total+'g',-1,'primary',S.gold<total&&shortfall({gold:total}))))
}
function buy(h,j){
 if(!h||h.away||!S.built.includes('smith')||!available(j))return;
 if(j&&!h.bag.includes(j)){
  if(S.gold<prices[j])return;
  h.bag.push(j);S.gold-=prices[j];if(typeof P!=='undefined')P.gain('smith',6)
 }
 h[slots[j]]=j
}
function purchase(key){
 if(!modal.open||!order||order.key!==key||!S.built.includes('smith'))return;
 const {items,total}=order;order=null;
 if(total>S.gold||items.some(({h,j})=>get(h.id)!==h||h.away||h.retired||!available(j)||h.bag.includes(j))){
  closePop();toast('Your crew or supplies changed. Review the order again.');return
 }
 for(const {h,j} of items)buy(h,j);
 render();
 const again=followup();
 const trip=again?.verb==='Retry'&&S.a.list.find(q=>q?.failure&&q.serial===S.a.history[0]?.serial);
 pop('Equipped',items.map(({h,j})=>card(row(unit(h,weapons[j][0]+' · '+display(power(h))+' ATK · '+armor(h)+' DEF')))).join('')+
  '<p>'+total+' gold spent · '+S.gold+' left</p>'+
  grid(b('close','Done')+(trip?retryButton(trip):b('back','Return',-1,'primary'))));
 if(typeof Juice!=='undefined')Juice.cue('forge');else sound('coin')
}
function forge(h){
 if(!S.built.includes('smith'))return panel('Smithy',build('smith'),6);
 if(!h)return panel('Smithy',card('Choose a hero. A saber can end a fight one hit sooner. A buckler counters a well-timed block. Pair a Viper knife with an ally’s Spark pike to double their Arc damage.')+roster(S.heroes.filter(h=>!h.retired),h=>'go:A:forge:'+h.id),6);
 const pick=h.away?-1:smithChoice(h);
 return panel('Smithy · '+h.name,(h.away?card(unavailable(h)):'')+card(row(unit(h,'Temper '+(h.temper||0)+' · '+display(power(h))+' ATK · '+display(hp(h))+' HP')))+weapons.map((_,j)=>j).sort((a,b)=>Number(b===pick)-Number(a===pick)||Number(b>=15)-Number(a>=15)||(a>=15&&b>=15?b-a:0)).map(j=>{
  const [name,,desc]=weapons[j];
  const equipped=h[slots[j]]===j,own=h.bag.includes(j)||!j;
  if(!available(j))return '';
  return card(row(ico(slots[j]==='blade'?22:7)+'<div class="grow"><b>'+(pick===j?'Recommended · ':'')+name+'</b><br>'+sub(desc)+'</div>'+btn((own?'buy:':'quote:')+h.id+':'+j,equipped?'Worn':own?'Equip':'View · '+prices[j]+' G',-1,equipped?'on':own?'good':pick===j?'primary':'',(equipped||!!h.away||!own&&S.gold<prices[j])&&(equipped?'Already equipped. Choose another item to swap.':unavailable(h)||shortfall({gold:prices[j]})))))
 }).join('')+sub('Keepers on the bell roads unlock six new designs. Gear binds to its owner.'),6)
}
const stopRules=['Until victory or defeat','At next camp','After 10 shells','If anyone falls','After 15 shells'];
function route(r){
 const st=S.a.stats[r],name=routes[r],best=availableParty(),running=S.a.list.find(p=>p&&!p.done&&!charted(p)&&!p.voyage&&!p.mission&&p.r===r);
 let description=[(S.flags.bell?'The ferry bell is home.':'Bring back the ferryman’s bell.')+' '+(S.flags.scout?'Tansy is safe. Try Ambush in her Rules.':'Rescue Tansy on the cliffs at wave 8.'),'Lead the ram off the narrow pass to open the Hillpost shortcut.','A dragon’s shadow stretches over the old mill.','At low tide an underwater king opens the castle gates.','Meet the dragon that remembers your sword.','Every victory raises the water and the danger.'][r];
 const chapter=roads()?.next(r)??-1;
 return panel(name,(roads()&&r>=2&&r<=4&&open(r)?Roads.links(r):'')+card(title(boss[r])+'<p>'+description+'</p>'+sub('Best wave '+st.far+' · Wins '+st.win+(st.win?' · Best loss '+st.best+' HP':'')+(st.camp?' · Camp open':'')))+
 (open(r)?(r>=2?b('go:village:'+r,'Visit settlement',0,'wide'):''):card('Clear '+(r===2?'a crossing to Hillpost':routes[r-1])+' first.')),1,
 chapter>=0?b('go:A:roads:'+Roads.zone(chapter),'Continue · '+Roads.name(chapter),1,'primary wide'):open(r)?row((Hearth.two()?[0,1]:[0]).map(i=>status(i).busy?link('fight:'+i,'See '+crews[i],1,'grow'+(running?.i===i?' primary':'')):btn('route:'+i+':'+r,(best==null?'Plan ':'Send ')+crews[i],2,'grow'+(!running&&i===best?' primary':''))).join('')):'')
}
function charter(r,bells=G.tide?.()||[]){
 if(!G.orders)return -1;
 return G.orders.findIndex(([,key,,route],id)=>r===route&&!S.g.honors[id]&&bells.includes(key))
}
function charterPlan(id){
 if(id<0)return '';
 const [name,,,,task]=G.orders[id];
 return '<div class="charter"><b>'+name+' · +'+num(250*(id+1))+' gold</b><br>'+task+'</div>'
}
function planView(i){
 if(status(i).busy)return panel('Party on expedition',link('fight:'+i,'See '+status(i).label,2,'wide primary'),1);
 const plan=S.a.plans[i],r=plan.route,team=plan.ids.map(get).filter(Boolean);
 roads()?.prepare(plan);
 const map=onMap(plan),voyage=r===5?voyageAt(i):null,hazards=hazardsFor(r,voyage,map?plan:null);
 const mission=plan.horizon!=null?Horizons.battle(plan.horizon):null;
 if(plan.horizon!=null&&!mission)return panel('Expedition','<p>This expedition has moved on.</p>'+b('go:H:home','Return to the chart',1,'wide'),1);
 const rec=mission?records(plan):road(plan)?records(plan):map?Atlas.record(plan.chart,plan.rank):S.a.stats[r];
 const shortPath=road(plan)?track(plan,false):map?Atlas.track(plan,false):shortcuts[r],longPath=road(plan)?track(plan,true):map?Atlas.track(plan,true):detours[r];
 const custom=team.filter(h=>h.rules.some(r=>r[1]===8)).map(h=>h.name);
 const topUp=Math.max(1,Math.min(plan.potions-S.potions,Math.floor(S.gold/8)));
 const supplies='<div class="a-budget"><b>Potions · '+S.potions+' in bag</b>'+
  '<div class="row">'+[0,1,2,3].map(n=>btn('limit:'+i+':'+n,n?'Up to '+n:'Off',-1,'grow mini '+(plan.potions===n?'on':''),plan.goal===1&&'Remove the No potions challenge first.')).join('')+'</div>'+
  sub(plan.goal===1?'No potions challenge · disabled':!plan.potions?'Off for this trip. Choose a limit to allow healing.':'Auto drinks below 30% HP unless guarding. Shared limit per trip.'+(custom.length?' Own potion rules override this for '+custom.join(', ')+'.':''))+
  '</div>';
 const shortage=S.potions<plan.potions&&plan.goal!==1;
 const out=shortage&&!S.potions&&S.gold>=8;
 const refill=shortage?btn('restock:'+i,(S.potions?S.potions+' left':'Empty')+' · Buy '+topUp+' for '+8*topUp+'g',15,out?'grow primary':'grow a-stock',S.gold<8&&'Earn 8 gold first.'):'';
 const depart=shortage&&!S.potions?'Go without':!plan.potions||plan.goal===1?'Depart · Potions off':'Depart';
 const warnings=team.filter(h=>h.rules.some(([,k])=>missing(h,k)));
 // Who goes, where and Depart share the first screen. The roster opens in a
 // dialog, so a guild of 45 never pushes the other orders out of reach.
 const seats=[0,1,2].map(j=>{
  const h=team[j];
  if(!h)return j===team.length&&(j===0||S.heroes.some(x=>!x.retired&&!team.includes(x)))?
    btn('seat:'+i+':'+j,'<span class="a-plus">+</span><b>Add hero</b>',-1,'a-seat'):'';
  return btn('seat:'+i+':'+j,face(h.face,36)+'<b>'+h.name+'</b><small>'+(h.away||'Lv '+h.lv+' '+h.job)+'</small>',-1,'a-seat',false,'Change '+h.name)
 }).join('');
 const dest=mission?mission.name:road(plan)?Roads.name(plan.road):map?Atlas.active(plan).name:voyage?.name||(r===5?'Reef · Depth '+(1+S.a.stats[5].win):routes[r]);
 const foe=mission?mission.boss:road(plan)?Roads.captain(plan):map?Atlas.active(plan).leader:voyage?seaBoss[voyage.id]:boss[r];
 const tip=mission?mission.tip:road(plan)?Roads.tip(plan):map?'Review the trail before departing.':voyage?traits[voyage.trait]:threats[r];
 const active=team.some(h=>h.away);
 const meals=Math.min(S.lunch,team.length),cost=S.smokeLocation==='inn'?2:3;
 const pack=meals?'<span>Packs '+plural(meals,'lunch')+' · '+team.slice(0,meals).map(h=>esc(h.name)+' +'+(kit(h).career?.relics?.includes(7)?12:6)+' HP').join(', ')+'</span>':'';
 const banner=roads()?.banner(plan)||'',night=!mission&&r===4&&!map&&!road(plan)&&S.roads&&(rec.win||S.roads.prior[2]);
 const fold=(name,content,open=false)=>content?'<details class="plan-more" data-fold="'+name.split(' ')[0]+'"'+(open?' open':'')+'><summary>'+name+'</summary>'+content+'</details>':'';
 const challenge=mission||road(plan)||map||voyage?-1:charter(r);
 const conflict=challenge===0&&(plan.checkpoint||plan.campOrder===1||team.length<2);
 const waitingForTide=!mission&&!map&&!road(plan)&&r===0&&S.g?.honors&&!S.g.honors[0]&&S.g.ring.includes('ferry')&&challenge<0;
 const request=G.tale&&!mission&&!map&&!road(plan)&&!voyage&&team.find(h=>{const t=G.tale(h);return !t.done&&!t.met&&t.r===r});
 const trip=mission?Saga.brief(mission):map?Atlas.orders(i,plan):voyage?b('G:cancel:'+i,'Switch to Endless Reef',1,'wide'):road(plan)?Roads.briefing(plan)+link('roads:'+Roads.zone(plan.road),'Change road',1,'wide'):'';
 return panel(dest,'<div class="prep"><div class="forecast"><b>'+foe+'</b> · '+tip+'</div>'+
  '<div class="row heading"><b>'+crews[i]+'</b><span class="grow">'+sub('Tap a seat to change')+'</span>'+link('heroes','Recruit',2,'mini')+'</div>'+
  '<div class="a-seats">'+seats+'</div>'+
  (request?voices(request,'“'+G.tale(request).line+'”'):'')+
  (team.length===2&&!plan.ids.includes(2)&&get(2)&&!get(2).retired&&!get(2).away&&get(2).lv<=5?
   btn('join:'+i+':2:2','Bring Tansy · '+(get(2).rules.some(usesAmbush)?'Ambush ready':'Volley'),20,'wide good'):'')+
  (challenge>=0?charterPlan(challenge)+(conflict?'<p class="gold">Your current plan misses the charter. Pick wave 1, two or more heroes and the cliffs.</p>':''):waitingForTide?'<p>Low water · The last ferry needs a high-water departure.</p>':'')+
  (active?'<p class="gold">Swap or recall away heroes before leaving.</p>':'')+
  (warnings.length?'<p>Missing moves skip a rule. '+warnings.map(h=>link('rules:'+h.id,h.name,13)).join('')+'</p>':'')+
  '<div class="choices">'+(!mission&&rec.camp?btn('camp:'+i,plan.checkpoint?'Camp · Wave 6 ⇄':'Wave 1 ⇄ Camp',1,'mini'):'')+
  pick('mode',plan.mode,modes)+(!mission&&rec.camp?pick('campOrder',plan.campOrder,['Fork · Ask me','Short path','Long path']):'')+'</div>'+
  (rec.camp&&!mission?sub(plan.checkpoint?'Skip waves 1–5. Tap Camp for a full trip.':'Full trip · More XP and loot. Tap Wave 1 for a shorter trip.'):'')+
  (rec.camp&&!mission&&plan.campOrder?'<p>'+sub(plan.campOrder===1?shortPath+' · Skip wave 7':longPath+' · All waves')+'</p>':'')+
  (plan.campOrder===1&&[5,6].includes(plan.goal)?'<p class="gold">Challenge requires the long path · '+longPath+'</p>':'')+
  supplies+(pack||S.fish>=cost?row(pack+(meals<team.length&&S.fish>=cost?b('cook:1','Pack lunch · '+cost+' fish',24,'grow mini'):'') ):'')+
  fold('Route details',trip+(!mission&&hazards.length?hazardsText(hazards):''),!!mission)+
  fold('Banner & supplies',banner+(typeof Saga==='undefined'?'':Saga.plan(i)))+
  (mission?'':fold('Orders · '+(plan.goal?objectiveNames[plan.goal]:plan.stop?stopRules[plan.stop]:'Full trip'),
   (!road(plan)&&!map&&!voyage&&S.flags.bell?row('Route '+pick('route',r,routes.map((t,j)=>open(j)?t:''))):'')+
   (!rec.camp?row('Fork '+pick('campOrder',plan.campOrder,['Ask me','Short · '+shortPath,'Long · '+longPath])):'')+
   row('Return '+pick('stop',plan.stop,stopRules))+row('Extra goal '+pick('goal',plan.goal||0,['None',...objectiveNames.slice(1)]))+
   (plan.goal?'<p>'+objectiveDetail[plan.goal]+' +'+prizeFor(map?biome(plan):r,plan.goal)+' gold.</p>':'')+
   (night?btn('encore:'+i,'Nightfall · '+(plan.encore?'On':'Off'),10,'wide')+sub('One trip only. Ring a bell when the dragon grows stronger.'):'')+
   (rec.win&&!voyage?b('go:D:orders:'+i,'Dispatch orders',11,'wide'):'')+
   sub('Auto follows camp orders. New bosses wait for you.')))+
  '</div>'+
 '',2,row(refill+btn('launch:'+i,depart,2,out?'grow':'grow primary',(!team.length||team.some(h=>h.away)||(!mission&&(map?!Atlas.open(plan.chart,plan.rank):!open(r))))&&(!team.length?'Add a hero to the first seat.':team.some(h=>h.away)?'Swap out away heroes or wait for them to return.':'Clear the preceding route first.'))))
}
function seat(i,j){
 const plan=S.a.plans[i],team=plan.ids.map(get).filter(Boolean),now=team[j];
 const others=S.heroes.filter(h=>!h.retired&&!team.includes(h));
 pop(now?'Swap '+now.name:'Add a hero',
  (now?grid(link('hero:'+now.id,'Training',2)+link('rules:'+now.id,'Rules',13)+b('go:K:hero:'+now.id,'Gear',22)+btn('member:'+i+':'+now.id,'Leave home',0)):'')+
  (now?.away?Hearth.assignment(now):'')+
  (j===0?'<p>'+sub('The first hero leads the party.')+'</p>':'')+
  '<div class="stack">'+others.map(h=>h.away?Hearth.assignment(h):btn('join:'+i+':'+h.id+':'+j,unit(h),-1,'a-unit')).join('')+
   link('heroes','Hire a recruit',2)+'</div>')
}
function logs(p){
 return p.log.map((l,i)=>'<p class="'+(!i?'gold':'muted')+'">'+l+'</p>').join('')
}
function lessonFor(p){
 const w=p.worst;
 if(!w)return '';
 const h=get(w.id),j=w.heavy?1:8;
 const [c,k]=lessonDefs[j][2],known=h.rules.some(rule=>rule[0]===c&&rule[1]===k);
 return card(title('Biggest hit · Wave '+w.w)+'<p>'+w.via+' hit '+h.name+' for '+w.n+' HP.</p>'+
  sub(w.heavy?'Block it completely with Guard.':'Guard can halve a killing blow.')+
  '<p class="gold">'+conditionLabel(c)+' → '+skills[k]+'</p>'+
  (known?link('rules:'+h.id,'Check rule priority',13,'wide'):S.built.includes('yard')?
   btn('coach:'+h.id+':'+j,'Teach '+h.name,13,'wide good',!!h.retired&&'Choose an active hero.'):b('go:build','Light the forge to open the yard',12,'wide')))
}
// What would help a party most right now: a body in every seat, a rule for the
// hits that end runs, then better gear. Null when the only thing left is to go.
function remedy(i,lost){
 const plan=S.a.plans[i],team=plan.ids.map(get).filter(h=>h&&!h.away&&!h.retired);
 if(!S.built.includes('yard')||status(i).busy)return null;
 const idle=S.heroes.filter(h=>!h.retired&&!h.away&&!plan.ids.includes(h.id));
 if(team.length<3&&idle.length)return {title:'Bring '+idle[0].name+' along',text:plan.ids.length>team.length?'Swap out an away hero.':'The '+crews[i]+' have an empty seat.',to:'A:enlist:'+i,verb:'Add',icon:2};
 const lesson=[1,0].find(j=>S.a.book[j]),raw=lesson===undefined?null:team.find(h=>!h.rules.some(r=>r[1]===1)&&h.rules.length<10);
 if(raw)return {title:'Teach '+raw.name+' to guard',text:'“Every time it puffs up?”',to:'A:learn:'+raw.id+':'+lesson,verb:'Teach',icon:7};
 if(!lost)return null;
 if(team.length<3&&S.a.hire&&S.gold>=hirePrice())return {title:team.length===2?'Hire a third hero':'Hire '+S.a.hire.name,text:S.a.hire.name+' is looking for work.',to:'go:A:heroes',verb:'Meet',icon:2};
 if(S.built.includes('smith')){
  // A large upgrade on a teammate can beat a small one on the leader.
  const value=({h,j})=>slots[j]==='blade'?3*(weapons[j][1]-weapons[h.blade][1]):slots[j]==='mail'?
    4*(protection(j)-protection(h.mail))+(j===19?5:2):h.shield?2:6;
  const top=team.map(h=>({h,j:smithChoice(h)})).filter(o=>o.j>0).sort((a,b)=>value(b)-value(a))[0];
  if(top){
   const {h,j}=top;
   return {title:weapons[j][0]+' for '+h.name,text:weapons[j][2]+' · '+prices[j]+'g',to:'go:A:forge:'+h.id,verb:'Smithy',icon:6}
  }
 }
 return null
}
const lostLast=r=>['Party fell','An ally fell'].includes(S.a.history.find(p=>p.r===r&&!p.mission&&!(p.chart>=0)&&!p.voyage)?.done);
// The way forward after an outing, pinned under the report. A win leads to
// whatever it opened. A loss leads to the turn that lost it.
function onward(p,id){
 if(!p||!road(p)||p.done!=='Victory'||p.grade||!Roads.open(id)||Roads.zone(p.road)!==Roads.zone(id)||Roads.won(id))return false;
 const q=S.a.plans[p.i];
 return q.road===p.road&&q.mode===2&&!q.stop&&!q.goal&&q.potions<=S.potions&&!voyageAt(p.i)&&
  q.ids.join()===p.units.map(u=>u.id).join()&&q.ids.every(i=>!get(i).away&&!get(i).retired)
}
// Compare deliberate preparation with the crew at defeat. Loot, passive income
// and the XP earned in the failed attempt never count as changing the plan.
function loadout(i){
 const q=S.a.plans[i];
 return JSON.stringify([q.flag,S.roads?.stars?.[q.flag],q.ids.map(id=>{
  const h=get(id);
  return h&&!h.retired?[id,h.job,h.blade,h.shield,h.mail,h.borrow,h.paths,h.passive,h.talents,h.rules,h.temper,h.calling,artifact(h),kit(h)]:null
 })])
}
function rememberPrep(){
 for(const p of S.a.list)if(p?.failure&&!p.loadout)p.loadout=JSON.parse(loadout(p.i))
}
function rematch(p){
 const i=p.i,camp=!!p.failure&&!p.mission&&p.w>=6&&p.goal!==5&&!!records(p).camp;
 const to=p.mission?'X:send:'+p.horizon+':'+i:camp?'A:retryCamp:'+i+':'+p.serial:road(p)?'A:road:'+i+':'+p.road+':'+p.grade:p.voyage?'G:sail:'+p.voyage.id+':'+i:charted(p)?'A:chart:'+i+':'+p.chart+':'+p.rank:'A:route:'+i+':'+p.r;
 return {title:camp?'Retry from camp':'Try again',text:isles(p)+' · '+(camp?'Start at wave 6.':'Review your party before departing.'),to,verb:'Retry',icon:2}
}
const memo=new WeakMap();
function recovery(p){
 if(!p?.failure||status(p.i).busy)return;
 const i=p.i,plan=S.a.plans[i],team=plan.ids.map(get).filter(h=>h&&!h.retired&&!h.away);
 const key=loadout(i),again=rematch(p),m=memo.get(p);
 const changed=p.loadout&&JSON.stringify(p.loadout)!==key;
 const empty=team.length<plan.ids.length||!team.length;
 const basic=remedy(i,false);
 if(basic?.to==='A:enlist:'+i)basic.to+=':loss:'+p.serial;
 if(empty&&basic)return basic;
 if(plan.potions>p.cap&&!empty)return again;
 if(changed&&!empty)return {...again,text:'Crew updated · '+again.text};
 if(basic)return basic;
 // If a proven change still failed twice, show a lower-risk road before
 // suggesting the same purchase again. Match the same party and mission.
 const previous=S.a.history.find(q=>q.i===p.i&&q.serial<p.serial);
 const training=p.mission&&Horizons.training?.(p);
 if(training&&previous?.failure&&previous.horizon===p.horizon)return training;
 const choice=m?.key===key&&m.check===p.check?m.choice:counterplay(p);
 memo.set(p,{key,choice,check:p.check});
 if(!choice?.h&&p.cap===0&&!plan.potions&&p.goal!==1&&plan.goal!==1&&(S.potions||S.gold>=8))return {title:'Allow 2 potions',text:'Healing items were off. Auto drinks below 30% HP. Check your supplies before departing.',to:'A:limit:'+i+':2',verb:'Allow',icon:15};
 if(!S.built.includes('smith')||!S.built.includes('yard'))return {title:'Restore the town',text:'Open the smithy and practice yard for free.',to:'go:build',verb:'Build',icon:12};
 const help=remedy(i,true);
 if(help?.verb==='Meet')return help;
 const repeated=previous?.failure&&previous.horizon===p.horizon&&previous.road===p.road&&previous.r===p.r&&previous.chart===p.chart&&previous.voyage?.id===p.voyage?.id;
 const returned=road(p)&&p.road%4===3&&S.a.history.some(other=>other.serial<p.serial&&other.failure&&other.road===p.road&&other.grade===p.grade&&other.i===p.i);
 if((repeated||returned)&&!choice?.h){
  const alt=road(p)&&Roads.aid?.(p);
  if(alt)return alt;
  const batch=typeof Kit!=='undefined'&&Kit.fitCrew?.(p);
  if(batch&&(!help||batch.impact>=8))return batch;
 }
 // Keeper fights test the whole formation. Offer the complete, priced
 // fitting together instead of sending everyone to the forge separately.
 if(repeated||returned||road(p)&&p.road%4===3&&!choice?.h&&p.check){
  const offers=help&&fittings(i);
  if(offers?.length>1)return {title:'Review '+offers.length+' upgrades',text:offers.map(({h,j})=>h.name+' · '+weapons[j][0]).join(', ')+' · '+num(offers.reduce((n,{j})=>n+prices[j],0))+'g total.',to:'A:refit:'+i+':'+p.serial,verb:'Review',icon:6}
 }
 if(choice?.h&&(!repeated||!help))return {title:'Teach '+choice.h.name+' · '+choice.move,text:'In practice, this saved '+choice.saved+' with '+choice.hp+' HP. Tap to add the rule to Auto. You can undo it.',verb:'Teach',icon:13,to:'A:rescue:'+i+':'+choice.h.id+':'+choice.n};
 const spare=typeof Kit!=='undefined'&&Kit.suggest?.(team,p.lastFall?.id);
 if(spare&&(!help||spare.impact>=7))return spare;
 if(help)return help;
 if(training)return training;
 const local=p.mission&&Horizons.findHelp?.(p);
 if(local)return local;
 if(spare)return spare;
 if(p.goal!==1&&p.pots>=p.cap&&p.cap<3&&plan.potions===p.cap)
  return {title:'Allow '+(p.cap?p.cap+1:2)+' potions',text:'Your limit ran out. Auto can heal below 30% HP.',to:'A:limit:'+i+':'+(p.cap?p.cap+1:2),verb:'Allow',icon:15};
 const h=team.filter(h=>h.lv<200).sort((a,b)=>a.lv-b.lv)[0];
 if(h&&!p.mission&&p.r<=4&&!charted(p)&&!p.voyage){
  const last=road(p)?p.road:p.r>=2&&typeof Roads!=='undefined'?12*(p.r-1):0;
  let n=last-1;
  while(n>=0&&!Roads.won(n))n--;
  const route=n>=0?Roads.name(n):'Gull Beach';
  const to=n>=0?'A:road:'+i+':'+n+':0':'A:route:'+i+':0';
  return {title:'Train at '+route,text:h.name+' needs '+num(need(h)-h.xp)+' XP for Lv '+(h.lv+1)+'. Earn XP for every wave.',to,verb:'Train',icon:2}
 }
 return again
}
function followup(){
 const p=S.a.list.filter(x=>x?.failure&&!x.nell).sort((a,b)=>b.serial-a.serial)[0];
 if(!p||p.serial!==S.a.history[0]?.serial||p.units.some(u=>get(u.id)?.away))return;
 if(S.coach)return {title:'Return to camp',text:crews[p.i]+' · '+p.done,to:'go:A:fight:'+p.i,verb:'Camp',icon:2,story:isles(p)};
 return {...recovery(p),route:p.mission?undefined:p.r,story:isles(p)}
}
function defeated(p,archived){
 const again=rematch(p),help=!archived&&recovery(p);
 const next=help&&help.to!==again.to?b(help.to,help.title,help.icon,'grow primary'):'';
 return row(next+b(again.to,again.title,2,next?'grow':'grow primary',status(p.i).busy&&'Wait for '+crews[p.i]+' to return.'))
}
function after(p,archived){
 if(p.failure&&!p.nell)return defeated(p,archived);
 if(p.mission){
  const ahead=p.done==='Victory'&&p.horizon>=100&&p.horizon<124&&Horizons.next();
  return row(b('go:'+p.mission.back,'Journal',1,ahead?'grow':'grow primary')+
   (ahead?b(ahead.to,ahead.verb+' · '+ahead.title,1,'grow primary'):p.done==='Victory'?'':b('X:send:'+p.horizon,'Try again',2,'grow')))
 }
 const i=p.i,t=charted(p)&&Atlas.active(p),busy=status(i).busy;
 const replay=rematch(p).to;
 const same=b(replay,p.voyage?'Replay '+p.voyage.name:p.done==='Victory'?'Go again':'Try again',2,archived?'grow primary':'grow',busy&&'Wait for '+crews[i]+' to return.');
 if(archived)return row(same);
 const win=p.done==='Victory',goal=typeof Places==='undefined'?null:Places.story();
 let ahead='';const help=win?null:remedy(i,true);
 if(help?.to==='A:enlist:'+i&&!t&&!p.voyage)help.to+=':'+p.r;
 if(win&&road(p)){
  const z=Roads.zone(p.road),n=Roads.unfinished(p.r);
  if(!p.grade&&Roads.branch?.(p.road))return row(link('roads:'+z,'Which road first?',1,'grow')+same);
  if(onward(p,n))return row(btn('road:'+i+':'+n+':0','Plan · '+Roads.name(n),1,'grow primary')+
   btn('onward:'+i+':'+n,'Depart · '+Roads.name(n),2,'grow good'));
  ahead=p.grade?link('roads:'+z,'Bell roads',1,'grow primary'):
   n>=0&&Roads.zone(n)!==z?link('roads:'+Roads.zone(n),'On to '+Roads.land(n)[0],1,'grow primary'):
   n>=0?btn('road:'+i+':'+n+':0','Plan · '+Roads.name(n),1,'grow primary',busy&&'Wait for this crew to return.'):
   btn('route:'+i+':'+p.r,'On to '+routes[p.r],2,'grow primary',busy&&'Wait for this crew to return.')
 }else if(win&&p.voyage){
  ahead=b('go:G:port:'+p.voyage.id,'Visit port',1,'grow primary')
 }else if(t&&win&&p.rank===0){
  const next=Atlas.progress().next;
  if(next!==t.id)ahead=btn('chart:'+i+':'+next+':0','On to '+Atlas.trails[next].name,1,'grow primary')
 }else if(win&&!p.voyage&&!t&&goal&&goal.route!==p.r)
  ahead=b(goal.to,goal.to.startsWith('A:route:')?'On to '+routes[goal.route]:goal.to==='go:G:ending'?'Read Pip’s letter':goal.title,goal.icon,'grow primary');
 else if(help&&S.flags.outing)ahead=b(help.to,help.title,help.icon,'grow primary');
 else if(!win&&p.check)ahead=S.built.includes('yard')?link('drill:'+p.serial,'Replay that turn',13,'grow primary'):goal?b(goal.to,goal.title,goal.icon,'grow primary'):'';
 return row(ahead+(ahead?same:same.replace('class="grow"','class="grow primary"')))
}
// Use the recorded party, resources and enemy intent, never today's stats.
// Only offer a change if it actually saves a hero in the recorded round.
function counterplay(p){
 if(p.done==='Turn limit reached'||!p.check?.heroes||!p.check.battle||!S.built.includes('yard'))return;
 const test=trial=>retry(p.check,false,-1,trial);
 const base=test();
 if((!base.done||base.done==='Wave cleared')&&standing(base).length>standing(p).length)return {solved:true};
 for(const u of p.check.battle.units){
  const h=get(u.id);if(!u.hp||!h||h.retired||h.away)continue;
  for(const n of [1,5,3,7,8,6]){
   const [when,k,t]=lessonDefs[n][2];
   if(missing(h,k)||k===8&&!p.check.potionOK)continue;
   const rules=h.rules.filter(r=>r[0]!==when||r[1]!==k);
   if(rules.length>=10)continue;
   rules.unshift([when,k,t]);
   const sim=test({id:u.id,rules});
   if(sim.done&&sim.done!=='Wave cleared')continue;
   const rescued=standing(sim).find(v=>!base.units.find(a=>a.id===v.id)?.hp&&!p.units.find(a=>a.id===v.id)?.hp);
   if(rescued&&standing(sim).length>standing(base).length)
    return {h,n,rules,move:conditionLabel(when)+' → '+skills[k],saved:get(rescued.id).name,hp:display(rescued.hp)}
  }
 }
}
function lossReview(p,archived){
 if(!p.failure)return '';
 const fall=p.lastFall,held=p.foes.filter(f=>f.hp>0),boss=p.w%5===0&&p.foes[0]?.hp?p.foes[0]:null;
 const remaining=held.reduce((a,f)=>a+f.hp,0),full=sum(p.foes,'max');
 const prev=S.a.history.find(x=>x.serial<p.serial&&x.r===p.r&&x.horizon===p.horizon&&x.chart===p.chart&&x.rank===p.rank&&x.voyage?.id===p.voyage?.id&&(x.road??-1)===(p.road??-1)&&(x.grade||0)===(p.grade||0)&&x.failure);
 const comparable=prev&&p.w===prev.w&&boss&&prev.foes[0]?.name===boss.name;
 const closer=comparable?display(prev.foes[0].hp)-display(boss.hp):0;
 const repeated=comparable&&!closer;
 const gain=prev&&p.w>prev.w?'Reached wave '+wave(p)+' after falling on '+wave(prev)+'.':closer>0?closer+' HP closer than last time.':'';
 const note=fall&&p.done!=='Turn limit reached'?get(fall.id).name+' had '+fall.hp+' HP. '+fall.via+' dealt '+fall.n+'.':p.failure;
 const depleted=p.log.find(x=>x.includes('Cure skipped')&&x.includes('MP'));
 const help=!archived&&!p.nell&&recovery(p);
 const choice=!archived&&(memo.get(p)?.key===loadout(p.i)?memo.get(p).choice:counterplay(p));
 const training=!archived&&p.mission&&Horizons.training?.(p);
 const plan=S.a.plans[p.i],first=p.nell;
 let hint=fall?.heavy?'Guard the windup to block the whole hit.':p.w===10?adviceBoss(p):'A Buckler hits back when you guard a pounce.';
 if(p.done==='Turn limit reached')hint='Use more attacks. Put Guard behind a condition instead of Always.';
 else if(first)hint='Nell can stun enemies with Bash. Bring her along from the campfire.';
 else if(p.goal===1)hint='The No potions challenge blocks healing items. Turn it off to use your supplies.';
 else if(repeated)hint='Same boss HP as last time. '+(p.skipped?'Start at wave 1 for more XP, or try matching gear from Equipment.':'Try a matching set under Equipment. Two, four and six pieces unlock bonuses.');
 else if(p.pots>=p.cap&&p.cap<3&&p.cap>0&&plan.potions===p.cap)hint='You hit the potion limit. Allow one more on the next attempt.';
 else if(road(p)&&p.w===10&&p.units.some(u=>get(u.id).blade>=6))hint=Roads.tip(p)+' '+(p.path==='sand'?'Try '+track(p,true)+' at camp. '+Roads.fork(p)[1]:'Try '+track(p,false)+' at camp. '+Roads.fork(p)[0]);
 else if(bellFork(p)&&p.w===10)hint=bossTip(p)+' Try '+track(p,p.path==='sand')+' at camp. '+bellFork(p)[p.path==='sand'?1:0];
 else if(depleted)hint='Cure ran out of MP. Potions still work with an empty MP bar.';
 else if(fall?.via==='Poison')hint=road(p)||charted(p)?'Try Night cap at the smithy to resist poison.':'Guard the Drake’s pounce to prevent poison.';
 else if(p.path==='sand'&&p.w===8)hint='Try '+track(p,true)+' at camp for a smaller wave 8.';
 const equipment=repeated&&!archived&&typeof Kit!=='undefined'?b('go:K:bag','Compare spare gear',22,'wide mini'):'';
 const crew=(!archived&&p.goal!==1&&!first&&help?.verb!=='Allow')?(
  !plan.potions?btn('limit:'+p.i+':2','Enable 2 potions for next trip',15,'wide good'):
  S.potions<plan.potions?btn('restock:'+p.i,'Buy '+Math.max(1,Math.min(plan.potions-S.potions,Math.floor(S.gold/8)))+' · 8 gold each',15,'wide',S.gold<8&&'Earn 8 gold first.'):
  p.pots>=plan.potions&&plan.potions<3?btn('limit:'+p.i+':'+(plan.potions+1),'Allow '+(plan.potions+1)+' potions next trip',15,'wide good'):
  p.bag<plan.potions||plan.potions>p.cap?sub('Ready · '+S.potions+' in bag · Up to '+plan.potions+' next trip'):
  ''):'';
 const budget=p.cap!=null?'Used '+p.pots+' of '+(p.goal===1?0:p.cap)+' allowed potions · '+p.bag+' left in bag at defeat.':'';
 return '<div class="card a-loss">'+title('Last hit · Wave '+progressText(p))+'<p>'+note+'</p>'+
  (boss?row('<b class="grow">'+boss.name+'</b><b>'+display(boss.hp)+' / '+display(boss.max)+' HP</b>')+bar(boss.hp,boss.max,'#ff927a')+
   (held.length>1?sub('Also fighting · '+held.slice(1).map(f=>f.name+' '+display(f.hp)+' HP').join(', ')):''):
   held.length?row('<b class="grow">'+plural(held.length,'foe')+' left</b><b>'+display(remaining)+' / '+display(full)+' HP</b>')+bar(remaining,full,'#ff927a'):'')+
  (gain?'<p class="gold">'+gain+'</p>':'')+
  '<p class="a-kept">Kept +'+p.gold+' gold · +'+p.xp+' XP each</p>'+sub(budget)+'</div>'+
  (!archived?'<div class="card a-retry">'+title('Next attempt')+(help?'<p><b>'+help.title+'</b> · '+help.text+'</p>':'')+
   (training&&training.to!==help?.to?'<p>'+training.text+'</p>'+b(training.to,training.title,training.icon,'wide'):'')+
   '<p>'+hint+'</p>'+equipment+crew+
   (choice?.solved?'<p class="gold">Your current tactics survived that round in practice.</p>':
   choice&&help?.verb!=='Teach'?'<p>In a replay, putting this rule first for '+choice.h.name+' kept '+choice.saved+' at '+choice.hp+' HP.</p>'+
    btn('rescue:'+p.i+':'+choice.h.id+':'+choice.n,choice.h.name+' · '+choice.move,13,'wide good')+sub('Tap to teach it. You can undo this.'):'')+
    (p.check&&S.built.includes('yard')?link('drill:'+p.serial,'Compare the last round',11,'wide mini'):'')+'</div>':
   p.check?link('drill:'+p.serial,'Replay that turn',13,'wide'):'')
}
function result(p,archived=false){
 const i=p.i;
 const t=charted(p)&&Atlas.active(p);
 const piece=typeof Kit!=='undefined'&&p.findId&&Kit.find?.(p.findId);
 const drop=piece?'<div class="j-reveal" style="--color:'+piece.color+'">'+b('go:K:item:'+piece.id,Kit.sprite(piece.id)+'<span class="grow">'+esc(piece.name)+'<br><small>'+esc(piece.rarity)+' · Inspect</small></span>',-1,'wide')+(archived?'':Kit.quick?.(piece.id,p.units)||'')+'</div>':'';
 const deciding=archived?[]:p.units.map(u=>get(u.id)).filter(h=>needs(h).length);
 const bell=p.bell!=null&&guildApi()?.bells?.[p.bell];
 const recovered=bell?'<div class="card a-bellPrize">'+row(ico(10,36)+'<b class="gold grow">'+bell[1]+' bell recovered</b>')+
  '<p>'+bell[4]+'</p>'+sub('Optional tides raise the danger for +15% gold and XP per danger.')+
  b('go:G:bell:'+p.bell,'Visit the '+bell[1]+' bell',10,'wide good')+'</div>':'';
 const intro=archived?'':(p.nell?card(row(face(2,42)+'<div class="grow"><b class="gold">Nell joined · Knight</b><br>'+sub('Take Nell along at the campfire.')+'</div>')):'')+
 (p.scout?ambushLink(true):'')+
 (p.unread?btn('read:'+i,'Mark report read',11,'wide mini'):'');
 const lessons=(p.discoveries||[]).filter(j=>lessonDefs[j]);
 const newRules=lessons.length?card(title('New tactics')+lessons.map(j=>{
  const [name,,[c,k]]=lessonDefs[j];
  return '<p><b>'+name+'</b><br>'+sub(conditionLabel(c)+' → '+skills[k])+'</p>'
 }).join('')+(S.built.includes('yard')?link('yard','Teach at the practice yard',13,'wide'):'Restore the practice yard to teach these rules.')):'';
 const closing=p.chapterEnding?card(row(ico(11,30)+'<b class="gold">'+(p.horizon===19?'The First Wish':'A letter from Moss')+'</b>')+'<p>'+esc(p.chapterEnding)+'</p>'):'';
 const lastHit=lossReview(p,archived||!!S.coach);
 return panel(isles(p)+' · '+p.done,lastHit+closing+recovered+(!archived&&road(p)&&typeof Saga!=='undefined'?Saga.areaLink(Roads.zone(p.road)):'')+(road(p)&&p.done==='Victory'?Roads.result(p,archived,!archived&&onward(p,Roads.unfinished(p.r))):'')+intro+drop+card(title('Wave '+progressText(p))+'<p>'+p.fact+'</p>'+
 '<p>+'+p.gold+' gold · +'+p.shells+' shells · +'+p.xp+' XP each</p>'+(p.shells&&!S.flags.hill?'<p>'+sub('Shells pay for training and workshop orders in town.')+'</p>':'')+sub(p.units.map(u=>get(u.id).name+' Lv '+u.end+(u.end>u.lv?' ↑':'')).join(' · '))+
 '<p>'+plural(p.pots,'potion')+' used. Rested at the inn.</p>'+p.loot.map(t=>'<p class="gold">'+t+'</p>').join(''))+
 (!archived&&!p.mission&&!road(p)&&!t&&atlas()&&p.r===4&&p.done==='Victory'&&S.a.stats[4].win===1?card(title('A second map')+'<p>The school atlas opens at last. Its roads run beyond the Sound, alongside the voyages and the Reef.</p>'+link('atlas','Open atlas',1,'wide')):'')+
 (deciding.length?b(deciding.length===1?'go:'+needs(deciding[0])[0].room+':'+deciding[0].id:'go:A:heroes',deciding.map(h=>h.name).join(', ')+(deciding.length===1?' has':' have')+' something to choose',4,'wide'):'')+
 newRules+(p.check&&!S.coach?lessonFor(p):'')+
 (Object.keys(p.saves||{}).length?card(title('Auto saves')+Object.entries(p.saves).map(([key,n])=>{
   const [id,k]=key.split(':');return '<p>'+get(id).name+' · '+skills[k]+' saved '+display(n)+' HP</p>'
 }).join('')):'')+
 (p.reel?.length?btn('replay:'+p.serial+':0','Replay · '+captain(p),13,'wide good'):'')+
 title('Turn log · newest first')+logs(p),11,archived?after(p,true):b('back','Back to camp',2,'wide'))
}
function entry(n){return S.a.history.find(p=>p.serial===n)||S.a.list.find(p=>p?.serial===n&&p.done)}
function reel(p,n){
 if(!p?.reel?.length){closePop();toast('Replay expired.');return}
 const frame=p.reel[n],f=p.foes[0];
 if(!frame)return;
 const peak=p.reel.reduce((best,x,i,list)=>{
  const hit=(i?list[i-1].enemy:f.max)-x.enemy;
  return hit>best.hit?{hit,index:i}:best
 },{hit:0,index:0});
 const rescue=p.reel.findIndex(x=>x.allies.some((v,i)=>v>0&&v<.25*p.units[i].max));
 const jump=(i,label)=>btn('replay:'+p.serial+':'+i,label,-1,'mini grow '+(n===i?'on':''));
 pop(captain(p)+' · '+(n+1)+' / '+p.reel.length,card(
   title(frame.label)+row('<b class="grow">'+captain(p)+'</b>'+display(frame.enemy)+' HP')+bar(frame.enemy,f.max,'#ff967b')+
   '<p>'+sub((frame.blocked?'Blocked':'Aiming at')+' · '+get(frame.incoming).name)+'</p>'+
   p.units.map((u,i)=>row(face(get(u.id).face,28)+'<div class="grow">'+bar(frame.allies[i],u.max)+'</div>'+display(frame.allies[i])+' HP')).join(''))+
   row(jump(0,'Start')+(rescue>=0?jump(rescue,'Low HP'):'')+jump(peak.index,'Big hit')+jump(p.reel.length-1,'End'))+
   grid(btn('replay:'+p.serial+':'+(n-1),'Previous',-1,'',n===0&&'This is the first turn.')+btn('replay:'+p.serial+':'+(n+1),'Next',-1,'primary',n===p.reel.length-1&&'This is the last turn.'))+
   '<p>'+sub(n===p.reel.length-1?p.done:'Health after each ally’s command, before the enemy responds.')+'</p>')
}
// The earlier chapter keepers teach the mechanic that each bell tests.
function bellFork(p){
 if(!S.roads||p.mission||road(p)||charted(p)||p.voyage||p.r<2||p.r>4)return null;
 return [
  ['Poison the Drake for 5 rounds.','Keep everyone safe from the Drake’s poison.'],
  ['Start the King with Link full for a paired attack.','Regain 2 MP each round against the King.'],
  ['Stun the Dragon on its first burst.','A shelter absorbs 8 damage from every burst.']
 ][p.r-2]
}
function bossTip(p,h,u){
 if(shepherd(p)){
  const f=p.foes[0];
  if(p.pause==='boss')return 'Guard two pounces to turn it toward the gate. Stuns interrupt the charge. '+(p.path==='sand'?'A missed block resets the count.':'The fence saves each turn.')+(S.flags.ramBounty?'':' First time · +90g');
  if(f.stun)return 'Stunned · A stunned ram can’t turn. Let it charge to guide it.';
  if(shielded(p,f))return f.turns?'Gate in sight! Keep the charge going.':'On track. Avoid stunning it now.';
  return (f.turns?'1/2 · One more block':(p.path==='sand'?'0/2 · Block two pounces in a row':'0/2 · Block two pounces'))+' to guide it home.'
 }
 if(p.mission?.charted&&p.mission.story>=0&&Horizons.tell)return Horizons.tell(p);
 if(bellFork(p)&&p.w===10&&!p.night){
  if(p.r===2)return 'Guard the pounce to turn its thorns back on the Drake. A miss heals it.'+(p.path==='cliff'?' You are safe from poison.':'');
  if(p.r===3)return 'Block a pounce to restore 2 MP to everyone and charge Link. A hit drains 3 MP.';
  return 'Every third round, Guard the burst to reflect it. At half HP, choose a bell.'
 }
 if(p.mission?.role===11){
  const f=p.foes[0],n=live(p).length-1;
  return !f.hp?'Finish the remaining guards.':n?f.name+' hits for +'+(3*n)+'. Defeat its guards first.':'No guards left. The attack bonus is gone.'
 }
 if(p.night)return 'Nightfall · +10 enemy damage. '+skyBells[p.night-1]+' bell rang.';
 if(road(p)&&p.foes.slice(1).some(f=>f.role===2)&&!live(p).some(f=>f.role===2))
  return live(p)[0]?.heavy?'Healer down. Block the pounce.':'Healer down. Press the attack.';
 if(charted(p)||p.r!==0)return adviceBoss(p);
 const f=live(p)[0];
 if(f?.stun)return 'Stunned · Attack to save MP.';
 if(!f?.steady&&f?.heavy&&!reason(h,u,2,p))return 'Arc stuns this pounce.';
 if(!f?.steady&&!reason(h,u,4,p))return 'Bash can stun Bell Jelly.';
 if(danger(p,u))return 'Guard to block the pounce.';
 if(!reason(h,u,3,p)&&standing(p).some(v=>v.hp<v.max*.45))return 'Cure can heal a wounded ally.';
 return 'Attack now. Guard incoming pounces.'
}
// The first Sky Dragon fight comes back to what the crew brought home.
// Pause between rounds, before any new ally command or practice snapshot.
const skyBells=['Ferry','Hedge','Drowned'];
function nightfall(p){
 const f=p.foes[0];
 if(!p.night&&f.hp>0&&f.hp*2<=f.max&&(p.encore||!S.a.stats[4].win&&!S.roads.prior[2])){
  p.pause='night';p.elapsed=0;
  journal('Nightfall','The Sky Dragon calls. Choose a bell to answer.','A:fight:'+p.i)
 }
 if(p.hush){f.stun=true;p.hush--}
}
function ring(p,j){
 if(p?.pause!=='night'||!skyBells[j])return;
 const f=p.foes[0];
 p.night=j+1;p.pause='';p.elapsed=0;f.dmg+=10;
 if(j===0){f.stun=true;p.hush=1}
 if(j===1)hurt(f,Math.ceil(f.max*.15));
 if(j===2)for(const v of p.units){
  v.hp=Math.min(v.max,exact(v.hp+30));restore(v,6)
 }
 p.a=p.units.findIndex(u=>u.hp>0);
 const line=skyBells[j]+' bell · '+['The dragon misses two rounds.','The thorns tear through its wings.','The crew rises to the chorus.'][j];
 p.gains.push(line);add(p,line);sound('win');
 if(!f.hp)clearWave(p)
}
function summit(p){
 const f=p.foes[0];
 const choice=(j,effect)=>btn('ring:'+p.i+':'+j,'<span><b>'+skyBells[j]+' bell</b><br>'+sub(effect)+'</span>',10,'wide');
 return panel('Starfall Peak · Nightfall',
  '<div class="r-band">'+Roads.art(8)+'<div><small>THE LAST BELL</small><strong>Nightfall</strong></div></div>'+
  card(row('<b class="grow">Sky Dragon</b>'+display(f.hp)+' / '+display(f.max)+' HP')+bar(f.hp,f.max,'#fe927a')+
   '<p>The dragon folds its wings over the stars. Three bells ring inside the old shield.</p>'+
   row(p.units.map(v=>'<div class="grow">'+face(get(v.id).face,28)+' '+get(v.id).name+'<br>'+sub(display(v.hp)+' / '+display(v.max)+' HP')+'<br>'+sub(v.mp+' / '+v.mana+' MP')+'</div>').join('')))+
  '<p>Each hit now deals 10 more damage. Ring one bell to answer.</p>'+
  stack(choice(0,'Stop its next two turns.')+choice(1,'Deal '+Math.ceil(f.max*.15)+' damage now.')+choice(2,'Revive anyone down. All gain 30 HP and 6 MP.'))+
  '<p>'+sub(p.mode===2?'Your crew will resume on Auto.':'You keep command after the bell.')+'</p>',10)
}
// Camp is the live crew's home. The full account and all historical
// expeditions remain available separately, without repainting the battle.
function fireHeader(i,name,caption,ids,light){
 const both=Hearth.two();
 return '<header class="camp-head">'+(S.flags.bell?b('go:map','Map',1,'clear'):ico(1))+
 '<span class="grow"><b>'+esc(name)+'</b><small>'+caption+'</small></span>'+
 (both?b('B:crews:'+i,crews[i]+' ▾',-1,'slim'):'')+'</header>'+Firelight.markup(ids,light)
}
function voices(h,line){
 return '<div class="voice">'+face(h?.face||0,46)+'<div class="grow"><b>'+esc(h?.name||'You')+'</b><div>'+line+'</div></div></div>'
}
function campSeats(i){
 const q=S.a.plans[i],people=q.ids.map(get).filter(Boolean);
 const ids=people.map(h=>link('hero:'+h.id,face(h.face,33)+'<span>'+esc(h.name)+'<small>'+(h.away||'Lv '+h.lv+(S.a.list[i]?.units?.some(u=>u.id===h.id&&u.end===h.lv&&u.lv<u.end)?' ↑':''))+'</small></span>',-1,'grow'));
 if(people.length<3&&S.heroes.some(h=>!h.retired&&!people.includes(h)))ids.push(btn('seat:'+i+':'+people.length,'+ Add',-1,'grow'));
 return '<div class="at-fire">'+ids.join('')+'</div>'
}
function lastBlow(p){
 const hit=p.lastFall,held=p.foes.filter(f=>f.hp>0),boss=p.w%5===0&&p.foes[0]?.hp?p.foes[0]:null;
 const left=boss?display(boss.hp):display(sum(held,'hp')),full=boss?display(boss.max):display(sum(held,'max'));
 const prev=S.a.history.find(o=>o.serial<p.serial&&o.failure&&o.r===p.r&&o.road===p.road&&o.chart===p.chart&&o.horizon===p.horizon&&o.grade===p.grade&&o.rank===p.rank&&o.voyage?.id===p.voyage?.id);
 const closer=prev&&(p.w>prev.w?'Up '+(p.w-prev.w)+' waves':boss&&prev.w===p.w&&prev.foes[0]?.hp>left?(display(prev.foes[0].hp)-left)+' HP closer':'');
 const line=p.done==='Turn limit reached'?'Ran out of turns.':hit?esc(hit.via)+' dealt '+hit.n+' · '+get(hit.id).name+' had '+hit.hp+' HP':esc(p.failure);
 return '<div class="fall">'+line+(left?'<div class="row"><b class="grow">'+(boss?boss.name:plural(held.length,'foe'))+'</b>'+(closer?'<small>'+closer+'</small>':'')+'<b>'+left+' / '+full+' HP</b></div>'+bar(left,full,'#fa9471'):'')+'</div>'
}
function support(p){
 const i=p.i,q=S.a.plans[i],a=rematch(p);
 const starter=p.nell&&!S.flags.firstPair&&q.ids.length===1&&q.ids[0]===0&&!get(1)?.away&&!get(1)?.retired;
 const help=!starter&&p.failure&&recovery(p);
 const direct=help&&a.to!==help.to?help:null;
 const can=q.ids.length&&q.ids.every(id=>get(id)&&!get(id).away&&!get(id).retired);
 const rapid=direct&&can&&(/^A:(rescue|learn):/.test(help.to)&&q.mode===2||help.verb==='Allow'&&S.potions>0);
 const skip=a.to.startsWith('A:retryCamp:');
 const recruit=p.failure&&p.scout&&can&&q.ids.length===2&&!q.ids.includes(2)&&get(2)&&!get(2).retired&&!get(2).away;
 const refill=p.failure&&p.goal!==1&&q.mode===2?Math.max(0,Math.min(q.potions-S.potions,Math.floor(S.gold/8))):0;
 return {starter,direct,can,rapid,skip,recruit,refill,a}
}
function retryButton(p){
 const {refill,skip,a}=support(p),key=p.i+':'+p.serial;
 return refill&&!S.coach?btn('supply:'+key+':'+refill,'Buy '+plural(refill,'potion')+' · '+refill*8+'g & retry'+(skip?' from camp':''),15,'grow primary'):
  btn('again:'+key,a.title,-1,'primary grow')
}
function testChange(p,t){
 const before=retry(p.check,true),after=retry(p.check,false,-1,{id:t.h.id,rules:t.rules});
 const injury=(sim,name)=>{
  const unit=sim.units.find(u=>get(u.id)?.name===t.saved)||sim.units.find(u=>u.id===p.lastFall?.id);
  if(!unit)return '';
  return '<div><b>'+name+'</b><p>'+get(unit.id).name+' · '+display(unit.hp)+' HP</p>'+bar(unit.hp,unit.max,unit.hp?'#83e9c8':'#ff9187')+'</div>'
 };
 return grid(injury(before,'As played')+injury(after,'With this rule'))+sub('Same enemies, gear and supplies. This tests one round only.')
}
// Only dialogue belongs in a portrait. Keep actual rewards and the
// player's chosen objective visible even when several stories end together.
function tripHighlights(p){
 const lines=[];
 if(p.guidedRam)lines.push('<b>Through the gate · '+(p.ramBounty?'Shepherd’s reward +90 gold':'Ram guided home')+'</b><br>The shepherd checks all four hooves. The ram checks his pockets for carrots.');
 if(p.charter!=null&&G.orders?.[p.charter]){
  const [name,,,,,,ending]=G.orders[p.charter];
  lines.push('<b>'+name+' · +'+num(250*(p.charter+1))+' gold</b><br>'+ending+'<br>+12 reputation · 1 training grant')
 }
 if(p.goal&&p.done==='Victory')lines.push(p.loot.find(s=>/^(Challenge met|Missed challenge)/.test(s)));
 if(S.a.ambushFirst?.serial===p.serial)lines.push(ambushReceipt());
 if(p.student)lines.push(get(p.student.id).name+' used '+esc(p.student.skill)+' on Auto.');
 const choices=p.units.filter(u=>needs(get(u.id)).length);
 return (lines.length?'<div class="charter">'+lines.filter(Boolean).join('<br>')+'</div>':'')+
  (choices.length?link('hero:'+choices[0].id,'Training · '+choices.map(u=>get(u.id).name).join(', '),4,'wide mini'):'')
}
function lettersHome(p){
 return (p.letters||[]).map(id=>{
  const h=get(id);if(!h)return '';
  const t=G.tale(h);
  if(!t.met)return '';
  return '<div class="home-letter">'+row(face(h.face,36)+'<div class="grow"><b>'+h.name+' · '+t.title+'</b><p>'+t.ending+'</p></div>')+
   (t.done?sub('Filed in the guild hall'):b('G:resolve:'+id,'Keep letter · +55g, 4 ore, 5 reputation',11,'wide mini'))+'</div>'
 }).join('')
}
function campsite(p){
 const i=p.i,q=S.a.plans[i],win=p.done==='Victory',bell=p.bell!=null&&G.bells[p.bell];
 const {starter,direct,can,rapid,skip,recruit,refill,a}=support(p);
 const level=S.coach||0,helps=level===0,fall=p.lastFall,who=get(fall?.id)||get(p.units[0].id);
 const ids=starter?[0,1]:p.units.map(u=>u.id);
 if(p.scout&&!ids.includes(2)&&ids.length<3)ids.push(2);
 const lesson=p.scout&&helps&&!starter&&ambushPending()&&get(2)?.lv<=5;
 const news=p.remembered;
 const memory=news?'“I saw '+esc(news.foe)+' wind up. Just like you showed me.” <b>Blocked '+news.hp+' HP on Auto.</b>':'';
 let line='',extra='',foot='',say=who;
 const retry=btn('again:'+i+':'+p.serial,skip?'Retry from camp':'Try again',-1,'grow');
 if(starter){
  say=get(1);line='“I’m Nell. I’ll stun them with Bash. Pip, stay close.”';
  foot=btn('pair:'+i+':'+p.serial,'Take Nell to Gull Beach',2,'wide primary');
  extra='<p class="center">'+(memory?'Pip’s first block on Auto saved '+news.hp+' HP.':'Nell joined · Knight')+'</p>'
 }else if(p.failure){
  if(recruit&&helps){
   say=get(2);line='“You came up the cliffs for me. Let me handle the first volley.”';
   foot=row(btn('bring:'+i+':'+p.serial,'Take Tansy & retry'+(skip?' from camp':''),2,'grow primary')+retry)
  }else if(helps&&direct){
   const changed=direct.to.startsWith('A:rescue:');
   say=changed?get(+direct.to.split(':')[3]):null;
   const test=changed&&memo.get(p)?.choice;
   line=test?.h?'“'+test.move+'.” In a replay, '+test.saved+' survived the round with <b>'+test.hp+' HP</b>.':direct.text;
   const action=rapid?btn('amend:'+i+':'+p.serial+':'+direct.to,(changed?'Teach '+say.name:direct.title)+' & retry'+(skip?' · camp':''),-1,'grow primary'):b(direct.to,direct.title,direct.icon,'grow primary');
   foot=row(action+retry);
   if(test?.h)extra='<details class="trial"><summary>Compare the last round</summary>'+testChange(p,test)+grid(link('rules:'+test.h.id,'Edit rules',13)+b(direct.to,'Teach only',13,'mini'))+'</details>';
  }else{
   if(level!==2)line=level===1?(fall?.heavy?'“I saw the wind-up too late.”':p.goal===1?'We agreed to travel without potions.':p.bag&&!p.cap?'“We had potions, but no orders to use them.”':p.log.some(s=>s.includes('Cure skipped'))?'“I ran out of magic before I could heal us.”':memory||'“Let’s look at that last round.”'):
    memory||(p.loadout&&JSON.stringify(p.loadout)!==loadout(i)?'Your preparation has changed. Try the new plan.':'Everyone’s rested. Ready for another run?');
   foot=refill&&helps?row(retryButton(p)+retry):row(b(a.to,'Adjust crew',2,'grow')+retryButton(p))
  }
  if(!can)foot=b(a.to,'Choose available heroes',2,'wide primary');
 }else{
  if(bell){say=p.bell===0?{face:6,name:'Ferryman'}:null;line=p.bell===0?'“See those three on the far bank? They’ve waited all winter. Keep the bell. Your crew can call you now.”':bell[4];extra=b('go:G:bell:'+p.bell, 'Hear the '+bell[1]+' bell · Tides',10,'wide good')+sub('Optional tides add danger for 15% more XP and gold per danger.')}
  else if(p.chapterEnding){say=null;line=esc(p.chapterEnding)}
  else if(p.scout){say=get(2);line='“You came up the cliffs for me. Take me along next time.”'}
  else if(p.student){say=get(p.student.id);line='“Pip, I did it! I used '+esc(p.student.skill)+' on my own.”'}
  else if(news){say=get(news.id);line=memory}
  else if(p.memory)line='“I remembered what we practiced. We all made it through that turn.”';
  else if(win&&road(p)){
   if(Roads.branch(p.road))line='“Which road shall we take? The people we help will stand with us at the keeper.”';
   else if(!p.grade&&p.road===1)line='“The press crew taught us to strike while the keeper’s off balance.”';
   else if(!p.grade&&p.road===2)line='“The orchard sent us apples. A good block will give everyone time to eat.”';
   else if(!p.grade&&p.road===3&&p.units.some(v=>v.id===1)&&G.tale(get(1)).met){
    say=get(1);line='“That red wool on the sacks. My brother always finished a seam with three little crosses.”'
   }
  }
  else if(win&&p.r===1&&!p.mission&&!charted(p)&&p.letters?.includes(1)){
   say=get(1);line='“Wait. That’s his knot. Right there on the gate!”'
  }else if(win&&p.charter===0){say={name:'Ferryman',face:6};line='“Three more families made it home. I saved you a seat up front.”'}
  else if(win&&!p.letters?.length&&!p.mission&&!charted(p)&&!p.voyage)line=['“I can hear the ferry all the way from here.”','“The ram followed us down. Who’s going to feed him?”','“There’s a staircase under the roots.”','“That chart goes all the way up to the peak.”','“Look at the light on the reef!”','“We’ll need a longer line.”'][p.r];
  if(road(p))extra+=(win?Roads.camp(p,onward(p,Roads.unfinished(p.r))):'')+Saga.areaLink(Roads.zone(p.road));
  foot=bell&&p.bell===0?(S.flags.hill?b('go:hill','Visit Hillpost',1,'wide primary'):b('go:cross','Choose a way to Hillpost',1,'wide primary')):after(p,false)
 }
 if(lesson){
  extra='<div class="scout-offer"><b>Tansy joined · Ranger</b>'+
   (S.a.ambushTrial?ambushLesson(get(2)):'<p>“Two gulls, one volley. Want to try it together?”</p>'+
    grid(btn('scout:try','Try Volley',20,'primary')+btn('scout:keep','Keep my rules')))+'</div>'+extra
 }else if(!starter&&(p.scout||helps&&get(2)?.lv<=5))extra+=ambushLink(!!p.scout);
 if(p.failure&&p.mission&&helps){
  const train=Horizons.training(p);
  if(train&&train.to!==direct?.to)extra+=b(train.to,'<span>'+train.title+'<small>'+train.text+'</small></span>',2,'wide heading-link')
 }
 const piece=p.findId&&Kit.find(p.findId);
 const loot=piece?Kit.camp(piece.id,p.units):'';
 const header=fireHeader(i,isles(p),bell?bell[1]+' bell recovered':(starter?'Nell joined':p.done)+' · Wave '+progressText(p),ids,win?'dawn':'night');
 const rewards='<div class="take">'+ico(19,19)+(win?' Earned +':' Kept +')+num(p.gold)+'g <span>+'+num(p.xp)+' XP each</span>'+(p.shells?' +'+p.shells+' shells':'')+'</div>';
 const budget=p.failure&&!starter?'<small class="stores">Potions · '+p.pots+' used / '+(p.goal===1?0:p.cap)+' allowed · '+S.potions+' in bag now</small>'+(refill&&(!helps||direct)?btn('restock:'+i,'Buy '+plural(refill,'potion')+' · '+(8*refill)+'g',15,'mini clear'):''):'';
 // On the rescue report, the new recruit and the action to bring her
 // belong together. Joining the crew leaves the launch decision intact.
 const scout=p.scout&&win&&get(2);
 const offer=scout&&!scout.retired&&!scout.away?
  q.ids.includes(2)?'<p class="camp-note">Tansy is ready with '+crews[i]+'.</p>':
  q.ids.length<3?btn('join:'+i+':2:'+q.ids.length,face(scout.face,32)+' Add Tansy to '+crews[i],-1,'wide good'):
   btn('seat:'+i+':2','Swap a seat for Tansy',2,'wide'):'';
 const tools=starter?'':campSeats(i)+grid(b(rematch(p).to,'Party & orders',2)+link('details:'+i,'What happened?',11));
 const firstFall=p.firstFall&&S.built.includes('yard')?link('fall:'+p.serial,'First fall · '+get(p.firstFall.id).name+' · Wave '+p.firstFall.check.battle.w+' · Replay',7,'wide'):'';
 const compare=(!starter&&p.failure&&p.check&&S.built.includes('yard')&&!extra.includes('class="trial"'))?link('drill:'+p.serial,'Replay the last round',7,'wide mini'):'';
 return '<section class="panel camp'+(win?' homecoming':'')+'"><div class="scroll camp-body">'+header+rewards+'<div class="embers">'+
  offer+(p.failure?lastBlow(p):'')+(line?(say?voices(say,line):'<p class="camp-note">'+line+'</p>'): '')+
  (lesson?extra:'')+(win?tripHighlights(p):'')+loot+(p.failure?budget:'')+firstFall+lettersHome(p)+(!lesson?extra:'')+Kettle.visit(p)+
  (p.charter!=null&&S.g.tickets?b('go:G:orders','Spend training grant · +30 mastery',13,'wide'):'')+
  (win&&G.savings?G.savings(!!p.ramBounty||p.charter!=null||passRoad(p)||road(p)&&p.road===3):'')+tools+compare+
  (starter?link('details:'+i,'What happened?',11,'clear wide'):'')+
  (p.failure&&!starter?Hearth.coachLink():'')+'</div></div><div class="foot">'+foot+'</div></section>'
}
// Reconstruct the expedition, including variant, passengers and checkpoint.
// A plain retry never buys supplies or changes a tactic.
function again(p,op,fix){
 const {i}=p,q=S.a.plans[i],s=support(p);
 if(op==='supply'&&(!s.refill||s.refill!==+fix)){toast('Supplies changed. Check the price again.');render();return}
 if(op==='pair'&&!s.starter||op==='bring'&&!s.recruit||op==='amend'&&(!s.rapid||s.direct.to!==fix))return;
 if(!s.can||p.mission&&!Horizons.battle(p.horizon)||p.voyage&&!G.open(p.voyage.id)||road(p)&&!Roads.open(p.road,p.grade)||charted(p)&&!Atlas.open(p.chart,p.rank)){
  action(s.a.to);return
 }
 if(op==='pair'){
  q.ids=[0,1];S.flags.firstPair=true;
  if(S.a.plans[1].ids.join()==='1'&&!S.a.list[1])S.a.plans[1].ids=[];
 }else if(op==='bring')q.ids.push(2);
 else if(op==='amend')act(fix);
 else if(op==='supply'){S.gold-=8*s.refill;S.potions+=s.refill}
 if(p.voyage)S.g.picks[i]=p.voyage.id;else G.cancel(i);
 delete q.horizon;
 Object.assign(q,{route:charted(p)?0:p.r,chart:p.chart??-1,rank:p.rank||0,road:p.road??-1,grade:p.grade||0,checkpoint:s.skip,goal:p.goal||0,escort:!s.skip&&!!p.escort,encore:!!p.encore});
 if(p.mission)Object.assign(q,{horizon:p.horizon,stop:0});
 if(s.skip&&q.stop===1)q.stop=0;
 if(!confirmLaunch(i)&&op==='supply'){S.gold+=8*s.refill;S.potions-=s.refill;render()}
}


function caution(p,h,u){
 const hits=live(p).filter(f=>!f.stun&&f.target===u.id);
 const total=projected(p,u),guarded=projected(p,{...u,guard:true});
 return panel('Gull Beach · Wave '+p.w,Firelight.markup(p.units.map(v=>v.id),'dusk')+
  voices(h,'“They’re both coming for me. Can I take those hits?”')+
  card(title(h.name+' · '+display(u.hp)+' HP left')+
  hits.map(f=>row('<span class="grow">'+f.name+'</span>'+strikeText(p,f))).join('')+
  '<p>Incoming · <b>'+display(total)+'</b> damage. Guard cuts it to <b>'+display(guarded)+'</b>.</p>')+
  sub('Auto plans to use '+skills[decide(h,p,u).k]+'. One move here, then your usual orders resume.')+
  stack(btn('answer:'+p.i+':1','Guard this turn',7,'good')+btn('answer:'+p.i+':0','Trust Auto')+
  btn('answer:'+p.i+':2','Take command',2)),7)
}
function entrance(p,h,u,scene){
 const i=p.i;
 const line=standing(p).map(v=>{
  const who=get(v.id),future=decide(who,p,v);
  return '<span>'+who.name+' → '+skills[future.k]+'</span>'
 }).join(' · ');
 const tips=bossTip(p,h,u);
 return panel(captain(p),'<div class="arrival">'+scene+'</div>'+
  '<div class="enemy-call"><b>'+isles(p)+' · '+(p.rematch?'Rematch':'First meeting')+'</b><p>'+tips+'</p></div>'+
  p.units.map(v=>{
   const who=get(v.id),hit=display(projected(p,v));
   return '<div class="muster">'+face(who.face,36)+'<div class="grow"><b>'+who.name+'</b> · '+(v.hp?display(v.hp)+' HP · '+v.mp+' MP'+bar(v.hp,v.max):'Fell on wave '+(p.casualties?.find(x=>x.id===v.id)?.w||'—'))+'</div>'+
    (hit&&v.hp?'<b class="'+(hit>=v.hp?'a-warning':'gold')+'">'+hit+' incoming</b>':'')+'</div>'
  }).join('')+
  '<div class="card"><b>Opening orders</b><p>'+line+'</p>'+sub('Auto checks again as each hero acts.')+'</div>'+
  btn('home:'+i,'Return to town',0,'clear wide'),2,
  grid(btn('bossfight:'+i+':0','Take command',2,'good')+btn('bossfight:'+i+':2','Use my rules',13)))
}
function fight(i){
 const p=S.a.list[i];
 if(!p)return planView(i);
 if(p.done)return campsite(p);
 const fork=bellFork(p);
 const u=active(p),h=get(u.id),rescue=!charted(p)&&p.r===0&&!get(2);
 if(p.pause==='night')return summit(p);
 if(p.pause==='crossfire')return caution(p,h,u);
 if(p.pause==='camp')return panel(isles(p)+' · Camp',Firelight.markup(p.units.map(u=>u.id),'dusk')+card(title('The trail divides')+
  '<p>HP and MP restored for everyone. You can start future trips here.</p>'+
  (passRoad(p)?'<p>Guard two pounces to steer the ram through the gate. A stun stops the charge.'+(S.flags.ramBounty?'':' <b>First time · +90g</b>')+'</p>':'')+
  (G.tale&&p.r===0&&!p.mission&&!charted(p)&&!p.voyage&&p.units.some(v=>v.id===0)&&!G.tale(get(0)).met?voices(get(0),'“'+G.tale(get(0)).line+'”'):'')+
  (p.skipped?'<p class="gold">Checkpoint · The first five waves are already behind you.</p>':'')+
  (p.goal?'<p class="gold">'+objectiveDetail[p.goal]+'</p>':'')+
  row(p.units.map(v=>face(get(v.id).face)).join('')))+
  (!p.mission&&!road(p)&&!charted(p)&&!p.voyage?charterPlan(p.r===0&&(p.skipped||p.units.length<2)?-1:charter(p.r,p.bells)):'')+
  stack(btn('path:'+i+':0',track(p,false)+' · Skip wave 7',22,'')+sub(road(p)?Roads.fork(p)[0]+' Extra foe on wave 8.':fork?fork[0]+' Extra foe on wave 8.':passRoad(p)?'An extra foe on wave 8. A missed pounce resets the ram’s path.':'Shorter, but three foes ambush you on wave 8.')+
  btn('path:'+i+':1',track(p,true)+(rescue?' · Rescue Tansy':' · All waves'),1,'')+sub(road(p)?Roads.fork(p)[1]:fork?fork[1]:passRoad(p)?'The fence keeps the ram in place if you miss a block.':rescue?'Fight all waves. Rescue Tansy on wave 8 and unlock the Ambush rule.':'Longer route with a smaller wave 8.')+
  btn('home:'+i,'Return to town',0)),1);
 if(p.pause==='learn')return '<section class="panel camp"><div class="scroll camp-body">'+fireHeader(i,'Gull Beach','Lesson 1 · The old shield',[0],'dawn')+'<div class="embers">'+voices(get(0),'“Every time something pounces at me, I raise my shield. Even if it’s bigger than a slime?”')+
  '<h2>Teach Pip to Guard</h2><p>Yes. Guard blocks any pounce aimed at you. Let Pip try it on his own.</p>'+btn('teach:'+i+':2','Teach & run Auto',7,'wide primary')+
  grid(btn('teach:'+i+':1','Teach & suggest moves')+btn('teach:'+i+':0','Keep manual control'))+'</div></div></section>';
 const firstTrip=!S.flags.outing,lesson=firstTrip&&!p.offered&&!S.a.lesson&&p.w<=2;
 const gift=lesson&&p.w===2&&danger(p,u);
 const hint=decide(h,p,u);
 let fo=live(p),bossWave=p.w===10;
 // Three slimes in a row get letters, so each attack below has one owner.
 const tag=f=>{const same=p.foes.filter(x=>x.name===f.name);return same.length>1?'ABCDEFGH'[same.indexOf(f)]:''},called=f=>f.name+(tag(f)?' '+tag(f):'');
 const actors=p.units.map(v=>'<span data-hid="'+v.id+'" class="a-person '+(v.hp?'':'a-down')+'">'+sprite('hero',v.id===0?'#be5933':v.id===1?'#ffca40':'#568360','#63314d',v.id===1?'#185ad3':'#e33332')+(v.guard?ico(7,21):'')+'</span>').join('');
 const sky=p.r===4&&bossWave&&bellFork(p);
 const guards=road(p)&&Roads.signal?Roads.signal(p):bossWave&&p.mission?.role===11&&p.foes[0].hp?
  '<div class="a-pack">Guards · '+(fo.length-1)+' · Boss damage +'+Atlas.extra(p,p.foes[0])+'</div>':'';
 const displayOnly=s=>lesson||p.pause==='boss'?s.replaceAll(' data-do=',' inert data-info='):s;
 const mob=fo.map(f=>'<button data-foe="'+p.foes.indexOf(f)+'" data-family="'+f.key+'" aria-label="Target '+called(f)+' with '+display(f.hp)+' HP. '+strikeText(p,f)+'" data-do="A:target:'+p.i+':'+p.foes.indexOf(f)+'" class="a-mob '+(sky?'a-sky ':'')+(p.target===p.foes.indexOf(f)?'a-selected ':'')+(p.w%5?'':'a-elite')+'">'+sprite(sky?'sky':f.shape||f.key,sky?(p.night?'#dc5af4':'#ff673b'):f.hue||((p.voyage&&f===p.foes[0]?islandColors[p.voyage.id]:({slime:['#46efca','#ffc365','#92ee58','#74dfff','#ffa7bc','#de98ff'][p.r],crab:['#ff6136','#cc5193','#a581f4','#24406a','#d4589b','#f34453'][p.r],wing:'#bca9ff',ram:'#d9a461',dragon:p.r===2?'#45c753':'#ff7048'})[f.key])),f.shade||(f.key==='slime'?['#239caa','#a65537','#28904a','#1774ab','#bc4a7b','#b647cc'][p.r]:'#85506b'))+(bossWave&&!p.r&&!charted(p)?'<span class="a-bell">'+sprite('bell','#ffca38','#d57719')+'</span>':'')+(tag(f)?'<i class="a-tag">'+tag(f)+'</i>':'')+'</button>').join('');
 let tip=p.target!=null?'Target · '+called(p.foes[p.target])+' ('+display(p.foes[p.target].hp)+' HP)':bossWave?(!charted(p)&&p.r===0&&p.tide?'Pounce +'+Math.min(4,p.tide)+' · ':'')+bossTip(p,h,u):p.r===0&&p.w===1&&!p.turns&&!S.flags.outing?'Pip · “I can take this one.” Tap Attack.':p.w===2&&!S.a.lesson&&danger(p,u)?'It’s puffing up! Guard to block the pounce.':p.w===3&&p.round===1&&!S.flags.outing?'Arc hits both slimes. Cure heals a wounded ally.':charted(p)&&p.round===1?Atlas.roles[fo[0].role][1]:p.round===1&&fo.length>1?'Tap a foe to target it or attack the weakest.':p.log[0];
 const hpbar=fo.map(f=>btn('target:'+p.i+':'+p.foes.indexOf(f),'<span class="row"><small class="grow">'+called(f)+'</small><b>'+display(f.hp)+'</b></span>'+bar(f.hp,f.max,'#fe927a')+'<span class="a-next'+(f.heavy&&!f.stun&&!shielded(p,f)?' a-heavy':shielded(p,f)?' a-safe':'')+'">'+strikeText(p,f)+'</span>',-1,'a-foe'+(!f.stun&&atRisk(p,f)?' fatal':'')+(p.target===p.foes.indexOf(f)?' on':''),false,'Target '+called(f)+' with '+display(f.hp)+' HP. '+strikeText(p,f))).join('');
 const pair=linked(p,u);
 const focused=standing(p).find(v=>live(p).filter(f=>!f.stun&&f.target===v.id).length>1&&projected(p,v)>0);
 if(!lesson&&focused&&p.target==null)tip=get(focused.id).name+' · '+display(projected(p,focused))+' incoming · '+display(focused.hp)+' HP left';
 const gate=shepherd(p)?'<div class="ram-gate'+(fo[0].turns?' turned':'')+'"><span>'+(fo[0].turns?'◆ ◇':'◇ ◇')+' · Gate</span></div>':'';
 const scene='<div class="a-scene a-biome'+p.r+'">'+(p.mission?Roads.art(p.mission.zone):road(p)?Roads.art(Roads.zone(p.road)):charted(p)?'<canvas id="a-region" width="180" height="130" data-atlas="'+p.chart+'"></canvas>':p.r?'<canvas id="a-region"  width="180" height="130" data-region="'+p.r+'"></canvas>':'<div class="a-art"></div>')+gate+'<div class="a-party">'+actors+'</div><div class="a-bad">'+displayOnly(mob)+'</div>'+guards+'</div>';
 if(p.pause==='boss')return entrance(p,h,u,scene);
 const commands=skillset(h).filter(k=>!lesson||(gift?k===1:k===0)).map(k=>btn('turn:'+i+':'+k,skills[k]+(cost(h,k,u)?' '+cost(h,k,u):''),icons[k],'vertical '+(lesson?'primary ':'')+(hint.k===k&&p.mode===1?'on':''),reason(h,u,k,p),skills[k]+' · '+info[k]+(cost(h,k,u)?' · '+cost(h,k,u)+' MP':''))).join('');
 const party=p.units.map(v=>b('go:A:hero:'+v.id,face(get(v.id).face,36)+'<span class="a-hp'+(v.hp*3<v.max?' a-low':'')+'">'+display(v.hp)+'</span>',-1,'mini a-ally '+(u===v?'on':'')+(v.hp?'':' a-fallen'),false,get(v.id).name+' · '+display(v.hp)+' / '+display(v.max)+' HP')).join('');
 const tools=lesson?'':btn('auto:'+i,'Auto '+(p.mode===2?'✓':'○'),-1,p.mode===2?'good':'')+btn('speed',S.fast?'2×':'1×',-1,'speed',false,'Change Auto speed')+(firstTrip?'':link('rules:'+h.id,'Rules',13)+btn('log:'+i,'Run info',11));
 if(lesson&&p.w===1&&p.turns)tip='Finish the slime before it can pounce.';
 if(gift)tip='“Here, Pip. Take my shield.” Guard blocks this pounce.';
 if(firstTrip&&p.mode===2&&p.w===2)tip='Pip is in charge. Watch for Guard on the next pounce.';
 if(!firstTrip&&!S.flags.bell&&!S.built.includes('smith')&&p.mode===2&&p.w<=2)tip='Nell · “You go light the forge. Tap Harbor below. We’ll keep walking.”';
 return '<section class="panel a-fight'+(lesson?' shield-gift':'')+'">'+(firstTrip?'<div class="bar first-wave">'+ico(1)+'<strong class="grow">'+isles(p)+'</strong>Wave '+progressText(p)+'</div>':head(isles(p)+' · '+progressText(p),2))+'<div class="a-battle">'+scene+'<div class="a-console">'+
  '<div class="row a-foes">'+displayOnly(hpbar)+'</div>'+row(displayOnly(party)+'<div class="grow"><small>'+h.name+' · '+display(u.hp)+' HP · '+u.mp+' MP'+(u.poison?' · Poison':'')+(u.chill?' · Chill':'')+(pair?' · Link '+p.link+'/100':'')+'</small>'+bar(u.hp,u.max)+'<div style="height:3px"></div>'+bar(u.mp,u.mana,'#50c7ff')+'</div>')+
  (pair&&p.link>=100?btn('turn:'+i+':9','Link attack · '+get(pair.id).name+' · '+talent(get(pair.id)),4,'good mini wide'):'<div class="a-note">'+tip+'</div>')+'<div class="a-moves">'+commands+'</div><div class="a-control">'+tools+'</div></div></div></section>'
}
function yard(){
 if(!S.built.includes('yard'))return panel('Training yard',build('yard'),13);
 const last=S.a.history.find(p=>p.check);
 return panel('Practice yard',(last?card(title('Last defeat · '+isles(last))+'<p>'+last.failure+'</p>'+link('drill:'+last.serial,'Retry this round',13,'primary wide')):card(sub('Lose a round and you can replay it here without risking anything.')))+
 title('Lessons · '+Object.keys(S.a.book).length+' / '+lessonDefs.length)+card(sub('Learned in battle. Teach one to any hero, or change the order of their rules.')+
 lessonDefs.map(([name,,[c,k]],j)=>S.a.book[j]?'<p><b>'+name+'</b> · '+conditionLabel(c)+' → '+skills[k]+'</p>':'').join(''))+
 title('Teach a hero')+roster(S.heroes.filter(h=>!h.retired),h=>'go:A:lessons:'+h.id),13)
}
function advice(h){
 const p=h.drill;
 if(!p)return sub('Fight a turn first to preview changes here.');
 const u=active(p),a=decide(h,p,u),strikeTotal=live(p).filter(f=>!f.stun&&f.target===h.id).reduce((v,f)=>v+blow(p,f,h),0);
 return title('Last turn · '+display(u.hp)+' HP · '+u.mp+' MP')+'<p>'+live(p).map(f=>f.name+(f.heavy?' pounce':' hit')).join(' + ')+' · '+strikeTotal+' incoming</p><p>Played '+skills[p.used]+' → now '+skills[a.k]+' ('+(a.index===-1?'fallback':'rule '+(a.index+1))+').</p>'+
 (a.k===1?sub('Blocks pounces and halves ordinary hits.'):'')+a.notes.map(n=>'<p>'+n+'</p>').join('')
}
const lastResort=([when,skill])=>when===8&&(skill===0||skill===1);
// The rescue belongs to the guild. The trip that awarded it can be replaced
// by a retry, so the Book and later camps consult the save, not the last trip.
function ambushPending(){
 const h=get(2);
 return S.flags.scout&&h&&!h.retired&&!S.a.ambushTaught&&!S.a.ambushKept&&
  !h.rules.some(usesAmbush)&&!h.programs?.some(list=>list?.some(usesAmbush))
}
function ambushLink(rescued=false){
 const h=get(2);
 if(!h||h.retired)return '';
 if(ambushPending()&&h.lv<=5)return link('rules:2','Tansy’s lesson · Ambush',13,'wide good');
 if(!rescued)return '';
 return link('rules:2',h.rules.some(usesAmbush)?'Tansy · Review Ambush':'Tansy · Review rules',13,'wide')
}
function ambushReceipt(){
 const {w,k,stops}=S.a.ambushFirst;
 return 'Wave '+w+' · Tansy used Ambush → '+skills[k]+(stops?' · Stunned '+plural(stops,'foe'):'')
}
// A free story lesson like Pip's shield. Only editing the rest of the
// program needs the practice yard. The demonstration never spends real MP.
function ambushLesson(h){
 const tried=S.a.ambushTrial;
 const gull=s=>'<span>'+sprite('wing','#fff3ca','#82add9')+'<b>'+(tried?'✦ Stunned':s)+'</b></span>';
 const full=h.rules.length>=10,missingVolley=missing(h,5);
 const choice=missingVolley?link('hero:2','Equip Volley in Training',20,'wide'):
  full?(page==='A:rules:2'?'<p>All 10 rules are in use. Remove one below to make room.</p>':link('rules:2','Make room in Rules',13,'wide')):
  btn('scout:teach','Teach Ambush → Volley',13,'wide primary');
 return voices(h,tried?'“Both stunned! Now neither of us takes a hit.”':'“One gull’s after Pip. The other’s diving at me. If I Guard, Pip still gets hit.”')+
  '<div class="a-gulls'+(tried?' tried':'')+'"><small>Practice · Wave 6 · Round 1</small>'+
  gull('Hit → Pip')+gull('Pounce → Tansy')+'</div>'+
  (tried?'<p>On <b>round 1 of waves 6–9</b>, Ambush tells Auto to try Volley ('+cost(h,5)+' MP) before Guard. Low on MP? Tansy follows her other rules.</p>'+choice:
   '<p>Volley can stun both gulls. Try it for free.</p>'+btn('scout:try','Try Volley',20,'wide primary'))+
  btn('scout:keep','Keep my rules',-1,'wide clear')+
  '<div class="center">'+sub('Revisit in Book → Heroes → Tansy → Rules.')+'</div>'
}
function scoutRules(h){
 const index=h.rules.findIndex(usesAmbush);
 if(index<0){
  const lesson=title('Tansy’s lesson · Ambush')+ambushLesson(h);
  return ambushPending()||S.a.ambushTrial?card(lesson):
   '<details class="card"><summary>Practice Ambush</summary>'+lesson+'</details>'
 }
 const first=h.rules[index];
 const behindGuard=first[0]===7&&first[1]===5&&h.rules.slice(0,index).some(r=>r[1]===1);
 return card(title('Rule '+(index+1)+' · Ambush → '+skills[first[1]])+
  '<p>Bring Tansy on Auto. She checks Ambush on round 1 of waves 6–9. '+(index?'Earlier rules get the first chance.':'She checks it first.')+'</p>'+
  (behindGuard&&S.built.includes('yard')?btn('volleyFirst:'+index,'Move Ambush to rule 1',20,'wide good'):'')+
  (S.a.ambushFirst?sub('First use · '+ambushReceipt()):''))
}
// Start with familiar decisions, reveal the rest when they matter.
// IDs are stable in saves and across both condition menus. The complete
// editor remains an explicit choice, including on old and imported saves.
const openRules=()=>S.a.fullEditor??(S.coach===2);
const roomFor=h=>Math.min(10,Math.max(h.rules.length,openRules()?10:5+Number(!!S.flags.bell)+Number(!!S.flags.hill)+[2,3,4].filter(cleared).length));
function familiar(h){
 const ids=new Set([0,1,8,13]);
 if(!missing(h,2))ids.add(2);
 if(!missing(h,3))ids.add(4);
 if(!missing(h,4))ids.add(6);
 if(!missing(h,5)||atlas()?.command(h)>=10)ids.add(5);
 if(S.flags.scout)ids.add(7);
 if(S.a.book[5]||S.heroes.some(g=>g.id!==h.id&&bond(g.id,h.id)>=8))ids.add(9);
 if(S.flags.bell)for(const x of [5,6,11,19,26])ids.add(x);
 if(S.flags.hill)for(const x of [12,14,15,27])ids.add(x);
 if(cleared(2))for(const x of [18,21,22,24])ids.add(x);
 if(cleared(3))for(const x of [3,23,29])ids.add(x);
 for(const x of S.a.seenSigns||[])ids.add(x);
 for(const [c] of h.rules){ids.add(c%100);if(c>=100)ids.add(Math.floor(c/100)-1)}
 return ids
}
function noteSigns(p){
 if(practice||!S.a)return;
 const addSign=x=>{const seen=S.a.seenSigns??=[];if(!seen.includes(x))seen.push(x)};
 if(p.foes.some(f=>f.role===2))addSign(16);
 if(p.foes.some(f=>f.arm)&&S.flags.bell)addSign(17);
 if(p.foes.some(f=>f.venom))addSign(20);
 if(p.units.some(u=>u.poison))addSign(10);
 if(p.units.some(u=>u.chill))addSign(25);
 if(p.burst){addSign(3);addSign(28)}
}
function rules(h){
 const enabled=S.built.includes('yard');
 const rows=h.rules.map(([c,k,t],i)=>{
  const skip=missing(h,k),blocked=h.rules.slice(0,i).some(lastResort);
  return '<div class="a-rule card" data-rule="'+i+'">'+row('<b class="a-grip" aria-label="Drag rule">⠿ '+(i+1)+'</b>'+
  btn('edit:'+h.id+':'+i,(c===1?'If a pounce targets me':c===13?'If a hit would drop me':conditionLabel(c))+'<br>→ '+skills[k]+(k===3?t===1?' · self':' · hurt ally':[2,5,6,1,8,9].includes(k)?'':' · '+tar[t])+(blocked?'<br>Move above Always':skip?'<br>Missing skill':''),-1,'grow mini '+(skip||blocked?'bad':''),!enabled&&'Restore the practice yard to edit rules.')+
  (enabled?btn('up:'+h.id+':'+i,'↑',-1,'mini',!i&&'This rule is already first.','Move up')+btn('cut:'+h.id+':'+i,'×',-1,'mini',false,'Remove rule'):''))+'</div>'
 }).join('');
 const cap=roomFor(h),all=openRules(),hints=h.id===2&&S.flags.scout&&!h.retired;
 const intro=hints&&h.lv<=5?scoutRules(h):'';
 const lesson=hints&&!intro?scoutRules(h):enabled&&S.flags.scout&&!h.rules.some(usesAmbush)&&!S.a.ambushTaught&&h.lv<=5?
  btn('ambush:'+h.id,'Preview Ambush rule',13,'wide',h.rules.length>=10&&'Each program holds ten rules.'):'';
 const advanced=enabled?'<details class="card"><summary>Programs &amp; copying</summary>'+
  (Hearth.openSea()?'<p>'+sub('Switch programs. An empty slot starts with a copy.')+'</p>'+row(['Field','Boss','Rescue'].map((name,j)=>btn('program:'+h.id+':'+j,name,-1,'mini grow '+((h.program||0)===j?'on':''))).join('')):'')+
  grid((h.id===0?btn('teachAll:'+h.id,'Teach party',2):btn('copy:'+h.id,'Copy Pip',2))+btn('preset:'+h.id,'Save program',11)+btn('paste:'+h.id,'Load program',11,'',!S.a.preset&&'Use Save program before loading a copy.'))+'</details>':'';
 const next=!S.flags.bell?'Recover the ferry bell':!S.flags.hill?'Reach Hillpost':'Recover the next road bell';
 const count='<b>'+['Field','Boss','Rescue'][h.program||0]+' · '+h.rules.length+' / '+cap+' rules</b>';
 const how=card(count+'<p>Auto reads down the list and uses the first move it can. Drag the dots to change the order.</p>');
 const controls=enabled?((trainedForDash(h)?btn('opening:'+h.id,'Try an opening Dash',22,'wide good'):'')+
  (h.rules.length<cap?btn('edit:'+h.id+':'+h.rules.length,'Add rule',13,'wide primary'):
    '<p>'+ (cap===10?'Remove a rule to make room.':next+' for another slot, or open the full editor.')+'</p>')+
  link('lessons:'+h.id,'Lessons · '+Object.keys(S.a.book).length+' / '+lessonDefs.length,13,'wide')+
  (lesson?'<details class="card"><summary>Ambush practice</summary>'+lesson+'</details>':'')+
  advanced+btn('advanced',all?'Show familiar choices':'Full editor · All 10 slots',-1,'clear wide')):build('yard');
 return panel(h.name+' · Rules',intro+how+rows+controls+card(advice(h)),13)
}
// Removing or replacing rules happens at once and offers a way back, rather
// than asking first every time. The offer lives in memory, never in the save.
let lastEdit=null;
function undoable(heroes,text,change){
 const before=heroes.map(h=>JSON.stringify(h.rules)),mentors=heroes.map(h=>h.apprentice);
 change();
 lastEdit=heroes.map((h,n)=>({id:h.id,before:before[n],after:JSON.stringify(h.rules),previous:mentors[n],mentor:h.apprentice}));
 toast(text,'A:undo','Undo')
}
// Edit a sentence in place. A draft belongs to one hero and program until
// the player saves it. No live rules are changed by exploring the choices.
let draft;
function edit(h,j,k2,sample=false){
 if(!S.built.includes('yard')||!h||h.retired||j<0||j>h.rules.length||j>=10)return;
 const [c,k,t]=sample?[7,skillset(h).includes(5)?5:1,0]:h.rules[j]||(k2===10?[2005,10,0]:[13,1,0]);
 draft={h,j,sample,full:openRules(),original:JSON.stringify(h.rules),values:[c%100,Math.floor(c/100),k2??k,t]};
 sentence()
}
function vocabulary(){
 const {values:v,h}=draft;
 const full=draft.full,known=familiar(h),pair=S.heroes.some(g=>g.id!==h.id&&!g.retired&&bond(g.id,h.id)>=8);
 const cond=pre.map((s,i)=>i===7&&!S.flags.scout?'':full||known.has(i)||v[0]===i||v[1]===i+1?s:'');
 const actions=skills.map((s,k)=>{
  if(!full&&v[2]!==k&&(missing(h,k)||k===9&&!pair))return '';
  return s+(missing(h,k)?' · missing':cost(h,k)?' · '+cost(h,k)+' MP':'')
 });
 const target=targets(v[2]).map((name,i)=>full||i<=2||i===v[3]||known.has([,,,16,17,14,20][i])?name:'');
 return [cond,['No second condition',...cond],actions,target]
}
function sentence(field=-1){
 const {h,j,sample,values:v}=draft,[c,and,k,t]=v;
 const word=(id,label)=>btn('phrase:'+id,label+' ▾',-1,'word');
 const labels=['When','And','My move','Target'],lists=vocabulary(),target=lists[3];
 if(field>=0){
  pop(h.name+' · '+labels[field],btn('phrase','‹ Back to my rule',-1,'wide')+
   (field===1?btn('part:1:0','No second condition',-1,'wide'):'')+
   grid(lists[field].map((s,n)=>s&&(field!==1||n!==0)?btn('part:'+field+':'+n,s,-1,'mini '+(v[field]===n?'on':'')):'').join(''))+
   btn('expand:'+field,draft.full?'Familiar choices':'Show all choices',-1,'clear wide'))
 }else{
  pop(h.name+' · '+(sample?'Ambush':'Rule '+(j+1)),
   '<div class="sentence">'+face(h.face,44)+'<span>When</span>'+word(0,pre[c])+
   (and?'<span>and</span>'+word(1,pre[and-1]):'')+
   '<span>I use</span>'+word(2,skills[k])+(target.length>1?'<span>on</span>'+word(3,target[t]||target[0]):'')+'</div>'+
   (!and&&(draft.full||S.flags.bell)?btn('phrase:1','+ Add a condition',-1,'wide mini'):'')+
   '<p>'+info[k]+(cost(h,k)?' · '+cost(h,k)+' MP':'')+'</p>'+
   (missing(h,k)?'<p class="gold">Auto skips this rule until '+h.name+' knows '+skills[k]+'.</p>':'')+
   (c===13&&k===1?'<p>Count all hits aimed at me together. Guard stops pounces and halves ordinary hits.</p>':'')+
   (j===h.rules.length&&k===10?'<p>Above the fallback attack. Earlier rules still take priority.</p>':'')+
   btn('set:'+h.id+':'+j,sample?'Add before attack rules':'Save rule',13,'wide primary'))
 }
 modal.querySelector('.scroll').scrollTop=0
}
function targets(k){
 return atlas()?.multi.includes(k)?['Party or pack']:k===9?['Closest partner']:k===3?['Lowest HP %','Self']:k===1||k===8?['Self']:k===6?['Whole party']:k===2||k===5?['All enemies']:tar
}
function navLog(p){
 pop(isles(p)+' · '+progressText(p),card(title(p.mission?p.mission.boss:p.w<6?'Start → Midboss → Camp':'Camp → '+(p.path==='sand'?track(p,false):track(p,true))+' → Boss')+
 sub('+'+p.gold+' G · '+p.shells+' shells · '+plural(p.pots,'potion')+' used')+
 p.units.map(v=>'<p>'+get(v.id).name+' · '+display(v.hp)+' / '+display(v.max)+' HP · '+v.mp+' MP</p>').join('')+
 sub('Guard stops pounces, halves ordinary hits and counters pounces with a buckler. Steady bosses resist stun for one turn. A Ranger Link can still stop them.')+
 (p.goal?'<p>'+objectiveNames[p.goal]+' · '+objectiveDetail[p.goal]+'</p>':'')+
 hazardsText(p.hazards))+
 grid(btn('turn:'+p.i+':8','Potion',15,'',!potion(p)&&(!S.potions?'Tap the gold at the Harbor to buy potions.':'Potion limit reached. Raise it before departure.'))+btn('home:'+p.i,'Recall',0,'bad'))+title('Recent turns')+logs(p))
}
function viewPage(){
 const [,key,n]=page.split(':'),i=+(n||0);
 switch(key){
  case 'roads':return Roads.book(i);
  case 'fight':return fight(i);
  case 'details':return S.a.list[i]?.done?result(S.a.list[i]):fight(i);
  case 'atlas':return Atlas.shelf(n===undefined?undefined:i);
  case 'trail':return !Atlas.ready()?Atlas.sealed():Atlas.preview(i,Number(page.split(':')[3]||0),party=>!status(party).busy);
  case 'talents':return Atlas.talents(get(i));
  case 'calling':return mastery(get(i));
  case 'heroes':return heroes();
  case 'hero':return hero(get(i));
  case 'mastery':return mastery(get(i),page.split(':')[3]);
  case 'lessons':return lessons(get(i));
  case 'bonds':return hero(get(i));
  case 'fall':return drill(entry(i),Number(page.split(':')[3]),true);
  case 'drill':return drill(entry(i),Number(page.split(':')[3]));
  case 'guild':return heroes();
  case 'yard':return yard();
  case 'smith':return forge();
  case 'forge':return forge(get(i));
  case 'rules':return rules(get(i));
  case 'route':return route(i);
  case 'plan':return planView(i);
  case 'logbook':return entry(i)?result(entry(i),true):panel('Archived','Expedition expired. '+link('history','Show recent outings',11),11);
  case 'history':return panel('Recent outings',stack(S.a.history.map((p,i)=>link('logbook:'+p.serial,isles(p)+' · '+p.done+' · '+progressText(p),11)).join('')||'No outings yet.'),11);
  case 'old':return S.a.history[i]?result(S.a.history[i],true):heroes();
  default:return heroes()
 }
}
function confirmLaunch(i){
 if(!launch(i)){toast('Choose a free team first.');render();return false}
 go('A:fight:'+i);return true
}
function act(cmd){
 const [,op,num,extra,target]=cmd.split(':'),i=+num,j=+extra;
 const a=S.a,h=get(i),p=a.list[i],plan=a.plans[i];
 switch(op){
 case 'supply':case 'bring':case 'amend':case 'pair':case 'again':
  if(p?.done&&p.serial===j)again(p,op,cmd.split(':').slice(4).join(':'));
  return;
 case 'mail':Roads.deliver(i);break;
 case 'weave':Roads.weave(i);break;
 case 'onward':
  if(onward(p,j)){
   delete plan.horizon;Object.assign(plan,{road:j,grade:0,checkpoint:false,escort:false});
   confirmLaunch(i);return
  }
  toast('Review your supplies and crew first.');break;
 case 'road':{
  const grade=+target;
  if(!plan||status(i).busy||!Roads.open(j,grade))return;
  G.cancel(i);
  delete plan.horizon;Object.assign(plan,{route:Roads.route(j),road:j,grade,chart:-1,rank:0,checkpoint:false,escort:false});
  go('A:plan:'+i);return
 }
 case 'read':if(p?.done)p.unread=false;break;
 case 'chart':{
  const rank=+target;
  if(!plan||status(i).busy||!Atlas.open(j,rank))return;
  guildApi()?.cancel?.(i);
  delete plan.horizon;Object.assign(plan,{road:-1,grade:0,chart:j,rank,route:0,checkpoint:false,escort:false});
  go('A:plan:'+i);return
 }
 case 'unchart':
  if(!status(i).busy){plan.chart=-1;plan.checkpoint=false}
  break;
 case 'escort':if(!status(i).busy&&onMap(plan)&&!plan.checkpoint)plan.escort=!plan.escort;break;
 case 'calling':
  if(h&&!h.away&&Atlas.eligible(h,j))h.calling=h.calling===j?-1:j;
  break;
 case 'talent':
  if(h&&!h.away&&h.lv>=Atlas.talentRows[j]?.[0]&&[1,2].includes(+target))h.talents[j]=+target;
  break;
 case 'program':
  if(!h||h.retired||!S.built.includes('yard')||![0,1,2].includes(j))break;
  h.programs??=[];h.programs[h.program||0]=clones(h.rules);
  h.rules=clones(h.programs[j]||h.rules);h.program=j;
  break;
 case 'replay':reel(entry(i),j);return;
 case 'target':
  if(!p||p.done||p.pause||!p.foes[j]?.hp)break;
  p.target=p.target===j?null:j;if(p.mode===2)toast('Choose a move · Tap Auto to resume');p.mode=0;break;
 case 'log':navLog(p);return;
 case 'turn':
  if(!p||p.done||p.pause)break;
  if(target===undefined&&j===3&&standing(p).length>1){
   pop('Cure',stack(standing(p).map(u=>btn('turn:'+i+':3:'+u.id,get(u.id).name+' · '+display(u.hp)+'/'+display(u.max)+' HP',15)).join('')));return
  }
  closePop();turn(p,j,0,false,target===undefined?null:+target);if(!p.done&&!effects())sound('hit');break;
 case 'speed':S.fast=!S.fast;break;
 case 'auto':p.mode=p.mode===2?0:2;p.elapsed=0;p.target=null;plan.mode=p.mode;break;
 case 'home':
  if(!p||p.done)break;
  pop('Recall the party?','<p>Keep all gold, XP and supplies earned. The run ends here.</p>'+btn('recall:'+i,'Return now',0,'primary wide'));return;
 case 'recall':
  if(p&&!p.done)finish(p,'Recalled');closePop();break;
 case 'path':
  if(!p||p.pause!=='camp')break;
  takePath(p,!!j);break;
 case 'ring':ring(p,j);break;
 case 'answer':
  if(p?.pause!=='crossfire'||![0,1,2].includes(j))return;
  p.pause='';p.elapsed=0;
  if(j===2)p.mode=0;
  else if(j===1){turn(p,1);if(!p.done)p.mode=2}
  break;
 case 'bossfight':
  if(p?.pause==='boss'&&[0,2].includes(j)){
   p.pause='';p.mode=j;p.elapsed=0;
   if(effects())Juice.cue('boom',.78,.68)
  }
  break;
 case 'teach':
  if(!p||p.pause!=='learn')break;
  if(j){learnPounce(get(0));report('Pip learned Guard','Pounce targets me → Guard.','A:rules:0')}
  plan.mode=p.mode=j;p.pause='';p.elapsed=0;break;
 case 'enlist':{
  if(status(i).busy)return;
  if(extra==='loss'&&p?.failure&&p.serial===+target)action(rematch(p).to);
  if(Number.isInteger(j)&&open(j)){guildApi()?.cancel?.(i);delete plan.horizon;Object.assign(plan,{route:j,road:-1,grade:0,chart:-1,checkpoint:false})}
  go('A:plan:'+i);
  const swap=plan.ids.findIndex(id=>get(id)?.away||get(id)?.retired);
  seat(i,swap<0?Math.min(2,plan.ids.length):swap);return
 }
 case 'seat':if(!status(i).busy)seat(i,j);return;
 case 'join':{
  // Take a seat, or trade places with whoever has it.
  const pick=get(j),spot=+target;
  if(status(i).busy||!pick||pick.retired||pick.away||plan.ids.includes(j)||!(spot>=0&&spot<=plan.ids.length&&spot<3))break;
  plan.ids[spot]=j;closePop();break
 }
 case 'member':
  if(status(i).busy||!get(j)||get(j).retired)break;
  if(plan.ids.includes(j))plan.ids=plan.ids.filter(id=>id!==j);
  else if(plan.ids.length<3&&!get(j).away)plan.ids.push(j);
  closePop();
  break;
 case 'restock':
  if(plan&&!status(i).busy&&plan.goal!==1&&S.gold>=8&&plan.potions>S.potions){const n=Math.min(plan.potions-S.potions,Math.floor(S.gold/8));S.gold-=8*n;S.potions+=n;sound('coin');toast('Ready · '+S.potions+' in bag')}
  break;
 case 'rescue':{
  const pick=p?.failure&&counterplay(p);
  if(!pick?.h||pick.h.id!==j||pick.n!==+target)break;
  a.book[pick.n]=true;
  undoable([pick.h],pick.h.name+' learned '+pick.move,()=>pick.h.rules=pick.rules);
  break
 }
 case 'encore':if(plan&&plan.route===4&&!road(plan)&&!status(i).busy)plan.encore=!plan.encore;break;
 case 'limit':if(plan&&!status(i).busy&&Number.isInteger(j)&&j>=0&&j<=3&&plan.goal!==1)plan.potions=j;break;
 case 'camp':plan.checkpoint=!plan.checkpoint;if(plan.checkpoint)plan.escort=false;break;
 case 'retryCamp':{
  const former=[p,...a.history].find(q=>q?.serial===j&&q.i===i);
  if(!former?.failure||status(i).busy||!records(former).camp)return;
  if(former.voyage){
   if(!G.open(former.voyage.id))return;
   S.g.picks[i]=former.voyage.id
  }else guildApi()?.cancel?.(i);
  delete plan.horizon;Object.assign(plan,{road:former.road??-1,grade:former.grade||0,route:charted(former)?0:former.r,chart:former.chart??-1,rank:former.rank??0,escort:false,checkpoint:true,encore:!!former.encore,goal:former.goal===5?0:former.goal||0});
  go('A:plan:'+i);return
 }
 case 'route':
  if(!status(i).busy&&open(j)){
   guildApi()?.cancel?.(i);
   delete plan.horizon;plan.road=-1;plan.grade=0;plan.chart=-1;plan.route=j;plan.checkpoint=false;go('A:plan:'+i)
  }
  return;
 case 'launch':confirmLaunch(i);return;
 case 'hire':{
  if(!a.hire)break;const price=hirePrice();
  if(!a.hire||S.gold<price||S.heroes.length>=45)break;
  S.gold-=price;master(a.hire,trainingHeadstart());S.heroes.push(a.hire);report(a.hire.name+' joined','Add your new '+a.hire.job+' to a party at home.','A:hero:'+a.hire.id,true);toast(a.hire.name+' joins the guild!');
  a.hire=a.hire.id<44?create(a.hire.id+1):null;sound('coin');break
 }
 case 'seek':{
  if(!a.hire)break;
  const j=1+(ranks.indexOf(a.hire.job)+(i===-1?3:5))%5;
  a.hire.job=ranks[j];a.hire.learned=[jobs[j]];
  a.hire.rules=[[1,1,0],[3,1,0],[j===2||j===4?4:j===3?5:j===1?6:2,jobs[j],0],[8,0,0]]
 }
  break;
 case 'borrow':if(!h.away&&h.learned.includes(j))h.borrow=j;break;
 case 'job':
  if(h.away||!S.built.includes('yard')||h.job===ranks[j])break;
  if(!h.learned.includes(jobs[j])){
   if(S.gold<18)break;
   S.gold-=18;h.learned.push(jobs[j])
  }
  if(!h.borrow||h.borrow===jobs[j])h.borrow=native(h);
  if(h.passive>=0&&Math.floor(h.passive/2)===j)h.passive=-1;
  h.job=ranks[j];break;
 case 'quote':return quote([{h,j}]);
 case 'refit':
  if(p?.failure&&p.serial===j)return quote(fittings(i));
  return;
 case 'order':return purchase(cmd.slice('A:order:'.length));
 case 'buy':buy(h,j);break;
 case 'special':{
  const q=Math.floor(j/2);
  if(!h.away&&courses[j]&&jobXP(h,q)>=30){
   if(h.passive>=0&&h.passive===branch(h,q))h.passive=j;
   h.paths[q]=j
  }
  break
 }
 case 'passive':{
  const q=Math.floor(j/2);
  if(!h.away&&courses[j]&&jobXP(h,q)>=75&&branch(h,q)===j&&ranks[q]!==h.job)h.passive=h.passive===j?-1:j;
  break
 }
 case 'coach':
  if((j!==1&&j!==8)||!S.built.includes('yard')||h.retired)break;
  a.book[j]=true;
  // Fall through to the same insertion used by the book.
 case 'learn':{
  if(!a.book[j]||!S.built.includes('yard')||h.retired)break;
  const rule=lessonDefs[j][2];
  if(h.rules.some(v=>v[0]===rule[0]&&v[1]===rule[1]))break;
  if(h.rules.length>=10){toast('Remove a rule in Rules first.');go('A:rules:'+h.id);return}
  undoable([h],h.name+' learned '+lessonDefs[j][0]+'!',()=>h.rules.unshift(clones(rule)));break
 }
 case 'study':{
  const rule=get(0).rules[j];
  if(!rule||!h||!i||h.retired||!S.built.includes('yard')||h.rules.some(r=>r.join()===rule.join()))break;
  if(h.rules.length>=10){toast('Remove a rule in Rules first.');go('A:rules:'+h.id);return}
  undoable([h],'Pip taught '+h.name+' '+skills[rule[1]]+'.',()=>{h.rules.unshift(clones(rule));h.apprentice={day:S.day,rule:clones(rule)}});break
 }
 case 'copy':undoable([h],'Pip’s program copied to '+h.name+'.',()=>h.rules=clones(get(0).rules));break;
 case 'teachAll':{
  const team=a.plans.find(q=>q.ids.includes(i)&&q.ids.length>1);
  const peers=team?.ids.map(get).filter(v=>v&&v!==h);
  if(!peers?.length){toast('Add a teammate in a party lineup first.');return}
  pop('Teach the party','<p>Replace the rules of '+peers.map(v=>v.name).join(', ')+' with '+h.name+'’s program? Missing skills are skipped.</p>'+btn('teachYes:'+i,'Teach',13,'primary'));return
 }
 case 'teachYes':{
  const team=a.plans.find(q=>q.ids.includes(i)&&q.ids.length>1);
  const peers=team.ids.map(get).filter(v=>v&&v!==h);
  closePop();undoable(peers,'Program copied to '+peers.map(v=>v.name).join(' and ')+'.',()=>peers.forEach(v=>v.rules=clones(h.rules)));break
 }
 case 'preset':a.preset=clones(h.rules);toast('Program saved.');break;
 case 'paste':if(a.preset)undoable([h],'Saved program loaded for '+h.name+'.',()=>h.rules=clones(a.preset));break;
 case 'volleyFirst':{
  const scout=get(2);
  if(!S.flags.scout||!scout||scout.retired||!S.built.includes('yard')||i<=0||scout.rules[i]?.[0]!==7||scout.rules[i][1]!==5)return;
  undoable([scout],'Ambush moved to rule 1',()=>scout.rules.unshift(...scout.rules.splice(i,1)));
  break
 }
 case 'scout':{
  const scout=get(2);
  if(!S.flags.scout||!scout||scout.retired||scout.rules.some(usesAmbush))return;
  if(num==='try'){a.ambushTrial=true;sound('hit')}
  else if(num==='keep'){a.ambushKept=true;delete a.ambushTrial}
  else if(num==='teach'&&a.ambushTrial&&!missing(scout,5)&&scout.rules.length<10){
   // Before Guard as well as First round. Otherwise the original Volley
   // and this new rule would produce identical moves on every turn.
   undoable([scout],'Tansy learned Ambush → Volley',()=>scout.rules.unshift([7,5,0]));
   a.ambushTaught=true;delete a.ambushTrial;delete a.ambushKept
  }else return;
  if(num!=='try')view.querySelector('.scroll')?.scrollTo?.(0,0);
  break
 }
 case 'ambush':
  if(S.flags.scout&&S.built.includes('yard')&&h.rules.length<10)edit(h,h.rules.length,null,true);
  return;
 case 'advanced':a.fullEditor=!openRules();break;
 case 'expand':if(draft&&modal.open&&[0,1,2,3].includes(i)){draft.full=!draft.full;sentence(i)}return;
 case 'opening':if(h&&trainedForDash(h))edit(h,h.rules.length,10);return;
 case 'edit':edit(h,j);return;
 case 'phrase':if(draft&&modal.open)sentence(num==null?-1:i);return;
 case 'part':
  if(!draft||!modal.open||!vocabulary()[i]?.[j])return;
  if(i===2&&j!==draft.values[2])draft.values[3]=0;
  draft.values[i]=j;sentence();return;
 case 'set':{
  if(!modal.open||!draft||!S.built.includes('yard')||draft.h!==h||draft.j!==j||h.retired)return;
  const {values:[c,and,k,t],sample,original}=draft;
  draft=null;closePop();
  if(JSON.stringify(h.rules)!==original){toast('Rules changed. Open this rule again.');break}
  const adding=j===h.rules.length;
  const at=adding?h.rules.findIndex(sample?r=>[5,8].includes(r[0]%100):lastResort):-1;
  if(usesAmbush([c+and*100]))S.a.ambushTaught=true;
  undoable([h],h.name+' · '+skills[k]+(at>=0?' moved above attack rules':' saved'),()=>{
   h.rules.splice(at<0?j:at,adding?0:1,[c+and*100,k,t])
  });break
 }
 case 'up':if(j>0)h.rules.splice(j-1,0,h.rules.splice(j,1)[0]);break;
 case 'cut':if(h.rules[j])undoable([h],'Rule '+(j+1)+' removed.',()=>h.rules.splice(j,1));break;
 case 'undo':{
  // Only step back over the change the note described. Anything edited since
  // then is newer work and wins.
  if(!lastEdit||lastEdit.some(e=>!get(e.id)||JSON.stringify(get(e.id).rules)!==e.after)){toast('Those rules have changed since.');break}
  for(const e of lastEdit){
   get(e.id).rules=JSON.parse(e.before);
   if(e.mentor!==e.previous&&!e.mentor?.first)get(e.id).apprentice=e.previous
  }
  lastEdit=null;toast('Rules restored.');break
 }
 }
 render()
}
// Repaint the five inland and offshore skies from a stable seed so the
// scenery behind a fight does not jump while the player takes a turn.
function panorama(el,r){
 if(Paper.scene(el,'region',r))return;
 const ctx=el.getContext('2d');
 const [sky,haze,far,near,high,mid,low]=[
  [],['#5ba6d7','#fbe9af','#778ba1','#485978','#ffe798','#d89654','#633c43'],
  ['#529caa','#d2ffcb','#658862','#267257','#b9ed79','#72ac4a','#2d5946'],
  ['#102d65','#16c2cc','#276194','#143f67','#a7dfcd','#65acbe','#225276'],
  ['#362560','#fd9f94','#7f598a','#453366','#fce4ff','#c8bdeb','#72549a'],
  ['#111635','#315894','#31366e','#242a57','#feb88a','#c57980','#713d67']
 ][r];
 let seed=r*73;
 const R=k=>(k*((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296))|0;
 const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x|0,y|0,w|0,h|0)};
 const oval=(x,y,w,h,c)=>{for(let q=-h;q<=h;q++){const a=w*Math.sqrt(1-q*q/h/h);rect(x-a,y+q,1+2*a,1,c)}};
 rect(0,0,180,130,sky);
 for(let y=0;y<92;y++){ctx.globalAlpha=y/92;rect(0,y,180,1,haze)}
 ctx.globalAlpha=1;
 for(let j=0;j<76;j++)rect(R(180),R(51),r>=3?1:6+R(17),1,'#ffffff72');
 oval(106,31,13,13,r===5?'#ffffd2':'#fff1b6');
 for(let layer=0;layer<2;layer++){
  for(let j=-1;j<12;j++){
   const x=j*18,y=25+layer*21+R(20)-Math.abs(x-90)*.24;
   for(let k=0;k<95-y;k++){
    const z=k*(.5+R(8)/90);
    rect(x-z,y+k,z*2+1,1,layer?near:far);
    rect(x-z,y+k,z+1,1,r===4&&k<10?high:'#ffffff26')
   }
  }
  if(r===1||r===2||r===4){
   for(let j=0;j<52;j++){
    const x=R(180),h=15+R(r===2?48:15),y=87-h;
    rect(x,y,2,h,low);
    for(let k=0;k<h-5;k++){
     const a=Math.sin(k)*1.1+k*.26;
     rect(x-a,y+k,1+2*a,1,r===2?'#204f47':near);
     rect(x-a,y+k,a,1,r===4?'#dabcdf':r===1?'#486060':'#368e52')
    }
   }
  }
 }
 if(r===1){
  // A switchback, the two lintels, and a scrap of scarlet wool.
  for(let k=0;k<4;k++){
   const y=49+k*9,x=37+k*7;
   rect(x,y,110-2*k,4,near);rect(x,y,110-2*k,2,'#dca066');
   for(let t=0;t<10;t++)rect((k%2?x:137)+(k%2?1:-1)*t,y+t,9,2,'#dca066')
  }
  for(const x of [63,110]){
   rect(x,29,9,61,'#403a54');rect(x,30,4,60,'#a3634f');
   for(let y=34;y<85;y+=10)rect(x-2,y,13,3,'#543749');
   rect(x-3,25,15,6,'#422740');rect(x-2,25,14,2,high)
  }
  rect(56,24,69,6,'#4f3040');rect(53,22,75,3,high);rect(66,30,50,3,'#774744');
  for(let i=0;i<48;i++)rect(67+i,32+6*Math.sin(i/15),1,2,'#342537');
  for(let i=0;i<17;i++){
   const x=112-i,y=32+i*.65+Math.cos(i*.55)*2;
   rect(x,y,3,6,'#a02139');rect(x,y,3,2,'#ff5744')
  }
  for(const x of [96,100,104])rect(x,43-(x-96)*.65,1,2,'#fff6c0')
 }
 if(r===2){
  for(let i=0;i<36;i++){
   const x=R(180),h=R(12);
   oval(x,h,12,11,'#124747');oval(x,h-3,12,10,'#34933d');oval(x,h-9,12,10,'#77c548')
  }
 }
 if(r===3||r===5){
  rect(0,71,180,24,'#1f779c');
  for(let j=0;j<150;j++)rect(R(180),71+R(24),2+R(14),1,j%2?'#85c3d7':'#0e406d');
  for(let i=0;i<11;i++){
   const x=i*18,y=34+R(20);
   if(r===3){
    rect(x,y,12,86-y,near);rect(x,y,5,86-y,'#2c5f85');rect(x-2,y,16,4,high);
    for(let n=y+8;n<84;n+=9)rect(x,n,12,1,low);
    rect(x+4,y+7,4,5,'#ffe891')
   }else{
    for(let k=0;k<7;k++){
     let a=x,b=96;
     for(let j=0;j<7;j++){
      rect(a,b,4,4,k%2?'#d66080':'#6ddcc7');a+=R(6)-3;b-=R(5)
     }
    }
   }
  }
 }
 rect(0,92,180,38,low);rect(0,93,180,33,mid);rect(0,94,180,25,high);
 for(let i=0;i<300;i++){
  let x=R(180),y=94+R(33);
  rect(x,y,1+R(6),1,y>120?low:'#5b455831')
 }
 for(let j=0;j<58;j++){
  const x=R(180),y=j%2?91:126;
  if(r===1||r===3||r===4){
   rect(x,y,3+R(5),3,low);rect(x+1,y-1,3,3,mid)
  }else{
   rect(x,y-2,2,6,low);rect(x+1,y-1,2,3,r===2?'#2f942d':'#69e5ad');rect(x,y-3,2,2,j%4?'#fff591':'#ff6293')
  }
 }
}
function mounted(){
 if(roads())for(const c of document.querySelectorAll('canvas[data-land]'))Roads.draw(c);
 const scene=$('#a-region');
 if(scene&&scene.dataset.region!=null)panorama(scene,+scene.dataset.region);
 if(atlas())for(const el of document.querySelectorAll('canvas[data-atlas]'))Atlas.draw(el,+el.dataset.atlas);
 const root=$('#view'),[,key,id]=page.split(':');
 for(const select of root.querySelectorAll('[data-a]')){
  select.onchange=()=>{
   let name=select.dataset.a;
   if(name==='roster')S.a.filter=+select.value;
   else if(key==='plan'||key==='fight'){
    const plan=S.a.plans[id];
    if(name==='route'){
     delete plan.horizon;
     plan.checkpoint=false;plan.chart=-1;plan.road=-1;plan.grade=0;
     if(+select.value!==5)guildApi()?.cancel?.(+id)
    }
    plan[name]=+select.value
   }
   save();render()
  }
 }
 if(key==='rules'&&S.built.includes('yard')){
  root.querySelectorAll('.a-grip').forEach(grip=>{
   let from=-1,to=-1;
   grip.onpointerdown=e=>{from=+grip.closest('[data-rule]').dataset.rule;grip.setPointerCapture(e.pointerId)};
   grip.onpointermove=e=>{
    if(from<0)return;
    let row=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-rule]');
    if(row){
     to=+row.dataset.rule;
     root.querySelectorAll('[data-rule]').forEach(v=>v.classList.toggle('a-over',v===row))
    }
   };
   grip.onpointerup=grip.onpointercancel=e=>{
    const rules=get(id).rules;
    if(e.type==='pointerup'&&from!==-1&&to!==-1&&to!==from){rules.splice(to,0,rules.splice(from,1)[0]);save()}
    render()
   }
  })
 }
}
return {attention,availableParty,ambushLink,freeHeroes,totals,rememberPrep,classes:mastery,remedy,recovery,followup,lostLast,needs,ready,weapons,crews,init,start,repeat,addXP,migrate,master,jobXP,offline,status,locate,routes,open,cleared,view:viewPage,mounted,tick,act}
})();
