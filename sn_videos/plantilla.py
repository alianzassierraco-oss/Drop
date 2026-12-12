import subprocess, math, random, sys, json, textwrap
from PIL import Image, ImageDraw, ImageFont, ImageFilter
W,H,FPS=1080,1920,30
DJ="/usr/share/fonts/truetype/dejavu/"
def fnt(n,s): return ImageFont.truetype(DJ+n,s)
FB=lambda s:fnt("DejaVuSans-Bold.ttf",s); FR=lambda s:fnt("DejaVuSans.ttf",s)
# ---------------- CONFIG (cámbialo para cada video) ----------------
C={"marca":"TU MARCA","serie":"RESEÑA EXPRESS #01","producto":"NOCHE DORADA","sub":"Eau de Parfum · 100 ml",
"gold":(230,185,90),"acc":(90,220,190),"bg1":(10,12,18),"bg2":(16,30,30),
"notas":[("SALIDA","Bergamota · Pimienta rosa"),("CORAZÓN","Rosa · Ámbar"),("FONDO","Vainilla · Oud · Almizcle")],
"stats":[("DURACIÓN",8),("PROYECCIÓN",7),("PRECIO / CALIDAD",9)],
"uso":[("NOCHE",1),("CITAS",1),("INVIERNO",1),("OFICINA",0),("FIESTAS",1),("CALOR",0)],
"nota_final":"8.5","sello":"RECOMENDADO","usuario":"@tuusuario",
"guion":[(3.2,"hook","¿Un perfume barato que huele a caro? Míralo."),
(3.3,"reveal","Se llama Noche Dorada."),
(7.0,"notas","Abre con bergamota y pimienta, luego rosa y al final vainilla con oud."),
(6.0,"stats","Dura más de ocho horas y la proyección es muy buena."),
(5.5,"uso","Ideal para la noche, citas e invierno. En calor, cuidado."),
(4.5,"veredicto","Mi veredicto: ocho y medio de diez."),
(4.0,"cta","Sígueme y dime cuál reseño mañana.")]}
if len(sys.argv)>1: C.update(json.load(open(sys.argv[1])))
G,A=tuple(C["gold"]),tuple(C["acc"])
C.setdefault('foto',None)
def ease(x): x=max(0,min(1,x)); return x*x*(3-2*x)
def back(x):
    x=max(0,min(1,x)); c=1.7; return 1+(c+1)*(x-1)**3+c*(x-1)**2
def lerp(a,b,x): return a+(b-a)*x
# ---------- fondo cacheado ----------
BG=Image.new("RGB",(W,H)); bd=ImageDraw.Draw(BG)
for y in range(H): k=y/H; bd.line([0,y,W,y],fill=tuple(int(lerp(C["bg1"][i],C["bg2"][i],k)) for i in range(3)))
for x in range(0,W,90): bd.line([x,0,x,H],fill=(255,255,255,0) and tuple(min(255,c+6) for c in C["bg1"]),width=1)
for y in range(0,H,90): bd.line([0,y,W,y],fill=tuple(min(255,c+6) for c in C["bg1"]),width=1)
GL=Image.new("RGB",(W,H)); ImageDraw.Draw(GL).ellipse([190,520,890,1300],fill=tuple(int(c*0.35) for c in G)); GL=GL.filter(ImageFilter.GaussianBlur(120))
random.seed(3); PART=[(random.uniform(0,W),random.uniform(0,H),random.uniform(2,6),random.uniform(20,60)) for _ in range(70)]
def background(t,glow=1.0):
    im=BG.copy()
    if glow>0: im=Image.composite(im,im,Image.new("L",(W,H),255)); im=Image.blend(im,Image.fromarray if False else im,0); im=Image.eval(im,lambda v:v); im.paste(Image.blend(im,ImageChops_add(im,GL),glow))
    d=ImageDraw.Draw(im)
    for x,y,r,v in PART:
        yy=(y-t*v)%H; a=0.5+0.5*math.sin(t*2+x); c=tuple(int(lerp(C["bg2"][i],G[i],0.3+0.5*a)) for i in range(3))
        d.ellipse([x-r/2,yy-r/2,x+r/2,yy+r/2],fill=c)
    return im,d
from PIL import ImageChops
def ImageChops_add(a,b): return ImageChops.add(a,b)
LOGO=None
def header(d,t,step,n):
    global LOGO
    if C.get("logo") and LOGO is None:
        LOGO=Image.open(C["logo"]).convert("RGBA"); LOGO=LOGO.resize((int(LOGO.width*80/LOGO.height),80),Image.LANCZOS)
    tw=d.textlength(C["marca"],font=FB(60)); x0=W/2-tw/2+(48 if LOGO else 0)
    if LOGO: d._image.paste(LOGO,(int(x0-LOGO.width-18),48),LOGO)
    d.text((x0+tw/2,88),C["marca"],font=FB(60),fill=G,anchor="mm"); d.text((W/2,145),C["serie"],font=FR(28),fill=(170,170,180),anchor="mm")
    for i in range(n):
        x0=90+i*(900/n); fill=1 if i<step else (t if i==step else 0)
        d.rounded_rectangle([x0,185,x0+900/n-12,195],5,fill=(50,55,65)); d.rounded_rectangle([x0,185,x0+(900/n-12)*max(0.02,min(1,fill)),195],5,fill=G)
FOTO=None
def load_foto():
    global FOTO,SIL
    if C.get("foto"):
        FOTO=Image.open(C["foto"]).convert("RGBA"); a=FOTO.getchannel("A")
        SIL=Image.new("RGBA",FOTO.size,(22,22,28,255)); SIL.putalpha(a)
        ol=Image.new("RGBA",FOTO.size,G+(255,)); ol.putalpha(a.filter(ImageFilter.MaxFilter(9))); ol.alpha_composite(SIL); SIL=ol
def photo_bottle(im,cx,cy,s,reveal,t,rot):
    src=FOTO if reveal>=0.5 else SIL; h=int(700*s); w=int(src.width*h/src.height)
    L=src.resize((w,h),Image.LANCZOS)
    if reveal<0.5: ImageDraw.Draw(L).text((w/2,h*0.6),"?",font=FB(int(220*s)),fill=G,anchor="mm")
    else:
        L=L.filter(ImageFilter.UnsharpMask(2,80,2)); sx=int(((t*0.6)%1.6)*w*1.4)-int(w*0.7); sh=Image.new("RGBA",L.size,(0,0,0,0))
        ImageDraw.Draw(sh).polygon([(w/2+sx-20,0),(w/2+sx+30,0),(w/2+sx-90,h),(w/2+sx-140,h)],fill=(255,255,255,60)); sh.putalpha(ImageChops.multiply(sh.getchannel("A"),L.getchannel("A"))); L.alpha_composite(sh)
    if rot: L=L.rotate(rot,expand=True,resample=Image.BICUBIC)
    im.paste(L,(int(cx-L.width/2),int(cy-60*s-L.height/2)),L)
def bottle(im,cx,cy,s,reveal,t,rot=0):
    if FOTO is not None: return photo_bottle(im,cx,cy,s,reveal,t,rot)
    L=Image.new("RGBA",(600,800),(0,0,0,0)); d=ImageDraw.Draw(L); X,Y=300,430
    d.rounded_rectangle([X-60,Y-330,X+60,Y-240],18,fill=(30,30,34) if reveal<0.5 else (40,38,36)); d.rectangle([X-40,Y-240,X+40,Y-200],fill=(60,60,64) if reveal>=0.5 else (30,30,34))
    if reveal<0.5:
        d.rounded_rectangle([X-150,Y-200,X+150,Y+190],46,fill=(22,22,28),outline=G,width=5)
        d.text((X,Y),"?",font=FB(200),fill=G,anchor="mm")
    else:
        d.rounded_rectangle([X-150,Y-200,X+150,Y+190],46,fill=(80,60,30),outline=(250,230,180),width=6)
        d.rounded_rectangle([X-134,Y-150,X+134,Y+175],36,fill=tuple(C.get("liquido",G)))
        for k in range(3): d.ellipse([X-120+((t*60+k*90)%240),Y+150-((t*90+k*70)%300),X-108+((t*60+k*90)%240),Y+162-((t*90+k*70)%300)],fill=(255,235,190))
        d.rounded_rectangle([X-95,Y-40,X+95,Y+60],12,fill=(20,20,24)); d.text((X,Y+10),C.get("etiqueta","N·D"),font=FB(56),fill=G,anchor="mm")
        sx=int(((t*0.6)%1.6)*420)-210; sh=Image.new("RGBA",L.size,(0,0,0,0)); ImageDraw.Draw(sh).polygon([(X+sx-20,Y-200),(X+sx+20,Y-200),(X+sx-40,Y+190),(X+sx-80,Y+190)],fill=(255,255,255,80))
        m=Image.new("L",L.size,0); ImageDraw.Draw(m).rounded_rectangle([X-150,Y-200,X+150,Y+190],46,fill=255); sh.putalpha(ImageChops.multiply(sh.getchannel("A"),m)); L.alpha_composite(sh)
    if rot: L=L.rotate(rot,resample=Image.BICUBIC)
    L=L.resize((int(600*s),int(800*s)),Image.LANCZOS); im.paste(L,(int(cx-300*s),int(cy-430*s)),L)
def pill(d,cx,cy,txt,f,fg,bgc,pad=28):
    w=d.textlength(txt,font=f); d.rounded_rectangle([cx-w/2-pad,cy-f.size*0.85,cx+w/2+pad,cy+f.size*0.85],int(f.size*0.85),fill=bgc); d.text((cx,cy),txt,font=f,fill=fg,anchor="mm")
def check(d,x,y,ok,s=1):
    d.ellipse([x-22*s,y-22*s,x+22*s,y+22*s],fill=(60,200,120) if ok else (220,70,70))
    if ok: d.line([x-10*s,y,x-2*s,y+9*s,x+12*s,y-9*s],fill="white",width=int(6*s))
    else: d.line([x-9*s,y-9*s,x+9*s,y+9*s],fill="white",width=int(6*s)); d.line([x-9*s,y+9*s,x+9*s,y-9*s],fill="white",width=int(6*s))
def captions(d,text,t,dur):
    w=text.split(); n=len(w); cum=[0]
    for x in w: cum.append(cum[-1]+len(x)+2)
    pos=t/dur*cum[-1]; i=min(n-1,max(j for j in range(n) if cum[j]<=pos)); g=i//3*3; chunk=w[g:g+3]
    pop=1-min(1,(pos-cum[i])/(cum[-1]/dur*0.12)); fs=[FB(int(64+14*pop)) if g+j==i else FB(64) for j in range(len(chunk))]
    chunk=[c.upper() for c in chunk]; tot=sum(d.textlength(x,font=f) for x,f in zip(chunk,fs))+26*(len(chunk)-1); x=W/2-tot/2; y=1600
    for j,(word,ff) in enumerate(zip(chunk,fs)):
        hl=(g+j)==i; ww=d.textlength(word,font=ff)
        for ox,oy in ((-4,0),(4,0),(0,-4),(0,4),(3,3),(-3,3),(3,-3),(-3,-3)): d.text((x+ww/2+ox,y+oy),word.upper(),font=ff,fill=(0,0,0),anchor="mm")
        d.text((x+ww/2,y),word.upper(),font=ff,fill=G if hl else "white",anchor="mm"); x+=ww+26
def stamp(im,txt,t):
    if t<=0: return
    s=lerp(2.4,1,back(t/0.35)); a=min(1,t/0.2)
    L=Image.new("RGBA",(900,200),(0,0,0,0)); d=ImageDraw.Draw(L); d.rounded_rectangle([10,10,890,190],22,outline=(80,230,150),width=12); d.text((450,100),txt,font=FB(78),fill=(80,230,150),anchor="mm")
    L=L.rotate(-8,expand=True,resample=Image.BICUBIC); L=L.resize((int(L.width*s),int(L.height*s))); L.putalpha(L.getchannel("A").point(lambda v:int(v*a)))
    im.paste(L,(int(W/2-L.width/2),int(1240-L.height/2)),L)
# ---------- escenas ----------
def sc_hook(im,d,t,dur):
    r=200+30*math.sin(t*5)
    for k in range(3): rr=r+k*70+((t*120)%70); d.ellipse([540-rr,900-rr,540+rr,900+rr],outline=tuple(int(c*(0.7-k*0.2)) for c in G),width=4)
    bottle(im,540,930,1.0+0.03*math.sin(t*4),0,t,rot=3*math.sin(t*3))
    a=back(t/0.5); ls=textwrap.wrap(C.get("gancho","¿HUELE A CARO?"),24)
    for j,l in enumerate(ls): pill(d,540,lerp(150,290,a)+j*100,l,FB(56),(15,15,20),G)
def sc_reveal(im,d,t,dur):
    if t<0.35: d.rectangle([0,0,W,H],fill=(255,245,220)); return
    if C.get("dia_frascos"):
        paste_h(im,FOTO,540,780,lerp(760,640,ease((t-0.35)/0.5))); mini(im,d,0.55)
        a=back((t-0.6)/0.5); x=lerp(-500,540,a)
        d.rounded_rectangle([x-300,1130,x+300,1240],20,fill=(15,15,20),outline=G,width=4); d.text((x,1168),C["producto"],font=FB(58),fill=G,anchor="mm"); d.text((x,1215),C["sub"],font=FR(28),fill=(200,200,210),anchor="mm")
        if C.get("reveal_txt"): pill(d,540,lerp(100,300,back((t-0.4)/0.5)),C["reveal_txt"],FB(56),(15,15,20),G)
        return
    bottle(im,540,930,lerp(1.25,1.0,ease((t-0.35)/0.5)),1,t)
    if C.get("reveal_txt"): pill(d,540,lerp(100,300,back((t-0.4)/0.5)),C["reveal_txt"],FB(56),(15,15,20),G)
    a=back((t-0.6)/0.5); x=lerp(-500,540,a)
    d.rounded_rectangle([x-330,1340,x+330,1470],20,fill=(15,15,20),outline=G,width=4); d.text((x,1385),C["producto"],font=FB(64),fill=G,anchor="mm"); d.text((x,1440),C["sub"],font=FR(32),fill=(200,200,210),anchor="mm")
DUPE=None
def paste_h(im,img,cx,cy,h,rot=0):
    L=img.resize((int(img.width*h/img.height),int(h)),Image.LANCZOS).filter(ImageFilter.UnsharpMask(2,60,2))
    if rot: L=L.rotate(rot,expand=True,resample=Image.BICUBIC)
    im.paste(L,(int(cx-L.width/2),int(cy-L.height/2)),L)
def sc_dupe(im,d,t,dur):
    global DUPE
    if DUPE is None: DUPE=Image.open(C["dupe_foto"]).convert("RGBA")
    a=back(t/0.5); pill(d,540,lerp(150,330,a),C.get("dupe_txt","ES DUPE DE ESTE"),FB(62),(15,15,20),G)
    paste_h(im,FOTO,lerp(540,290,ease(t/0.6)),900,640)
    b=back((t-0.5)/0.6)
    if b>0: paste_h(im,DUPE,lerp(1400,800,b),900,600,rot=4*(1-min(1,b)))
    c=back((t-1.1)/0.4)
    if c>0:
        r=70*c; d.ellipse([540-r,900-r,540+r,900+r],fill=G); d.text((540,895),"≈",font=FB(int(110*c)),fill=(15,15,20),anchor="mm")
    if t>1.6:
        for x,lb in ((290,"PRECIO BAJO"),(800,"LUJO")): pill(d,x,1300,lb,FB(40),(15,15,20) if lb=="LUJO" else "white",(235,235,240) if lb=="LUJO" else (60,170,110))
def sc_precio(im,d,t,dur):
    a=back(t/0.5); ls=textwrap.wrap(C.get("precio_txt","ESTE PERFUME ÁRABE HUELE IDÉNTICO A UNO DE"),26)
    for j,l in enumerate(ls): pill(d,540,lerp(150,330,a)+j*100,l,FB(54),(15,15,20),G)
    v=int(C.get("precio_valor",1800000)*ease((t-0.4)/1.6)); txt="+$"+f"{v:,}".replace(",",".")
    r=1+0.06*math.sin(t*8) if t>2 else 1
    if t>2.1:
        for k in range(10):
            ang=k*36+t*40; x=540+430*math.cos(math.radians(ang)); y=930+250*math.sin(math.radians(ang))
            d.text((x,y),"$",font=FB(54),fill=tuple(int(c*0.8) for c in G),anchor="mm")
    d.text((540,880),txt,font=FB(int(120*r)),fill="white",anchor="mm"); d.text((540,1010),C.get("precio_moneda","PESOS COLOMBIANOS"),font=FB(48),fill=G,anchor="mm")
_IMG={}
def img(p):
    if p not in _IMG: _IMG[p]=Image.open(p).convert("RGBA")
    return _IMG[p]
def sun(d,cx,cy,t,r=60,col=(255,200,60)):
    d.ellipse([cx-r,cy-r,cx+r,cy+r],fill=col)
    for k in range(10):
        a=math.radians(k*36+t*30); d.line([cx+math.cos(a)*(r+15),cy+math.sin(a)*(r+15),cx+math.cos(a)*(r+45),cy+math.sin(a)*(r+45)],fill=col,width=10)
def moon(d,cx,cy,r,bg):
    d.ellipse([cx-r,cy-r,cx+r,cy+r],fill=(235,235,250)); d.ellipse([cx-r+r*0.45,cy-r-r*0.15,cx+r+r*0.45,cy+r-r*0.15],fill=bg)
def sc_dia(im,d,t,dur):
    a=back(t/0.5); ls=textwrap.wrap(C.get("dia_txt","HAY MUCHOS HAWAS PARA EL DÍA"),20)
    for j,l in enumerate(ls): pill(d,540,lerp(150,330,a)+j*100,l,FB(60),(15,15,20),(255,205,80))
    sun(d,540,620,t)
    for i,(p,lb) in enumerate(C["dia_frascos"]):
        b=back((t-0.4-i*0.35)/0.5)
        if b<=0: continue
        x=200+i*340; paste_h(im,img(p),x,lerp(1500,1050,min(1,b)),430)
        d.text((x,1310),lb,font=FB(30),fill=(200,200,210),anchor="mm")
def mini(im,d,alpha=1.0,y=1370,h=180):
    for i,(p,lb) in enumerate(C["dia_frascos"]):
        L=img(p)
        if alpha<1: L=L.copy(); L.putalpha(L.getchannel("A").point(lambda v:int(v*alpha)))
        x=270+i*270; paste_h(im,L,x,y,h); d.text((x,y+h/2+22),lb,font=FB(24),fill=tuple(int(c*(0.5+0.5*alpha)) for c in (200,200,210)),anchor="mm")
def sc_noche(im,d,t,dur):
    d.rectangle([0,0,W,1720],fill=(6,6,14)); bg=(6,6,14)
    random.seed(7)
    for _ in range(60):
        x,y=random.uniform(0,W),random.uniform(200,1500); r=random.uniform(1.5,4)*(0.6+0.4*math.sin(t*3+x)); d.ellipse([x-r,y-r,x+r,y+r],fill=(220,220,255))
    moon(d,930,480,60,bg)
    a=back(t/0.5); pill(d,540,lerp(150,300,a),C.get("noche_txt1","PERO PARA LA NOCHE..."),FB(60),"white",(60,60,110))
    sil=SIL.copy(); ImageDraw.Draw(sil).text((sil.width/2,sil.height*0.6),"?",font=FB(int(sil.height*0.3)),fill=G,anchor="mm")
    paste_h(im,sil,540,800+8*math.sin(t*3),560)
    if t>1.0:
        b=back((t-1.0)/0.4); pill(d,540,1140,C.get("noche_txt2","NO HAY TANTOS"),FB(int(70*min(1.2,b))),(15,15,20),G)
    mini(im,d,0.4)
def sc_preventa(im,d,t,dur):
    bottle(im,540,950,0.85,1,t)
    a=back(t/0.4); r=1+0.05*math.sin(t*7)
    L=Image.new("RGBA",(760,220),(0,0,0,0)); q=ImageDraw.Draw(L); q.rounded_rectangle([10,10,750,210],40,fill=(230,40,60)); q.text((380,112),C.get("preventa_txt","¡PREVENTA!"),font=FB(100),fill="white",anchor="mm")
    L=L.rotate(-6,expand=True,resample=Image.BICUBIC); s_=max(0.05,a*r); L=L.resize((int(L.width*s_),int(L.height*s_))); im.paste(L,(int(540-L.width/2),int(380-L.height/2)),L)
    if t>1.0: pill(d,540,1420,C.get("preventa_sub","APARTA EL TUYO YA"),FB(52),(15,15,20),G)
def sc_acordes(im,d,t,dur):
    d.text((540,320),"ACORDES",font=FB(76),fill="white",anchor="mm")
    for i,(k,v,c) in enumerate(C["acordes"]):
        a=ease((t-0.3-i*0.25)/0.7); y=430+i*120
        if a<=0: continue
        d.rounded_rectangle([110,y,110+max(60,860*v/100*a),y+95],22,fill=tuple(c)); d.text((140,y+48),k,font=FB(44),fill="white",anchor="lm")
def sc_notas(im,d,t,dur):
    bottle(im,540,1340,0.42,1,t)
    for i,(k,v) in enumerate(C["notas"]):
        a=back((t-0.3-i*1.8)/0.5)
        if a<=0: continue
        y=420+i*250; x=lerp(1500,540,a); ls=textwrap.wrap(v,30)
        d.rounded_rectangle([x-440,y-105,x+440,y+105],26,fill=(24,28,36),outline=A if i==0 else G,width=4)
        d.ellipse([x-410,y-75,x-360,y-25],fill=[A,G,(200,110,140)][i]); d.text((x-340,y-50),k,font=FB(36),fill=(170,170,185),anchor="lm")
        for j,l in enumerate(ls[:2]): d.text((x-400,y+10+j*52),l,font=FB(42),fill="white",anchor="lm")
def _old_notas(im,d,t,dur):
    bottle(im,540,1180,0.62,1,t)
    for i,(k,v) in enumerate(C["notas"]):
        a=back((t-0.3-i*1.6)/0.5)
        if a<=0: continue
        y=360+i*190; x=lerp(1500,540,a)
        d.rounded_rectangle([x-430,y-75,x+430,y+75],26,fill=(24,28,36),outline=A if i==0 else G,width=4)
        d.ellipse([x-400,y-28,x-344,y+28],fill=[A,G,(200,110,140)][i]); d.text((x-320,y-30),k,font=FB(34),fill=(160,160,175),anchor="lm"); fs=40
        while fs>24 and d.textlength(v,font=FB(fs))>730: fs-=2
        d.text((x-320,y+20),v,font=FB(fs),fill="white",anchor="lm")
def sc_stats(im,d,t,dur):
    d.text((540,330),"¿CÓMO RINDE?",font=FB(76),fill="white",anchor="mm")
    for i,(k,v) in enumerate(C["stats"]):
        y=560+i*260; a=ease((t-0.4-i*0.9)/1.0)
        d.text((110,y),k,font=FB(44),fill=(210,210,220),anchor="lm"); d.text((970,y),f"{v*a:.0f}/10",font=FB(52),fill=G,anchor="rm")
        d.rounded_rectangle([110,y+50,970,y+100],25,fill=(35,40,50))
        if a>0.01: d.rounded_rectangle([110,y+50,110+860*v/10*a,y+100],25,fill=G if i!=1 else A)
def sc_uso(im,d,t,dur):
    d.text((540,330),"¿CUÁNDO USARLO?",font=FB(76),fill="white",anchor="mm")
    for i,(k,ok) in enumerate(C["uso"]):
        a=back((t-0.3-i*0.45)/0.4)
        if a<=0: continue
        cx=290+(i%2)*500; cy=560+(i//2)*270; s=a
        w,h=420*s,200*s; d.rounded_rectangle([cx-w/2,cy-h/2,cx+w/2,cy+h/2],28,fill=(24,28,36),outline=(60,200,120) if ok else (220,70,70),width=5)
        if s>0.6: d.text((cx,cy+10),k,font=FB(int(50*min(1,s))),fill="white",anchor="mm"); check(d,cx+w/2-10,cy-h/2+10,ok,min(1.3,s))
def sc_veredicto(im,d,t,dur):
    d.text((540,330),"VEREDICTO",font=FB(80),fill="white",anchor="mm")
    v=float(C["nota_final"]); a=ease(t/1.4); r=230
    d.ellipse([540-r,800-r,540+r,800+r],outline=(40,45,55),width=34)
    if a>0: d.arc([540-r,800-r,540+r,800+r],-90,-90+360*v/10*a,fill=G,width=34)
    d.text((540,780),f"{v*a:.1f}",font=FB(150),fill="white",anchor="mm"); d.text((540,890),"/ 10",font=FB(50),fill=(170,170,180),anchor="mm")
    stamp(im,C["sello"],t-1.6)
def sc_cta(im,d,t,dur):
    bottle(im,540,820,0.7,1,t)
    a=back(t/0.5); y=1300; w=760*a
    press=0.92 if 1.4<t<1.7 else 1; followed=t>1.6
    if a>0.05:
        ww,hh=w*press,150*press; d.rounded_rectangle([540-ww/2,y-hh/2,540+ww/2,y+hh/2],75,fill=(255,255,255))
        d.ellipse([540-ww/2+20,y-55,540-ww/2+130,y+55],fill=(10,10,12))
        if LOGO and a>0.8: lg=LOGO.resize((int(LOGO.width*0.9),int(LOGO.height*0.9))); d._image.paste(lg,(int(540-ww/2+75-lg.width/2),int(y-lg.height/2)),lg)
        if a>0.8: d.text((540-ww/2+160,y),C["usuario"],font=FB(44),fill=(20,20,25),anchor="lm"); pill(d,540+ww/2-120,y,"✓" if followed else "+ SEGUIR",FB(34),"white",(60,200,120) if followed else (230,60,90),18)
    if C.get("cta_txt") and t>0.4: pill(d,540,1480,C["cta_txt"],FB(40),(15,15,20),G)
    if t>1.2:
        hx,hy=lerp(800,540+ww/2-120,ease((t-1.2)/0.25)),lerp(1600,y+40,ease((t-1.2)/0.25)); d.ellipse([hx-38,hy-38,hx+38,hy+38],fill=(255,255,255),outline=(0,0,0),width=4)
SC={"dia":sc_dia,"noche":sc_noche,"preventa":sc_preventa,"precio":sc_precio,"dupe":sc_dupe,"acordes":sc_acordes,"hook":sc_hook,"reveal":sc_reveal,"notas":sc_notas,"stats":sc_stats,"uso":sc_uso,"veredicto":sc_veredicto,"cta":sc_cta}
load_foto()
out=sys.argv[2] if len(sys.argv)>2 else "../reseña_ejemplo.mp4"
pr=subprocess.Popen(["ffmpeg","-y","-loglevel","error","-f","rawvideo","-pix_fmt","rgb24","-s",f"{W}x{H}","-r",str(FPS),"-i","-","-c:v","libx264","-pix_fmt","yuv420p","-crf","20",out],stdin=subprocess.PIPE)
n=len(C["guion"])
for si,g_ in enumerate(C["guion"]):
    dur,kind,txt=g_[:3]; span=g_[4] if len(g_)>4 else dur*0.92
    for f in range(int(dur*FPS)):
        t=f/FPS; im=Image.blend(BG,ImageChops.add(BG,GL),1.0) if kind in("hook","reveal","notas","cta","acordes","dupe","precio","dia","preventa") else BG.copy(); d=ImageDraw.Draw(im)
        for x,y,r,v in PART:
            yy=(y-t*v-si*40)%H; c=tuple(int(lerp(C["bg2"][i],G[i],0.25+0.35*(0.5+0.5*math.sin(t*2+x)))) for i in range(3)); d.ellipse([x-r/2,yy-r/2,x+r/2,yy+r/2],fill=c)
        SC[kind](im,d,t,dur); d=ImageDraw.Draw(im)
        header(d,t/dur,si,n); captions(d,txt,t,span)
        if t<0.12 and si>0: im=Image.blend(im,Image.new("RGB",(W,H),(255,255,255)),0.5*(1-t/0.12))
        if si==n-1 and dur-t<0.6: im=Image.blend(Image.new("RGB",(W,H)),im,(dur-t)/0.6)
        pr.stdin.write(im.tobytes())
pr.stdin.close(); pr.wait()
