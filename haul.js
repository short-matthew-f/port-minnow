// Optional playtest tool, only on ?haul=10. No network, storage or changes to
// rewards. Start on the next fresh cast. Menu time counts, background time does not.
const Haul=(()=>{
 const enabled=typeof location!=='undefined'&&new URLSearchParams(location.search).get('haul')==='10';
 if(!enabled)return null;
 const length=600000;
 let start,pause,done=false,sample;
 function begin(){
  if(start!=null)return;
  start=performance.now();
  sample={fish:0,rare:0,treasure:0,casts:0,trip:null};
  for(const p of S.a.history)trip(p)
 }
 function trip(p){
  if(!sample||done||p.done!=='Victory'||!p.turns||p.skipped)return;
  const rate=p.gold*60/(p.turns*1.55);
  if(!sample.trip||rate>sample.trip.rate)sample.trip={name:Atlas.trails[p.chart]?.name||p.voyage?.name||A.routes[p.r],rate}
 }
 function hide(){if(start!=null&&pause==null)pause=performance.now()}
 function show(){if(pause!=null){start+=performance.now()-pause;pause=null}}
 function left(){return Math.max(0,length-((pause??performance.now())-start))}
 function land(c,gold){
  if(!sample||done||!left())return;
  sample.casts++;sample.fish+=c.n;sample.rare+=c.r;sample.treasure+=gold
 }
 function label(){
  if(start==null)return '10 min · Starts on first cast';
  if(done)return '10 min · Results in Reports';
  const s=Math.ceil(left()/1000);
  return 'Haul · '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0')
 }
 function tick(){
  if(!done&&sample&&left()===0){
   done=true;
   const {casts,fish,rare,treasure,trip}=sample;
   report('Ten minutes at the pier',casts+' casts · '+fish+' ordinary · '+rare+' rare · '+treasure+' chest gold. At dock prices, '+((fish*2+rare*18+treasure)/10).toFixed(1)+' gold/min. '+
    (trip?'Best recent full win · '+trip.name+' · '+trip.rate.toFixed(1)+' gold/min at standard Auto speed.':'No recent full expedition win to compare.'));
   toast('Fishing results · See Reports');save()
  }
  if(page==='W:pier'){
   const el=$('#view .bar strong');if(el)el.textContent=label()
  }
 }
 return {land,begin,trip,tick,hide,show}
})();
