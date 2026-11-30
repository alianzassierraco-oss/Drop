"""Avogadro's Number - 2 min animated video (1280x720, 24fps).
Run: python3 avogadro.py  -> avogadro.mp4 (needs Pillow + ffmpeg)"""
import math, random, subprocess, textwrap, os
from PIL import Image, ImageDraw, ImageFont, ImageEnhance

W, H, FPS, DUR = 1280, 720, 24, 120
F = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
f_bub, f_lbl, f_big, f_mid = (ImageFont.truetype(F, s) for s in (32, 26, 88, 60))
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "avogadro.mp4")
random.seed(7)

# ---------- background (space) ----------
bg = Image.new("RGB", (W, H))
bd = ImageDraw.Draw(bg)
for y in range(H):
    k = y / H
    bd.line([(0, y), (W, y)], fill=(int(8 + 14 * k), int(10 + 20 * k), int(30 + 40 * k)))
for _ in range(220):
    x, y, r = random.randint(0, W), random.randint(0, H), random.choice([1, 1, 1, 2])
    c = random.randint(120, 255)
    bd.ellipse([x - r, y - r, x + r, y + r], fill=(c, c, min(255, c + 30)))

def ease(v):
    v = max(0.0, min(1.0, v)); return v * v * (3 - 2 * v)

# ---------- characters ----------
def mouth(d, x, y, t, talking, w=16):
    h = 4 + (abs(math.sin(t * 13)) * 18 if talking else 0)
    d.ellipse([x - w, y, x + w, y + h], fill=(60, 15, 25))

def eyes(d, x, y, t, gap, look=0):
    for ex in (x - gap, x + gap):
        if (t % 3.7) < 0.13:
            d.line([ex - 12, y, ex + 12, y], fill=(30, 30, 40), width=4)
        else:
            d.ellipse([ex - 13, y - 13, ex + 13, y + 13], fill="white")
            d.ellipse([ex - 6 + look, y - 6, ex + 6 + look, y + 6], fill=(20, 20, 30))

def mo(d, x, y, t, talking):  # water-molecule mascot
    y += math.sin(t * 3) * 7
    for hx in (x - 78, x + 78):
        d.line([x, y, hx, y - 58], fill=(200, 200, 215), width=10)
        d.ellipse([hx - 34, y - 92, hx + 34, y - 24], fill=(240, 240, 250), outline=(170, 170, 190), width=3)
    d.ellipse([x - 72, y - 72, x + 72, y + 72], fill=(225, 65, 75), outline=(150, 30, 45), width=4)
    eyes(d, x, y - 18, t, 26, -3)
    mouth(d, x, y + 22, t, talking)

def profe(d, x, y, t, talking):  # Avogadro-style scientist
    y += math.sin(t * 2.2) * 4
    d.polygon([(x - 60, y + 55), (x + 60, y + 55), (x + 85, y + 260), (x - 85, y + 260)], fill=(235, 238, 245))
    d.polygon([(x - 14, y + 55), (x + 14, y + 55), (x, y + 110)], fill=(60, 90, 160))
    ang = -0.9 + (0.55 * math.sin(t * 6) if talking else 0)
    hx, hy = x + 60 + 80 * math.cos(ang), y + 85 + 80 * math.sin(ang)
    d.line([x + 55, y + 85, hx, hy], fill=(235, 238, 245), width=22)
    d.ellipse([hx - 14, hy - 14, hx + 14, hy + 14], fill=(240, 200, 160))
    for sx in (-48, 48):
        d.ellipse([x + sx - 26, y - 40, x + sx + 26, y + 10], fill=(215, 215, 225))
    d.ellipse([x - 52, y - 58, x + 52, y + 52], fill=(240, 200, 160))
    d.chord([x - 50, y - 62, x + 50, y - 10], 180, 360, fill=(70, 50, 40))
    eyes(d, x, y - 8, t, 20, 3)
    for ex in (x - 20, x + 20):
        d.ellipse([ex - 17, y - 25, ex + 17, y + 9], outline=(40, 40, 50), width=3)
    mouth(d, x, y + 22, t, talking, 12)

def mini(d, x, y, s, a=255):
    for hx in (x - s * 1.1, x + s * 1.1):
        r = s * 0.55
        d.ellipse([hx - r, y - s * 0.8 - r, hx + r, y - s * 0.8 + r], fill=(240, 240, 250))
    d.ellipse([x - s, y - s, x + s, y + s], fill=(225, 65, 75))

def bubble(d, text, sx, k):
    shown = text[: int(len(text) * min(1, k))]
    lines = textwrap.wrap(text, 46)
    shown_lines, n = [], len(shown)
    for ln in lines:
        shown_lines.append(ln[:max(0, n)]); n -= len(ln) + 1
    bh = 30 + 44 * len(lines)
    d.rounded_rectangle([150, 26, 1130, 26 + bh], 26, fill=(250, 250, 255), outline=(90, 160, 255), width=4)
    tx = max(200, min(1080, sx))
    d.polygon([(tx - 22, 24 + bh), (tx + 22, 24 + bh), (sx, 26 + bh + 40)], fill=(250, 250, 255))
    for i, ln in enumerate(shown_lines):
        d.text((180, 44 + 44 * i), ln, font=f_bub, fill=(25, 30, 60))

def ctext(d, s, y, font, fill=(255, 255, 255)):
    w = d.textlength(s, font=font); d.text(((W - w) / 2, y), s, font=font, fill=fill)

# ---------- script: (speaker, start, end, text) ----------
P, M = "profe", "mo"
LINES = [
    (M, 1, 7, "Have you ever wondered how many molecules are inside a glass of water?"),
    (M, 7, 13, "About 8 × 10²⁴! To count numbers this huge, chemists use the mole."),
    (M, 13, 19.5, "One mole = 6.022 × 10²³ particles. That's Avogadro's number!"),
    (P, 21, 29, "I'm Amedeo Avogadro. In 1811 I proposed a bold idea..."),
    (P, 29, 37, "Equal volumes of gases, at the same temperature and pressure, have equal numbers of molecules."),
    (M, 37, 44.5, "Great idea! But he never calculated the number we use today."),
    (M, 46, 52, "1860: Stanislao Cannizzaro helped scientists understand Avogadro's ideas."),
    (P, 52, 59, "1865: Josef Loschmidt made one of the first estimates of molecules in a gas."),
    (M, 59, 66, "1905: Albert Einstein explained Brownian motion, the random jiggle of tiny particles."),
    (P, 66, 74.5, "1909: Jean Perrin's experiments estimated the number and proved atoms exist!"),
    (M, 76, 83, "In 1971, the mole became an official unit of measurement."),
    (P, 83, 92, "In 2019 it got an exact definition: 6.02214076 × 10²³ elementary particles."),
    (M, 92, 99.5, "Exactly! Not measured anymore - it's fixed by definition."),
    (P, 101, 108, "Avogadro's number connects the microscopic world with what we can measure."),
    (M, 108, 113.5, "It helps scientists calculate chemical reactions and understand matter."),
    (P, 113.5, 118, "A bridge between the invisible world and the world around us!"),
]
SCENES = [(0, 20), (20, 45), (45, 75), (75, 100), (100, 120)]
PX, PY, MX, MY = 200, 470, 1090, 560
dots = [[random.uniform(-1, 1), random.uniform(-1, 1), random.uniform(0, 6.28)] for _ in range(40)]

def scene1(d, t, lt):
    z = 1 + 1.4 * ease((lt - 1) / 9)
    a = 1 - ease((lt - 12.5) / 1.2)
    if a > 0.02:
        cx, cy, gw, gh = 600, 400, 120 * z, 150 * z
        d.polygon([(cx - gw, cy - gh), (cx + gw, cy - gh), (cx + gw * 0.8, cy + gh), (cx - gw * 0.8, cy + gh)],
                  outline=(200, 230, 255), width=5)
        d.polygon([(cx - gw * 0.96, cy - gh * 0.6), (cx + gw * 0.96, cy - gh * 0.6),
                   (cx + gw * 0.78, cy + gh * 0.95), (cx - gw * 0.78, cy + gh * 0.95)], fill=(40, 110, 200))
        if z > 1.3:
            for dx, dy, ph in dots[: int(30 * ease((z - 1.3) / 1))]:
                mini(d, cx + dx * gw * 0.65 + 8 * math.sin(t * 2 + ph), cy + 0.2 * gh + dy * gh * 0.55 + 8 * math.cos(t * 2.3 + ph), 7 * z / 2)
    if lt > 13:
        ctext(d, "6.022 × 10²³", 300, f_big, (255, 230, 120))
        ctext(d, "particles in 1 mole", 410, f_lbl, (200, 220, 255))

def scene2(d, t, lt):
    k = ease((lt - 0.5) / 1.5)
    d.text((420 - 300 * (1 - k), 230), "1811", font=f_big, fill=(255, 230, 120))
    d.text((420 - 300 * (1 - k), 330), "Amedeo Avogadro", font=f_lbl, fill=(200, 220, 255))
    if lt > 8:
        for i, (gx, lab) in enumerate(zip((780, 920, 1060), ("H₂", "O₂", "N₂"))):
            k2 = ease((lt - 8 - i * 0.6) / 1)
            gy = 260 + 200 * (1 - k2)
            d.rectangle([gx - 55, gy, gx + 55, gy + 150], outline=(150, 200, 255), width=4)
            for j in range(8):
                ph = j * 1.7 + i
                mini(d, gx + 38 * math.sin(t * 1.3 + ph), gy + 75 + 55 * math.cos(t * 1.1 + ph * 1.3), 6)
            d.text((gx - 20, gy + 160), lab, font=f_lbl, fill=(255, 255, 255))

def scene3(d, t, lt):
    d.line([120, 330, 1160, 330], fill=(120, 150, 220), width=6)
    pts = [(1860, "Cannizzaro", 1), (1865, "Loschmidt", 7), (1905, "Einstein", 14), (1909, "Perrin", 21)]
    for i, (yr, name, st) in enumerate(pts):
        x = 230 + i * 270
        k = ease((lt - st) / 0.8)
        r = 10 + 10 * k
        d.ellipse([x - r, 330 - r, x + r, 330 + r], fill=(255, 230, 120) if k > 0.5 else (90, 110, 160))
        if k > 0:
            d.text((x - 45, 250), str(yr), font=f_lbl, fill=(255, 230, 120))
            d.text((x - d.textlength(name, font=f_lbl) / 2, 365), name, font=f_lbl, fill=(220, 230, 255))
    if 14 < lt < 21:  # Brownian motion
        bx, by = 770 + 25 * math.sin(t * 9) + 18 * math.sin(t * 23), 450 + 20 * math.cos(t * 11) + 14 * math.sin(t * 19)
        d.ellipse([bx - 16, by - 16, bx + 16, by + 16], fill=(255, 180, 80))

def scene4(d, t, lt):
    tilt = 0.12 * math.sin(t * 1.5) * (1 - ease((lt - 9) / 3))
    cx, cy = 640, 400
    d.polygon([(cx - 70, 560), (cx + 70, 560), (cx, cy)], fill=(160, 170, 200))
    lx, ly = cx - 230 * math.cos(tilt), cy - 230 * math.sin(tilt)
    rx, ry = cx + 230 * math.cos(tilt), cy + 230 * math.sin(tilt)
    d.line([lx, ly, rx, ry], fill=(220, 225, 240), width=8)
    for px, py in ((lx, ly), (rx, ry)):
        d.line([px, py, px, py + 60], fill=(180, 185, 210), width=3)
        d.chord([px - 70, py + 30, px + 70, py + 110], 0, 180, fill=(200, 205, 225))
    for j in range(5):
        mini(d, lx - 40 + j * 20, ly + 62 - (j % 2) * 10, 6)
    d.ellipse([rx - 22, ry + 40, rx + 22, ry + 70], fill=(150, 150, 170))
    if lt < 8:
        ctext(d, "1971: the mole = official SI unit", 230, f_lbl, (200, 220, 255))
    if lt > 8:
        k = ease((lt - 8) / 1.2)
        ctext(d, "6.02214076 × 10²³", 220 + 30 * (1 - k), f_mid, (int(255 * k), int(230 * k), int(120 * k)))

def scene5(d, t, lt):
    labels = ["water", "reactions", "stars", "you!"]
    for i, lab in enumerate(labels):
        x, y = 280 + i * 240, 330
        k = ease((lt - 2 - i * 1.5) / 1.2)
        if k < 1:
            mini(d, x, y, 22 * (1 - k))
        s = 50 * k
        if s > 1:
            if i == 0:
                d.polygon([(x, y - s * 1.3), (x - s * 0.8, y), (x + s * 0.8, y)], fill=(80, 160, 255))
                d.ellipse([x - s * 0.8, y - s * 0.7, x + s * 0.8, y + s * 0.8], fill=(80, 160, 255))
            elif i == 1:
                d.polygon([(x - s * 0.3, y - s), (x + s * 0.3, y - s), (x + s * 0.9, y + s), (x - s * 0.9, y + s)], fill=(120, 220, 140))
                for b in range(3):
                    by = y + s * 0.5 - ((t * 40 + b * 25) % (s * 1.5))
                    d.ellipse([x - 6 + b * 8 - 8, by - 6, x + b * 8 - 2, by + 6], outline="white", width=2)
            elif i == 2:
                d.polygon([(x + s * math.cos(a * math.pi / 5 - math.pi / 2) * (1 if a % 2 == 0 else 0.45),
                            y + s * math.sin(a * math.pi / 5 - math.pi / 2) * (1 if a % 2 == 0 else 0.45)) for a in range(10)],
                          fill=(255, 230, 120))
            else:
                d.ellipse([x - s * 0.5, y - s, x + s * 0.5, y], fill=(240, 200, 160))
                d.polygon([(x - s * 0.8, y + s), (x + s * 0.8, y + s), (x + s * 0.5, y + s * 0.05), (x - s * 0.5, y + s * 0.05)], fill=(255, 140, 80))
            d.text((x - d.textlength(lab, font=f_lbl) / 2, y + 70), lab, font=f_lbl, fill=(220, 230, 255))

DRAW = [scene1, scene2, scene3, scene4, scene5]

def frame(t):
    img = bg.copy(); d = ImageDraw.Draw(img)
    si = min(4, next(i for i, (a, b) in enumerate(SCENES) if t < b or i == 4))
    a, b = SCENES[si]; lt = t - a
    DRAW[si](d, t, lt)
    cur = next((ln for ln in LINES if ln[1] <= t < ln[2]), None)
    show_p = si > 0
    if show_p:
        profe(d, PX, PY, t, bool(cur and cur[0] == P))
    mo(d, MX, MY, t, bool(cur and cur[0] == M))
    if cur:
        bubble(d, cur[3], PX if cur[0] == P else MX - 40, (t - cur[1]) * 40 / len(cur[3]))
    if si == 4 and lt > 18.2:
        k = ease((lt - 18.2) / 0.8)
        img = Image.blend(img, Image.new("RGB", (W, H), (8, 10, 30)), k)
        d = ImageDraw.Draw(img)
        ctext(d, "Avogadro's Number", 270, f_mid, (255, 230, 120))
        ctext(d, "6.022 × 10²³", 360, f_mid, (255, 255, 255))
    fade = min(1, lt / 0.5, (b - t) / 0.5) if not (si == 4 and lt > 18) else min(1, lt / 0.5)
    if fade < 1:
        img = ImageEnhance.Brightness(img).enhance(max(0, fade))
    return img

if __name__ == "__main__":
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
                           "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "fast",
                           "-crf", "22", "-pix_fmt", "yuv420p", OUT], stdin=subprocess.PIPE)
    for i in range(DUR * FPS):
        ff.stdin.write(frame(i / FPS).tobytes())
    ff.stdin.close(); ff.wait()
    print("saved", OUT)
