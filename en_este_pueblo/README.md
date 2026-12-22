# En este pueblo

Shorts animados en 3D (three.js) con personajes de bloques propios, voz de ElevenLabs y subtítulos palabra por palabra.

Episodio 1: **Solo puedes decir 100 palabras al día** (52 s, 1080×1920, 30 fps).

## Archivos
- `voces.py`: textos y voces; guarda en `voz/` el audio y los tiempos de cada palabra.
- `linea.py`: orden y pausas de las frases, música y efectos. Genera `timeline.json` y `mezcla.wav`.
- `scene.js`: decorados, personajes y animación de cada escena.
- `render.js`: exporta los fotogramas. `node render.js 4,12.5` saca solo esos segundos para revisar.
- `crear.sh`: hace todo y deja `final.mp4` (unos 6 minutos con 4 núcleos).

## Requisitos
Node con Playwright y Chromium, Python 3 con numpy y ffmpeg.

## Nuevo episodio
1. Cambia los textos en `voces.py` y ejecútalo (consume créditos de ElevenLabs).
2. Ajusta `ORD` en `linea.py`.
3. Cambia `window.frame` en `scene.js`; reutiliza `person`, `house`, `jar` y `mood`.
4. Borra `frames/` y ejecuta `./crear.sh`.
