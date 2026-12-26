#!/bin/bash
# checks finished videos: bash check.sh out.jpg How_x.mp4 ...   (size, length, loudness, black frames, one row of frames each)
o=$1; shift; d=$(mktemp -d); i=0
for f in "$@"; do i=$((i+1)); echo "$(basename $f) $(ffprobe -v error -select_streams v -show_entries stream=width,height:format=duration -of csv=p=0 $f | tr '\n' ' ')" $(ffmpeg -hide_banner -i $f -vf "scale=320:-2,blackdetect=d=0.05" -af volumedetect -f null - 2>&1 | grep -oE "(mean|max)_volume: [-0-9.]+|black_start:[0-9.]+")
ffmpeg -v error -y -i $f -vf "fps=1/2.9:start_time=0:round=up,scale=300:-2,tile=8x1" -frames:v 1 $d/$(printf %02d $i).png; done
ffmpeg -v error -y -framerate 1 -i $d/%02d.png -vf "tile=1x$i:padding=3" -frames:v 1 -q:v 3 $o; rm -r $d
