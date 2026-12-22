"""Genera la narración (ElevenLabs) con tiempos por palabra. Uso: python3 voces.py [id ...]
La clave la añade el proxy del entorno; fuera de él, exporta ELEVENLABS_API_KEY."""
import json,base64,subprocess,sys,os
from concurrent.futures import ThreadPoolExecutor
NAR,LIA,TOM='nPczCjzI2devNBz1zQrb','cgSgspJ2msm6clMCkdW9','cjVigY5qzO86Huf0OWal'
L={'s1':(NAR,'En este pueblo, solo puedes decir cien palabras al día. Tomás llevaba un año... sin decir ninguna.'),
's2':(NAR,'Los vecinos pensaban que estaba enojado. Sus amigos dejaron de saludarlo.'),
's3':(NAR,'Pero cada noche, guardaba sus palabras en un frasco. Cien. Doscientas. Treinta y seis mil quinientas.'),
's4':(NAR,'Su hija Lía había nacido con cero. Nunca había podido decir nada.'),
's5':(NAR,'El día de su cumpleaños, Tomás abrió todos los frascos. Y se las regaló.'),
's6':(NAR,'Todo el pueblo esperó su primera palabra. Lía lo miró... y dijo:'),
's6b':(LIA,'¿Papá?'),
's7':(NAR,'A Tomás solo le quedaban dos palabras. Las había guardado para ese momento.'),
's7b':(TOM,'Aquí... estoy.'),
's8':(NAR,'Si solo te quedaran dos palabras, ¿a quién se las dirías?')}
def go(k):
    v,t=L[k];b={'text':t,'model_id':'eleven_multilingual_v2','voice_settings':{'stability':.4,'similarity_boost':.8,'style':.35}}
    h=['-H','Content-Type: application/json']
    if os.getenv('ELEVENLABS_API_KEY'):h+=['-H','xi-api-key: '+os.environ['ELEVENLABS_API_KEY']]
    r=subprocess.run(['curl','-sS','-m','90','-X','POST',f'https://api.elevenlabs.io/v1/text-to-speech/{v}/with-timestamps?output_format=mp3_44100_128',*h,'-d',json.dumps(b)],capture_output=True,text=True)
    d=json.loads(r.stdout)
    if 'audio_base64' not in d: return print(k,d)
    open(f'voz/{k}.mp3','wb').write(base64.b64decode(d['audio_base64']))
    a=d['alignment'];w=[];c0=None
    for c,s,e in zip(a['characters'],a['character_start_times_seconds'],a['character_end_times_seconds']):
        if c.isspace():
            if c0:w.append(c0)
            c0=None
        elif c0:c0['w']+=c;c0['e']=e
        else:c0={'w':c,'s':s,'e':e}
    if c0:w.append(c0)
    json.dump(w,open(f'voz/{k}.json','w'),ensure_ascii=False);print(k,round(w[-1]['e'],2),[(x['w'],round(x['s'],2)) for x in w])
with ThreadPoolExecutor(2) as p:list(p.map(go,sys.argv[1:] or L))
