#!/usr/bin/env bash
# The four photos in the "Zis is za shop." section (added 2026-12-08), taken from the owner's own
# clips that are already in the site, cropped to 4:5 and lightly sharpened.
#
#   scripts/media/extract-real-stills.sh            # writes into all three sites
#
# real-counter  the counter with a customer     store.mp4      at 1.4 s
# real-crew     crew member with an Abbas Mix   crew.mp4       at 2.3 s
# real-bite     customer biting a croffle       film-bite.mp4  at 1.6 s
# real-jar-art  jar being hand-drawn            bistachio.mp4  at 5.0 s
# The clips are 720x1280; the y offset picks the 900 px tall crop.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
VID="$ROOT/sites/cinematic/public/media/video"
TMP="$(mktemp -d)"

grab() { ffmpeg -v error -y -ss "$2" -i "$VID/$1.mp4" -frames:v 1 -q:v 2 "$TMP/$3.png"; }
crop() { ffmpeg -v error -y -i "$TMP/$1.png" -vf "crop=720:900:0:$2,unsharp=3:3:0.4" -c:v libwebp -quality 82 "$TMP/real-$3.webp"; }

grab store 1.4 store;        crop store 260 counter
grab crew 2.3 crew;          crop crew 120 crew
grab film-bite 1.6 bite;     crop bite 40 bite
grab bistachio 5.0 jarart;   crop jarart 160 jar-art

for s in cinematic bw-retro classic-3d; do cp "$TMP"/real-*.webp "$ROOT/sites/$s/public/media/img/"; done
ls -la "$TMP"/real-*.webp
rm -rf "$TMP"
