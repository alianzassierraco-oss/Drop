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
    pass
c["dia_frascos"]=[[os.path.join(base,p) if not os.path.isabs(p) else p,l] for p,l in c.get("dia_frascos",[])]
for key in ("foto","dupe_foto"):
    if c.get(key) and not os.path.isabs(c[key]): c[key]=os.path.join(base,c[key])
MIN={"dia":4.5,"noche":4.0,"preventa":4.0,"precio":4.0,"dupe":4.5,"hook":3.0,"reveal":3.4,"notas":8.0,"acordes":5.0,"stats":4.8,"uso":5.2,"veredicto":4.3,"cta":4.2}
import re, io, urllib.request
from musica import musica
sr=44100; MOTOR=c.get("motor","kokoro"); aud=[];guion=[]
if MOTOR=="kokoro":
    from kokoro_onnx import Kokoro
    k=Kokoro(os.path.join(AQUI,"voz/kokoro-v1.0.int8.onnx"),os.path.join(AQUI,"voz/voices-v1.0.bin"))
def hablar(texto):
    if MOTOR=="elevenlabs":  # la clave la pone el proxy del entorno (cabecera xi-api-key)
        body=json.dumps({"text":texto,"model_id":"eleven_multilingual_v2","voice_settings":{"stability":0.45,"similarity_boost":0.8,"style":0.3,"use_speaker_boost":True}}).encode()
        req=urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{c.get('voz_id','pNInz6obpgDQGcFmaJgB')}?output_format=mp3_44100_128",data=body,headers={"Content-Type":"application/json","xi-api-key":os.environ.get("ELEVENLABS_API_KEY","proxy-injected")})
        import hashlib; cache=os.path.join(base,".voz_cache"); os.makedirs(cache,exist_ok=True)
        fn=os.path.join(cache,hashlib.md5((c.get('voz_id','')+texto).encode()).hexdigest()+".mp3")
        if os.path.exists(fn): mp3=open(fn,"rb").read()
        else: mp3=urllib.request.urlopen(req,timeout=120).read(); open(fn,"wb").write(mp3)
        pcm=subprocess.run(["ffmpeg","-loglevel","error","-i","-","-f","f32le","-ac","1","-ar",str(sr),"-"],input=mp3,capture_output=True,check=True).stdout
        return np.frombuffer(pcm,dtype=np.float32).astype(float)
    segs=[]
    for p in [p for p in re.split(r'(?<=[.!?…])\s+',texto) if p.strip()]:
        x,r=k.create(p,voice=c.get("voz","em_alex"),speed=c.get("velocidad",1.0),lang="es")
        x=np.interp(np.arange(int(len(x)*sr/r))*r/sr,np.arange(len(x)),x); segs+=[x,np.zeros(int(0.22*sr))]
    return np.concatenate(segs[:-1])
for kind,sub,voz in c["escenas"]:
    a=hablar(voz)
    nz=np.nonzero(np.abs(a)>0.01)[0]
    if len(nz): a=a[max(0,nz[0]-int(0.03*sr)):nz[-1]+int(0.08*sr)]  # quita silencios al inicio y final
    L=len(a)/sr; dur=round(max(MIN[kind],L+0.6),2) if c.get("ritmo")!="rapido" else round(max(1.6,L+0.3),2)
    pad=np.zeros(int(dur*sr)); pad[int(0.15*sr):int(0.15*sr)+len(a)]=a[:len(pad)-int(0.15*sr)]; aud.append(pad); guion.append([dur,kind,sub,"",L]); print(kind,round(L,2),dur)
v=np.concatenate(aud); vr=os.path.join(base,"_v.wav"); vf=os.path.join(base,"_vf.wav"); sf.write(vr,v,sr)
fx="loudnorm=I=-15:TP=-1.5" if MOTOR=="elevenlabs" else "highpass=f=90,equalizer=f=200:t=q:w=1:g=2,equalizer=f=3500:t=q:w=1.5:g=3,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,aecho=0.85:0.6:35|70:0.10|0.05,loudnorm=I=-15:TP=-1.5"
subprocess.run(["ffmpeg","-y","-loglevel","error","-i",vr,"-af",fx,"-ar",str(sr),"-ac","1",vf],check=True)
v2,_=sf.read(vf); v=np.pad(v2,(0,max(0,len(v)-len(v2))))[:len(v)]; os.remove(vr); os.remove(vf)
T=len(v)/sr; cortes=np.cumsum([g[0] for g in guion])[:-1]
mus=musica(T,sr,cortes,vol=0.5)
duck=np.convolve((np.abs(v)>0.01).astype(float),np.ones(int(0.25*sr))/int(0.25*sr),"same"); mus*=1-0.6*np.clip(duck*3,0,1)
mix=v*0.95+mus*0.5; mix/=max(1,np.abs(mix).max()/0.95)
wav=os.path.join(base,"audio.wav"); muto=os.path.join(base,"mudo.mp4"); cj=os.path.join(base,"_render.json")
sf.write(wav,mix,sr); c["guion"]=guion; json.dump(c,open(cj,"w"),ensure_ascii=False)
subprocess.run(["python3",os.path.join(AQUI,"plantilla.py"),cj,muto],check=True)
out=os.path.join(base,c.get("salida","video.mp4"))
subprocess.run(["ffmpeg","-y","-loglevel","error","-i",muto,"-i",wav,"-c:v","copy","-c:a","aac","-b:a","192k","-shortest",out],check=True)
for f in (wav,muto,cj): os.remove(f)
print("Listo:",out)
