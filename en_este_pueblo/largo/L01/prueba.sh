#!/bin/bash
# prueba.sh t1,t2,...  -> hoja de contactos en $OUT
cd "$(dirname "$0")"; mkdir -p frames; rm -f frames/t*.jpg; NODE_PATH=$(npm root -g) node ../render.js L01 $1 && ffmpeg -v error -y -pattern_type glob -i 'frames/t*.jpg' -vf "scale=640:-1,tile=3x4" -frames:v 1 ${OUT:-/tmp/hoja.jpg}
