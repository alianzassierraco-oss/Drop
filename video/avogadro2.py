"""Avogadro's Number v2 - chalkboard style, 2 min (1280x720, 24fps).
Reuses the drawing engine from avogadro.py. Run: python3 avogadro2.py -> avogadro2.mp4"""
import math, random, subprocess, textwrap, os
from PIL import Image, ImageDraw, ImageFont, ImageEnhance
from avogadro import SD, ease, back, eyes, mouth, S, W, H, FPS, DUR

FS = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
f_bub, f_lbl, f_big, f_mid = (ImageFont.truetype(FS, s * S) for s in (30, 28, 84, 56))
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "avogadro2.mp4")
CH, YEL, PINK, BLUE = (240, 240, 228), (250, 225, 120), (245, 160, 170), (150, 205, 245)
random.seed(3)

# ---------- chalkboard background ----------
bg = Image.new("RGB", (W * S, H * S), (36, 66, 52))
b = SD(ImageDraw.Draw(bg))
for _ in range(500):  # chalk smudges
    x, y, r = random.randint(0, W), random.randint(0, H), random.randint(10, 60)
    c = random.randint(40, 52)
    b.ellipse([x - r, y - r * 0.4, x + r, y + r * 0.4], fill=(c, c + 28, c + 14))
b.rectangle([0, 0, W, 22], fill=(120, 78, 45)); b.rectangle([0, H - 22, W, H], fill=(120, 78, 45))
b.rectangle([0, 0, 22, H], fill=(120, 78, 45)); b.rectangle([W - 22, 0, W, H], fill=(120, 78, 45))
b.rectangle([300, H - 34, 560, H - 22], fill=(140, 95, 60)); b.rectangle([330, H - 42, 380, H - 34], fill=CH)

def ctext(d, s, y, font, fill=CH, x=None):
    w = d.textlength(s, font=font); d.text(((W - w) / 2 if x is None else x - w / 2, y), s, font=font, fill=fill)

# ---------- characters ----------
def gota(d, x, y, t, talking, look=0):  # water drop
    y += math.sin(t * 2.6) * 6 - (abs(math.sin(t * 6)) * 12 if talking else 0)
    wave = math.sin(t * 7) if talking else 0.3 * math.sin(t * 2)
    for sg in (-1, 1):
        ax, ay = x + sg * 60, y + 20
        hx, hy = ax + sg * 42, ay - 40 * max(0, wave * sg)
        d.line([ax, ay, hx, hy], fill=(40, 110, 190), width=9)
        d.ellipse([hx - 11, hy - 11, hx + 11, hy + 11], fill=(40, 110, 190))
    d.polygon([(x, y - 150), (x - 58, y - 25), (x + 58, y - 25)], fill=(80, 170, 240))
    d.ellipse([x - 70, y - 70, x + 70, y + 70], fill=(80, 170, 240))
    d.ellipse([x - 45, y - 60, x - 22, y - 25], fill=(190, 230, 255))
    eyes(d, x, y - 8, t, 24, look)
    mouth(d, x, y + 28, t, talking)

def atomo(d, x, y, t, talking, look=0):  # atom with orbiting electrons
    y += math.sin(t * 2.2 + 1) * 6 - (abs(math.sin(t * 6)) * 12 if talking else 0)
    for k, rot in enumerate((0.5, -0.5, 1.57)):
        cr, sr = math.cos(rot), math.sin(rot)
        pts = [(x + 105 * math.cos(a / 20 * math.pi) * cr - 35 * math.sin(a / 20 * math.pi) * sr,
                y + 105 * math.cos(a / 20 * math.pi) * sr + 35 * math.sin(a / 20 * math.pi) * cr) for a in range(41)]
        d.line(pts, fill=(200, 220, 210), width=2)
        a = t * 2.5 + k * 2.1
        ex, ey = x + 105 * math.cos(a) * cr - 35 * math.sin(a) * sr, y + 105 * math.cos(a) * sr + 35 * math.sin(a) * cr
        d.ellipse([ex - 9, ey - 9, ex + 9, ey + 9], fill=BLUE)
    d.ellipse([x - 60, y - 60, x + 60, y + 60], fill=(250, 190, 70), outline=(200, 130, 40), width=4)
    eyes(d, x, y - 12, t, 22, look)
    mouth(d, x, y + 20, t, talking, 14)

def bubble(d, text, sx, k):
    lines = textwrap.wrap(text, 50)
    n, bh = int(len(text) * min(1, k)), 28 + 42 * len(lines)
    d.rounded_rectangle([140, 40, 1140, 40 + bh], 20, fill=(28, 52, 40), outline=CH, width=3)
    tx = max(190, min(1090, sx))
    d.polygon([(tx - 20, 40 + bh), (tx + 20, 40 + bh), (sx, 40 + bh + 36)], fill=CH)
    for i, ln in enumerate(lines):
        d.text((170, 54 + 42 * i), ln[:max(0, n)], font=f_bub, fill=CH); n -= len(ln) + 1

# ---------- script ----------
G, A = "gota", "atomo"
LINES = [
    (G, 1, 7, "What if I told you that a tiny drop of water contains an incredible number of molecules?"),
    (A, 7, 13.5, "Scientists needed a way to understand and count these invisible particles."),
    (G, 13.5, 19.5, "That's where Avogadro's number comes in: it shows how much matter exists in even the smallest samples!"),
    (A, 21, 28, "In 1811, an Italian scientist named Amedeo Avogadro introduced an important idea."),
    (G, 28, 37, "Equal volumes of gases, at the same temperature and pressure, contain the same number of molecules."),
    (A, 37, 44.5, "His discovery changed the way scientists studied gases and matter."),
    (G, 46, 52, "Years later, other scientists continued his work."),
    (A, 52, 59.5, "1865: Josef Loschmidt made an early estimate of the number of molecules in a gas."),
    (G, 59.5, 67, "1905: Albert Einstein studied Brownian motion, the random movement of tiny particles."),
    (A, 67, 74.5, "1909: Jean Perrin's experiments calculated a value for Avogadro's number and supported the existence of atoms."),
    (A, 76, 82, "In 1971, the mole became an official scientific unit."),
    (G, 82, 91, "In 2019 its definition changed: one mole contains exactly 6.02214076 × 10²³ particles."),
    (A, 91, 99.5, "This is the exact value we use today!"),
    (G, 101, 106.5, "But why is this number so important?"),
    (A, 106.5, 112.5, "It connects tiny atoms and molecules with quantities we can measure in laboratories."),
    (G, 112.5, 118, "Chemistry, physics, biology... one scientific idea helps us understand the whole world!"),
]
SCENES = [(0, 20), (20, 45), (45, 75), (75, 100), (100, 120)]
GX, GY, AX, AY = 170, 580, 1110, 570

def dots_in(d, cx, cy, r, n, t, seed):
    for j in range(n):
        ph = seed + j * 2.3
        d.ellipse([cx + r * 0.7 * math.sin(t * 1.2 + ph) - 5, cy + r * 0.7 * math.cos(t * 1.4 + ph * 1.7) - 5,
                   cx + r * 0.7 * math.sin(t * 1.2 + ph) + 5, cy + r * 0.7 * math.cos(t * 1.4 + ph * 1.7) + 5], fill=YEL)

def scene1(d, t, lt):
    z = 1 + 1.2 * ease((lt - 2) / 8)
    cx, cy = 640, 380
    d.polygon([(cx, cy - 120 * z), (cx - 55 * z, cy - 20 * z), (cx + 55 * z, cy - 20 * z)], outline=BLUE, width=4)
    d.ellipse([cx - 70 * z, cy - 70 * z, cx + 70 * z, cy + 70 * z], outline=BLUE, width=4)
    if lt > 4:
        dots_in(d, cx, cy, 70 * z, int(min(30, (lt - 4) * 6)), t, 0)
    if lt > 8:
        d.text((cx + 100 * z, cy - 40), "???", font=f_mid, fill=PINK)

def scene2(d, t, lt):
    k = ease((lt - 0.8) / 1.2)
    d.rectangle([250, 200, 450, 440], outline=YEL, width=5)  # chalk portrait
    d.ellipse([300, 240, 400, 350], outline=CH, width=3)
    d.arc = None
    d.line([320, 290, 340, 290], fill=CH, width=3); d.line([360, 290, 380, 290], fill=CH, width=3)
    d.line([335, 325, 365, 325], fill=CH, width=3)
    d.polygon([(290, 430), (410, 430), (380, 360), (320, 360)], outline=CH, width=3)
    ctext(d, "Amedeo Avogadro", 450, f_lbl, CH, 350)
    d.text((270 - 200 * (1 - k), 495), "1811", font=f_mid, fill=YEL)
    if lt > 8:
        for i, (gx, lab, col) in enumerate(((680, "Gas A", BLUE), (900, "Gas B", PINK))):
            kk = back((lt - 8 - i * 0.5) / 0.8)
            r = 85 * kk
            if r > 2:
                d.ellipse([gx - r, 320 - r, gx + r, 320 + r], outline=col, width=4)
                dots_in(d, gx, 320, r, 10, t, i * 5)
                ctext(d, lab, 420, f_lbl, col, gx)
        if lt > 11:
            ctext(d, "=", 285, f_mid, CH, 790)

def scene3(d, t, lt):
    cards = [(1865, "Loschmidt", "first estimate", 7), (1905, "Einstein", "Brownian motion", 14.5), (1909, "Perrin", "proved atoms exist", 22)]
    for i, (yr, name, sub, st) in enumerate(cards):
        k = back((lt - st) / 0.7)
        if k <= 0: continue
        x, y = 330 + i * 310, 250 + 300 * (1 - k)
        d.rounded_rectangle([x - 135, y, x + 135, y + 180], 14, fill=(250, 245, 225), outline=(200, 190, 150), width=3)
        d.ellipse([x - 10, y - 10, x + 10, y + 10], fill=(220, 60, 60))  # pin
        ctext(d, str(yr), y + 18, f_mid, (60, 60, 80), x)
        ctext(d, name, y + 90, f_lbl, (40, 90, 160), x)
        ctext(d, sub, y + 130, f_lbl, (90, 90, 90), x) if len(sub) < 16 else None
        if i == 1 and lt > st + 1:  # Brownian zigzag path
            random.seed(11); px, py, pts = x, y + 230, []
            for _ in range(int(min(40, (lt - st - 1) * 8))):
                px += random.uniform(-22, 22); py += random.uniform(-10, 10); pts.append((px, py))
            if len(pts) > 1: d.line(pts, fill=YEL, width=3)
    if lt < 7:
        ctext(d, "Years later...", 300, f_big, CH)

def scene4(d, t, lt):
    if lt < 7.5:
        ctext(d, "1971", 170, f_big, YEL); ctext(d, "the mole = official SI unit", 280, f_lbl)
    else:
        ctext(d, "2019", 160, f_mid, YEL)
        s = "1 mol = 6.02214076 × 10²³"
        n = int(min(len(s), (lt - 8) * 9))
        ctext(d, s, 260, f_mid, CH)
        hide = d.textlength(s, font=f_mid) * (1 - n / len(s))  # chalk "writing" reveal
        x1 = (W + d.textlength(s, font=f_mid)) / 2
        if hide > 0: d.rectangle([x1 - hide, 255, x1 + 5, 335], fill=(36, 66, 52))
        if n == len(s):
            kk = ease((lt - 8 - len(s) / 9) / 0.8)
            d.line([330, 350, 330 + 620 * kk, 350], fill=PINK, width=5)
            if lt > 16: ctext(d, "exactly!", 380, f_lbl, PINK)

def scene5(d, t, lt):
    ctext(d, "Nᴀ", 250, f_big, YEL)
    for i, (lab, col) in enumerate((("chemistry", PINK), ("physics", BLUE), ("biology", (150, 230, 150)))):
        k = back((lt - 12.5 - i * 1.2) / 0.7)
        if k <= 0: continue
        x, y = 330 + i * 310, 460
        s = 45 * k
        if i == 0:
            d.polygon([(x - s * 0.3, y - s), (x + s * 0.3, y - s), (x + s, y + s), (x - s, y + s)], outline=col, width=4)
        elif i == 1:
            d.ellipse([x - s, y - s * 0.4, x + s, y + s * 0.4], outline=col, width=4); d.ellipse([x - 9, y - 9, x + 9, y + 9], fill=col)
        else:
            d.ellipse([x - s * 0.5, y - s, x + s * 0.5, y + s], outline=col, width=4); d.line([x, y - s, x, y + s], fill=col, width=3)
        ctext(d, lab, y + 60, f_lbl, col, x)
        d.line([640, 340, x, y - s - 10], fill=(120, 150, 130), width=2)

DRAW = [scene1, scene2, scene3, scene4, scene5]

def frame(t):
    img = bg.copy(); raw = ImageDraw.Draw(img); d = SD(raw)
    si = min(4, next(i for i, (a, b) in enumerate(SCENES) if t < b or i == 4))
    a, bb = SCENES[si]; lt = t - a
    DRAW[si](d, t, lt)
    if si > 0 and lt < 0.9:  # eraser wipe reveals new scene
        ex = 22 + (W - 44) * ease(lt / 0.9)
        d.rectangle([ex, 22, W - 22, H - 22], fill=(36, 66, 52))
        d.rounded_rectangle([ex - 30, 280, ex + 30, 440], 10, fill=(90, 60, 40))
        d.rectangle([ex - 30, 410, ex + 30, 440], fill=(200, 200, 195))
    cur = next((ln for ln in LINES if ln[1] <= t < ln[2]), None)
    sp = cur[0] if cur else None
    gota(d, GX - 350 * (1 - back(t / 1.2)), GY, t, sp == G, 5 if sp == A else 0)
    atomo(d, AX + 380 * (1 - back((t - 0.4) / 1.2)), AY, t, sp == A, -5 if sp == G else 0)
    if cur:
        k = t - cur[1]
        bubble(SD(raw, 0, -80 * (1 - back(k / 0.45))), cur[3], GX + 20 if sp == G else AX - 20, k * 40 / len(cur[3]))
    if si == 4 and lt > 18.2:
        k = ease((lt - 18.2) / 0.8)
        img = Image.blend(img, bg, k); d = SD(ImageDraw.Draw(img))
        ctext(d, "Avogadro's Number", 260 - 30 * (1 - k), f_mid, YEL)
        ctext(d, "6.022 × 10²³", 350 + 30 * (1 - k), f_mid, CH)
    if t < 0.6:
        img = ImageEnhance.Brightness(img).enhance(t / 0.6)
    return img.resize((W, H), Image.LANCZOS)

if __name__ == "__main__":
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
                           "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "fast",
                           "-crf", "22", "-pix_fmt", "yuv420p", OUT], stdin=subprocess.PIPE)
    for i in range(DUR * FPS):
        ff.stdin.write(frame(i / FPS).tobytes())
    ff.stdin.close(); ff.wait()
    print("saved", OUT)
