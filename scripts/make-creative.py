# App Store 크리에이티브 자산: 제품 페이지 헤더(3840x1646, 21:9)와 검색 결과(3840x2560, 3:2). 한국어와 영어.
# 핵심 그림(도장과 문구)은 애플이 정한 안전 영역 안에 두고, 양옆의 앱 화면은 잘려도 되는 장식이다.
import sys, os, glob
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
INK, PAPER, GOLD, SEAL = (23, 21, 19), (236, 230, 214), (207, 169, 95), (200, 51, 31)
OBANG = [(47, 95, 168), (200, 51, 31), (217, 165, 33), (236, 230, 214), (11, 10, 9)]
def font(size, bold=True):
    c = [p for p in glob.glob('/usr/share/fonts/**/*', recursive=True) if ('SerifCJK' in p or 'Serif CJK' in p) and ('Bold' in p or 'Black' in p) == bold] or [p for p in glob.glob('/usr/share/fonts/**/*', recursive=True) if 'NotoSansCJK' in p and ('Bold' in p) == bold] or glob.glob('/usr/share/fonts/**/NotoSansCJK*', recursive=True)
    return ImageFont.truetype(sorted(c)[0], size)
def paper(w, h):
    rng = np.random.default_rng(7); n = rng.normal(0, 5, (h // 2, w // 2, 1)).repeat(3, axis=2)
    a = np.clip(np.array(INK, dtype=np.float32) + n, 0, 255).astype(np.uint8)
    im = Image.fromarray(a).resize((w, h), Image.BILINEAR)
    glow = Image.new('L', (w // 8, h // 8), 0); ImageDraw.Draw(glow).ellipse([w // 8 * .25, h // 8 * .05, w // 8 * .75, h // 8 * .95], fill=70)
    glow = glow.filter(ImageFilter.GaussianBlur(40)).resize((w, h)); im.paste(Image.new('RGB', (w, h), (58, 44, 30)), (0, 0), glow)
    return im
def phone(path, hgt):
    s = Image.open(path).convert('RGB'); w = int(s.width * hgt / s.height); s = s.resize((w, hgt), Image.LANCZOS)
    m = Image.new('L', (w, hgt), 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, w - 1, hgt - 1], radius=int(w * .1), fill=255)
    out = Image.new('RGBA', (w + 16, hgt + 16), (0, 0, 0, 0)); ImageDraw.Draw(out).rounded_rectangle([0, 0, w + 15, hgt + 15], radius=int(w * .1) + 8, fill=(64, 57, 47, 255)); out.paste(s, (8, 8), m)
    return out
def make(lang, kind):
    W, H = (3840, 1646) if kind == 'header' else (3840, 2560)
    safe = (1097, 493, 1646, 661) if kind == 'header' else (836, 765, 2168, 1030)
    im = paper(W, H); d = ImageDraw.Draw(im); shots = 'store/ios-screenshots' + ('-en' if lang == 'en' else '')
    ph = int(H * (1.02 if kind == 'header' else .8)); names = ['7-face', '1-saju', '11-tarot-deep', '9-astro']
    xs = [-0.075, 0.065, 0.735, 0.875] if kind == 'header' else [-0.11, 0.02, 0.735, 0.865]
    ys = [0.14, 0.06, 0.06, 0.14] if kind == 'header' else [0.16, 0.1, 0.1, 0.16]
    for n, x, y in zip(names, xs, ys):
        p = phone(f'{shots}/{n}.png', ph); p.putalpha(p.getchannel('A').point(lambda a: int(a * .9))); im.paste(p, (int(W * x), int(H * y)), p)
    shade = Image.new('L', (W, H), 0); sd = ImageDraw.Draw(shade)   # 가운데로 갈수록 화면을 어둡게 눌러 문구가 읽히게 한다
    s0 = .13 if kind == 'header' else .08
    for i in range(60): sd.rectangle([int(W * (s0 + i * .002)), 0, int(W * (1 - s0 - i * .002)), H], fill=min(255, i * 5))
    im.paste(Image.new('RGB', (W, H), INK), (0, 0), shade.filter(ImageFilter.GaussianBlur(60)))
    d = ImageDraw.Draw(im); bh = 22
    for i, c in enumerate(OBANG): d.rectangle([W * i // 5, 0, W * (i + 1) // 5, bh], fill=c); d.rectangle([W * i // 5, H - bh, W * (i + 1) // 5, H], fill=c)
    sx, sy, sw, sh = safe; ms = int(sh * .86); mark = Image.open('assets/mark-1024.png').convert('RGBA').resize((ms, ms), Image.LANCZOS)
    if lang == 'ko': t1, t2, t3 = '등불사주', '사주 · 관상 · 별자리 · 타로', '어두운 길에 등불 하나'
    else: t1, t2, t3 = 'Deungbul Saju', 'Saju · Face Reading · Stars · Tarot', 'A lantern for the road ahead'
    k = 1.0
    while True:
        f1 = font(int(sh * (.3 if lang == 'ko' else .2) * k)); f2 = font(int(sh * .105 * k), False); f3 = font(int(sh * .095 * k), False)
        tw = max(d.textlength(t1, font=f1), d.textlength(t2, font=f2), d.textlength(t3, font=f3)); gap = int(sh * .12); tot = ms + gap + tw
        if tot <= sw * .97: break
        k *= .95
    assert tot <= sw, (lang, kind, tot, sw)
    x0 = sx + (sw - tot) // 2; im.paste(mark, (int(x0), sy + (sh - ms) // 2), mark); tx = x0 + ms + gap
    b1 = d.textbbox((0, 0), t1, font=f1); h1 = b1[3] - b1[1]; l2 = int(sh * .15); l3 = int(sh * .14); blk = h1 + int(sh * .1) + l2 + l3; ty = sy + (sh - blk) // 2
    d.text((tx, ty - b1[1]), t1, font=f1, fill=PAPER); y2 = ty + h1 + int(sh * .1)
    d.text((tx, y2), t2, font=f2, fill=GOLD); d.text((tx, y2 + l2), t3, font=f3, fill=(168, 159, 144))
    out = f'store/creative/{kind}-{lang}.png'; im.convert('RGB').save(out); return out, safe
for lang in ['ko', 'en']:
    for kind in ['header', 'search']:
        o, s = make(lang, kind); print(o, Image.open(o).size, Image.open(o).mode)
