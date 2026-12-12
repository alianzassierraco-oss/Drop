# Videos de reseña – SN DECANTS

Plantilla para crear videos verticales (1080×1920) de reseñas de perfumes con el logo de SN DECANTS, voz en off, música y subtítulos palabra por palabra.

## Cómo crear un video nuevo
1. Crea una carpeta en `perfumes/<nombre>/` con:
   - `frasco.png`: foto del frasco sin fondo.
   - `config.json`: copia el de `perfumes/9pm_night_out/` y cambia el producto, las notas, los acordes, cuándo usarlo, el veredicto y las escenas (subtítulo + texto para la voz).
   - `paleta`: una de `oro_azul`, `esmeralda`, `rubi`, `violeta`, `cobre`, `hielo` o `rosa`, para que cada video tenga colores distintos.
2. Ejecuta `python3 crear_video.py perfumes/<nombre>/config.json`.

## Requisitos (una vez por sesión)
```
pip install kokoro-onnx soundfile
mkdir -p voz && cd voz
B=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
curl -sSfLO $B/voices-v1.0.bin && curl -sSfLO $B/kokoro-v1.0.int8.onnx
```
Los archivos de voz no se guardan en el repositorio (pesan ~120 MB).

## Foto original del frasco (Fragrantica)
El entorno permite descargar de Fragrantica. Busca el perfume en Fragrantica, toma el número del final de su URL
(p. ej. `.../Hawas-Ice-89050.html` → 89050) y descarga la foto en alta resolución:
```
curl -sSfL -A "Mozilla/5.0" -o foto_original.jpg https://fimgs.net/mdimg/perfume/o.89050.jpg
```
Luego recorta el fondo blanco para obtener `frasco.png`.
