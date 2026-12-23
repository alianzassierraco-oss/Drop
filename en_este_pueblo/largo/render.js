// node render.js L01 [seg,seg,...]  -> fotogramas en L01/frames (24 fps, reanudable)
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
(async()=>{const mt={'.js':'text/javascript','.html':'text/html','.json':'application/json'},base=path.join(__dirname,'..'),rel=process.argv[2].includes('/')?process.argv[2]:'largo/'+process.argv[2],arg=process.argv[3],dir=path.join(__dirname,'..',rel);
const s=http.createServer((q,r)=>{const f=path.join(base,decodeURI(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'Content-Type':mt[path.extname(f)]||'application/octet-stream'});r.end(d)})}).listen(0);
const port=s.address().port;fs.mkdirSync(dir+'/frames',{recursive:true});const FPS=+process.env.FPS||24,N=Math.round(JSON.parse(fs.readFileSync(dir+'/timeline.json')).dur*FPS);
const name=i=>`${dir}/frames/${arg?'t':'f'}${String(i).padStart(5,'0')}.jpg`,list=(arg?arg.split(',').map(x=>Math.round(x*FPS)):[...Array(N).keys()]).filter(i=>arg||!fs.existsSync(name(i)));
const t0=Date.now();let n=0;
await Promise.all([...Array(4).keys()].map(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()=='error'&&console.log(m.text()));
await p.goto(`http://localhost:${port}/${rel}/index.html`);await p.waitForFunction('window.ready',null,{timeout:60000});
while(n<list.length){const i=list[n++];const d=await p.evaluate(t=>frame(t),i/FPS);fs.writeFileSync(name(i)+'.tmp',Buffer.from(d.split(',')[1],'base64'));fs.renameSync(name(i)+'.tmp',name(i))}await b.close()}));
console.log('ok',list.length,(Date.now()-t0)/1000);s.close()})();
