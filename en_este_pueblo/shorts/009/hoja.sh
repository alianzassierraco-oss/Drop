#!/bin/bash
# hoja de n fotogramas repartidos: ./hoja.sh salida n columnas filas
L=$(python3 -c "import json;d=json.load(open('timeline.json'))['dur'];n=$2;print(','.join(f'{.3+i*(d-.5)/(n-1):.2f}' for i in range(n)))"); OUT=$1 COL=$3 FIL=$4 timeout 60 ./prueba.sh $L
