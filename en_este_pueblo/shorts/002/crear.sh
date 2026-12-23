#!/bin/bash
set -e; cd "$(dirname "$0")"; mkdir -p frames; rm -f frames/*.jpg; python3 linea.py
FPS=30 NODE_PATH=$(npm root -g) node ../../largo/render.js shorts/002
ls frames | head -1; ls frames | wc -l
ffmpeg -v error -y -framerate 30 -i frames/f%05d.jpg -i mezcla.wav -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -af loudnorm=I=-14:TP=-1.5 -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart ../../publicar/002_no_apagues_la_luz.mp4
