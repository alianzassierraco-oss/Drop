"""Voces con Chatterbox (MIT, uso comercial). Uso: python voces_libres.py <carpeta de cb> 003 004
Deja voz/ID.wav. Con 'ID' al final (003:k1) rehace solo esa línea con otra semilla."""
import sys,os,torch,importlib.util,soundfile as sf
torch.set_num_threads(4);_l=torch.load
torch.load=lambda *a,**k:_l(*a,**{**k,'map_location':'cpu'})
from pathlib import Path
from chatterbox.mtl_tts import ChatterboxMultilingualTTS as C
B=Path(__file__).resolve().parent.parent;m=C.from_local(Path(sys.argv[1]),'cpu')
for a in sys.argv[2:]:
    ep,_,solo=a.partition(':');s=importlib.util.spec_from_file_location('g'+ep,B/ep/'guion.py');g=importlib.util.module_from_spec(s);s.loader.exec_module(g)
    for k,v,_,t in g.G:
        o=B/ep/'voz'/f'{k}.wav'
        if solo and solo!=k or not solo and o.exists():continue
        for q in os.environ.get('SEMILLA','7').split(','):
            if ',' in os.environ.get('SEMILLA',''):o=B/ep/'voz_tmp'/f'{k}_{q}.wav';o.parent.mkdir(exist_ok=True)
            torch.manual_seed(int(q));w=m.generate(t,language_id='es',exaggeration=float(os.environ.get('EXAG',.75)),cfg_weight=.35).squeeze().numpy();sf.write(str(o),w,m.sr);print(ep,k,q,round(len(w)/m.sr,1),flush=True)
