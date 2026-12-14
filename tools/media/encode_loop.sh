#!/bin/bash
# Encode a short silent web loop (H.264, yuv420p, faststart) and its poster frame.
#
#   tools/media/encode_loop.sh SOURCE OUT_BASENAME START DURATION [FILTER] [CRF] [POSTER_AT]
#
#   SOURCE        input video (or GIF)
#   OUT_BASENAME  e.g. images/web/acts  -> images/web/acts.mp4 and images/web/acts.jpg
#   START         start time in seconds
#   DURATION      length in seconds
#   FILTER        ffmpeg -vf chain (crop, scale, setpts for speed); default: scale to 400 px wide
#   CRF           quality, lower is better (default 27)
#   POSTER_AT     seconds into the clip for the poster frame (default 0)
#
# Requires ffmpeg. Videos are muted (-an) and sized for the page (about 2x the displayed width).
set -euo pipefail
src=$1; out=$2; start=$3; dur=$4
vf=${5:-"scale=400:-2"}
crf=${6:-27}
poster_at=${7:-0}
ffmpeg -v error -y -ss "$start" -t "$dur" -i "$src" -an \
  -vf "$vf,format=yuv420p" -c:v libx264 -profile:v high -preset slow -crf "$crf" \
  -movflags +faststart "$out.mp4"
ffmpeg -v error -y -ss "$poster_at" -i "$out.mp4" -frames:v 1 -q:v 3 "$out.jpg"
printf '%s.mp4  %s kB   %s.jpg  %s kB\n' "$out" "$(( $(stat -f%z "$out.mp4") / 1024 ))" "$out" "$(( $(stat -f%z "$out.jpg") / 1024 ))"
