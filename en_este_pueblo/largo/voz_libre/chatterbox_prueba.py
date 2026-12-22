import torch,time,soundfile as sf,numpy as np
torch.set_num_threads(4)
_l=torch.load
torch.load=lambda *a,**k:_l(*a,**{**k,'map_location':'cpu'})
from pathlib import Path
from chatterbox.mtl_tts import ChatterboxMultilingualTTS as C
m=C.from_local(Path('cb'),'cpu');print('cargado',flush=True)
T='En este pueblo, solo puedes decir cien palabras al día. Tomás llevaba un año sin decir ninguna.'
for n,ex,cf in (('D_natural',.5,.5),('E_expresiva',.75,.35)):
    t=time.time();torch.manual_seed(7);w=m.generate(T,language_id='es',exaggeration=ex,cfg_weight=cf).squeeze().numpy()
    sf.write(n+'.wav',w,m.sr);print(n,round(len(w)/m.sr,1),'s en',round(time.time()-t),flush=True)
