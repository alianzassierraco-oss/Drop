import './scene.js';
while(!window.ready)await new Promise(r=>setTimeout(r,50));
const {T,S,R,cam,mood,reset,put,reach,look,lights,jh,table,j1,j2,ball,FEST,BUNT,OUT,ALL,ana,teo,don,lia,k1,k2,tom}=window.K;
const c=document.createElement('canvas'),g=c.getContext('2d');
function prep(w,h,fov){ALL.forEach(reset);lights.forEach(l=>l.visible=false);[table,j1.g,j2.g,ball].forEach(o=>o.visible=false);jh.g.visible=false;R.setSize(w,h,false);cam.aspect=w/h;cam.fov=fov;cam.updateProjectionMatrix();c.width=w;c.height=h}
window.foto=()=>{prep(1600,1600,30);mood('day');OUT.visible=false;FEST.visible=BUNT.visible=false;
 const b=document.createElement('canvas');b.width=b.height=1024;const x=b.getContext('2d'),q=x.createRadialGradient(512,480,60,512,512,740);q.addColorStop(0,'#ffe27a');q.addColorStop(.6,'#ffbf2e');q.addColorStop(1,'#f58a1f');x.fillStyle=q;x.fillRect(0,0,1024,1024);const t=new T.CanvasTexture(b);t.colorSpace=T.SRGBColorSpace;S.background=t;
 put(tom,0,0,-.12,2,{happy:1,talk:.55});tom.hd.rotation.z=.05;look(0,4.75,6.1,0,4.62,0);R.render(S,cam);
 c.width=c.height=800;g.imageSmoothingQuality='high';g.drawImage(R.domElement,0,0,800,800);return c.toDataURL('image/png')};
window.banner=()=>{prep(2560,1440,24);mood('day');FEST.visible=BUNT.visible=false;
 const L=[[tom,-6.1,1,.2,100,{happy:1,talk:.5}],[ana,-8.9,-.6,.25,41,{talk:.5}],[don,-11.4,-.4,.3,23,{}],[teo,6.1,1,-.2,12,{talk:.6}],[lia,8.4,1.6,-.2,0,{happy:1,talk:.4}],[k1,10,.8,-.25,88,{happy:1}],[k2,11.8,.9,-.3,79,{talk:.4}]];
 L.forEach(([p,x,z,r,n,f])=>put(p,x,z,r,n,f));tom.arms[1].a.rotation.set(0,0,2.55);teo.arms[0].a.rotation.set(0,0,-2.55);
 look(0,4.1,33,0,3.9,0);R.render(S,cam);g.drawImage(R.domElement,0,0);
 g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
 const tx=(s,y,z,f,w)=>{g.font=`900 ${z}px P`;g.lineWidth=w;g.strokeStyle='#14101c';g.strokeText(s,1280,y);g.fillStyle=f;g.fillText(s,1280,y)};
 tx(NOMBRE1,628,118,'#fff',34);tx(NOMBRE2,752,150,'#ffd93b',40);tx('Una historia nueva cada día',862,46,'#fff',18);return c.toDataURL('image/png')};
const NOMBRE1='VILLA',NOMBRE2='BLOQUÍN';
window.listo=true;
