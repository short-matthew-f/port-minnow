// Build the installable game, or one file that can be played offline.
import {createHash} from 'node:crypto';
import {mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync} from 'node:fs';
const file=name=>new URL(name,import.meta.url);
const source=name=>readFileSync(file(name),'utf8');
const uri=(name,type)=>'data:'+type+';base64,'+readFileSync(file(name)).toString('base64');
const pages=process.argv.includes('--pages');
const page=source('index.html');
const links=/<link rel="stylesheet" href="([a-z]+\.css)">\n/g;
const pictures=readdirSync(file('paper/')).filter(p=>p.endsWith('.webp')).sort().map(p=>'paper/'+p);
let css=[...page.matchAll(links)].map(m=>source(m[1])).join('\n').replace(/fonts\/[\w-]+\.woff2/g,path=>uri(path,'font/woff2'));
// The installed game keeps its pictures as separate files, so a release only
// downloads the ones that changed. The single file has to carry them all.
if(!pages)css=css.replace(/paper\/\w+\.webp/g,path=>uri(path,'image/webp'));
const carried=pages?'':'<script>const PaperFiles='+JSON.stringify(Object.fromEntries(pictures.map(p=>[p.slice(6,-5),uri(p,'image/webp')])))+';globalThis.PaperFiles=PaperFiles</script>\n';
const licenses=['quicksand','bitter'].map(k=>source('fonts/'+k+'-LICENSE')).join('\n');
let first=true;
const html=page.replace(/(harbor|battle|effects)\.mp3/g,p=>uri(p,'audio/mpeg'))
 .replace(links,()=>{if(!first)return '';first=false;return '<style>'+css+'</style>\n<!--\n'+licenses+'\n-->\n'})
 .replace('<script src="look.js">',m=>carried+m)
 .replace(/<script src="(.+?\.js)"><\/script>/g,(_,path)=>'<script>\n'+source(path)+'\n</script>');
if(pages){
 const assets=['manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
 const worker=source('sw.js');
 const hash=createHash('sha256').update(html).update(worker);
 rmSync(file('_site/'),{recursive:true,force:true});
 mkdirSync(file('_site/paper/'),{recursive:true});
 for(const path of assets){
  const data=readFileSync(file(path));
  hash.update(path).update(data);
  writeFileSync(file('_site/'+path),data);
 }
 const art={};
 for(const path of pictures){
  const data=readFileSync(file(path));
  art[path]=createHash('sha256').update(data).digest('hex');
  hash.update(path).update(art[path]);
  writeFileSync(file('_site/'+path),data);
 }
 const release=hash.digest('hex').slice(0,16);
 const files=JSON.stringify(['index.html',...assets]);
 writeFileSync(file('_site/index.html'),html.replace('<html ', '<html data-release="'+release+'" '));
 writeFileSync(file('_site/sw.js'),`const RELEASE='${release}', FILES=${files}, ART=${JSON.stringify(art)};\n`+worker);
 console.log('Built release '+release);
}else{
 const offline=html.replace(/<link rel="(?:manifest|apple-touch-icon)"[^>]*>\n/g,'');
 writeFileSync(file('../PortMinnow.html'),offline);
}
