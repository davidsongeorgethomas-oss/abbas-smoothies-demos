#!/usr/bin/env bash
# Product and place stills pulled from the reels into public/media/img.
#
#   scripts/media/make-stills.sh sites/cinematic
#
# The poster images (tornado, carrot-cake, dragon-vanilla, crepe-mix) were cropped from images the
# owner posted on Instagram, pasted into the chat, so there is no script for them. See docs/MEDIA.md.
set -euo pipefail
. "$(dirname "$0")/config.sh"
OUT="${1:?site folder}/public/media/img"
mkdir -p "$OUT"

still() { ffmpeg -loglevel error -y -ss "$2" -i "$1" -frames:v 1 -vf "$3$4" -c:v libwebp -quality 80 "$OUT/$5.webp"; }

still "$R4" 11.9 "" "$G" mix-final
still "$R4" 4.1  "$DELOGO," "$G" mix-table
still "$R2" 9.5  "crop=720:900:0:380," "$G" lineup
still "$R3" 12.0 "" "$G" bistachio-wall
still "$R3" 10.4 "" "$G" bistachio-outdoor
still "$R1" 2.2  "" "$G" croffle-nutella
still "$R1" 3.4  "" "$G" croffle-pistachio
still "$R1" 6.9  "" "$G" croffle-pair
still "$R5" 8.8  "" "$G5" store-counter
still "$R5" 2.6  "" "$G5" croffle-iron

# "Mango chunks" still (B&W and classic menus): frame 26 of the mix sequence, cropped to 4:5
SEQ="$(dirname "$OUT")/seq/mix/d/026.webp"
[ -f "$SEQ" ] && ffmpeg -loglevel error -y -i "$SEQ" -vf "crop=720:900:0:250" -c:v libwebp -quality 80 "$OUT/mango-chunks.webp"
ls "$OUT"
