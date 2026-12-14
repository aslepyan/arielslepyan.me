#!/usr/bin/env python3
"""Write favicon.ico (16, 32 and 48 px) from one learned tactile dictionary element.

The element is atom 315 of the 8 x 8 K-SVD dictionary (400 atoms) learned from tactile sensing
data for the ISCAS 2025 compressive-sensing demo (iscas_demo/traningData/dictionary1.mat), the same
kind of learned elements shown in the page background. Colors: viridis; values below 22% of the
atom's peak are black. Each atom pixel becomes a square block, so the icon stays sharp in a tab.
Requires Pillow.
"""
import os
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ATOM = '''
000000 000000 000000 000000 60ca60 73d056 50c46a 000000
000000 000000 25838e 95d840 fde725 ece51b 90d743 21a585
000000 000000 52c569 b5de2b 77d153 cae11f c5e021 84d44b
000000 25ab82 9bd93c c8e020 aadc32 dde318 b2dd2d 3aba76
000000 20928c 3bbb75 d5e21a dfe318 bddf26 25ab82 000000
000000 21918c 4ac16d c2df23 8bd646 29af7f 000000 000000
000000 000000 1fa187 60ca60 21a685 000000 000000 000000
000000 000000 000000 000000 000000 000000 000000 000000
'''


def icon(size):
    rows = [r.split() for r in ATOM.strip().splitlines()]
    small = Image.new('RGB', (8, 8))
    small.putdata([tuple(int(h[i:i + 2], 16) for i in (0, 2, 4)) for r in rows for h in r])
    im = small.resize((size, size), Image.NEAREST).convert('RGBA')
    mask = Image.new('L', (size * 4, size * 4), 0)  # rounded corners, drawn large then reduced
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, size * 4 - 1, size * 4 - 1), radius=int(size * 4 * 0.19), fill=255)
    im.putalpha(mask.resize((size, size), Image.LANCZOS))
    return im


if __name__ == '__main__':
    out = os.path.join(ROOT, 'favicon.ico')
    sizes = [16, 32, 48]
    icons = [icon(s) for s in sizes]
    icons[-1].save(out, format='ICO', sizes=[(s, s) for s in sizes], append_images=icons[:-1])
    print(out, os.path.getsize(out), 'bytes')
