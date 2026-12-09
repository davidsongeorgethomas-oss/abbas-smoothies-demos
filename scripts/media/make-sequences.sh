#!/usr/bin/env bash
# Scroll-scrubbed WebP frame sequences used by ScrollSequence.tsx.
# Output layout: public/media/seq/<name>/d/001.webp (720 px wide, desktop)
#                public/media/seq/<name>/m/001.webp (432 px wide, phones; every 2nd frame is shown)
#
#   scripts/media/make-sequences.sh sites/cinematic
#
# mix     = the Abbas Mix being layered (139 frames). It was the cinematic hero until 2026-12-08,
#           when JarFillStage replaced it; the frames are kept for reference and the B&W "mango chunks" still.
# croffle = chocolate/bistachio drizzle (86 frames). It is the scroll section in all three sites.
set -euo pipefail
. "$(dirname "$0")/config.sh"
OUT="${1:?site folder, e.g. sites/cinematic}/public/media/seq"
mkdir -p "$OUT/mix/d" "$OUT/mix/m" "$OUT/croffle/d" "$OUT/croffle/m"

ffmpeg -loglevel error -y -ss 6.2 -t 5.8 -i "$R4" -vf "$DELOGO,$G,fps=24,scale=720:-2" -c:v libwebp -quality 72 "$OUT/mix/d/%03d.webp"
ffmpeg -loglevel error -y -ss 6.2 -t 5.8 -i "$R4" -vf "$DELOGO,$G,fps=24,scale=432:-2" -c:v libwebp -quality 66 "$OUT/mix/m/%03d.webp"
ffmpeg -loglevel error -y -ss 0 -t 3.6 -i "$R1" -vf "$G,fps=24,scale=720:-2" -c:v libwebp -quality 72 "$OUT/croffle/d/%03d.webp"
ffmpeg -loglevel error -y -ss 0 -t 3.6 -i "$R1" -vf "$G,fps=24,scale=432:-2" -c:v libwebp -quality 66 "$OUT/croffle/m/%03d.webp"

echo "mix: $(ls "$OUT/mix/d" | wc -l) frames, croffle: $(ls "$OUT/croffle/d" | wc -l) frames"
echo "If the frame count changes, update FRAMES / chapter frames in src/lib/data.ts (MIX_CHAPTERS, CROFFLE_CHAPTERS)."
