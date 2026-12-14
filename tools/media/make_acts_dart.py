#!/usr/bin/env python3
"""ACTS thumbnail loop: the NERF-dart impact from ACTS Supplementary Video 7 (mannequin), 400x slow motion.

  python3 tools/media/make_acts_dart.py V7_Video_Punching_Slashing_Shooting_Mannequin_Looped.mov images/web/acts_dart

Three synchronized views from the same source frames, so timing is unchanged:
  left   high-speed video (Sony RX100 V at 960 frames/s; each camera frame is held 25 video frames
         at 59.94 fps in the supplementary video, i.e. 400x slower), cropped around the dart;
  right  the adaptive ("binary") sampling map (top) and the reconstruction (bottom), both cropped to the
         same top-left 20 x 20 taxels of the 32 x 32 array, where the dart lands; nearest-neighbour scaling.
Loop 44.334-46.836 s (camera-frame boundaries): 0.70 s approach, 1.30 s of contact (two tactile frames,
3.3 ms of real time), 0.50 s rebound. Poster: 45.38 s, during the strongest contact frame. Needs ffmpeg.
"""
import subprocess, sys
src, out = sys.argv[1], sys.argv[2]
T0, DUR, POSTER = 44.334, 2.502, 45.38
TAX = 377 / 32                                       # source pixels per taxel in both maps
n = round(20 * TAX)
CROPS = [(270, 324, 418, 462), (n, n, 1027, 448), (n, n, 1432, 446)]       # w, h, x, y in the 1920x1080 source
LAYOUT = [(248, 300, 0, 0), (148, 148, 252, 0), (148, 148, 252, 152)]      # in the 400x300 output


def graph(dur):
    fc = [f'color=c=black:s=400x300:d={dur}:r=30[bg0]', '[0:v:0]split=3[s0][s1][s2]']; last = 'bg0'
    for i, ((cw, ch, cx, cy), (ow, oh, ox, oy)) in enumerate(zip(CROPS, LAYOUT)):
        flt = 'lanczos' if i == 0 else 'neighbor'
        fc.append(f'[s{i}]setpts=PTS-STARTPTS,crop={cw}:{ch}:{cx}:{cy},scale={ow}:{oh}:flags={flt},setsar=1,fps=30[p{i}]')
        fc.append(f'[{last}][p{i}]overlay={ox}:{oy}:shortest=1[bg{i + 1}]'); last = f'bg{i + 1}'
    return ';'.join(fc + [f'[{last}]format=yuv420p[out]'])


subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(T0), '-t', str(DUR), '-i', src, '-an', '-filter_complex', graph(DUR), '-map', '[out]',
                '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slow', '-crf', '22', '-movflags', '+faststart', out + '.mp4'], check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(POSTER), '-i', src, '-filter_complex', graph(1), '-map', '[out]',
                '-frames:v', '1', '-q:v', '2', out + '.jpg'], check=True)
print(out + '.mp4', out + '.jpg')
