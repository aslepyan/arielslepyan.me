# Where each image and loop in `images/web/` comes from

All are cut from real recordings or from figures in the published papers and project
pages. Nothing is synthesized. Paths: `M` = OneDrive (MIT), `J` = OneDrive (Johns Hopkins),
`OT` = the OpenTac site repository (`~/GitHub/opentac/docs/assets`, public at opentac.github.io),
`TA` = the TactileArena site repository (`~/GitHub/tactilearena.github.io/docs/assets`,
public at tactilearena.github.io). Times are seconds into the source.

## Research highlights (480×320, shown at about 230×154)

| File | Source | What it shows |
|---|---|---|
| `hl_opentac.mp4` | Re-rendered from the raw take `M/Arduino/stm_test/tactile_imu_fast_cfg/recordings/20260911_192055_demo` (phone video + `tactile1.npz`, 9×9 skin at ~369 Hz) with `opentac_sidebyside.py --start 44.2 --end 49.6 --rotate 90 --lw 16`, so the shear arrows stay visible when small. Camera crop 960×1920, map 1920×1920. Real time. | A thumb presses the skin twice. Color is the measured pressure per taxel; arrows are the shear estimated per bump. The map goes dark between presses because the thumb lifts (the raw signal drops to baseline at 46.75–47.25 s). Same take as the public `OT/loops/real_sensor.mp4`. |
| `hl_arena.mp4` | `TA/loops/hero.mp4`, 4.0–9.0 s, a 1076×538 window that follows the rat (x = 844 − 169 t), padded to 3:2 with the video's background color. | Public project-page footage: measured paw contacts drawn at each paw and fading over time. |
| `hl_xampling.mp4` | `OT/loops/xampling.mp4` (public), whole 7.2 s loop. Each trial's video (560×280 crop) is kept beside its own map: raster trial and map on top (67 scans/s), adaptive-sampling trial and map below (M = 32, 996 updates/s). Source is 128× slow motion. | Two drops of a ball on an OpenTac skin. The raster map stays empty; the adaptive map shows the sampled taxels and the impact. |

## Selected work (400×300) and other rows (240×180)

| File | Source |
|---|---|
| `opentac.jpg` | `OT/photos/skins.jpg`, crop (300, 60, 1420, 900). |
| `spts.jpg` | Front and back photos of the 10×10 Single-Pixel Tactile Skin from the paper figure deck (`J/compressive_tactile_sensor/recon/Figures/SPTS figures.pptx`, media `image44.jpeg` and `image43.jpeg`). Static on purpose: the published supplementary movies pair the physical footage with reconstructions from other recordings, so they are not used as "contact + reconstruction". |
| `dtmf.mp4` | Drawn by `tools/media/render_dtmf.py` from the paper's robot-press data (`J/DTMF Sensor/Fall 2023/DTMF_all_files/saved_data_ROBOT/tennis_ball_aDTMF.mat`, trial 1): the 32 recorded tone magnitudes at their carrier frequencies (rows blue, columns red), a photo of the 16×16 sensor (paper Fig. 3), and the row × column projection of the magnitudes. About 0.2× real time. |
| `relacs.mp4` | Rebuilt from the UR5e hardware logs behind ReLACS Fig. 7 (line press, learned sampler, M = 120 of 1,024): sampled taxels (blue, with measured values) and the on-device reconstruction, about 20× slow. |
| `dcc_2025.jpg` | DCC 2025 poster (`J/DCC_poster_v3.pdf`), Results C: binary sampling mask and reconstruction of an "X" (same data as ACTS Fig. 3B). |
| `tactile_arena.mp4` | `TA/loops/sampling.mp4`, center 512×384 crop, nearest-neighbor scaling so taxels stay square. The adaptive sampling pattern: sparse probes everywhere, dense measurements around the paws. |
| `corl_demo.mp4` | `M/GitHub/OpenTactileCAD/opentac_video/library/corl/source_side_by_side/side_by_side_UMI.mp4`, 33.5–40.5 s; the two finger maps (x 0–224 and 2144–2368) are kept beside a 992 px camera crop. Public as `OT/loops/umi_ball.mp4`. |
| `opentactilecad.mp4` | Flip-book of `M/GitHub/OpenTactileCAD/figure_opentac_cad`: each robot part with its sensorized surface in orange (`A_inputs_stl/*_v1.png`), then the KiCad render of the board that was fabricated for it (`A_outputs_pcb/*_iso.png`): UMI finger → 174 taxels, LEAP fingertip → 80, Unitree B2 foot → 434, Robotiq pad → 153. These are panel A of the OpenTac paper's CAD figure. |
| `opentac_workshop.jpg` | `OT/loops/bump_principle.jpg` (render of the sensor layers), cropped. |
| `thermotactile.jpg` | `images/thermotactile_setup.jpg`: the setup photo (Fig. 4a) from the Phil. Trans. R. Soc. B author manuscript (`RSTB_Author_tex.pdf`, Royal Society, CC BY 4.0), cropped to the finger, arm and hot plate. |
| `fingertip.jpg` | `J/Biomemitic_Fingertip_Paper/intro1_2.png` (paper Figure 1), crop (169, 20, 866, 570). |
| `plantar_mocap.jpg` | `images/plantar_mocap.jpg` (already on the site), cropped below the walking participant's head; labels kept. |
| `lc3axis.mp4`, `pcb_watch.mp4` | The site's former GIFs, re-encoded (the watch GIF was 13 MB, now 181 kB). |
| Other stills | `tools/media/prepare_images.py` (originals in `images/`). |

## News

| File | Source |
|---|---|
| `news_opentac.jpg` | `OT/figures/fabricated.jpg` (the fabricated sensors), top 800 px. |
| `news_tactile_arena.jpg` | `TA/figures/card_footprints.jpg`, first three paws (2D pressure and 3D reconstruction). |
| `news_iros_2026.jpg` | Frame 20 of `images/lc3axis_handguiding.gif`. |
| `news_corl_accept.jpg` | Frame 10 of `images/corl2026_umi.gif`. |

## Approved for use (December 13, 2026)

| File | Source |
|---|---|
| `acts_dart.mp4`, `acts_dart.jpg` | ACTS Supplementary Video 7 (`V7_Video_Punching_Slashing_Shooting_Mannequin_Looped.mov`), the NERF-dart shot, 44.334–46.836 s, by `tools/media/make_acts_dart.py`: the high-speed video cropped around the dart beside the adaptive-sampling map and the reconstruction, both cropped to the top-left 20 × 20 taxels where the dart lands. Source timing unchanged; poster at the strongest contact (45.38 s). |
| `plantar_insoles.mp4` | `J/00_IEEE_Sensors_Gait_Sensing/04_Gait_Sensing/071724_walk_visual.mp4`, 60–68 s, only the left and right insole maps (the joint-angle panels are left out). |
| `favicon.ico` (site root) | `tools/media/make_favicon.py`: atom 315 of the 400-atom 8×8 K-SVD dictionary learned from tactile data for the ISCAS 2025 demo (`J/iscas_demo/traningData/dictionary1.mat`), viridis colors, drawn pixel-exact at 16, 32 and 48 px. |

A foam-brain highlight from ACTS Supplementary Video 8 is ready outside the repository as an
alternative to `hl_xampling.mp4`; it is not on the page.

## Playback-speed labels

Videos shown slower than real time carry a small "N× slower" label, drawn by the page over the video (`speed` and `speedCorner` in `src/content.mjs`); the video files are unchanged. Factors were checked at the source:

| Video | Label | How it was verified |
|---|---|---|
| `tactile_arena.mp4` | 66× slower | `TA/site_tools/make_sampling.py` writes one board frame per video frame at 15 fps (default start 34.95 s, board 2, 300 frames; the site's frames match a re-render exactly). Those 300 board frames span 0.304 s in `rat4_0224.npz` (mean period 1.012 ms, 988 Hz): 988 / 15 = 65.9. |
| `hl_arena.mp4` | 4× slower | `TA/site_tools/make_hero.py` default `slow = 0.25`; `hero.mp4` has 336 frames = (36.35 − 33.55 s) / 0.25 × 30 fps. |
| `hl_xampling.mp4` | 128× slower | The OpenTac Xampling page states 128× slow motion; the loop agrees: the adaptive map updates every 3.85 video frames at 30 fps (996 updates/s × 128 predicts 3.86), and each camera image is held 4 frames (960 frames/s camera). |
| `acts_dart.mp4` | 400× slower | ACTS methods: the slow-motion camera (Sony RX100 V) recorded at 960 frames/s; in Video 7 each camera frame is held 25 video frames at 59.94 fps (25 / 59.94 × 960 = 400.3), matching the video's own "400X slow motion" title. The tactile panels update together every 39 video frames (1.6 ms). |
| `dtmf.mp4` | 4.7× slower | `render_dtmf.py` shows frames 362–785 of trial 1 (all_times = 2.5 ms per frame, 1.06 s) over 5.0 s. |

Not labelled: `relacs.mp4` (its log has no timestamps; the per-frame timings suggest roughly 17–31× slower, so no exact factor), and the loops shown in real time or of unknown speed (`hl_opentac.mp4` real time; `corl_demo.mp4`, `lc3axis.mp4`, `plantar_insoles.mp4`, `pcb_watch.mp4`).
