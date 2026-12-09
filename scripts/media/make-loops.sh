#!/usr/bin/env bash
# Muted MP4 loops plus a WebP poster for each (LoopVideo.tsx loads them only near the viewport).
#
#   scripts/media/make-loops.sh sites/cinematic
#
# colour        "What's your favourite colour?" pour       (R2, cropped to 4:5)
# bistachio     hand-drawn jar                             (R3)
# crew          crew member with the jar tower             (R4)
# croffle-table croffles on the patio table                (R1)
# film-iron / film-pour / film-bite / store   brand film   (R5)
set -euo pipefail
. "$(dirname "$0")/config.sh"
OUT="${1:?site folder}/public/media/video"
mkdir -p "$OUT"

ffmpeg -loglevel error -y -i "$R2" -vf "crop=720:900:0:380,$G" $V "$OUT/colour.mp4"
ffmpeg -loglevel error -y -t 12.4 -i "$R3" -vf "$G" $V "$OUT/bistachio.mp4"
ffmpeg -loglevel error -y -t 3.4 -i "$R4" -vf "$G" $V "$OUT/crew.mp4"
ffmpeg -loglevel error -y -ss 3.6 -t 3.6 -i "$R1" -vf "$G" $V "$OUT/croffle-table.mp4"
ffmpeg -loglevel error -y -ss 1.0 -t 3.0 -i "$R5" -vf "$G5" $V "$OUT/film-iron.mp4"
ffmpeg -loglevel error -y -ss 5.0 -t 3.0 -i "$R5" -vf "$G5" $V "$OUT/film-pour.mp4"
ffmpeg -loglevel error -y -ss 10.0 -t 3.2 -i "$R5" -vf "$G5" $V "$OUT/film-bite.mp4"
ffmpeg -loglevel error -y -ss 8.0 -t 2.0 -i "$R5" -vf "$G5" $V "$OUT/store.mp4"

for v in colour bistachio crew croffle-table film-iron film-pour film-bite store; do
  ffmpeg -loglevel error -y -i "$OUT/$v.mp4" -frames:v 1 -vf scale=540:-2 -c:v libwebp -quality 70 "$OUT/$v.webp"
done
ls -la "$OUT"
