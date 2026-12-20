#!/usr/bin/env python3
"""Turn white-on-black garment photos into transparent cutouts and build a fabric noise texture."""
import os
from PIL import Image, ImageFilter

SRC = 'public/assets'
OUT = 'public/assets'

mapping = {
    'raw-tee-front.png': 'tee-front.png',
    'raw-tee-back.png': 'tee-back.png',
    'raw-oversize-front.png': 'oversize-front.png',
    'raw-hoodie-front.png': 'hoodie-front.png',
    'raw-hoodie-back.png': 'hoodie-back.png',
    'raw-sweatshirt-front.png': 'sweatshirt-front.png',
    'raw-cap-front.png': 'cap-front.png',
}

def key_image(im: Image.Image) -> Image.Image:
    im = im.convert('RGB')
    w, h = im.size
    out = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    src = im.load()
    dst = out.load()
    for y in range(h):
        for x in range(w):
            r, g, b = src[x, y]
            L = 0.299 * r + 0.587 * g + 0.114 * b
            # alpha ramps from 0 at L<=12 to 255 at L>=70
            a = int((L - 12.0) * (255.0 / 58.0))
            a = 0 if a < 0 else (255 if a > 255 else a)
            if a == 0:
                continue
            # un-premultiply against black to remove dark fringe
            f = 255.0 / max(a, 1)
            nr = min(255, int(r * f + 0.5))
            ng = min(255, int(g * f + 0.5))
            nb = min(255, int(b * f + 0.5))
            dst[x, y] = (nr, ng, nb, a)
    # soften the alpha edge a touch
    alpha = out.getchannel('A').filter(ImageFilter.GaussianBlur(0.6))
    out.putalpha(alpha)
    # crop to content
    bbox = alpha.getbbox()
    if bbox:
        pad = 24
        l = max(0, bbox[0] - pad); t = max(0, bbox[1] - pad)
        r = min(w, bbox[2] + pad); b = min(h, bbox[3] + pad)
        out = out.crop((l, t, r, b))
    return out

def fabric_noise(size=300):
    import random
    random.seed(7)
    im = Image.new('L', (size, size))
    px = im.load()
    for y in range(size):
        for x in range(size):
            px[x, y] = random.randint(96, 160)
    im = im.filter(ImageFilter.GaussianBlur(0.7))
    return im.convert('RGB')

for src_name, out_name in mapping.items():
    p = os.path.join(SRC, src_name)
    if not os.path.exists(p):
        print('missing', src_name)
        continue
    im = Image.open(p)
    cut = key_image(im)
    cut.save(os.path.join(OUT, out_name), optimize=True)
    print(out_name, cut.size)

fabric_noise().save(os.path.join(OUT, 'fabric-noise.png'), optimize=True)
print('fabric-noise.png done')
