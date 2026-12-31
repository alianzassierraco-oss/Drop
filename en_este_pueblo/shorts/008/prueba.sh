#!/bin/bash
cd "$(dirname "$0")"; mkdir -p frames; rm -f frames/t*.jpg; FPS=30 NODE_PATH=$(npm root -g) node ../../largo/render.js shorts/008 $1 && ffmpeg -v error -y -pattern_type glob -i 'frames/t*.jpg' -vf "scale=300:-1,tile=${COL:-7}x${FIL:-3}" -frames:v 1 ${OUT:-/tmp/hoja.jpg}
