#!/bin/bash
# Render completo: usa voz/ ya generada. Se puede reanudar: solo hace los fotogramas que falten.
set -e; cd "$(dirname "$0")"; export NODE_PATH=${NODE_PATH:-$(npm root -g)}
[ -d node_modules ] || npm install
python3 linea.py && node render.js
ffmpeg -v error -y -framerate 30 -i frames/f%04d.jpg -i mezcla.wav -af loudnorm=I=-14:TP=-1.5,aresample=44100 -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart final.mp4
