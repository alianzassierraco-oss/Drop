"""Elige la toma más clara y sin colas raras. Uso: elegir.py <whisper> 003:h3:21,22,23 ...  (tomas en NNN/voz_tmp/ID_SEMILLA.wav)"""
import numpy as np,subprocess,sys,re,shutil,difflib,unicodedata,importlib.util
from pathlib import Path
from faster_whisper import WhisperModel
import soundfile as sf
M=WhisperModel('small',device='cpu',compute_type='int8',download_root=sys.argv[1],local_files_only=True);B=Path(__file__).resolve().parent.parent
lim=lambda s:re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode())
for a in sys.argv[2:]:
    ep,k,ss=a.split(':');s=importlib.util.spec_from_file_location('g',B/ep/'guion.py');g=importlib.util.module_from_spec(s);s.loader.exec_module(g)
    t=next(x[3] for x in g.G if x[0]==k);R=[]
    for f in [B/ep/'voz'/f'{k}.wav']+[B/ep/'voz_tmp'/f'{k}_{q}.wav' for q in ss.split(',')]:
        h=' '.join(x.text.strip() for x in M.transcribe(np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i',str(f),'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,'<f4'),language='es',beam_size=5)[0]);d=sf.info(str(f)).duration
        r=difflib.SequenceMatcher(None,lim(t),lim(h)).ratio()-.05*max(0,d-len(t)/11-.6);R.append((r,f,d,h));print(ep,k,f.stem,round(r,3),round(d,1),h,flush=True)
    b=max(R,key=lambda x:x[0]);print('  ->',b[1].stem)
    if b[1].parent.name=='voz_tmp':shutil.copy(b[1],B/ep/'voz'/f'{k}.wav')
