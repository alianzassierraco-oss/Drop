#!/bin/bash
# Une fotogramas y audio en final.mp4 (menos de 95 MB)
set -e; cd "$(dirname "$0")"
ffmpeg -v error -y -framerate 24 -i frames/f%05d.jpg -i mezcla.wav -af loudnorm=I=-14:TP=-1.5,aresample=44100 -c:v libx264 -crf 19 -maxrate 2600k -bufsize 5200k -preset veryfast -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart final.mp4
ls -la final.mp4
