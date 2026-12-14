#!/usr/bin/env python3
"""Thumbnail loop for the analog DTMF paper, drawn from its own robot-press data.

Top: the 32 carrier-tone magnitudes at their frequencies (16 row tones blue, 16 column
tones red), straight from the recorded Goertzel outputs. Bottom: a photo of the 16x16
sensor and the row x column projection sqrt(row_i * col_j) of the baseline-subtracted
magnitudes (a location map, not the paper's reconstruction). Plays at about 0.25x.

  python3 render_dtmf.py DATA.mat PHOTO.jpg OUT_BASENAME [trial]
DATA.mat: saved_data_ROBOT/tennis_ball_aDTMF.mat (all_trials: trials x 32 x frames, ~400 frames/s).
Frequencies (kHz) are from aDTMF_Sensor_16x16_Robot.ino. Needs numpy, scipy, matplotlib, Pillow, ffmpeg.
"""
import os, subprocess, sys, tempfile
import numpy as np, scipy.io as sio
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
from PIL import Image

data, photo, out = sys.argv[1:4]
trial = int(sys.argv[4]) if len(sys.argv) > 4 else 1
F = np.array([76.2, 66.8, 63.1, 58.1, 52.5, 46.6, 41.3, 38.2, 33.6, 28.4, 23.9, 20.7, 15.8, 11.3, 8.99, 2.96,
              83.9, 80.7, 89.3, 94.3, 102.0, 104.0, 110.0, 120.0, 124.0, 128.0, 137.5, 141.0, 147.5, 151.5, 161.0, 170.0])
X = sio.loadmat(data)['all_trials'][trial].astype(float)           # 32 x frames
base = np.median(X[:, :150], axis=1, keepdims=True); Y = np.clip(X - base, 0, None)
tot = Y.sum(0); on = np.where(tot > 0.1 * tot.max())[0]
a, b = max(on[0] - 60, 0), min(on[-1] + 60, X.shape[1] - 1)
idx = np.linspace(a, b, 150).astype(int)                           # 150 frames = 5 s at 30 fps
vmax = np.percentile(X[:, a:b].max(1), 95)
mmax = np.sqrt(np.outer(Y[:16].max(1), Y[16:].max(1))).max()
W, H, DPI = 400, 300, 100
ph = Image.open(photo).convert('RGB'); s = min(ph.size); ph = ph.crop(((ph.width - s) // 2, (ph.height - s) // 2, (ph.width + s) // 2, (ph.height + s) // 2))
ph = np.asarray(ph.resize((340, 340), Image.LANCZOS))
with tempfile.TemporaryDirectory() as d:
    for n, k in enumerate(idx):
        fig = plt.figure(figsize=(W / DPI, H / DPI), dpi=DPI); fig.patch.set_facecolor('white')
        ax1 = fig.add_axes([0.04, 0.60, 0.92, 0.37])
        v = X[:, k]
        ax1.vlines(F[:16], 0, v[:16], color='#1f4e9c', lw=2.2); ax1.vlines(F[16:], 0, v[16:], color='#c0392b', lw=2.2)
        ax1.set_ylim(0, vmax * 1.05); ax1.set_xlim(0, 175); ax1.axis('off'); ax1.axhline(0, color='#333', lw=0.8)
        ax2 = fig.add_axes([0.05, 0.03, 0.42, 0.54]); ax2.imshow(ph); ax2.axis('off')
        ax3 = fig.add_axes([0.53, 0.03, 0.42, 0.54])
        ax3.imshow(np.sqrt(np.outer(Y[:16, k], Y[16:, k])), cmap='inferno', vmin=0, vmax=mmax, interpolation='nearest')
        ax3.set_xticks([]); ax3.set_yticks([])
        fig.savefig(f'{d}/f{n:03d}.png', dpi=DPI); plt.close(fig)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '30', '-i', f'{d}/f%03d.png', '-vf', 'format=yuv420p',
                    '-c:v', 'libx264', '-preset', 'slow', '-crf', '23', '-movflags', '+faststart', out + '.mp4'], check=True)
    peak = int(np.argmax([Y[:, k].sum() for k in idx]))
    Image.open(f'{d}/f{peak:03d}.png').convert('RGB').save(out + '.jpg', quality=88)
print('frames', a, b, '->', out + '.mp4')
