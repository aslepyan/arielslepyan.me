#!/usr/bin/env python3
"""Derive the web-sized images in images/web/ from the originals in images/.

Only needed when adding or changing a picture (requires Pillow: pip install pillow).
Originals stay untouched in images/ so old links keep working.

Thumbnails share one shape so the rows line up:
  selected work  400 x 300 (shown at 200 x 150)
  other papers   240 x 180 (shown at 120 x 90)
  news           fit inside 360 x 270
Each recipe: output name -> (source, size, mode, crop box in source pixels or None)
  mode 'cover'   fill the box, cropping the overflow (centered)
  mode 'contain' fit inside the box on a white background
  mode 'fit'     resize to fit inside the box, keeping the aspect ratio (no padding)
"""
import os
import sys
from PIL import Image, ImageChops

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
IMG = os.path.join(ROOT, 'images')
OUT = os.path.join(IMG, 'web')

SEL = (400, 300)
SMALL = (240, 180)
NEWS = (360, 270)

RECIPES = {
    # Selected work (paper figures that stay figures)
    'review.jpg': ('review_paper.PNG', SEL, 'contain', None),  # the whole paper figure
    'hybrid_hand.jpg': ('hybrid_hand.PNG', SEL, 'cover', None),

    # Other publications and demos
    'plantar_mocap.jpg': ('plantar_mocap.jpg', SMALL, 'contain', (0, 77, 388, 247)),  # below the participant's head
    'snn_compression.jpg': ('snn_compression.png', SMALL, 'contain', None),
    'first_contact.jpg': ('at_first_contact.PNG', SMALL, 'contain', None),
    'invariance.jpg': ('neuromorphic_invariance.PNG', SMALL, 'contain', None),
    'sensopatch.jpg': ('sensopatch.PNG', SMALL, 'contain', None),
    'wavelet.jpg': ('wavelet.webp', SMALL, 'contain', None),
    'wavelet_emg.jpg': ('wavelet_emg.PNG', SMALL, 'contain', (612, 0, 865, 371)),  # panel C
    'hfstim.jpg': ('HFStim.PNG', SMALL, 'cover', None),
    'brainsci.jpg': ('brainsci.webp', SMALL, 'contain', None),
    'nf_feedback.jpg': ('NFFeedback.gif', SMALL, 'contain', (0, 0, 212, 158)),
    'multilayer_sensor.jpg': ('multilayer_sensor.gif', SMALL, 'contain', None),
    'haptic_touch.jpg': ('haptictouch2_3.png', SMALL, 'contain', None),
    'texture_discrimination.jpg': ('TextureDiscrimination.png', SMALL, 'contain', (12, 12, 216, 273)),  # panel A
    'rfid.jpg': ('RFID.png', SMALL, 'contain', None),
    'rodent_arena.jpg': ('rodent_arena.jpg', SMALL, 'contain', None),
    'iscas_demo.jpg': ('iscas_demo2.jpg', SMALL, 'cover', None),
    'pas.jpg': ('PAS.PNG', SMALL, 'contain', None),
    'kinematics.jpg': ('predictingKinematics.PNG', SMALL, 'contain', None),
    'thermotactile.jpg': ('thermotactile_setup.jpg', SMALL, 'cover', (0, 240, 800, 840)),  # finger, arm and hot plate

    # News
    'news_ner_2025.jpg': ('NER_live_demo_2025.jpg', NEWS, 'fit', None),
    'news_iscas_2025.jpg': ('iscas_live_demo_2025.jpeg', NEWS, 'fit', None),
    'news_pointe_sense.jpg': ('pointe_sense_2025.jpg', NEWS, 'fit', None),
    'news_rekinesis.jpg': ('ReKinesis.png', NEWS, 'fit', None),
    'news_teaching_award.jpg': ('teaching_award_2024.jpeg', NEWS, 'fit', None),
    'news_arcs.jpg': ('ARCS_2024.jpg', NEWS, 'fit', None),
    'news_prosthesis_instrumentation.jpg': ('prosthesis_instrumentation_2023.PNG', NEWS, 'fit', None),
    'news_curveassure.jpg': ('CurveAssure_PVF.png', NEWS, 'fit', None),
    'news_space.jpg': ('nebula.jpg', NEWS, 'fit', None),

    # Teaching
    'pcb_class_2023.jpg': ('pcb_class_2023.jpg', (680, 680), 'fit', None),  # full width on phones
    'prosthesis_instrumentation_class.jpg': ('prosthesis_instrumentation_class.jpg', (680, 680), 'fit', None),  # full width on phones
}


def flatten(im):
    """RGB on white, first frame of animations."""
    im.seek(0)
    im = im.convert('RGBA')
    bg = Image.new('RGBA', im.size, (255, 255, 255, 255))
    return Image.alpha_composite(bg, im).convert('RGB')


def render(src, size, mode, crop):
    im = flatten(Image.open(src))
    if crop:
        im = im.crop(crop)
    W, H = size
    if mode == 'fit':
        im.thumbnail(size, Image.LANCZOS)
        return im
    if mode == 'cover':
        s = max(W / im.width, H / im.height)
        im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
        x, y = (im.width - W) // 2, (im.height - H) // 2
        return im.crop((x, y, x + W, y + H))
    if mode == 'contain':
        s = min(W / im.width, H / im.height)
        im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
        canvas = Image.new('RGB', size, (255, 255, 255))
        canvas.paste(im, ((W - im.width) // 2, (H - im.height) // 2))
        return canvas
    raise ValueError(mode)


def main(names):
    os.makedirs(OUT, exist_ok=True)
    for name, (src, size, mode, crop) in RECIPES.items():
        if names and name not in names:
            continue
        out = render(os.path.join(IMG, src), size, mode, crop)
        path = os.path.join(OUT, name)
        out.save(path, quality=84, optimize=True, progressive=True)
        print(f'{name:40s} {out.size[0]}x{out.size[1]}  {os.path.getsize(path) / 1e3:6.1f} kB  <- {src}')


if __name__ == '__main__':
    main(set(sys.argv[1:]))
