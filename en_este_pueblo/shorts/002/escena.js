import {T,R,S,cam,hemi,sun,mat,box,tex,sky,SK,clouds,gr,OUT,glowM,orbG,person,hBun,hCap,hShort,hGrey,hPig,sm,mix,blink,put,idle,TL,words,ST} from '../../largo/motor.js';
const W=1080,H=1920,at=(k,q)=>words.find(w=>w.k===k&&w.w.toLowerCase().includes(q)).s,DUR=TL.dur,sin=Math.sin,cos=Math.cos,PI=Math.PI,cl=x=>Math.min(1,Math.max(0,x));
const set=()=>{const g=new T.Group();S.add(g);return g},basic=(c,o={})=>new T.MeshBasicMaterial({color:c,...o});
const back=x=>{x=cl(x);const c=1.9;return 1+(c+1)*(x-1)**3+c*(x-1)**2};// salida con rebote
OUT.visible=false;clouds.forEach(c=>c.visible=false);cam.fov=44;cam.updateProjectionMatrix();
const lookAt=(a,b,k,t,sh=0)=>{const m=a.map((v,i)=>mix(v,b[i],k));cam.position.set(m[0]+sin(t*1.3)*.05+sin(t*61)*sh,m[1]+sin(t*1.7)*.04+sin(t*53)*sh,m[2]);cam.lookAt(m[3]+sin(t*1.1)*.03+cos(t*57)*sh,m[4]+cos(t*49)*sh,m[5]);cam.rotation.z+=sin(t*.9)*.008};
// ---- cubitos en los que se deshace todo ----
const NB=900,CB=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial({color:0xffffff}),NB);CB.frustumCulled=false;S.add(CB);let nb=0;const M4=new T.Matrix4(),Q=new T.Quaternion(),E3=new T.Euler(),V1=new T.Vector3(),V2=new T.Vector3(),CO=new T.Color(),NIGHT=new T.Color(0x4a5bd8);
const h1=(i,k)=>{const x=sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
// u: segundos desde la rotura; caja (x,y,z,w,h,d)
function burst(u,b,cols,n,o={}){const {dur=1.1,seed=1,size=.3,rev=0,up=2.2,delayY=0}=o;for(let i=0;i<n&&nb<NB;i++){const fy=h1(i,seed+2);let a=(u-(delayY*fy)-h1(i,seed)*.18)/dur;if(rev)a=1-a;if(a<=0||a>=1)continue;const x=b[0]+(h1(i,seed+1)-.5)*b[3],y=b[1]+fy*b[4],z=b[2]+(h1(i,seed+3)-.5)*b[5];V1.set(x+(h1(i,seed+4)-.5)*3*a+sin(a*5+i)*.25*a,y+up*a*(.5+h1(i,seed+5))+a*a*.6,z+(h1(i,seed+6)-.3)*2.4*a);E3.set(a*5*h1(i,seed+7),a*6,i);Q.setFromEuler(E3);const s=size*(.45+h1(i,seed+8))*(1-a)**.7;V2.set(s,s,s);M4.compose(V1,Q,V2);CB.setMatrixAt(nb,M4);CO.set(cols[i%cols.length]).lerp(NIGHT,sm(.1,.8,a));CB.setColorAt(nb,CO);nb++}}
// recorte: deshacer de abajo arriba
const clipper=g=>{const p=new T.Plane(new T.Vector3(0,1,0),50);g.traverse(o=>{if(o.isMesh&&o.material){o.material=o.material.clone();o.material.clippingPlanes=[p]}});return{p,cut:h=>{p.normal.set(0,1,0);p.constant=-h},grow:h=>{p.normal.set(0,-1,0);p.constant=h},all:()=>{p.normal.set(0,1,0);p.constant=50}}};
// ---- personajes ----
const mk=(s,k)=>{const p=person(s);p.G.scale.setScalar(k);p.k=k;return p};
const leo=mk({skin:0xe8ab7c,shirt:0xf2662e,pants:0x2f4a8a,shoe:0xf5efe2,hair:hShort(0x4a2a18)},.8),mia=mk({skin:0xf0b98a,shirt:0x34b6a4,pants:0xf2c14e,shoe:0xe85d8a,hair:hPig(0x7a3f1c)},.62);
box(leo.B,1.5,.42,.06,0xffe08a,0,3.1,.53,.02);for(const x of[-.45,0,.45])box(mia.B,.24,.24,.06,0xffffff,x,3.3-Math.abs(x)*.5,.53,.05);
const vs=[mk({skin:0xc98a5e,shirt:0x4d8a5b,pants:0x4a4038,shoe:0x2c1c14,hair:hGrey(0xe9e9ee)},1),mk({skin:0xf0b98a,shirt:0xe2607e,pants:0x7a3a55,shoe:0xf5efe2,hair:hBun(0xc4622d)},.98),mk({skin:0xa8714a,shirt:0x3f8ee8,pants:0x2c3a5c,shoe:0xf5efe2,hair:hCap(0xf2c14e)},1),mk({skin:0xe8ab7c,shirt:0x9b6fe0,pants:0x44407a,shoe:0xe85d4a,hair:hPig(0x241310)},.66)];
const ALL=[leo,mia,...vs],cL=clipper(leo.G),cV=vs.map(v=>clipper(v.G));
const DR=new T.Group();mia.B.add(DR);DR.position.set(0,2.75,1.95);DR.rotation.x=-.12;box(DR,2.3,1.7,.06,0xffffff,0,0,0,.02);{const m=new T.Mesh(new T.PlaneGeometry(2.15,1.55),new T.MeshBasicMaterial({map:tex(512,370,g=>{g.fillStyle='#fffdf2';g.fillRect(0,0,512,370);g.lineCap='round';g.lineWidth=12;const st=(x,y,k,c)=>{g.strokeStyle=c;g.beginPath();g.arc(x,y,34*k,0,7);g.moveTo(x,y+34*k);g.lineTo(x,y+120*k);g.moveTo(x-46*k,y+70*k);g.lineTo(x+46*k,y+70*k);g.moveTo(x-34*k,y+175*k);g.lineTo(x,y+120*k);g.lineTo(x+34*k,y+175*k);g.stroke();g.beginPath();g.arc(x,y+4,16*k,.3,2.8);g.stroke()};st(180,110,1.15,'#f2662e');st(310,165,.85,'#2aa18f');g.fillStyle='#ffc21f';g.beginPath();g.arc(440,70,34,0,7);g.fill();g.fillStyle='#e0485a';g.beginPath();g.arc(236,54,13,0,7);g.arc(260,54,13,0,7);g.moveTo(224,60);g.lineTo(248,92);g.lineTo(272,60);g.fill()})}));m.position.z=.05;DR.add(m)}
const rst=p=>{p.G.visible=false;p.G.position.set(0,0,0);p.G.rotation.set(0,0,0);p.G.scale.setScalar(p.k);p.B.position.set(0,0,0);p.B.rotation.set(0,0,0);p.hd.rotation.set(0,0,0);p.legs.forEach(l=>l.rotation.set(0,0,0));p.arms.forEach((a,i)=>{a.a.rotation.set(0,0,i?.08:-.08);a.f.rotation.set(-.12,0,0)})};
const run=(p,t,s=13,a=1)=>{const w=sin(t*s);p.legs[0].rotation.x=w*a;p.legs[1].rotation.x=-w*a;p.arms[0].a.rotation.x=-w*a*1.1;p.arms[1].a.rotation.x=w*a*1.1;p.arms.forEach(q=>q.f.rotation.x=-1.1*a);p.B.position.y=Math.abs(cos(t*s))*.28*a;p.B.rotation.x=.2*a;p.B.rotation.z=w*.06*a;p.hd.rotation.x=-.12*a;p.hd.rotation.z=-w*.05};
const shiver=(p,t,a=1)=>{p.B.position.x=sin(t*47)*.035*a;p.B.rotation.z=sin(t*39)*.012*a;p.B.position.y=sin(t*3.1)*.05};
const jump=(p,u,h=.7)=>{const a=cl(u/.5);if(u>0&&a<1){p.G.position.y+=sin(a*PI)*h;const q=sin(a*PI);p.G.scale.y=p.k*(1+.1*q);p.G.scale.x=p.k*(1-.05*q)}else if(u>=.5&&u<.75){const q=sin((u-.5)/.25*PI);p.G.scale.y=p.k*(1-.12*q);p.G.scale.x=p.k*(1+.08*q)}};
const speak=(k,t)=>words.some(w=>w.k===k&&t>=w.s&&t<w.e)?.35+.5*Math.abs(sin(t*16)):0;
// ---- vela ----
const flameM=basic(0xffa41f,{fog:false}),coreM=basic(0xfff6b0,{fog:false});
function vela(s=1){const g=set();box(g,.34,.9,.34,mat(0xfff1d8,{emissive:0xffa844,emissiveIntensity:.35}),0,.45,0,.06);box(g,.8,.12,.8,0xb5803a,0,.02,0,.05);box(g,.06,.16,.06,0x2a1a12,0,.96,0);const f=new T.Group();f.position.y=1;g.add(f);const a=new T.Mesh(new T.SphereGeometry(.17,12,10),flameM);a.scale.set(1,2,1);a.position.y=.27;const b=new T.Mesh(new T.SphereGeometry(.09,10,8),coreM);b.scale.set(1.15,2.1,1);b.position.y=.22;b.position.z=.17;f.add(a,b);const h=new T.Sprite(glowM.clone());h.scale.setScalar(5);h.position.set(0,1.3,-.35);h.material.opacity=.55;g.add(h);g.scale.setScalar(s);return{g,f,h}}
const cand=vela(1);
const pl=new T.PointLight(0xffb870,0,30,1.25);S.add(pl);
const spot=new T.SpotLight(0xffc48c,0,60,.5,.32,.6);spot.castShadow=true;spot.shadow.mapSize.set(1536,1536);spot.shadow.bias=-.0008;spot.shadow.normalBias=.03;S.add(spot,spot.target);
const flick=t=>1+sin(t*23)*.05+sin(t*37+1)*.04+sin(t*9)*.05;
function lit(x,y,z,t,r=5,k=1,fl=1){cand.g.visible=true;cand.g.position.set(x,y,z);const f=flick(t)*k;cand.f.scale.set(f,f*(1+sin(t*31)*.09),f);cand.f.rotation.z=sin(t*8)*.12+sin(t*21)*.05;cand.h.material.opacity=.5*f;pl.position.set(x,y+1.6,z+.9);pl.intensity=(EX.visible?26:17)*f*fl;spot.position.set(x,y+13,z+1.5);spot.target.position.set(x,0,z);spot.angle=Math.atan(r/13)*(.97+.03*f);spot.intensity=EX.visible?0:185*f*fl}
// ---- habitación ----
const wood=tex(512,512,g=>{for(let i=0;i<8;i++){g.fillStyle=`hsl(${24+h1(i,1)*6},48%,${40+h1(i,2)*9}%)`;g.fillRect(i*64,0,64,512);g.fillStyle='rgba(0,0,0,.28)';g.fillRect(i*64,0,3,512);for(let j=0;j<5;j++){g.fillStyle='rgba(60,25,5,.14)';g.fillRect(i*64+8+h1(i,j)*44,h1(j,i)*512,3,120)}}});wood.wrapS=wood.wrapT=T.RepeatWrapping;wood.repeat.set(3,3);
const RM=set();{const f=new T.Mesh(new T.PlaneGeometry(40,40),mat(0xffffff,{map:wood}));f.rotation.x=-PI/2;f.receiveShadow=true;RM.add(f)}
const WL=new T.Group();RM.add(WL);{const pap=tex(256,256,g=>{g.fillStyle='#5f8fc9';g.fillRect(0,0,256,256);for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.fillStyle=(i+j)%2?'#ffe08a':'#86b2e6';g.beginPath();const x=i*64+32,y=j*64+32;for(let k=0;k<10;k++){const r=k%2?6:14,a=k*PI/5-PI/2;g.lineTo(x+cos(a)*r,y+sin(a)*r)}g.fill()}});pap.wrapS=pap.wrapT=T.RepeatWrapping;pap.repeat.set(7,3);box(WL,40,18,.4,mat(0xffffff,{map:pap}),0,9,-7);box(WL,40,.8,.2,0xfff3dd,0,.4,-6.75);
 box(WL,5,6,.3,0xfff3dd,3.4,7.6,-6.75,.05);box(WL,4.4,5.4,.1,basic(0x121a4a),3.4,7.6,-6.58);box(WL,.22,5.4,.14,0xfff3dd,3.4,7.6,-6.5);box(WL,4.4,.22,.14,0xfff3dd,3.4,7.6,-6.5);const m=new T.Mesh(new T.CircleGeometry(.6,24),basic(0xfff6cf));m.position.set(4.5,8.8,-6.5);WL.add(m)}
const obj=(f,x,z,r=0,s=1)=>{const g=new T.Group();f(g);g.position.set(x,0,z);g.rotation.y=r;g.scale.setScalar(s);RM.add(g);return g};
const bed=obj(g=>{box(g,4.4,1,7,0x9a5a2c,0,.7,0,.1);box(g,4.1,.8,6.5,0xfff6e8,0,1.5,0,.2);box(g,4.3,.55,4.3,0xe0485a,0,1.75,1.1,.2);box(g,3,.6,1.4,0xffffff,0,2.1,-2.3,.25);box(g,4.6,3.6,.4,0x7a4422,0,1.9,-3.5,.12)},-4.6,-2.6);
const teddy=obj(g=>{const c=0xb57842;box(g,1.1,1.1,.8,c,0,.6,0,.25);box(g,1,.9,.85,c,0,1.5,0,.25);for(const s of[-1,1]){box(g,.38,.38,.3,c,s*.42,2,0,.12);box(g,.36,.8,.36,c,s*.7,.7,.15,.14).rotation.z=s*.6;box(g,.42,.42,.7,c,s*.34,.2,.55,.15);const e=new T.Mesh(orbG,basic(0x1a0f0a));e.position.set(s*.22,1.6,.43);g.add(e)}box(g,.44,.3,.2,0xe8c08e,0,1.38,.45,.08);box(g,.7,.2,.1,0xe0485a,0,1.05,.44,.04)},2.9,1.7,-.4);
const chair=obj(g=>{const c=0xf2b33d;box(g,2.2,.3,2.1,c,0,1.9,0,.08);box(g,2.2,2.6,.3,c,0,3.4,-.9,.1);for(const a of[-.85,.85])for(const b of[-.8,.8])box(g,.28,1.9,.28,0xc98a2a,a,.95,b,.04)},2.2,-1.6,-.35);
const shelf=obj(g=>{box(g,3.4,6,.3,0x7a4422,0,3,-.6);for(let i=0;i<4;i++)box(g,3.4,.22,1.4,0x9a5a2c,0,.2+i*1.9,0);for(let i=0;i<18;i++)box(g,.34,1+h1(i,4)*.5,.9,[0xe0485a,0x3fa7d6,0xf2c14e,0x59b86a,0x9b6fe0][i%5],-1.3+(i%6)*.5,.85+Math.floor(i/6)*1.9,.05,.03)},5,-4.6,-.3);
const ball=obj(g=>{const m=new T.Mesh(new T.SphereGeometry(.7,24,18),mat(0xffffff,{map:tex(256,128,g=>{for(let i=0;i<8;i++){g.fillStyle=['#e0485a','#fff6e8','#3fa7d6','#ffd23f'][i%4];g.fillRect(i*32,0,32,128)}})}));m.position.y=.7;m.castShadow=true;g.add(m)},-2.6,2.6);
const desk=obj(g=>{box(g,4.2,.3,2.2,0x9a5a2c,0,2.6,0,.08);for(const a of[-1.8,1.8])for(const b of[-.8,.8])box(g,.3,2.6,.3,0x7a4422,a,1.3,b)},-2.6,-1.6,.1);
const lamp=obj(g=>{box(g,1,.2,1,0x3fa7d6,0,2.85,0,.08);box(g,.2,1.5,.2,0xfff3dd,0,3.6,0);const s=new T.Mesh(new T.CylinderGeometry(.55,1,1.1,20,1,true),mat(0xffd98a,{emissive:0xffb347,emissiveIntensity:1,side:2}));s.position.y=4.6;g.add(s);g.sh=s;const h=new T.Sprite(glowM.clone());h.scale.setScalar(6);h.position.y=4.4;g.add(h);g.hl=h},-2.6,-1.6);
const OB=[bed,teddy,chair,shelf,ball,desk,lamp];
// ---- pueblo de noche ----
const TW=set();const HS=[],LP=[];
{const f=new T.Mesh(new T.PlaneGeometry(160,160),mat(0x2f6a3c,{roughness:1}));f.rotation.x=-PI/2;f.receiveShadow=true;TW.add(f);const pv=tex(256,256,g=>{g.fillStyle='#8a86a0';g.fillRect(0,0,256,256);for(let j=0;j<8;j++)for(let i=-1;i<4;i++){g.fillStyle=`hsl(${245+h1(i+9,j)*20},12%,${62+h1(j,i+3)*10}%)`;g.beginPath();g.roundRect(i*64+(j%2)*32+2,j*32+2,60,28,6);g.fill()}});pv.wrapS=pv.wrapT=T.RepeatWrapping;pv.repeat.set(3,40);const r=new T.Mesh(new T.PlaneGeometry(8.4,180),mat(0xffffff,{map:pv,roughness:1}));r.rotation.x=-PI/2;r.position.set(0,.05,-35);r.receiveShadow=true;TW.add(r);
 const cs=[0xf2c14e,0x5fb8ac,0xe58a6f,0xd98fb0,0x8fb4e0,0xb79be6,0xf0e2c4,0x9fd08a],rs=[0x35506b,0x8a3f2e,0x4a4452];
 for(let i=0;i<18;i++){const sd=i%2?1:-1,row=Math.floor(i/2),g=new T.Group();g.position.set(sd*(6.6+row*.35),0,-row*9.5);g.rotation.y=-sd*.42;TW.add(g);const st=tex(32,256,c=>{c.fillStyle='#fff';c.fillRect(0,0,32,256);for(let y=0;y<256;y+=20){c.fillStyle='rgba(0,0,0,.18)';c.fillRect(0,y,32,3)}});box(g,6.6,6.4,5,mat(cs[i%8],{map:st}),0,3.2,0);
  const s=new T.Shape();s.moveTo(-3.2,0);s.lineTo(3.2,0);s.lineTo(0,2.8);const rf=new T.Mesh(new T.ExtrudeGeometry(s,{depth:7.6,bevelEnabled:false}),mat(rs[i%3]));rf.rotation.y=PI/2;rf.position.set(-3.8,6.4,0);rf.castShadow=true;g.add(rf);box(g,.9,2,.9,0x9c4a34,1.8,8.6,-.4);
  const wm=basic(0xffd27a);for(const [x,y] of[[-1.9,4.7],[1.9,4.7],[-1.9,1.9]]){box(g,1.7,1.7,.2,0xfff3dd,x,y,2.52);box(g,1.35,1.35,.1,wm,x,y,2.62);box(g,.12,1.35,.06,0xfff3dd,x,y,2.7);box(g,1.35,.12,.06,0xfff3dd,x,y,2.7);box(g,1.8,.35,.5,0x7a4422,x,y-1.05,2.8,.04)}box(g,1.4,2.8,.25,0x8a4028,1.6,1.4,2.6,.05);
  const gl=new T.Sprite(glowM.clone());gl.scale.set(7,6,1);gl.position.set(0,3.4,3.2);g.add(gl);const c=clipper(g);let wmm;g.traverse(o=>{if(o.isMesh&&o.material.isMeshBasicMaterial)(g.w=g.w||[]).push(o.material)});HS.push({g,c,gl,row,sd,col:cs[i%8]})}
 for(let i=0;i<10;i++){const sd=i%2?1:-1,g=new T.Group();g.position.set(sd*2.9,0,-Math.floor(i/2)*9.5-5.5);box(g,.25,5.4,.25,0x2a2c44,0,2.7,0);box(g,.9,1,.9,basic(0xffe6a0),0,5.7,0,.1);box(g,1.1,.2,1.1,0x2a2c44,0,6.3,0);const h=new T.Sprite(glowM.clone());h.scale.setScalar(3.2);h.position.y=5.7;g.add(h);TW.add(g);LP.push({g,h,row:Math.floor(i/2),b:g.children[1].material})}}
const stars=new T.Group();S.add(stars);{const g=new T.SphereGeometry(.22,6,5);for(let i=0;i<120;i++){const m=new T.Mesh(g,basic(0xffffff,{fog:false}));m.position.set((h1(i,1)-.5)*120,14+h1(i,2)*60,-90);m.scale.setScalar(.4+h1(i,3)*.9);stars.add(m)}const m=new T.Mesh(new T.CircleGeometry(4.6,40),basic(0xfff3c8,{fog:false}));m.position.set(11,34,-88);stars.add(m)}
// ---- casa de Mía por fuera ----
const EX=set();{const st=tex(64,512,c=>{c.fillStyle='#fff';c.fillRect(0,0,64,512);for(let y=0;y<512;y+=26){c.fillStyle='rgba(0,0,0,.2)';c.fillRect(0,y,64,4)}});const m=mat(0x5f9fd8,{map:st});box(EX,7,14,.6,m,-6.1,7,0);box(EX,7,14,.6,m,6.1,7,0);box(EX,5.4,3.1,.6,m,0,1.55,0);box(EX,5.4,5,.6,m,0,11,0);
 for(const s of[-1,1]){box(EX,.4,5.9,.9,0xfff6e8,s*2.7,5.8,.1,.05);const c=box(EX,1.3,5.2,.2,0xe0485a,s*3.7,5.8,.42,.04);for(let i=0;i<7;i++)box(EX,1.05,.12,.1,0xb8324a,s*3.7,3.9+i*.63,.55)}box(EX,5.8,.4,.9,0xfff6e8,0,8.7,.1,.05);box(EX,6.2,.35,1.7,0xfff6e8,0,3,.5,.06);
 box(EX,5,.8,1,0x8a4a26,0,2.35,.95,.06);for(let i=0;i<11;i++){const f=new T.Group();box(f,.08,.6,.08,0x3f9a4a,0,.3,0);const c=new T.Mesh(orbG,mat([0xffd23f,0xff7aa8,0xffffff][i%3]));c.scale.setScalar(2);c.position.y=.7;f.add(c);f.position.set(-2.1+i*.42,2.7,1);EX.add(f);(EX.fl=EX.fl||[]).push(f)}
 box(EX,14,9,.3,0xd9a566,0,6,-6);box(EX,10,.3,8,0x9a5a2c,0,2.5,-4);}
const EL=new T.Mesh(new T.PlaneGeometry(60,60),mat(0x2f6a3c,{roughness:1}));EL.rotation.x=-PI/2;EX.add(EL);
const fire=[...Array(26)].map((_,i)=>{const s=new T.Sprite(glowM.clone());s.material.color.set(0xfff0a0);S.add(s);return s});
const nightC=new T.Color(0x070a22),duskC=new T.Color(0x1a2258);
function amb(c,hi,s,sc=0x9fb0ff){S.background=c;S.fog.color.copy(c);S.fog.near=30;S.fog.far=95;hemi.color.set(0x9db0ff);hemi.groundColor.set(0x38406e);hemi.intensity=hi;sun.color.set(sc);sun.intensity=s}
// desaparición de un objeto de la habitación
const gone=(o,t,t0,b,cols,n=70)=>{if(t<t0-.25)return;if(t<t0){const q=(t-t0+.25)/.25;o.position.x+=sin(t*90)*.06*q;o.scale.multiplyScalar(1+.07*q);return}o.visible=false;burst(t-t0,b,cols,n,{seed:t0*7|0,size:.42})};
const base=OB.map(o=>[o,o.position.clone(),o.scale.x,o.rotation.y]);
// vela en la mano
const wp=new T.Vector3(),hold=(p,i=1)=>{p.G.updateMatrixWorld(true);p.arms[i].f.localToWorld(wp.set(0,-1.15,.1));return wp};
const low=()=>{cand.g.scale.set(.72,.3,.72);cand.f.scale.y*=2.4};
const OFF=ST.g2-.05,DES=at('g2','desaparece'),DARK=i=>ST.b1+.9+i*.42;
const X={
g(t){// lámpara y silla
 RM.visible=true;const on=t<OFF,k=on?1:0;amb(nightC,on?1.5:.62,on?.7:.35);hold(leo);desk.visible=lamp.visible=true;teddy.visible=false;ball.visible=false;bed.visible=false;chair.position.set(1.7,0,-1.3);
 lamp.sh.material.emissiveIntensity=k*1.1;lamp.hl.material.opacity=k*.6;pl.position.set(-2.4,5,.6);pl.intensity=k*70*flick(t);spot.intensity=0;
 if(t<ST.g2+.75){// Leo va hacia el interruptor
  put(leo,mix(2.4,-.55,back(t/.75)),.3,t<.7?-1.15:-.75,{});if(t<.62)run(leo,t,15,.8);else{idle(leo,t,0);leo.arms[0].a.rotation.set(-1.75*back((t-.62)/.3),0,.25);leo.arms[0].f.rotation.x=-.2;leo.B.rotation.x=.1}
  leo.f.set({look:-1,wide:t>OFF?1:0,blink:blink(t,.8)});jump(leo,t-OFF-.05,.5);
  lookAt([.2,6,11.5,-.6,3.6,-1],[-1,5.4,8,-1.7,3.9,-1.4],sm(0,OFF,t),t,t>OFF&&t<OFF+.2?.06:0)}
 else{// la silla se deshace
  put(leo,-1.25,.2,1.0,{wide:1,look:.8});leo.arms.forEach((a,i)=>{a.a.rotation.set(-1.3-sm(DES,DES+.3,t)*.9,0,i?.5:-.5)});shiver(leo,t,1);leo.G.position.x-=sm(DES,DES+.35,t)*.9;leo.B.rotation.x=-.18*sm(DES,DES+.3,t);jump(leo,t-DES-.02,.7);
  gone(chair,t,DES,[1.7,0,-1.3,2.2,4.6,2],[0xf2b33d,0xc98a2a,0xffd98a],150);lookAt([.5,5.4,12.8,.3,3,-.6],[.8,5,11.4,.5,3,-.8],sm(ST.g2+.75,ST.b1,t),t,t>DES&&t<DES+.25?.07:0)}},
b(t){// apagón
 const u=t-ST.b1+.25;TW.visible=stars.visible=true;amb(duskC,1.25,.9);const cut=ST.b1+1.9,cut2=at('b2','después')-.25,GO=[.35,1.1,1.75,99].map(q=>cut2+.25+q),zc=v=>v<4.2?v:4.2+(v-4.2)*.8;
 HS.forEach((h,i)=>{const t0=DARK(Math.max(0,5-h.row))+(h.sd>0?.07:0),off=t>t0;h.g.w.forEach(m=>m.color.set(off?0x10142e:0xffd27a));h.gl.material.opacity=off?0:.5+.05*sin(t*7+i);const d=t-t0-.12;h.c.all();h.g.visible=d<.95;if(d>0){h.c.cut(d/.8*9.6);const a=h.g.position;burst(d,[a.x,0,a.z,6,9,6],[h.col,h.col,0xfff3dd],52,{size:.95,delayY:.75,seed:i+3,up:4})}});
 LP.forEach((l,i)=>{const on=t<DARK(Math.max(0,5-l.row))+.05;l.h.material.opacity=on?.6:0;l.b.color.set(on?0xffe6a0:0x15183a)});
 cam.fov=58;cam.updateProjectionMatrix();vs.forEach((p,i)=>{const z0=[-10,-12.5,-15,-8.5][i]-(t>cut2?[1.6,0,0,-.6][i]*sm(cut2,GO[i]>90?cut2+1:GO[i],t):0),x=[-1.7,1.2,-.4,1.9][i],z=z0+u*4.6;put(p,x+sin(t*2+i)*.3,z,sin(t*3+i)*.12,{wide:1,talk:.4+.3*sin(t*14+i),look:sin(t*3+i)});run(p,t+i*.13,15,1);if(i%2)p.arms.forEach((a,j)=>a.a.rotation.set(-2.7+sin(t*17+j)*.3,0,j?.35:-.35));if(sin(t*2.2+i)>.75)p.hd.rotation.y=.9;const d=t-GO[i];if(d>-.3)p.arms.forEach((a,j)=>a.a.rotation.set(-1.7,0,j?-.2:.2));if(d>0){cV[i].cut(d/.7*5.4);burst(d,[p.G.position.x,0,p.G.position.z,2.6,5,1.2],[[0x4d8a5b,0x4a4038,0xc98a5e],[0xe2607e,0x7a3a55,0xf0b98a],[0x3f8ee8,0xa8714a,0xf2c14e]][i],150,{size:.36,delayY:.6,seed:20+i,up:3});if(d>.75)p.G.visible=false}});
 if(t<cut)lookAt([0,10,17.5,0,4.6,-8],[0,7.5,15.5,0,4.8,-8],sm(ST.b1-.25,cut,t),t);else if(t<cut2)lookAt([-.8,3,15,0,5,-8],[.8,2.6,17.5,0,5,-8],sm(cut,cut2,t),t,.035);else{const z=-10+u*4.6;lookAt([1.6,4,z+10.5,0,3.2,z],[-1,3.6,z+9.5,.4,3,z],sm(cut2,ST.h1,t),t,.03)}},
h1(t){// la vela
 RM.visible=true;const u=t-ST.h1,c=at('h1','solo')-.15;amb(nightC,.5,.12);chair.visible=desk.visible=lamp.visible=false;WL.visible=true;
 const r=mix(6.6,2.5,sm(c-.2,ST.h2-.1,t));
 put(leo,-.75,-.2,.3,{look:t<c?.6:-.7,wide:t>c,blink:blink(t,.3)});put(mia,.95,.15,-.35,{wide:1,look:t<c?-.6:sin(t*4),blink:blink(t,1.4)});
 idle(leo,t,0);leo.arms[1].a.rotation.set(-1.45+sin(t*2)*.05,0,-.35);leo.arms[1].f.rotation.x=-.25;leo.hd.rotation.y=t<c?.25:sin(t*3.4)*.6;leo.B.rotation.y=sin(t*2.2)*.12;
 mia.G.position.x=mix(2.3,1.05,back((t-c)/.45));if(t>c&&t<c+.4)run(mia,t,16,.7);else shiver(mia,t,1);mia.arms.forEach((a,i)=>{a.a.rotation.set(-1.15,0,i?-.45:.45);a.f.rotation.x=-1.2});mia.hd.rotation.y=sin(t*3.8+1)*.55;
 const p=hold(leo);lit(p.x,p.y,p.z,t,r);
 gone(shelf,t,ST.h1+.9,[5,0,-4.6,3.4,6,1.4],[0xe0485a,0x3fa7d6,0xf2c14e,0x9a5a2c],90);gone(bed,t,ST.h1+1.6,[-4.6,0,-2.6,4.4,3,7],[0xe0485a,0xfff6e8,0x9a5a2c],120);gone(ball,t,ST.h1+2.3,[-2.6,0,2.6,1.4,1.4,1.4],[0xe0485a,0x3fa7d6,0xffd23f],50);
 WL.visible=t<ST.h1+1.9;if(!WL.visible)burst(t-ST.h1-1.9,[0,0,-6.8,16,14,.5],[0x5f8fc9,0x86b2e6,0xffe08a],150,{size:.8,seed:5});
 gone(teddy,t,ST.h1+3.0,[2.9,0,1.7,1.4,2.2,1.2],[0xb57842,0xe8c08e],60);
 if(t<c)lookAt([1.6,6.4,15.5,0,3.4,-1.5],[.8,5.6,13,0,3.1,-1],sm(ST.h1-.3,c,t),t);else lookAt([-1,8.4,13.5,0,1.9,0],[.6,7.2,10.6,.1,2,0],sm(c,ST.h2-.1,t),t)},
h2(t){// Mía asustada
 RM.visible=true;WL.visible=false;OB.forEach(o=>o.visible=false);amb(nightC,.5,.12);const u=t-ST.h2;
 put(leo,-1.05,-.1,.65,{look:.8,sad:1,blink:blink(t,.2)});put(mia,.62,.35,-.55,{sad:1,talk:speak('h2',t),tear:t*.7,look:-.9,lookY:-.6});shiver(mia,t,1.2);mia.hd.rotation.set(-.32,-.1,sin(t*6)*.04);mia.arms.forEach((a,i)=>{a.a.rotation.set(-1.45,0,i?-.3:.3);a.f.rotation.x=-.45});
 idle(leo,t,1);leo.hd.rotation.set(.3,.15,-.08);leo.arms[1].a.rotation.set(-1.35,0,.15);leo.arms[0].a.rotation.set(-.8,0,-.1);const p=hold(leo);lit(p.x+.1,p.y,p.z,t,2.3);
 lookAt([2.1,4.2,8.2,.2,2.7,.1],[1.5,3.7,6.6,.2,2.6,.1],sm(0,1.6,u),t)},
k1(t){// le da la vela y se deshace
 RM.visible=true;WL.visible=false;OB.forEach(o=>o.visible=false);amb(nightC,.5,.12);const u=t-ST.k1,g=sm(.15,.75,u),D0=1.55,d=u-D0,cut=u>1.05;
 put(leo,mix(-1.05,-1.55,sm(1,1.5,u)),-.1,.75,{happy:u>1&&d<.7,sad:u<=1,look:.9});put(mia,.85,.3,-.75,{wide:u>1.5,sad:u<=1.5,look:-1,lookY:-.5,tear:t*.7});
 leo.arms[1].a.rotation.set(mix(-1.35,-1.5,g),0,mix(.15,-.25,g));leo.arms[1].f.rotation.x=-.2;leo.hd.rotation.set(.28,.1,0);idle(leo,t,0);mia.hd.rotation.x=-.2;mia.arms.forEach((a,i)=>{a.a.rotation.set(mix(-.5,-1.5,g),0,i?-.3:.3);a.f.rotation.x=-.35});
 if(u>1){leo.arms[1].a.rotation.set(-2.2+sin(u*13)*.0,0,.5);leo.arms[1].f.rotation.z=sin(u*12)*.35;leo.arms[1].f.rotation.x=-.3}
 const a=hold(leo).clone(),m=hold(mia).clone();m.x-=.15;const q=sm(.45,.85,u);lit(mix(a.x,m.x,q),mix(a.y,m.y,q)+sin(q*PI)*.25,mix(a.z,m.z,q)+.15,t,mix(2.4,1.75,sm(.9,1.6,u)));
 cL.all();if(d>0){const h=d/1.15*4.9;cL.cut(h);burst(d,[leo.G.position.x,0,-.1,2.6,4.6,1.2],[0xf2662e,0x2f4a8a,0xe8ab7c,0xffe08a],240,{size:.32,delayY:1.1,seed:9,up:2.6,dur:1.2});if(d>1.2)leo.G.visible=false}
 if(d>.5){mia.arms[0].a.rotation.set(-1.75,0,.25);mia.G.position.x-=sm(.5,1,d)*.35}
 if(!cut)lookAt([.2,4.2,8,0,2.6,.4],[.1,3.8,6.6,0,2.5,.5],sm(0,1,u),t);else lookAt([.8,4.4,10,-.3,2.5,0],[.3,4,8.6,-.4,2.5,0],sm(1.05,3.4,u),t)},
k2(t){// sola
 RM.visible=true;WL.visible=false;OB.forEach(o=>o.visible=false);amb(nightC,.42,.08);const u=t-ST.k2;put(mia,0,.2,sin(u*2.6)*.5,{sad:1,talk:speak('k2',t),tear:t*.8,look:sin(u*2.6),wide:0});mia.hd.rotation.y=sin(u*2.6+.4)*.55;idle(mia,t,0);mia.arms[1].a.rotation.set(-1.45,0,-.3);mia.arms[0].a.rotation.set(-1.1+sin(t*4)*.12,0,-.2);const p=hold(mia);lit(p.x,p.y,p.z,t,1.8);
 burst(u+1,[-1.6,0,-.1,2.4,4.6,1.2],[0xf2662e,0xffe08a],40,{size:.2,dur:2.4,delayY:.6,up:4,seed:3});lookAt([.2,4.4,8.4,0,2.3,0],[0,8,16,0,1.8,0],sm(-.1,1.7,u),t)},
m(t){// el día siguiente
 TW.visible=true;clouds.forEach(c=>c.visible=true);S.background=DAYC;S.fog.color.copy(DAYC);S.fog.near=60;S.fog.far=170;hemi.color.set(0xe6f3ff);hemi.groundColor.set(0x9aa878);hemi.intensity=1.5;sun.color.set(0xfff0d2);sun.intensity=2.4;
 const c1=at('m1','menos')-.15,c2=at('m1','nadie')-.2,c3=ST.m2-.15,c4=ST.m3-.15,u=t-ST.m1+.2;
 HS.forEach((h,i)=>{h.g.visible=true;h.gl.material.opacity=0;h.g.w.forEach(m=>m.color.set(0xa9dcf5));const d=u-.05-h.row*.12;if(d<1){h.c.grow(Math.max(0,d)*11.5);const a=h.g.position;burst(d+.2,[a.x,0,a.z,6,9,6],[h.col,0xfff3dd,h.col],50,{size:.9,rev:1,seed:i+3,dur:1.05,up:3})}else h.c.all()});LP.forEach(l=>{l.h.material.opacity=0;l.b.color.set(0xfff3dd)});
 DR.visible=t>c1;mia.arms.forEach((a,i)=>{a.a.rotation.set(-1.2,0,i?-.12:.12);a.f.rotation.x=-.25});
 if(t<c1){vs.forEach((p,i)=>{put(p,[-1.9,1.4,-.4,2.4][i],-6-i*2+u*2.4,sin(i)*.2,{happy:1});run(p,t+i*.2,8,.55);if(i%2)p.arms[1].a.rotation.set(0,0,2.6+sin(t*10)*.3)});lookAt([0,6.4,17,0,5.2,-6],[0,4.6,13.5,0,5,-6],sm(0,1.6,u),t)}
 else if(t<c2){put(mia,0,mix(-3,0,sm(c1,c2,t)),0,{sad:1,look:sin(t*4),tear:t*.6});const w=sin(t*9);mia.legs[0].rotation.x=w*.5;mia.legs[1].rotation.x=-w*.5;mia.hd.rotation.y=sin(t*4)*.5;lookAt([.6,3.6,9.5,0,2.7,0],[.2,3.3,7.6,0,2.4,0],sm(c1,c2,t),t)}
 else if(t<c3){put(mia,-.95,.2,.75,{sad:1,look:1,lookY:-.6,tear:t*.7});mia.hd.rotation.x=-.25;shiver(mia,t,.6);const p=vs[1];put(p,1.45,-.2,-.6,{sad:1,look:-1,lookY:.4,blink:blink(t,.3)});idle(p,t,0);p.hd.rotation.y=sin((t-c2)*9)*.42;p.arms.forEach((a,i)=>{a.a.rotation.set(-.6,0,i?.75:-.75);a.f.rotation.x=-.7});p.B.position.y=.08*Math.abs(sin(t*4));put(vs[0],3.2,-5+u*.2,.4,{});run(vs[0],t,6,.4);put(vs[2],-3.2,-7,1.2,{});run(vs[2],t,7,.4);vs[2].G.position.x+=(t-c2)*1.5;lookAt([-.4,4.6,10,.2,3,0],[.3,4.2,8.4,.3,2.9,0],sm(c2,c3,t),t)}
 else if(t<c4){put(mia,0,0,0,{sad:1,talk:speak('m2',t),tear:t*.8});shiver(mia,t,1.4);const q=back((t-c3)/.25);mia.arms.forEach((a,i)=>a.a.rotation.set(-1.2-.25*q,0,i?-.12:.12));DR.position.y=2.75+.15*q;mia.hd.rotation.x=-.1;lookAt([.3,3,6.4,0,2.5,0],[.1,2.9,5.1,0,2.5,0],sm(c3,c4,t),t,.012)}
 else{put(mia,0,1.2,0,{sad:1,tear:t*.7,look:sin(t*2)*.6,lookY:.6});mia.hd.rotation.x=.25*sm(c4,c4+1,t);DR.rotation.x=-.12-.5*sm(c4+.5,c4+1.4,t);mia.arms.forEach((a,i)=>a.a.rotation.x=-1.2+.45*sm(c4+.5,c4+1.4,t));DR.position.y=2.75-.75*sm(c4+.5,c4+1.4,t);DR.position.z=1.95-.2*sm(c4+.5,c4+1.4,t);idle(mia,t,0);mia.arms.forEach((a,i)=>a.a.rotation.set(-1.2+.45*sm(c4+.5,c4+1.4,t),0,i?-.12:.12));vs.forEach((p,i)=>{const k=[-2.3,2.2,-1.1,3.2][i];put(p,k*(1+(t-c4)*.1),-1.2-i*.5-(t-c4)*2.2,PI+[.25,-.2,.1,-.3][i],{});run(p,t+i*.2,8,.5);p.hd.rotation.y=sin(t*5+i)*.3});lookAt([0,4.2,9,0,3,0],[0,5.6,12.5,0,3.1,-1],sm(c4,ST.h3-.2,t),t)}},
n(t){ext(t);const c=ST.n2-.2,cg=at('n1','gota')-.35;// un año después
 S.background=duskC;fire.forEach((s,i)=>{s.visible=true;s.material.color.set(0xffffff);s.position.set((h1(i,1)-.5)*11+sin(t*1.2+i)*.7,12-((t*1.9+h1(i,2)*11)%11),1.6+h1(i,3)*3);s.scale.setScalar(.45+h1(i,4)*.35)});
 const gust=.5+.5*sin(t*5.3)*sin(t*2.1);
 put(mia,t<c?.6:.75,-1.7,-.25,{sad:1,talk:speak('n2',t),look:-.8,lookY:t<c?.7:.3,tear:t*.7,blink:t<c?blink(t,.4):0});mia.G.position.y=2.5;idle(mia,t,0);mia.B.rotation.x=.12;mia.hd.rotation.set(t<c?.22:.02,-.25,sin(t*2)*.05);mia.arms.forEach((a,i)=>{a.a.rotation.set(-1.5,0,i?-.45:.45);a.f.rotation.x=-.9});
 lit(-.75,3.2,.75,t,3,1,.45+.3*gust);low();cand.f.rotation.z=-.5*gust+sin(t*19)*.12;cand.f.scale.multiplyScalar(.75+.3*gust);
 if(t<cg)lookAt([1,6.2,14,0,5.4,0],[.2,5.6,10.5,0,5,0],sm(ST.n1-.2,cg,t),t);else if(t<c)lookAt([-.3,4.5,5.6,-.6,3.85,.7],[-.5,4.2,4.4,-.7,3.75,.7],sm(cg,c,t),t);else lookAt([-.5,5.1,5.2,.35,4.8,-1.4],[-.4,5,4.4,.45,4.8,-1.4],sm(c,ST.h4-.2,t),t)},
h3(t){ext(t);const u=t-ST.h3,c=ST.h3+1.35;// pasan las noches
 const n=sm(.9,3.2,u)*3,day=.5-.5*cos(n*2*PI);S.background=CO2.copy(duskC).lerp(DAYC,day*.85);S.fog.color.copy(S.background);hemi.intensity=mix(.75,2.1,day);sun.intensity=mix(.5,2.6,day);stars.children.forEach(s=>s.visible=day<.45);
 put(mia,mix(1.9,.15,back(u/.8)),-2.2,-.1,{sad:1,blink:blink(t,.5),look:sin(t*1.4)*.7});mia.G.position.y=2.5;if(u<.7)run(mia,t,14,.6);else idle(mia,t,0);mia.arms.forEach((a,i)=>a.a.rotation.set(-1.25,0,i?-.2:.2));mia.hd.rotation.set(-.06,sin(t*1.4)*.4,.1);
 lit(-1.15,3.2,.35,t,3,1,.7);if(u<.75){const p=back(u/.75);cand.g.position.set(mix(.6,-1.15,p),mix(4.4,3.2,p),mix(-1.2,.35,p))}
 lookAt([3,6.6,15,0,5.4,0],[-.6,5.8,10.4,0,5.3,0],sm(-.2,3.1,u),t)},
h4(t){ext(t);const u=t-ST.h4,m=at('h4','mano'),d=t-m+.12;const near=t>at('h4','luz')-.25;
 put(mia,1.05,-1.5,-.3,{wide:d>-.1&&d<1.1,sad:d<=-.1,happy:d>=1.1,look:-1,lookY:.5,blink:d<0?blink(t,.2):0,tear:d>.8?t*.6:0});mia.G.position.y=2.5;idle(mia,t,0);mia.hd.rotation.set(.2,-.3,0);jump(mia,d-.05,.45);const g=sm(.75,1.15,d);mia.arms[0].a.rotation.set(mix(-1,-.35,g),0,mix(0,-1.42,g));mia.arms[0].f.rotation.x=mix(-.12,0,g);mia.arms[1].a.rotation.set(-1.2-sm(0,.2,d)*1.2,0,.3);
 lit(-.55,3.2,.8,t,3,1+.3*sm(-.05,.2,d),.6+.3*sm(-.05,.3,d));low();
 // brazo de Leo que se forma desde la mano
 ARM.visible=d>.12;ARM.position.set(mix(-1.75,-1.28,sm(.5,1.15,d)),4.85+sin(t*3)*.04,-1.15);ARM.rotation.z=-.12+sin(t*9)*.05*(1-g);aP.normal.set(1,0,0);aP.constant=-mix(-.9,-4.6,sm(.1,1.3,d));burst(d,[-1.9,4.4,-1.1,2,.9,.9],[0xffe08a,0xe8ab7c,0xf2662e],130,{rev:1,size:.2,dur:1,seed:4,up:1.6});
 if(!near)lookAt([-.6,5.8,10.4,0,5.3,0],[-.4,5.2,8.2,0,4.9,0],sm(ST.h4-.2,m,t),t);else lookAt([-.1,5.6,9.2,-.1,4.9,0],[-.5,5.2,7.4,-.6,4.8,0],sm(at('h4','luz')-.25,ST.l1-.3,t),t,d>0&&d<.2?.03:0)},
c1(t){ext(t);const u=t-ST.l1+.25,uc=t-ST.c1+.3;put(mia,1,-1.9,-.25,{happy:1,tear:t*.5});put(leo,-1.05,-2.1,.25,{happy:1,talk:speak('l1',t)});for(const p of[mia,leo]){p.G.position.y=2.5}mia.G.position.y=2.9+Math.abs(sin(t*7))*.22;leo.B.position.y=Math.abs(sin(t*7+.6))*.12;leo.arms[1].a.rotation.set(-.35,0,1.05);leo.arms[0].a.rotation.set(0,0,-2.55-sin(t*11)*.3);mia.arms[0].a.rotation.set(-.3,0,-.8);mia.arms[1].a.rotation.set(0,0,2.5+sin(t*11+1)*.3);leo.hd.rotation.z=-.12+sin(t*5)*.05;mia.hd.rotation.z=.14+sin(t*5)*.05;
 lit(0,3.2,.8,t,3.2,1.1,.8);cand.g.scale.setScalar(.72);fire.forEach((s,i)=>{s.visible=true;s.material.color.set(0xfff0a0);s.position.set((h1(i,1)-.5)*9+sin(t+i)*.6,1+((t*.9+h1(i,2)*9)%9),1.5+h1(i,3)*2);s.scale.setScalar(.5+.25*sin(t*5+i))});if(uc<0)lookAt([-.7,5.3,7.4,-.3,5.1,0],[-.5,5.2,6,-.35,5.2,0],sm(0,1.9,u),t);else lookAt([-.3,5.2,8,0,5.2,0],[0,5.9,12.6,0,6.1,0],sm(0,2.4,uc),t)}};
const CO2=new T.Color(),DAYC=new T.Color(0x6fb6f2);
const ARM=set();const aP=new T.Plane(new T.Vector3(1,0,0),0);box(ARM,.72,.7,.72,mat(0xe8ab7c),0,0,0,.09);box(ARM,1.1,.76,.76,mat(0xf2662e),-.9,0,0,.08);box(ARM,2.4,.76,.76,mat(0xf2662e),-2.6,0,0,.08);ARM.traverse(o=>{if(o.isMesh)o.material.clippingPlanes=[aP]});
function ext(t){EX.visible=stars.visible=true;amb(duskC,.8,.5);EX.fl.forEach((f,i)=>{f.visible=t<ST.n1-.2||i<2||i>4;f.rotation.z=sin(t*2.2+i*.7)*.16})}
const out=document.getElementById('out').getContext('2d');
window.frame=t=>{ALL.forEach(rst);cL.all();cV.forEach(c=>c.all());DR.visible=false;DR.position.set(0,2.75,1.95);DR.rotation.x=-.12;clouds.forEach(c=>c.visible=false);nb=0;[RM,TW,EX,stars,ARM].forEach(g=>g.visible=false);fire.forEach(s=>s.visible=false);cand.g.visible=false;cand.g.scale.setScalar(1);cam.fov=44;cam.updateProjectionMatrix();pl.intensity=spot.intensity=0;pl.color.set(0xffb870);WL.visible=true;stars.children.forEach((s,i)=>{s.visible=true;if(i<120)s.scale.setScalar((.5+h1(i,3)*.8)*(1+.35*sin(t*4+i)))});
 base.forEach(([o,p,s,r])=>{o.visible=true;o.position.copy(p);o.scale.setScalar(s);o.rotation.y=r});ball.rotation.y=t*.8;
 const K=t<ST.b1-.25?'g':t<ST.h1-.3?'b':t<ST.h2-.12?'h1':t<ST.k1-.1?'h2':t<ST.k2-.1?'k1':t<ST.m1-.2?'k2':t<ST.h3-.2?'m':t<ST.n1-.2?'h3':t<ST.h4-.2?'n':t<ST.l1-.25?'h4':'c1';X[K](t);
 CB.count=nb;CB.instanceMatrix.needsUpdate=true;if(CB.instanceColor)CB.instanceColor.needsUpdate=true;R.render(S,cam);out.drawImage(R.domElement,0,0);
 const v=out.createRadialGradient(540,900,560,540,960,1180);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(3,3,24,.5)');out.fillStyle=v;out.fillRect(0,0,W,H);
 out.textAlign='center';out.textBaseline='middle';out.lineJoin='round';
 let i=-1;words.forEach((w,j)=>{if(t>=w.s-.02)i=j});const w=words[i];if(w&&t<w.e+.4){const a=t-w.s,s=a<.09?mix(.7,1.12,cl(a/.09)):a<.16?mix(1.12,1,(a-.09)/.07):1;out.save();out.translate(540,1440);out.scale(s,s);out.rotate((i%2?1:-1)*.018);out.font='900 124px P';const mw=out.measureText(w.w).width;if(mw>940)out.scale(940/mw,940/mw);out.lineWidth=30;out.strokeStyle='#120e1e';out.strokeText(w.w,0,0);out.fillStyle=/luz|desaparece|vela|uno|miedo|leo|mano|encendida|casas|rindiera|hermano|gota|vuelve/i.test(w.w)?'#ffd93b':'#fff';out.fillText(w.w,0,0);out.restore()}
 if(t>ST.c1+.3){const k=back((t-ST.c1-.3)/.35);out.save();out.translate(540,330);out.scale(k,k);out.fillStyle='#fff';out.strokeStyle='#120e1e';out.lineWidth=14;out.beginPath();out.roundRect(-440,-125,880,250,56);out.fill();out.stroke();out.fillStyle='#120e1e';out.font='900 74px P';out.fillText('¿A quién le',0,-46);out.fillText('darías tu vela?',0,48);out.restore()}
 return out.canvas.toDataURL('image/jpeg',.93)};
window.ready=true;
