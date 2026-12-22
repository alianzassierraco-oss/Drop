// miniatura -> ../../publicar/L01_miniatura.jpg
const {chromium}=require('playwright'),{spawn,execSync}=require('child_process'),fs=require('fs'),path=require('path');
(async()=>{const s=spawn('python3',['-m','http.server','8791','--directory',path.join(__dirname,'../..')],{stdio:'ignore'});await new Promise(r=>setTimeout(r,1200));
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage();p.on('pageerror',e=>console.log(e.message));await p.goto('http://localhost:8791/largo/L01/index.html');await p.waitForFunction('window.ready&&window.mini');
fs.writeFileSync('/tmp/mini.jpg',Buffer.from((await p.evaluate('mini()')).split(',')[1],'base64'));await b.close();s.kill();execSync(`ffmpeg -v error -y -i /tmp/mini.jpg -vf scale=1280:720 -q:v 2 ${path.join(__dirname,'../../publicar/L01_miniatura.jpg')}`)})();
