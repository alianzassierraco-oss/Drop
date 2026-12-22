import * as T from 'three';
import {RoundedBoxGeometry as RB} from 'a/geometries/RoundedBoxGeometry.js';
await document.fonts.load('900 80px P');
const TL=await (await fetch('timeline.json')).json(),words=TL.words,ST=TL.st;
const at=(k,q)=>words.find(w=>w.k===k&&w.w.includes(q)).s;
const W=1080,H=1920;
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.NoToneMapping;
const S=new T.Scene();S.fog=new T.Fog(0x9cc6ee,45,110);
const cam=new T.PerspectiveCamera(38,W/H,.1,300);
const hemi=new T.HemisphereLight(0xcfe4ff,0xa8b98a,2.5);S.add(hemi);
const sun=new T.DirectionalLight(0xffe6c4,3.3);sun.position.set(9,15,13);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:1,far:60});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;sun.shadow.radius=4;S.add(sun);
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
for(let i=-10;i<10;i++)box(S,1.6,.02,.16,0xf2c94c,i*3.6,.075,-10);
for(let i=-40;i<40;i++){box(S,.34,1.5,.12,0xffffff,i*.62,.75,-15.2)}box(S,50,.16,.1,0xffffff,0,1.1,-15.3);box(S,50,.16,.1,0xffffff,0,.5,-15.3);
function house(x,z,w,h,col,roof){const g=new T.Group();g.position.set(x,0,z);S.add(g);
 const st=tex(64,512,(c)=>{c.fillStyle='#fff';c.fillRect(0,0,64,512);for(let y=0;y<512;y+=32){c.fillStyle='rgba(0,0,0,.17)';c.fillRect(0,y,64,4);c.fillStyle='rgba(0,0,0,.05)';c.fillRect(0,y+4,64,8)}});
 box(g,w,h,8,mat(col,{map:st}),0,h/2,0);
 const s=new T.Shape();s.moveTo(-4.9,0);s.lineTo(4.9,0);s.lineTo(0,3);const ex=new T.ExtrudeGeometry(s,{depth:w+1.4,bevelEnabled:false});const rm=new T.Mesh(ex,mat(roof));rm.rotation.y=Math.PI/2;rm.position.set(-(w+1.4)/2,h,0);rm.castShadow=true;g.add(rm);
 for(const wx of [-w*.3,w*.3])for(const wy of [h*.3,h*.72]){box(g,2.2,2.5,.2,0xfdf8ea,wx,wy,4.05);for(const a of[-.47,.47])for(const b of[-.54,.54])box(g,.84,.98,.1,mat(0x2f5f9a,{roughness:.2}),wx+a,wy+b,4.16)}
 box(g,1.9,3.6,.25,0xb5472f,0,1.8,4.08);box(g,.2,.2,.2,0xf2c94c,.65,1.8,4.25);box(g,1.2,2.6,1.2,0x9c4a34,w*.3,h+2.3,0)}
house(0,-29,13,7.6,0xf2c14e,0x35506b);house(-15.5,-30,12,7,0x5fb8ac,0x8a3f2e);house(15.5,-30,12,7,0xe58a6f,0x4a4452);
function tree(x,z,s){const g=new T.Group();box(g,.8,3,.8,0x6b4226,0,1.5,0,.1);for(const [a,b,c,r] of [[0,4.4,0,2],[-1.3,3.7,.4,1.4],[1.3,3.8,.3,1.5],[.2,5.7,0,1.3]]){const m=new T.Mesh(new T.IcosahedronGeometry(r,3),mat(0x2f8f35,{roughness:.9}));m.position.set(a,b,c);m.castShadow=m.receiveShadow=true;g.add(m)}g.scale.setScalar(s);g.position.set(x,0,z);S.add(g)}
tree(-8,-16.8,1.1);tree(8,-16.8,1.15);tree(-17,-15,1);tree(18,-15,1);
{const c=new T.Group();box(c,5,1,2.2,0xd9352b,0,.95,0,.2);box(c,2.8,.9,2,0x27405f,-.2,1.8,0,.2);box(c,2.9,.2,2.1,0xd9352b,-.2,2.3,0,.08);for(const a of[-1.5,1.5]){const w=new T.Mesh(new T.CylinderGeometry(.5,.5,.3,20),mat(0x1c1c20));w.rotation.x=Math.PI/2;w.position.set(a,.5,1.05);c.add(w)}c.position.set(-7,0,-9);S.add(c)}
const OUT=new T.Group();[...S.children].filter(o=>!o.isLight).forEach(o=>OUT.add(o));S.add(OUT);
// frascos y luces
const glowT=tex(128,128,(g)=>{const q=g.createRadialGradient(64,64,2,64,64,64);q.addColorStop(0,'rgba(255,236,150,1)');q.addColorStop(.3,'rgba(255,205,80,.55)');q.addColorStop(1,'rgba(255,180,40,0)');g.fillStyle=q;g.fillRect(0,0,128,128)});
const glowM=new T.SpriteMaterial({map:glowT,blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:.42,fog:false});
const glassG=new T.CylinderGeometry(.42,.42,.95,20),lidG=new T.CylinderGeometry(.36,.36,.2,20),orbG=new T.SphereGeometry(.1,10,8);
const glassM=new T.MeshStandardMaterial({color:0xd5efff,transparent:true,opacity:.3,roughness:.1,depthWrite:false}),lidM=mat(0xa9743f),orbM=new T.MeshBasicMaterial({color:0xffe27a});
function jar(p,x,y,z,s=1){const g=new T.Group();const orbs=[];for(let i=0;i<6;i++){const o=new T.Mesh(orbG,orbM);o.position.set(Math.cos(i*2.1)*.2,.18+i*.11,Math.sin(i*2.1)*.2);g.add(o);orbs.push(o)}
 const gl=new T.Mesh(glassG,glassM);gl.position.y=.48;g.add(gl);const lid=new T.Mesh(lidG,lidM);lid.position.y=1.03;lid.castShadow=true;g.add(lid);const h=new T.Sprite(glowM);h.scale.setScalar(2.1);h.position.y=.5;g.add(h);g.position.set(x,y,z);g.scale.setScalar(s);p.add(g);return{g,lid,h,orbs}}
const lights=[...Array(70)].map(()=>{const g=new T.Group();g.add(new T.Mesh(orbG,orbM));const h=new T.Sprite(glowM);h.scale.setScalar(.8);g.add(h);g.visible=false;S.add(g);return g});
// habitación de noche
const ROOM=new T.Group();S.add(ROOM);const wood=tex(256,256,g=>{for(let i=0;i<8;i++){g.fillStyle=`hsl(26,45%,${30+rnd()*6}%)`;g.fillRect(i*32,0,32,256);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(i*32,0,2,256)}});wood.wrapS=wood.wrapT=T.RepeatWrapping;wood.repeat.set(3,3);
{const f=new T.Mesh(new T.PlaneGeometry(30,24),mat(0xffffff,{map:wood}));f.rotation.x=-Math.PI/2;f.receiveShadow=true;ROOM.add(f);box(ROOM,30,18,.4,0x4d5a96,0,9,-5);box(ROOM,30,.6,.2,0xf0e6d2,0,.3,-4.7)}
const wall=[];for(let r=0;r<6;r++){box(ROOM,13,.2,1.4,0x7a4d2b,0,1.5+r*1.65,-4);for(let i=0;i<9;i++)wall.push(jar(ROOM,-5.2+i*1.3,1.6+r*1.65,-3.9,.95))}
const table=new T.Group();ROOM.add(table);box(table,5,.25,2.4,0x9a6335,0,2.2,0,.06);for(const a of[-2.2,2.2])for(const b of[-.9,.9])box(table,.25,2.2,.25,0x7a4d2b,a,1.1,b);table.position.set(0,0,2.2);
const j1=jar(ROOM,-.75,2.33,2.4,1.5),j2=jar(ROOM,.75,2.33,2.4,1.5),jh=jar(ROOM,0,0,0,1.1);
const lamp=new T.PointLight(0xffc35a,0,16,1.4);S.add(lamp);
// fiesta
const FEST=new T.Group();S.add(FEST);{box(FEST,4.4,.25,1.8,0xf4f0ff,0,1.55,0,.06);box(FEST,4.2,1.4,1.6,0x7d55c7,0,.75,0,.05);
 for(const [w,h,y,c] of[[1.5,.55,1.95,0xffb3cf],[1.05,.5,2.45,0xfff3dd],[.65,.4,2.9,0xffb3cf]])box(FEST,w,h,w,c,0,y,0,.09);
 for(let i=-1;i<=1;i++){box(FEST,.07,.35,.07,0x59b9ff,i*.18,3.25,0);const f=new T.Mesh(orbG,orbM);f.scale.set(.6,1,.6);f.position.set(i*.18,3.48,0);FEST.add(f)}}
const fj=[-1.05,-.36,.36,1.05].map(x=>jar(FEST,x,1.68,.62,.6));
const BUNT=new T.Group();S.add(BUNT);{const s=new T.Shape();s.moveTo(-.4,0);s.lineTo(.4,0);s.lineTo(0,-.8);const g=new T.ShapeGeometry(s);[0xff5d73,0xffd23f,0x3fc1c9,0x9b5de5].forEach((c,k)=>{for(let i=k;i<17;i+=4){const x=-8+i;const e=new T.Mesh(g,new T.MeshStandardMaterial({color:c,side:2}));e.position.set(x,7.6-(1-(x/8)**2)*1.1,-3.5);BUNT.add(e)}})}
const ball=new T.Mesh(new T.SphereGeometry(.42,24,16),mat(0xff5d3f));ball.castShadow=true;S.add(ball);
// personajes
function numTex(){const c=document.createElement('canvas');c.width=512;c.height=512;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;let last;return{t,set(n,col){if(n===last)return;last=n;const g=c.getContext('2d');g.clearRect(0,0,512,512);g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.font=`900 ${String(n).length>4?126:String(n).length>2?235:320}px P`;g.fillText(n,256,272);t.needsUpdate=true}}}
function faceTex(){let key;const c=document.createElement('canvas');c.width=c.height=512;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return{t,set({blink=0,talk=0,sad=0,happy=0,look=0,tear=0}){const g=c.getContext('2d');g.clearRect(0,0,512,512);g.lineCap='round';
 for(const s of[-1,1]){const x=256+s*88+look*16;g.strokeStyle='#2b1a12';g.lineWidth=11;g.beginPath();g.moveTo(x-s*30,172-(sad?16:0));g.lineTo(x+s*30,172+(sad?6:-3));g.stroke();
  if(happy||blink>.6){g.lineWidth=10;g.beginPath();happy?g.arc(x,246,25,Math.PI*1.12,Math.PI*1.88):(g.moveTo(x-20,240),g.lineTo(x+20,240));g.stroke()}
  else{g.fillStyle='#0c0a0c';g.beginPath();g.ellipse(x,236,20,31*(1-blink),0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+6,224,7*(1-blink),0,7);g.fill()}}
 const mx=256+look*10;if(talk>.12){g.fillStyle='#4a1412';g.beginPath();g.moveTo(mx-38,336);g.quadraticCurveTo(mx,342+talk*95,mx+38,336);g.closePath();g.fill();g.fillStyle='#fff';g.fillRect(mx-27,336,54,9)}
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
const ana=person({skin:0xc98a5e,shirt:0xf07f2e,pants:0x2c3a5c,shoe:0xf5efe2,hair:hBun(0x2a1710)});
const teo=person({skin:0xf0b98a,shirt:0x1fa08c,pants:0x4b4b55,shoe:0xe8632b,hair:hCap(0xe23f4e)});
const don=person({skin:0xe8a878,shirt:0xd23c55,pants:0x5a4632,shoe:0x2f1d14,hair:hGrey(0xe9e9ee)});
const hPig=c=>h=>{box(h,1.55,.42,1.42,c,0,1.4,-.02,.16);box(h,1.5,.9,.35,c,0,.95,-.58,.12);for(const s of[-1,1]){box(h,.2,.2,.2,0xff5d73,s*.85,1.05,-.1,.05);box(h,.42,.85,.42,c,s*1.05,.72,-.1,.16)}};
const lia=person({skin:0xe3a273,shirt:0xffcc33,pants:0xe8668a,shoe:0xf5efe2,hair:hPig(0x3a2115)});lia.n.col='#5a2d82';lia.G.scale.setScalar(.64);
const k1=person({skin:0xf0b98a,shirt:0x3f8ee8,pants:0x3b3b46,shoe:0xf5efe2,hair:hShort(0xd9a441)}),k2=person({skin:0x8d5a3b,shirt:0xff7aa8,pants:0x44407a,shoe:0xf5efe2,hair:hBun(0x1c1210)});k1.G.scale.setScalar(.64);k2.G.scale.setScalar(.64);
const tom=person({skin:0xe3a273,shirt:0x6b3fa0,pants:0x33363f,shoe:0x6b4226,hair:hShort(0x3a2115),scarf:0x3fae49});
const sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k;
const blink=(t,o)=>{const p=(t+o)%2.3;return p<.16?Math.sin(p/.16*Math.PI):0};
function chat(p,t,o,n){const tk=Math.max(0,Math.sin(t*17+o)*.55+Math.sin(t*10.3+o*2)*.45);p.f.set({blink:blink(t,o),talk:tk});p.n.set(n,'#fff6dd');
 p.B.position.y=Math.abs(Math.sin(t*5+o))*.07;p.B.rotation.z=Math.sin(t*2.5+o)*.03;p.hd.rotation.set(Math.sin(t*6+o)*.05,Math.sin(t*2.2+o)*.16,Math.sin(t*3+o)*.05);
 const [L,Q]=p.arms;L.a.rotation.set(-.55-Math.sin(t*5+o)*.35,0,-.28);L.f.rotation.x=-.75-Math.sin(t*7+o)*.4;Q.a.rotation.set(-.35+Math.sin(t*4.4+o)*.35,0,.3);Q.f.rotation.x=-.7+Math.sin(t*6+o)*.4}
const place=(p,x,z,r=0)=>{p.G.position.set(x,0,z);p.G.rotation.y=r};
const out=document.getElementById('out').getContext('2d');
export const DUR=TL.dur;window.DUR=DUR;
const CR='#fff6dd',fmt=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,'.');
const MOOD={day:[SK.day,0xcfe4ff,2.5,0xffe6c4,3.3],dusk:[SK.dusk,0xffe0ee,2.5,0xffc896,3.1],night:[SK.night,0x8f9ce0,.95,0x9fb0ff,.7]};
function mood(k){const m=MOOD[k];S.background=m[0];hemi.color.set(m[1]);hemi.intensity=m[2];sun.color.set(m[3]);sun.intensity=m[4];S.fog.color.set(k=='day'?0x9cc6ee:0xe09a8a);
 OUT.visible=k!='night';ROOM.visible=k=='night';FEST.visible=BUNT.visible=k=='dusk';lamp.intensity=k=='night'?22:0;lamp.position.set(0,5,3)}
const ALL=[ana,teo,don,lia,k1,k2,tom];
function reset(p){p.G.visible=false;p.G.position.set(0,0,0);p.G.rotation.set(0,0,0);p.B.position.set(0,0,0);p.B.rotation.set(0,0,0);p.hd.rotation.set(0,0,0);p.legs.forEach(l=>l.rotation.set(0,0,0));p.arms.forEach((a,i)=>{a.a.rotation.set(0,0,i?.05:-.05);a.f.rotation.set(-.08,0,0)})}
const put=(p,x,z,r=0,n,f)=>{p.G.visible=true;p.G.position.x=x;p.G.position.z=z;p.G.rotation.y=r;if(n!==undefined)p.n.set(n,p.n.col||CR);if(f)p.f.set(f)};
const idle=(p,t,o)=>{p.B.position.y=Math.sin(t*2+o)*.025};
const walk=(p,t,s=9)=>{const w=Math.sin(t*s)*.6;p.legs[0].rotation.x=w;p.legs[1].rotation.x=-w;p.arms[0].a.rotation.x=-w*.8;p.arms[1].a.rotation.x=w*.8;p.B.position.y=Math.abs(Math.cos(t*s))*.09};
const reach=(p,x,e=0,z=0)=>p.arms.forEach((a,i)=>{a.a.rotation.set(x,0,i?-z:z);a.f.rotation.x=e});
const kneel=(p,k)=>{p.G.position.y=-1.5*k*p.G.scale.x;p.legs.forEach(l=>l.rotation.x=1.45*k)};
const cheer=(p,t,o)=>{p.f.set({happy:1,talk:.6});p.arms.forEach((a,i)=>{a.a.rotation.set(-2.7+Math.sin(t*9+o+i)*.2,0,i?.25:-.25)});p.B.position.y=Math.abs(Math.sin(t*6+o))*.22};
const look=(x,y,z,lx,ly,lz)=>{cam.position.set(x,y,z);cam.lookAt(lx,ly,lz)};
const pop=(t,s)=>{const a=(t-s)/.3;return a<=0?.001:a<.6?mix(.2,1.2,a/.6):a<1?mix(1.2,1,(a-.6)/.4):1};
const fest=(open)=>fj.forEach((j,i)=>{const o=sm(0,.6,open-i*.08);j.lid.position.set(o*.75*(i<2?-1:1),1.03+Math.sin(Math.min(1,o)*Math.PI)*1.2-o*.95,o*.3);j.lid.rotation.z=o*3.1;j.orbs.forEach((b,q)=>b.visible=open<.4+q*.2)});
const A={sus:at('s2','Sus'),cien:at('s3','Cien'),dos:at('s3','Doscientas'),tre:at('s3','Treinta'),nun:at('s4','Nunca'),fra:at('s5','frascos'),y:at('s5','Y'),lia:at('s6','Lía'),las:at('s7','Las'),aq:at('s7b','Aquí'),es:at('s7b','estoy'),di:at('s8','dirías')};
function festBack(t,mode){fest(9);FEST.position.set(0,0,-2.4);[[ana,-3.3,-4.6,.3],[don,-1.2,-5.4,.1],[teo,3.3,-4.6,-.3]].forEach(([p,x,z,r],i)=>{put(p,x,z,r,[41,23,12][i],{blink:blink(t,i),happy:mode=='happy'});idle(p,t,i);if(mode=='cheer')cheer(p,t,i)})}
window.frame=(t)=>{
 ALL.forEach(reset);lights.forEach(l=>l.visible=false);ball.visible=false;table.visible=j1.g.visible=j2.g.visible=jh.g.visible=false;FEST.position.set(0,0,-2.2);fest(0);
 const chg=(k,d=.3)=>ST[k]-d;
 if(t<chg('s2')){mood('day');const cnt=(s,r)=>Math.max(1,s-Math.floor(t*r));ana.G.visible=teo.G.visible=don.G.visible=true;chat(ana,t,0,cnt(100,3.2));chat(teo,t,2,cnt(74,3));chat(don,t,4.1,cnt(58,2.7));
  if(t<1.95){place(ana,0,0);place(teo,-3.6,-3.4,.35);place(don,3.6,-3.4,-.35);const k=sm(0,1.95,t);look(mix(.5,-.1,k),mix(3.7,3.6,k),mix(9.6,8.5,k),0,mix(3.25,3.35,k),0)}
  else if(t<3.6){place(ana,-2.35,-.4,.35);place(teo,2.35,-.4,-.35);place(don,0,-3);for(const q of[ana.arms[1],teo.arms[0]]){q.a.rotation.set(-.12+q.a.rotation.x*.2,0,0);q.f.rotation.x*=.45}const k=(t-1.95)/1.65;look(mix(-1.1,1.1,k),4.6,18.2,0,3.3,-1)}
  else{const c3=t>=5.35,lk=c3?-sm(5.5,5.8,t)+sm(6.5,6.8,t):0;put(tom,0,0,0,100,{sad:1,blink:c3?0:blink(t,.45),look:lk});place(ana,-3.5,-3.6,.5);place(teo,3.5,-3.8,-.5);don.G.visible=false;idle(tom,t,0);tom.hd.rotation.y=lk*.22;
   if(!c3){const k=sm(3.6,5.35,t);look(0,3.6,mix(10,8.6,k),0,3.3,0)}else{const k=sm(5.35,chg('s2'),t);look(0,4.6,mix(7,5.7,k),0,mix(4.5,4.6,k),0)}}}
 else if(t<chg('s3')){mood('day');const c=A.sus-.15;
  if(t<c){const k=sm(chg('s2'),c,t);put(tom,0,.6,0,100,{sad:1,blink:blink(t,.2),look:Math.sin(t*2.2)});idle(tom,t,0);
   for(const [p,x,r,o,n] of[[ana,-2.5,.55,0,61],[teo,2.5,-.55,2,38]]){chat(p,t,o,n);put(p,x,-2.6,r);p.f.set({talk:Math.max(0,Math.sin(t*15+o)*.6),look:x<0?1:-1});p.arms[x<0?1:0].a.rotation.set(-1.5,0,0)}
   look(mix(-.4,.4,k),3.9,mix(14.5,13.2,k),0,3.3,0)}
  else{const u=t-c,L=chg('s3')-c,h=sm(.2,.6,u)-sm(L*.68,L*.88,u);put(tom,-.75,.6,.25,100,{sad:h<.5&&u>1,happy:0,blink:blink(t,1),look:u<L*.55?1:-.3});idle(tom,t,0);tom.arms[1].a.rotation.set(0,0,h*2.5+h*Math.sin(t*13)*.22);tom.hd.rotation.x=.14*sm(L*.7,L,u);
   put(teo,mix(4.6,-5.5,u/L),-1.9,-Math.PI/2+.25,37,{});walk(teo,t,10);teo.hd.rotation.y=-.35;look(0,3.9,15,0,3.4,0)}}
 else if(t<chg('s4',.4)){mood('night');wall.forEach(j=>j.g.visible=false);
  if(t<A.cien-.2){const a=chg('s3'),k=sm(a,A.cien-.2,t);put(tom,0,0,0,100,{talk:.35+.2*Math.sin(t*12),blink:blink(t,0)});reach(tom,-.95,-.5,.42);tom.hd.rotation.x=.12;jh.g.visible=true;jh.g.position.set(0,2.15,1.75);jh.lid.visible=false;jh.orbs.forEach((o,i)=>o.visible=t>a+.6+i*.35);
   lights.forEach((l,i)=>{const u=(t-a-.3-i*.075)/1.1;if(i<30&&u>0&&u<1){l.visible=true;l.position.set(Math.sin(i*2.4+u*5)*.75*Math.sin(u*Math.PI),mix(4.35,2.7,u)+Math.sin(u*Math.PI)*.35,mix(.85,1.75,u)+Math.sin(u*Math.PI)*.5)}});look(mix(.7,0,k),4.1,mix(10.5,9,k),0,3.35,.5)}
  else if(t<A.tre-.15){table.visible=true;put(tom,0,-.3,0,t<A.dos?100:200,{blink:blink(t,.4)});idle(tom,t,0);[[j1,A.cien,-1.35],[j2,A.dos,1.35]].forEach(([j,s,x])=>{j.g.visible=t>=s;j.g.position.x=x;j.g.scale.setScalar(1.35*pop(t,s))});look(0,4.1,mix(12,11,sm(A.cien,A.tre,t)),0,3.2,0)}
  else{const u=t-A.tre+.15,k=sm(0,2.2,u);put(tom,0,-.4,0,fmt(mix(200,36500,sm(0,1.35,u))),{happy:u>1.6});idle(tom,t,0);wall.forEach((j,i)=>{const s=A.tre-.15+((i*29)%54)*.026;j.g.visible=t>s;j.g.scale.setScalar(.95*pop(t,s));j.h.scale.setScalar(3.3+Math.sin(t*3+i)*.4)});look(0,mix(4,4.8,k),mix(9.5,16.5,k),0,mix(3.4,4.3,k),-1)}}
 else if(t<chg('s5')){mood('day');const a=chg('s4',.4),c=A.nun-.15;
  if(t<c){const k=sm(a,c,t);put(lia,0,1.6,0,0,{sad:1,blink:blink(t,.3),look:Math.sin(t*1.7)*.8});idle(lia,t,0);
   chat(k1,t,1,88);put(k1,-2.6,-3,.7);chat(k2,t,3,79);put(k2,2.6,-3,-.7);const b=(t*1.1)%2,q=b<1?b:2-b;ball.visible=true;ball.position.set(mix(-1.7,1.7,q),1.6+Math.sin(q*Math.PI)*1.9,-2.7);look(0,2.9,mix(11.5,9.6,k),0,2.45,0)}
  else{const u=t-c,tr=u>.35&&u<1.5?Math.max(0,Math.sin((u-.35)*8.2))*.8:0;put(lia,0,1.6,0,0,{sad:1,talk:tr,blink:blink(t,.9),look:0,tear:u>1.5?u*.9:0});lia.hd.rotation.x=sm(1.5,2.1,u)*.16;look(0,2.75,mix(7.6,6.3,sm(0,2.4,u)),0,2.25,1.6)}}
 else if(t<chg('s6',.35)){mood('dusk');const a=chg('s5'),e=chg('s6',.35),o=t-A.fra;fest(o);FEST.position.z=-.6;const g=sm(A.fra+.5,e-1.1,t);
  [[ana,-3.9,-5,.3],[don,-1.4,-6,.1],[teo,3.9,-5,-.3]].forEach(([p,x,z,r],i)=>{put(p,x,z,r,[41,23,12][i],{blink:blink(t,i),happy:o<0});idle(p,t,i)});
  put(tom,-1.95,.1,.2,fmt(mix(36500,2,g)),{happy:o<0||o>1.4});put(lia,1.75,.6,-.15,fmt(36498*g),{blink:o<0?blink(t,.6):0,look:o>.2&&o<1.8?Math.sin(o*4):0,happy:o<0||t>e-1,talk:o>.4&&t<e-1?.4:0});idle(tom,t,0);idle(lia,t,1);
  if(o>-.6){tom.arms[1].a.rotation.set(-1.25*sm(-.6,0,o)*(1-sm(.9,1.5,o)),0,.1)}
  lights.forEach((l,i)=>{const u=(o-.35-i*.04)/1.9;if(u>0&&u<1){const J=[-1.05,-.36,.36,1.05][i%4],w=sm(0,.45,u),an=i*1.7+u*9,r=mix(1.7,.25,sm(.4,1,u));l.visible=true;l.position.set(mix(J,1.75+Math.cos(an)*r,w),mix(2.3,1.6+((i%7)/7)*2.3,w)+Math.sin(u*Math.PI)*.8,mix(0,.6+Math.sin(an)*r,w));l.scale.setScalar(1-sm(.85,1,u)*.8)}});
  const k=sm(A.y-.2,A.y+1.1,t),k0=sm(a,A.fra,t);look(mix(0,1.75,k),mix(4.6,2.9,k),mix(mix(19.5,18,k0),8.4,k),mix(0,1.75,k),mix(3.1,2.35,k),0)}
 else if(t<chg('s7')){mood('dusk');const a=chg('s6',.35),c=A.lia-.15;
  if(t<c){const k=sm(a,c,t);FEST.visible=false;put(ana,-2.3,-1,.12,41,{look:.6,blink:blink(t,0)});put(teo,2.3,-1,-.12,12,{look:-.6,blink:blink(t,1.1)});put(don,0,-2.4,0,23,{blink:blink(t,.6)});put(k1,-.85,1.2,.05,88,{blink:blink(t,1.7)});put(k2,.95,1.2,-.05,79,{blink:blink(t,.2)});look(0,3.7,mix(17,14.5,k),0,3.1,0)}
  else{const b=ST.s6b,sp=t>=b&&t<b+.72,k=sm(c,b,t);fest(9);FEST.position.set(1.4,0,-4);put(lia,0,1,0,t<b?'36.498':'36.497',{blink:t<b-.4?blink(t,.5):0,look:t<b-1.6?-1:-.5,talk:sp?.35+.5*Math.abs(Math.sin((t-b)*8.7)):0,happy:t>b+.85});lia.hd.rotation.set(-.16,-.18*(1-sm(b,b+.4,t)),0);idle(lia,t,0);
   lights.forEach((l,i)=>{const u=(t-b)/1.6;if(i<26&&u>0&&u<1){const an=i*2.4;l.visible=true;l.position.set(Math.cos(an)*(.9+u*1.9),2.4+Math.sin(an)*.9+u*1.8,.4);l.scale.setScalar(1-u*.9)}});look(0,2.7,mix(7.4,5.9,k),0,2.4,1)}}
 else if(t<chg('s7b',.25)){mood('dusk');const c=A.las-.15;festBack(t,'');
  if(t<c){const k=sm(chg('s7'),c,t);put(tom,0,.8,0,2,{sad:1,tear:.05+(t-chg('s7'))*.6,blink:0});idle(tom,t,0);look(0,3.7,mix(10.4,9,k),0,3.3,.8)}
  else{const q=sm(c+.1,c+1.1,t);put(tom,-1.35,.9,.85,2,{tear:t*.6,sad:1});kneel(tom,q);put(lia,1.35,.9,-.85,'36.497',{happy:1});idle(lia,t,0);tom.arms[1].a.rotation.x=-.9*q;tom.arms[0].a.rotation.x=-.9*q;look(0,3.3,mix(13.5,12.2,sm(c,ST.s7b,t)),0,2.5,0)}}
 else if(t<chg('s8',.35)){mood('dusk');festBack(t,'');const s1=t>=A.aq&&t<A.aq+.42,s2=t>=A.es&&t<A.es+.5;put(tom,0,.9,0,t<A.aq?2:t<A.es?1:0,{talk:s1||s2?.5+.3*Math.sin(t*20):0,tear:t*.6,sad:t<A.es,happy:t>A.es+.65});kneel(tom,1);tom.arms.forEach((a,i)=>a.a.rotation.set(-.5*sm(A.es,A.es+.6,t),0,(i?1:-1)*.75*sm(A.es,A.es+.6,t)));look(0,3,mix(9,7.9,sm(chg('s7b'),ST.s8,t)),0,2,.9)}
 else{mood('dusk');festBack(t,'cheer');const h=sm(chg('s8',.35),ST.s8+.4,t),d=mix(1.15,.6,h);put(tom,-d,.9,1.2,0,{happy:1,tear:t*.5});kneel(tom,1);put(lia,d,.9,-1.2,'36.497',{happy:1});reach(tom,-1.35*h,-.25*h,.12);reach(lia,-1.75*h,-.1,.1);tom.hd.rotation.z=.12*h;lia.hd.rotation.z=.12*h;
  lights.forEach((l,i)=>{if(i<36){const y=((t*.55+i*.37)%5.5);l.visible=true;l.position.set(Math.sin(i*2.3+t*.4)*3.1,.4+y,-1+Math.cos(i*1.9)*1.6);l.scale.setScalar(.7*Math.sin(Math.min(1,y/5.5)*Math.PI))}});look(mix(-.5,.4,sm(ST.s8,DUR,t)),3.2,mix(9.6,11.4,sm(ST.s8,DUR,t)),0,2.35,.5)}
 R.render(S,cam);out.drawImage(R.domElement,0,0);
 const v=out.createRadialGradient(540,900,650,540,960,1250);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,20,.3)');out.fillStyle=v;out.fillRect(0,0,W,H);
 let i=-1;words.forEach((w,j)=>{if(t>=w.s)i=j});const w=words[i];
 if(w&&t<w.e+(w.k==='s6b'||w.k==='s7b'?1.1:.45)){const a=t-w.s,s=a<.1?mix(.72,1.08,a/.1):a<.17?mix(1.08,1,(a-.1)/.07):1;out.save();out.translate(540,/s6b|s7b/.test(w.k)?1650:1475);out.scale(s,s);out.font=`900 ${/s6b|s7b/.test(w.k)?150:104}px P`;out.textAlign='center';out.textBaseline='middle';out.lineJoin='round';out.lineWidth=26;out.strokeStyle='#14101c';out.strokeText(w.w,0,0);out.fillStyle=/cien|ninguna|Cien|Doscientas|quinientas|cero|Papá|Aquí|estoy|regaló/.test(w.w)?'#ffd93b':'#fff';out.fillText(w.w,0,0);out.restore()}
 if(t>A.di+.55){const k=pop(t,A.di+.55);out.save();out.translate(540,215);out.scale(k,k);out.fillStyle='#fff';out.strokeStyle='#14101c';out.lineWidth=14;out.beginPath();out.roundRect(-455,-120,910,240,54);out.fill();out.stroke();out.fillStyle='#14101c';out.font='900 58px P';out.textAlign='center';out.textBaseline='middle';out.fillText('Solo 2 palabras…',0,-42);out.fillText('¿a quién se las dirías?',0,44);out.restore()}
 return out.canvas.toDataURL('image/jpeg',.94)};
window.ready=true;
// acceso para marca.js (foto y banner)
window.K={T,S,R,cam,W,H,mood,reset,put,reach,look,cheer,lights,jh,table,j1,j2,ball,FEST,BUNT,OUT,clouds,ALL,ana,teo,don,lia,k1,k2,tom,SK};
