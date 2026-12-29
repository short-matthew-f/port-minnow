// Loot, seed and crew names carry their own pale color from script. On the light
// menus each one is mixed toward the text color so it stays readable.
(()=>{
 if(typeof MutationObserver==='undefined')return;
 const tone=e=>{const c=e.style.color;if(c&&!c.includes('mix'))e.style.color='color-mix(in srgb,'+c+' var(--im,100%),var(--fg))'};
 const all=e=>{tone(e);e.querySelectorAll('[style*="color"]').forEach(tone)};
 new MutationObserver(l=>{for(const m of l)for(const n of m.addedNodes)if(n.nodeType===1)all(n)}).observe(document.body,{childList:true,subtree:true});
 for(const f of ['900 20px Head','700 14px Body'])document.fonts?.load(f).catch(()=>{})
})();
