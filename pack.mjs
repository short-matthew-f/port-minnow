// Produce one file that can be played offline, with fonts embedded.
import {createHash} from 'node:crypto';
import {mkdirSync, readFileSync, writeFileSync} from 'node:fs';
const file=name=>new URL(name,import.meta.url);
const source=name=>readFileSync(file(name),'utf8');
const uri=(name,type)=>'data:'+type+';base64,'+readFileSync(file(name)).toString('base64');
const css=['style','adventure','water','trade','kit','tradeskills','district','juice','careers','homestead','horizons','harborlife','saga','hearth'].map(p=>source(p+'.css')).join('\n').replace(/art\/[a-z]+\.(jpeg|png)/g,(p,t)=>uri(p,'image/'+t)).replace(/fonts\/[\w-]+\.woff2/g,path=>uri(path,'font/woff2'));
const licenses=['lilita', 'dm-sans', 'mono'].map(k=>source('fonts/'+k+'-LICENSE')).join('\n');
const html=source('index.html').replace('art/atlas.webp',()=>uri('art/atlas.webp','image/webp')).replace(/(harbor|battle|effects)\.mp3/g,p=>uri(p,'audio/mpeg')).replace(/<link rel="stylesheet" href="(?:adventure|water|trade|kit|tradeskills|district|juice|careers|homestead|horizons|harborlife|saga|hearth)\.css">/g,'')
 .replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+css+'</style>\n<!--\n'+licenses+'\n-->')
 .replace(/<script src="(.+?\.js)"><\/script>/g,(_,path)=>'<script>\n'+source(path)+'\n</script>');
if(process.argv.includes('--pages')){
 const assets=['manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
 const worker=source('sw.js');
 const hash=createHash('sha256').update(html).update(worker);
 mkdirSync(file('_site/'),{recursive:true});
 for(const path of assets){
  const data=readFileSync(file(path));
  hash.update(path).update(data);
  writeFileSync(file('_site/'+path),data);
 }
 const release=hash.digest('hex').slice(0,16);
 const files=JSON.stringify(['index.html',...assets]);
 writeFileSync(file('_site/index.html'),html.replace('<html ', '<html data-release="'+release+'" '));
 writeFileSync(file('_site/sw.js'),`const RELEASE='${release}', FILES=${files};\n`+worker);
 console.log('Built release '+release);
}else{
 const offline=html.replace(/<link rel="(?:manifest|apple-touch-icon)"[^>]*>\n/g,'');
 writeFileSync(file('../PortMinnow.html'),offline);
}
