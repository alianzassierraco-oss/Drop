"""Crea un video de reseña de SN DECANTS con voz y música.
Uso: python3 crear_video.py perfumes/<carpeta>/config.json
Requiere: pip install kokoro-onnx soundfile ; y los archivos de voz en voz/ (ver README)."""
import json, subprocess, sys, os, random, numpy as np, soundfile as sf
AQUI=os.path.dirname(os.path.abspath(__file__))
cfg_path=sys.argv[1]; base=os.path.dirname(os.path.abspath(cfg_path)); c=json.load(open(cfg_path))
PALETAS={ # cada video con colores distintos
"oro_azul":{"gold":[240,190,80],"acc":[110,150,255],"bg1":[6,8,18],"bg2":[10,24,48]},
"esmeralda":{"gold":[90,225,160],"acc":[240,200,90],"bg1":[5,14,12],"bg2":[8,40,32]},
"rubi":{"gold":[245,95,110],"acc":[255,200,120],"bg1":[16,5,8],"bg2":[48,10,20]},
"violeta":{"gold":[190,140,255],"acc":[255,170,90],"bg1":[10,6,20],"bg2":[30,15,55]},
"cobre":{"gold":[235,140,70],"acc":[120,200,220],"bg1":[14,9,6],"bg2":[40,22,12]},
"hielo":{"gold":[130,215,255],"acc":[240,240,255],"bg1":[5,10,16],"bg2":[12,30,45]},
"rosa":{"gold":[255,140,200],"acc":[150,230,255],"bg1":[16,6,14],"bg2":[45,14,38]}}
c.update(PALETAS[c.get("paleta") or random.choice(list(PALETAS))])
c.setdefault("marca","SN DECANTS"); c.setdefault("usuario","SN DECANTS"); c.setdefault("logo",os.path.join(AQUI,"logo_sn.png"))
for key in ("foto","dupe_foto"):
    if c.get(key) and not os.path.isabs(c[key]): c[key]=os.path.join(base,c[key])
MIN={"dupe":4.5,"hook":3.0,"reveal":3.4,"notas":8.0,"acordes":5.0,"stats":4.8,"uso":5.2,"veredicto":4.3,"cta":4.2}
from kokoro_onnx import Kokoro
k=Kokoro(os.path.join(AQUI,"voz/kokoro-v1.0.int8.onnx"),os.path.join(AQUI,"voz/voices-v1.0.bin"))
aud=[];guion=[];sr=24000
for kind,sub,voz in c["escenas"]:
    import re
    parts=[p for p in re.split(r'(?<=[.!?…])\s+',voz) if p.strip()]; segs=[]
    for p in parts:
        x,sr=k.create(p,voice=c.get("voz","em_alex"),speed=c.get("velocidad",1.0),lang="es"); segs+= [x,np.zeros(int(0.22*sr))]
    a=np.concatenate(segs[:-1]); L=len(a)/sr; dur=round(max(MIN[kind],L+0.6),2)
    pad=np.zeros(int(dur*sr)); pad[int(0.15*sr):int(0.15*sr)+len(a)]=a; aud.append(pad); guion.append([dur,kind,sub,"",L])
v=np.concatenate(aud); vr=os.path.join(base,"_v.wav"); vf=os.path.join(base,"_vf.wav"); sf.write(vr,v,sr)
subprocess.run(["ffmpeg","-y","-loglevel","error","-i",vr,"-af","highpass=f=90,equalizer=f=200:t=q:w=1:g=2,equalizer=f=3500:t=q:w=1.5:g=3,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,aecho=0.85:0.6:35|70:0.10|0.05,loudnorm=I=-15:TP=-1.5","-ar",str(sr),"-ac","1",vf],check=True)
v,_=sf.read(vf); v=np.pad(v,(0,max(0,len(t0:=np.concatenate(aud))-len(v))))[:len(t0)]; os.remove(vr); os.remove(vf); T=len(v)/sr; t=np.arange(len(v))/sr; beat=60/96
chords=[(55,65.4,82.4),(49,58.3,73.4),(43.65,52,65.4),(49,61.7,73.4)]; mus=np.zeros_like(v)
for bi in range(int(T/(beat*4))+1):
    f=chords[bi%4]; s0=int(bi*beat*4*sr); s1=min(len(v),int((bi+1)*beat*4*sr)); tt=t[s0:s1]-bi*beat*4
    env=np.minimum(1,tt/0.3)*np.minimum(1,(beat*4-tt)/0.3)
    mus[s0:s1]+=env*sum(0.05*np.sin(2*np.pi*fr*2*tt)+0.03*np.sin(2*np.pi*fr*4*tt+0.3) for fr in f)+0.08*env*np.sin(2*np.pi*f[0]*tt)
for n in range(int(T/beat)):
    s0=int(n*beat*sr); tt=np.arange(min(int(0.25*sr),len(v)-s0))/sr
    mus[s0:s0+len(tt)]+=0.35*np.sin(2*np.pi*(50+70*np.exp(-tt*30))*tt)*np.exp(-tt*14)
mus*=np.minimum(1,t/1.0)*np.minimum(1,(T-t)/1.2)
duck=np.convolve((np.abs(v)>0.01).astype(float),np.ones(int(0.25*sr))/int(0.25*sr),"same"); mus*=1-0.55*np.clip(duck*3,0,1)
mix=v*0.95+mus*0.55; mix/=max(1,np.abs(mix).max()/0.95)
wav=os.path.join(base,"audio.wav"); muto=os.path.join(base,"mudo.mp4"); cj=os.path.join(base,"_render.json")
sf.write(wav,mix,sr); c["guion"]=guion; json.dump(c,open(cj,"w"),ensure_ascii=False)
subprocess.run(["python3",os.path.join(AQUI,"plantilla.py"),cj,muto],check=True)
out=os.path.join(base,c.get("salida","video.mp4"))
subprocess.run(["ffmpeg","-y","-loglevel","error","-i",muto,"-i",wav,"-c:v","copy","-c:a","aac","-b:a","192k","-shortest",out],check=True)
for f in (wav,muto,cj): os.remove(f)
print("Listo:",out)
