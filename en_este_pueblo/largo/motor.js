// Motor común de los vídeos largos (1920x1080). Extraído de ../scene.js y ampliado con sombras-personaje.
import * as T from 'three';
import {RoundedBoxGeometry as RB} from 'a/geometries/RoundedBoxGeometry.js';
await document.fonts.load('900 80px P');
export const TL=await (await fetch('timeline.json')).json(),words=TL.words,ST=TL.st,[W,H]=window.TAM||[1920,1080];
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,stencil:true});R.setSize(W,H,false);
R.shadowMap.enabled=true;R.localClippingEnabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.NoToneMapping;
const S=new T.Scene();S.fog=new T.Fog(0x9cc6ee,45,110);
const cam=new T.PerspectiveCamera(34,W/H,.1,300);
const hemi=new T.HemisphereLight(0xcfe4ff,0xa8b98a,2.4);S.add(hemi);
const sun=new T.DirectionalLight(0xffe6c4,3.1);sun.position.set(-11,14,16);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-26,right:26,top:20,bottom:-20,near:1,far:80});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;sun.shadow.radius=4;S.add(sun);
const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const mat=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.62,...o});
const box=(p,w,h,d,m,x,y,z,r=0)=>{const g=r?new RB(w,h,d,4,r):new T.BoxGeometry(w,h,d);const e=new T.Mesh(g,m.isMaterial?m:mat(m));e.position.set(x,y,z);e.castShadow=e.receiveShadow=true;p.add(e);return e};
// cielo
const sky=(a,b,c)=>tex(64,1024,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,a);q.addColorStop(.55,b);q.addColorStop(1,c);g.fillStyle=q;g.fillRect(0,0,w,h)});
const SK={day:sky('#1f62c4','#5a9fe8','#bfe0fb'),dusk:sky('#4a3d9c','#d873a0','#ffc68a'),night:sky('#0b1030','#141b45','#26306a')};
const clouds=[];for(const [x,y,s] of [[-13,27,1.2],[7,31,1.5],[15,23,1],[-3,21,.8]]){const g=new T.Group();const m=new T.MeshBasicMaterial({color:0xffffff,fog:false});for(let i=0;i<4;i++)box(g,3.2-i*.4,1.2+(i%2)*.7,1,m,i*2-3,(i%2)*.3,0,.5).castShadow=false;g.scale.setScalar(s);g.position.set(x,y,-48);S.add(g);clouds.push(g)}
// suelo
const gt=tex(256,256,(g)=>{for(let i=0;i<16;i++)for(let j=0;j<16;j++){g.fillStyle=`hsl(${98+rnd()*7},${55+rnd()*6}%,${35+rnd()*4.5}%)`;g.fillRect(i*16,j*16,16,16)}});gt.wrapS=gt.wrapT=T.RepeatWrapping;gt.repeat.set(16,16);
const gr=new T.Mesh(new T.PlaneGeometry(140,140),mat(0xffffff,{map:gt,roughness:1}));gr.rotation.x=-Math.PI/2;gr.receiveShadow=true;S.add(gr);
box(S,140,.12,2.6,0xd8c9b2,0,.03,-6);box(S,140,.08,5,0x3d434d,0,.02,-10);box(S,140,.12,2,0xd8c9b2,0,.03,-13.6);
for(let i=-14;i<14;i++)box(S,1.6,.02,.16,0xf2c94c,i*3.6,.075,-10);
for(let i=-62;i<62;i++){box(S,.34,1.5,.12,0xffffff,i*.62,.75,-15.2)}box(S,78,.16,.1,0xffffff,0,1.1,-15.3);box(S,78,.16,.1,0xffffff,0,.5,-15.3);
function house(x,z,w,h,col,roof){const g=new T.Group();g.position.set(x,0,z);S.add(g);
 const st=tex(64,512,(c)=>{c.fillStyle='#fff';c.fillRect(0,0,64,512);for(let y=0;y<512;y+=32){c.fillStyle='rgba(0,0,0,.17)';c.fillRect(0,y,64,4);c.fillStyle='rgba(0,0,0,.05)';c.fillRect(0,y+4,64,8)}});
 box(g,w,h,8,mat(col,{map:st}),0,h/2,0);
 const s=new T.Shape();s.moveTo(-4.9,0);s.lineTo(4.9,0);s.lineTo(0,3);const ex=new T.ExtrudeGeometry(s,{depth:w+1.4,bevelEnabled:false});const rm=new T.Mesh(ex,mat(roof));rm.rotation.y=Math.PI/2;rm.position.set(-(w+1.4)/2,h,0);rm.castShadow=true;g.add(rm);
 for(const wx of [-w*.3,w*.3])for(const wy of [h*.3,h*.72]){box(g,2.2,2.5,.2,0xfdf8ea,wx,wy,4.05);for(const a of[-.47,.47])for(const b of[-.54,.54])box(g,.84,.98,.1,mat(0x2f5f9a,{roughness:.2}),wx+a,wy+b,4.16)}
 box(g,1.9,3.6,.25,0xb5472f,0,1.8,4.08);box(g,.2,.2,.2,0xf2c94c,.65,1.8,4.25);box(g,1.2,2.6,1.2,0x9c4a34,w*.3,h+2.3,0)}
house(0,-29,13,7.6,0xf2c14e,0x35506b);house(-15.5,-30,12,7,0x5fb8ac,0x8a3f2e);house(15.5,-30,12,7,0xe58a6f,0x4a4452);house(-31,-31,12,7.6,0xd98fb0,0x4a4452);house(31,-31,12,7.4,0x8fb4e0,0x35506b);
function tree(x,z,s){const g=new T.Group();box(g,.8,3,.8,0x6b4226,0,1.5,0,.1);for(const [a,b,c,r] of [[0,4.4,0,2],[-1.3,3.7,.4,1.4],[1.3,3.8,.3,1.5],[.2,5.7,0,1.3]]){const m=new T.Mesh(new T.IcosahedronGeometry(r,3),mat(0x2f8f35,{roughness:.9}));m.position.set(a,b,c);m.castShadow=m.receiveShadow=true;g.add(m)}g.scale.setScalar(s);g.position.set(x,0,z);S.add(g)}
tree(-8,-16.8,1.1);tree(8,-16.8,1.15);tree(-17,-15,1);tree(18,-15,1);tree(-25,-16.5,1.2);tree(26,-16.5,1.2);
{const c=new T.Group();box(c,5,1,2.2,0xd9352b,0,.95,0,.2);box(c,2.8,.9,2,0x27405f,-.2,1.8,0,.2);box(c,2.9,.2,2.1,0xd9352b,-.2,2.3,0,.08);for(const a of[-1.5,1.5]){const w=new T.Mesh(new T.CylinderGeometry(.5,.5,.3,20),mat(0x1c1c20));w.rotation.x=Math.PI/2;w.position.set(a,.5,1.05);c.add(w)}c.position.set(-7,0,-9);S.add(c)}
const OUT=new T.Group();[...S.children].filter(o=>!o.isLight).forEach(o=>OUT.add(o));S.add(OUT);
const glowT=tex(128,128,(g)=>{const q=g.createRadialGradient(64,64,2,64,64,64);q.addColorStop(0,'rgba(255,236,150,1)');q.addColorStop(.3,'rgba(255,205,80,.55)');q.addColorStop(1,'rgba(255,180,40,0)');g.fillStyle=q;g.fillRect(0,0,128,128)});
const glowM=new T.SpriteMaterial({map:glowT,blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:.42,fog:false});
const orbG=new T.SphereGeometry(.1,10,8),orbM=new T.MeshBasicMaterial({color:0xffe27a});
function numTex(){const c=document.createElement('canvas');c.width=512;c.height=512;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;let last;return{t,set(n,col){if(n===last)return;last=n;const g=c.getContext('2d');g.clearRect(0,0,512,512);g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.font=`900 ${String(n).length>4?126:String(n).length>2?235:320}px P`;g.fillText(n,256,272);t.needsUpdate=true}}}
function faceTex(){let key;const c=document.createElement('canvas');c.width=c.height=512;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return{t,set({blink=0,talk=0,sad=0,happy=0,look=0,tear=0,wide=0,lookY=0}){const g=c.getContext('2d');g.clearRect(0,0,512,512);g.lineCap='round';
 for(const s of[-1,1]){const x=256+s*88+look*16;g.strokeStyle='#2b1a12';g.lineWidth=11;g.beginPath();g.moveTo(x-s*30,172-(sad?16:0));g.lineTo(x+s*30,172+(sad?6:-3));g.stroke();
  if(happy||blink>.6){g.lineWidth=10;g.beginPath();happy?g.arc(x,246,25,Math.PI*1.12,Math.PI*1.88):(g.moveTo(x-20,240),g.lineTo(x+20,240));g.stroke()}
  else if(wide){g.fillStyle='#fff';g.strokeStyle='#0c0a0c';g.lineWidth=7;g.beginPath();g.ellipse(x,232,34,44*(1-blink)+2,0,0,7);g.fill();g.stroke();g.fillStyle='#0c0a0c';g.beginPath();g.ellipse(x+look*13,234+lookY*14,15,20*(1-blink),0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+look*13+5,226+lookY*14,6*(1-blink),0,7);g.fill()}
  else{g.fillStyle='#0c0a0c';g.beginPath();g.ellipse(x,236+lookY*8,20,31*(1-blink),0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+6,224+lookY*8,7*(1-blink),0,7);g.fill()}}
 const mx=256+look*10;if(wide&&talk<=.12){g.fillStyle='#4a1412';g.beginPath();g.ellipse(mx,352,17,22,0,0,7);g.fill()}else if(talk>.12){g.fillStyle='#4a1412';g.beginPath();g.moveTo(mx-38,336);g.quadraticCurveTo(mx,342+talk*95,mx+38,336);g.closePath();g.fill();g.fillStyle='#fff';g.fillRect(mx-27,336,54,9)}
 else{g.strokeStyle='#4a1f18';g.lineWidth=9;g.beginPath();if(sad){g.moveTo(mx-24,350);g.quadraticCurveTo(mx,342,mx+24,350)}else{g.moveTo(mx-24,340);g.quadraticCurveTo(mx,358,mx+24,340)}g.stroke()}
 if(tear){g.fillStyle='#8fd6ff';for(const s of[-1,1]){const y=272+((tear*90+(s>0?40:0))%90);g.beginPath();g.ellipse(256+s*92,y,9,15,0,0,7);g.fill()}}
 t.needsUpdate=true}}}
function person({skin,shirt,pants,shoe,num,hair,scarf}){const G=new T.Group(),B=new T.Group();G.add(B);
 const legs=[-1,1].map(s=>{const l=new T.Group();l.position.set(s*.5,2,0);box(l,.97,1.65,.97,pants,0,-.82,0,.07);box(l,.99,.4,1,shoe,0,-1.8,.02,.07);G.add(l);return l});
 box(B,2,2.05,1,shirt,0,3.02,0,.09);
 const n=numTex();const np=new T.Mesh(new T.PlaneGeometry(1.7,1.7),mat(0xffffff,{map:n.t,transparent:true,roughness:.7}));np.position.set(0,scarf?2.72:2.92,.512);np.receiveShadow=true;B.add(np);
 const arms=[-1,1].map(s=>{const a=new T.Group();a.position.set(s*1.47,3.85,0);box(a,.9,1.05,.95,shirt,0,-.38,0,.08);const f=new T.Group();f.position.y=-.85;box(f,.88,1.1,.93,skin,0,-.5,0,.1);a.add(f);B.add(a);return{a,f}});
 const hd=new T.Group();hd.position.y=4.05;B.add(hd);box(hd,1.42,1.36,1.3,skin,0,.7,0,.2);
 const f=faceTex();const fp=new T.Mesh(new T.PlaneGeometry(1.3,1.3),mat(0xffffff,{map:f.t,transparent:true}));fp.position.set(0,.68,.657);hd.add(fp);
 hair&&hair(hd);
 if(scarf){box(B,1.75,.42,1.32,scarf,0,4.05,.02,.17);box(B,.44,.62,.2,scarf,.66,3.72,.6,.08);box(B,.44,.1,.21,0xf4e9c8,.66,3.52,.605,.04)}
 S.add(G);return{G,B,hd,arms,legs,n,f}}
const hBun=c=>h=>{box(h,1.56,.42,1.44,c,0,1.4,-.02,.16);box(h,1.56,1.1,.45,c,0,.95,-.55,.15);const m=new T.Mesh(new T.IcosahedronGeometry(.42,3),mat(c));m.position.set(0,1.88,-.1);m.castShadow=true;h.add(m)};
const hCap=c=>h=>{box(h,1.54,.5,1.42,c,0,1.4,0,.17);box(h,1.4,.14,.8,c,0,1.24,.85,.06)};
const hShort=c=>h=>{box(h,1.55,.42,1.42,c,0,1.42,-.02,.15);box(h,1.2,.3,1.1,c,.1,1.7,0,.13);for(const s of[-1,1])box(h,.18,.6,.8,c,s*.74,1.12,-.25,.06);box(h,1.5,.9,.3,c,0,1,-.6,.1)};
const hGrey=c=>h=>{for(const s of[-1,1])box(h,.24,.62,.85,c,s*.76,.82,-.15,.1);box(h,1.5,.7,.3,c,0,.85,-.6,.1)};
const hPig=c=>h=>{box(h,1.55,.42,1.42,c,0,1.4,-.02,.16);box(h,1.5,.9,.35,c,0,.95,-.58,.12);for(const s of[-1,1]){box(h,.2,.2,.2,0xff5d73,s*.85,1.05,-.1,.05);box(h,.42,.85,.42,c,s*1.05,.72,-.1,.16)}};
const sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k;
const blink=(t,o)=>{const p=(t+o)%2.3;return p<.16?Math.sin(p/.16*Math.PI):0};
const put=(p,x,z,r=0,f)=>{p.G.visible=true;p.G.position.x=x;p.G.position.z=z;p.G.rotation.y=r;if(f)p.f.set(f)};
const idle=(p,t,o)=>{p.B.position.y=Math.sin(t*2+o)*.025};
const walk=(p,t,s=9)=>{const w=Math.sin(t*s)*.6;p.legs[0].rotation.x=w;p.legs[1].rotation.x=-w;p.arms[0].a.rotation.x=-w*.8;p.arms[1].a.rotation.x=w*.8;p.B.position.y=Math.abs(Math.cos(t*s))*.09};
const reach=(p,x,e=0,z=0)=>p.arms.forEach((a,i)=>{a.a.rotation.set(x,0,i?-z:z);a.f.rotation.x=e});
const kneel=(p,k)=>{p.G.position.y=-1.5*k*p.G.scale.x;p.legs.forEach(l=>l.rotation.x=1.45*k)};
const cheer=(p,t,o)=>{p.f.set({happy:1,talk:.6});p.arms.forEach((a,i)=>{a.a.rotation.set(-2.7+Math.sin(t*9+o+i)*.2,0,i?.25:-.25)});p.B.position.y=Math.abs(Math.sin(t*6+o))*.22};
const look=(x,y,z,lx,ly,lz)=>{cam.position.set(x,y,z);cam.lookAt(lx,ly,lz)};
const pop=(t,s)=>{const a=(t-s)/.3;return a<=0?.001:a<.6?mix(.2,1.2,a/.6):a<1?mix(1.2,1,(a-.6)/.4):1};

export const ALL=[];
export function reset(p){p.G.visible=false;p.G.position.set(0,0,0);p.G.rotation.set(0,0,0);p.B.position.set(0,0,0);p.B.rotation.set(0,0,0);p.hd.rotation.set(0,0,0);p.legs.forEach(l=>l.rotation.set(0,0,0));p.arms.forEach((a,i)=>{a.a.rotation.set(0,0,i?.05:-.05);a.f.rotation.set(-.08,0,0)})}
// --- sombras-personaje: un muñeco aplastado contra el suelo que puede actuar por su cuenta ---
const shM=new T.MeshBasicMaterial({color:0x0a0d24,transparent:true,opacity:.74,depthWrite:false,side:2,fog:false,stencilWrite:true,stencilRef:1,stencilFunc:T.NotEqualStencilFunc,stencilZPass:T.ReplaceStencilOp});
export const L={kx:.85,kz:-2.35};
function eyeTex(){const c=document.createElement('canvas');c.width=c.height=256;const t=new T.CanvasTexture(c);t.anisotropy=8;let key;return{t,set(o={}){const k=JSON.stringify(o);if(k===key)return;key=k;const {sad=0,happy=0,tear=0,blink=0,wide=0}=o,g=c.getContext('2d');g.clearRect(0,0,256,256);g.fillStyle=g.strokeStyle='#fff';g.lineCap='round';g.lineWidth=11;
 for(const s of[-1,1]){const x=128+s*46;if(happy){g.beginPath();g.arc(x,122,20,Math.PI*1.1,Math.PI*1.9);g.stroke()}else{g.beginPath();g.ellipse(x,112,wide?20:15,(wide?27:21)*(1-blink)+2,0,0,7);g.fill()}
  if(sad){g.lineWidth=8;g.beginPath();g.moveTo(x-s*22,72);g.lineTo(x+s*18,88);g.stroke();g.lineWidth=11}
  if(tear){g.fillStyle='#8fdcff';for(const q of[0,.5]){const u=(tear+q+(s>0?.25:0))%1;g.beginPath();g.ellipse(x,140+u*105,9,14,0,0,7);g.fill()}g.fillStyle='#fff'}}
 g.beginPath();if(sad){g.moveTo(104,196);g.quadraticCurveTo(128,174,152,196);g.stroke()}else if(happy){g.moveTo(98,168);g.quadraticCurveTo(128,204,158,168);g.stroke()}t.needsUpdate=true}}}
export function black(p,m){p.G.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=false;o.material=m}});const e=eyeTex();const f=p.hd.children.find(o=>o.geometry.type=='PlaneGeometry');f.material=new T.MeshBasicMaterial({map:e.t,transparent:true,depthWrite:false,side:2,fog:false});f.renderOrder=6;f.position.z=.8;f.scale.setScalar(m.stencilWrite?1.45:1);f.position.y=m.stencilWrite?.85:.68;p.B.children.filter(o=>o.isMesh&&o.geometry.type=='PlaneGeometry').forEach(o=>o.visible=false);p.f=e;return p}
export function shadow(spec,scale){const p=black(person({...spec,scarf:0}),shM);p.G.scale.setScalar(scale);const P=new T.Group();P.matrixAutoUpdate=false;S.add(P);P.add(p.G);p.G.traverse(o=>{if(o.isMesh&&!o.renderOrder)o.renderOrder=4});p.P=P;p.k=1;
 p.flat=(kx=L.kx,kz=L.kz)=>P.matrix.set(1,kx*p.k,0,0, 0,.0,.003,.15, 0,kz*p.k,1,0, 0,0,0,1);p.flat();return p}
export const pose=(a,b)=>{b.G.visible=a.G.visible;b.G.position.copy(a.G.position);b.G.rotation.copy(a.G.rotation);b.B.position.copy(a.B.position);b.B.rotation.copy(a.B.rotation);b.hd.rotation.copy(a.hd.rotation);a.legs.forEach((l,i)=>b.legs[i].rotation.copy(l.rotation));a.arms.forEach((q,i)=>{b.arms[i].a.rotation.copy(q.a.rotation);b.arms[i].f.rotation.copy(q.f.rotation)})};
export function actor(spec,scale=1){const p=person(spec);p.G.scale.setScalar(scale);p.G.traverse(o=>{if(o.isMesh)o.castShadow=false});p.base=[];p.G.traverse(o=>{if(o.isMesh&&!o.material.map)p.base.push([o.material,o.material.color.clone()])});p.s=shadow(spec,scale);p.scale=scale;ALL.push(p);return p}
const DK=new T.Color(0x07091c);export const tint=(p,k)=>p.base.forEach(([m,c])=>m.color.copy(c).lerp(DK,k));
export const subt=(out,t,key,off)=>{ // subtítulo por frases cortas, palabra activa en amarillo
 let i=-1;words.forEach((w,j)=>{if(t>=w.s-.03)i=j});if(i<0||off)return;const w=words[i];if(t>w.e+.55)return;const ch=words.filter(x=>x.g===w.g);
 out.save();out.font='900 66px P';out.textBaseline='middle';out.lineJoin='round';const sp=20,ws=ch.map(x=>out.measureText(x.w).width);let x=960-(ws.reduce((a,b)=>a+b,0)+sp*(ch.length-1))/2;
 ch.forEach((c,j)=>{out.lineWidth=18;out.strokeStyle='#14101c';out.strokeText(c.w,x,972);out.fillStyle=c===w?'#ffd93b':'#fff';out.fillText(c.w,x,972);x+=ws[j]+sp});out.restore()};
export {T,R,S,cam,hemi,sun,mat,box,tex,sky,SK,clouds,gr,OUT,house,tree,glowM,orbG,orbM,person,numTex,hBun,hCap,hShort,hGrey,hPig,sm,mix,blink,put,idle,walk,reach,kneel,cheer,look};
