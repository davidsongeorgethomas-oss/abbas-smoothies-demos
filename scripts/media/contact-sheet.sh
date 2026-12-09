#!/usr/bin/env bash
# Review helper: a one-image contact sheet of a video, to pick timestamps for stills and loops.
#
#   scripts/media/contact-sheet.sh <video.mp4> [out.jpg] [tiles=16]
set -euo pipefail
IN="${1:?video}"; OUT="${2:-${IN%.*}-sheet.jpg}"; N="${3:-16}"
dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$IN")
fps=$(python -c "print($N/$dur)")
cols=8; rows=$(( (N + cols - 1) / cols ))
ffmpeg -loglevel error -y -i "$IN" -vf "fps=$fps,scale=270:-2,tile=${cols}x${rows}" -frames:v 1 "$OUT"
echo "$OUT  (duration ${dur}s, one tile every $(python -c "print(round($dur/$N,2))")s)"
