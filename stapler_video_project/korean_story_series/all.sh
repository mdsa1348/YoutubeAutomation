#!/bin/bash
# renders every episode, then checks sound level, black frames and size
cd "$(dirname "$0")"
for e in "$@"; do python render.py $e full && ffmpeg -hide_banner -i $e/Korean_story_$e.mp4 -af volumedetect -vf scale=270:-2,blackdetect -f null - 2>&1 | grep -E "Duration|Video: h264|mean_|max_vol|black_start"; done
