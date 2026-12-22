import json,base64,subprocess,sys,os
from concurrent.futures import ThreadPoolExecutor
from guion import G
V={'nar':'nPczCjzI2devNBz1zQrb','alcalde':'cjVigY5qzO86Huf0OWal','pozo':'cjVigY5qzO86Huf0OWal','vera':'cgSgspJ2msm6clMCkdW9','nilo':'FGY2WhTYpPnrIDTdsKH5','abuela':'XrExE9yKIg1WjnnlVkGX','vecina':'XrExE9yKIg1WjnnlVkGX'}
def go(g):
    k,v,_,t=g
    if os.path.exists(f'voz/{k}.json'):return
    r=subprocess.run(['curl','-sS','-m','90','-X','POST',f'https://api.elevenlabs.io/v1/text-to-speech/{V[v]}/with-timestamps?output_format=mp3_44100_128','-H','Content-Type: application/json','-d',json.dumps({'text':t,'model_id':'eleven_multilingual_v2','voice_settings':{'stability':.4,'similarity_boost':.8,'style':.35}})],capture_output=True,text=True)
    d=json.loads(r.stdout)
    if 'audio_base64' not in d:return print(k,str(d)[:300])
    open(f'voz/{k}.mp3','wb').write(base64.b64decode(d['audio_base64']))
    a=d['alignment'];w=[];c0=None
    for c,s,e in zip(a['characters'],a['character_start_times_seconds'],a['character_end_times_seconds']):
        if c.isspace():
            if c0:w.append(c0)
            c0=None
        elif c0:c0['w']+=c;c0['e']=e
        else:c0={'w':c,'s':s,'e':e}
    if c0:w.append(c0)
    json.dump(w,open(f'voz/{k}.json','w'),ensure_ascii=False)
with ThreadPoolExecutor(2) as p:list(p.map(go,G))
print(len([f for f in os.listdir('voz') if f.endswith('.mp3')]),'de',len(G))
