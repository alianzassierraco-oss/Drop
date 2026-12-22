const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
(async()=>{const mt={'.js':'text/javascript','.html':'text/html','.json':'application/json'};
const s=http.createServer((q,r)=>{const f=path.join(__dirname,q.url.split('?')[0]);fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'Content-Type':mt[path.extname(f)]||'application/octet-stream'});r.end(d)})}).listen(0);
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.goto(`http://localhost:${s.address().port}/marca.html`);await p.waitForFunction('window.listo',null,{timeout:40000});
fs.mkdirSync('marca',{recursive:true});for(const n of['foto','banner'])fs.writeFileSync(`marca/${n}.png`,Buffer.from((await p.evaluate(n=>window[n](),n)).split(',')[1],'base64'));
await b.close();s.close()})();
