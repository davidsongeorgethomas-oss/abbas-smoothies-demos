#!/usr/bin/env bash
# Shared settings for the media scripts. Source it: `. scripts/media/config.sh`
#
# Source files are NOT in git (they are the owner's raw files and Instagram downloads).
# They lived in ~/Downloads on the original machine. Point SRC at wherever they are now.

SRC="${SRC:-$HOME/Downloads}"

# Abbas' Instagram reels (downloaded 2026-12-06)
R1="$SRC/Insta_Saver_@abbassmoothies_reel_DdjjeboRT4P_video_1.mp4"   # croffle drizzle (croffle sequence, croffle-table loop)
R2="$SRC/SaveClip.App_AQOnb7LrlujyCORVaour4YtGWJlKnVyNhKfUHObersYtUohmjbqXL6nVkDyFqQy9-qIl50Hg5jxb6GOha7XnCjgfXVJlFrYLITUR8Fg.mp4"  # "favourite colour" pour / lineup
R3="$SRC/Insta_Saver_@abbassmoothies_reel_DY7xWmxxvFd_video_1.mp4"   # hand-drawn bistachio jar
R4="$SRC/Insta_Saver_@abbassmoothies_reel_DaOG_i9xgrb_video_1.mp4"   # Abbas Mix build (burned-in captions -> delogo)
R5="$SRC/Insta_Saver_@abbassmoothies_reel_DZc7JrxRr0r_video_1.mp4"   # brand film: iron, pour, bite, store

# Owner's studio cut-outs (transparent PNGs, received 2026-12-08)
CUTOUTS="${CUTOUTS:-$SRC/Extra pictures to support}"

# Colour grade used on every clip and still (slightly warmer, a touch more contrast)
G="eq=contrast=1.07:saturation=1.12:gamma=0.97,colorbalance=rs=0.03:gs=0.0:bs=-0.035"
# Softer grade used for the brand-film clips (R5)
G5="eq=contrast=1.05:saturation=1.08:gamma=0.98,colorbalance=rs=0.02:bs=-0.025"

# Covers the burned-in caption band in R4 (leaves a faint smear; ask the owner for raw footage)
DELOGO="delogo=x=90:y=926:w=540:h=62"

# H.264 settings for muted background loops
V="-c:v libx264 -preset slow -crf 27 -pix_fmt yuv420p -movflags +faststart -an"
