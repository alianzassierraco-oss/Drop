# Publicación diaria de Villa Bloquín

Estado: **activa desde el 2026-12-23**. Se crea a las 6:17 y se publica 1 Short a las 14:00 (America/Bogota), más un vídeo largo los sábados.

Voces: ElevenLabs, plan sin confirmar (probablemente gratuito, sin licencia comercial). Mientras el canal no gane dinero, la descripción lleva `Voces sintéticas: elevenlabs.io`. Antes de monetizar hace falta un plan de pago y revisar los vídeos ya publicados.

## Reglas acordadas
- Un Short distinto cada día de domingo a viernes, 14:00 hora de Colombia (America/Bogota).
- Canal: @VillaBloquin, conector Windsor.ai `youtube`. Comprobar siempre que `channel_title` es "Villa Bloquín" antes de subir.
- Historias para mayores de 13 años y adultos; `made_for_kids: false`. El dueño del canal puede cambiarlo.
- Sin marcas, personajes ajenos ni personas reales. La descripción indica que las voces son sintéticas.

## Cada episodio
1. Leer `episodios.md`; no repetir premisa, género ni escenario de los 10 anteriores (géneros en `marca/canal.md`).
2. Escribir la historia: gancho en los 3 primeros segundos, giro final, 35-55 s.
3. Generar voces, línea de tiempo, escena y render (ver `README.md`). Reutilizar el motor, no la historia.
4. Revisar antes de publicar: fotogramas de todo el vídeo, subtítulos legibles, 1080x1920, audio presente, menos de 100 MB. Si algo falla, no publicar y avisar.
5. Guardar el MP4 en `publicar/NNN_nombre.mp4`, subir en privado con `publish_at` en el siguiente día libre a las 14:00, usando el enlace raw del commit, y anotarlo en `episodios.md`.

## Parar y avisar si
- Windsor pide pagar o deja de estar conectado, se acaban los créditos de voz o YouTube avisa de un problema en el canal.
- Nunca contratar ni pagar nada.

## Vídeo largo semanal
- Sábados a las 15:00 (America/Bogota); se crea el viernes por la tarde. Duración: 8 a 10 minutos.
- Horizontal 1920x1080, con planos recompuestos: nunca un Short vertical con bandas a los lados.
- Contenido: una historia larga nueva (4 minutos o más) y, si hay bastantes, las mejores historias de la semana unidas con escenas nuevas. No alargar con pausas ni repeticiones: mejor 4 minutos buenos que 8 con relleno; si sale más corto, decirlo.
- Descripción con capítulos (empiezan en 0:00) y sin #shorts. Reutilizar las voces ya generadas de los Shorts para no gastar créditos.
- Máximo 95 MB (límite de Windsor y de GitHub: 100 MB); ajustar el bitrate a la duración.
- Los créditos de voz son primero para los Shorts diarios. Si no alcanzan, no hacer el largo y avisar.
- En `episodios.md` se numera como L01, L02...

## Voz y créditos (sin presupuesto para un plan de pago)
- El usuario quiere mantener la voz del episodio 1 (narrador `NAR` de `voces.py`). Las voces de Kokoro (Santa, Dora, Alex y sus mezclas) no le gustaron: no usarlas.
- Plan gratuito: unos 10.000 créditos al mes. **Máximo 320 caracteres de narración por Short**, contando a todos los personajes; contar antes de generar.
- Generar cada frase una sola vez. Contar más con imagen, gestos y efectos; duración de 25 a 40 s.
- No imitar ni clonar la voz de ElevenLabs con otra herramienta, ni la de personas reales.
- El vídeo largo no debe gastar créditos nuevos: reutiliza los audios de los Shorts. Las escenas nuevas necesitan una voz gratuita que el usuario haya aprobado; si no la hay, no hacer el largo y avisar.

## Cómo se hace un vídeo largo
- `largo/motor.js` es el motor horizontal (personajes, sombras que actúan solas, subtítulos por frases). Copiar `largo/L01/` a `largo/L02/` y cambiar `guion.py`, `linea.py` (música), `escena.js` (un plano por frase) y `mini.js`.
- Orden: `voces.py`, `linea.py`, `prueba.sh t1,t2,...` (hoja de contactos), `node ../render.js L02` (unos 25 minutos), `crear.sh`, `mini.js`.
- Miniatura propia siempre: pocas palabras grandes y una pregunta visual. Se pone con `update_video_thumbnail`.
- Qué funciona en YouTube para este estilo (búsqueda del 2026-12-22): premisa imposible en el título ("Si paso un año sin novia, me vuelvo estatua", "Todos son monstruos menos yo"), un protagonista distinto a los demás, secreto y giro final emotivo. Usar la estructura, nunca copiar título, personajes ni trama de otro canal.

## Límite de subidas (Windsor gratuito)
- **1 subida al día**; se renueva a medianoche del Pacífico (3:00 de Colombia en horario de invierno). Afecta a todas las subidas, aunque sean privadas o programadas.
- Por eso: Short de domingo a viernes a las 14:00, y los sábados solo el vídeo largo a las 15:00. No esquivar el límite con otras cuentas ni pagar el plan.
- Si una subida ya se gastó, dejarla para el día siguiente o dar el archivo al usuario para que lo suba él.

## Decisiones (2026-12-22)
- El usuario no hace nada en el canal: crear, elegir, subir y configurar todo sin preguntarle. Informes de 2 o 3 líneas. Gastar pocos tokens: reutilizar motor y escenas, pocas pruebas. Sigue prohibido pagar o contratar.
- Vídeos largos: unos 8 minutos, o menos si la historia no da para más.
- Voz de los largos: Chatterbox Multilingual (licencia MIT, `pip install chatterbox-tts "setuptools<81"`, modelos de huggingface.co/ResembleAI/chatterbox), voz por defecto, español, exaggeration 0.75, cfg_weight 0.35 (muestra E, elegida por Claude porque el usuario delegó la decisión). Ejemplo en `largo/voz_libre/chatterbox_prueba.py`; tarda unas 5 veces la duración del audio en CPU. Si el usuario dice que no le gusta, dejar de usarla.
- Los Shorts mantienen la voz del episodio 1.

## Patrones de los Shorts con más vistas (10 canales, datos del 2026-12-22)
- Título de 3 a 5 palabras en forma de prohibición o regla: "NO BAJES LAS ESCALERAS" y "NO PISES EL COLOR" (47 M), "NADIE PISA EL SUELO" (51 M). También familia con una rareza: "Mi hermano NO siente dolor" (44 M).
- La regla se entiende en el primer segundo SIN audio y afecta a algo cotidiano (escaleras, pelo, suelo, comida, voz, nombre). El castigo se ve enseguida.
- Una sola idea que empeora paso a paso, un protagonista que no puede cumplirla, y final con giro o bucle.
- Un emoji como mucho. Para los nuestros: título nuevo propio, sin copiar títulos, personajes ni tramas.
- Orden de cada Short: 0-2 s regla y castigo a la vista; 2-10 s protagonista en apuros; 10-25 s empeora; final con giro corto que invite a volver a verlo.
- Objetivo del usuario: un Short de 1 millón de vistas y 1.000 suscriptores cuanto antes. No comprar vistas ni suscriptores. Revisar vistas cada día y repetir el tipo de premisa que mejor funcione.
- Elegir la premisa de `ideas.md` y marcarla al usarla; comprobar antes que ningún canal del nicho tenga ya ese título.

## Movimiento y acabado (pedido del usuario, 2026-12-22, desde el episodio 2)
- Que todo se mueva como en los canales grandes del nicho: nadie quieto. Caminar, correr, girar, señalar, caerse; anticipación y rebote en cada gesto; cabeza y ojos que siguen la acción; pelo, ropa y objetos con retraso.
- Fondo vivo: gente que pasa, árboles, nubes, hierba y luces en movimiento.
- Cámara: cambio de plano cada 1,5 a 3 s, con empujes, seguimientos y sacudidas en los golpes.
- Aspecto: colores vivos, cielo con nubes, hierba y flores, casas con detalle, luz cálida y sombras suaves. Subtítulo de una palabra grande en el centro bajo.
- Estilo propio: no copiar personajes, logos ni escenarios de otros canales ni de Roblox.
- Comprobar el movimiento con tiras de fotogramas seguidos (cada 0,1 s), no solo con fotos sueltas.
- Desde el 002, los Shorts se hacen con `largo/motor.js` en `shorts/NNN/` (copiar `shorts/002`: guion.py, voces.py, linea.py, escena.js, prueba.sh, crear.sh). Render de 28 s: unos 2 minutos.
- Duración de los Shorts desde el 002: 45 a 55 s (el usuario dijo que 28 s era muy corto). Sustituye al límite anterior de 25-40 s y 320 caracteres: ahora hasta 600 caracteres, comprobando que los créditos gratis de voz alcancen para el mes. Render de 48 s: unos 3 minutos y medio (lanzarlo en segundo plano).

## Licencia de las voces (2026-12-22)
- El plan gratis de ElevenLabs NO da licencia comercial (varias fuentes; comprobar en elevenlabs.io/pricing). Sirve mientras el canal no gane dinero; no vale para vídeos monetizados.
- Desde el 2026-12-24, usar Chatterbox (MIT, gratis, uso comercial) también en los Shorts: ver `largo/voz_libre/chatterbox_prueba.py`. El 002 sale con las voces ya aprobadas.
- Antes de pedir la monetización: rehacer con voz libre, o dejar sin monetizar, los vídeos 001, 002 y L01. Comprobar también si el crédito a elevenlabs.io debe ir en el título.
- Meta mínima del canal: cubrir ElevenLabs Starter (unos 6 USD al mes) y Windsor Basic (23 USD al mes). No pagar nada antes.

## FECHA DE PARADA (pedido del usuario, 2026-12-22)
- Último vídeo: lunes 18 de enero de 2027. Desde el 19 de enero de 2027 NO crear, subir ni programar nada, aunque se dispare una tarea, hasta que el usuario pida reanudar.
- Hasta entonces, seguir solo con el calendario normal aunque el usuario no escriba. Revisar cada vídeo completo antes de subirlo.
- Voz libre en Shorts (003 y siguientes): `shorts/base.js` (mundo y personajes), `herramientas/voces_libres.py` → `elegir.py` (varias tomas: SEMILLA=21,22,23 EXAG=.6) → `recortar.py` (colas raras) → `linea.py` (verifica con Whisper y mezcla; debe dar 0 líneas a revisar). La voz libre a veces añade palabras inventadas al final: no saltarse la verificación. Descargar Whisper con HF_HUB_DISABLE_XET=1.
- Desde el 2026-12-22 las subidas vuelven a ser todas de Claude (pedido del usuario): 1 al día. No repartir vídeos para que los suba el usuario.
- Si Windsor agota su cuota y el RSS falla, las vistas salen en `youtube.com/channel/UC02OITNQAu6Hwl3wtTOrSvw/shorts` (campo accessibilityText).
- **Música de fondo de todos los Shorts nuevos (pedido del usuario, 2026-12-24):** quiere el ambiente musical de un vídeo de referencia que envió. No usar esa canción (es de otro canal; riesgo de reclamación). Usar el tema propio `shorts/herramientas/fondo.py` desde `musica.py`: `q.fondo(inicio, fin, .28)` y `suave=True` en los momentos tristes; quitar el piano de esos tramos para que no choquen. Mantener los efectos de sonido. En el especial de Navidad, añadir cascabeles suaves. Si el usuario opina sobre la muestra, ajustar el tema.
- **Corrección de la música (2026-12-24):** al usuario NO le gustó el tema propio de `fondo.py`; no usarlo. Quiere el beat del vídeo de referencia o uno muy parecido (dice que es libre; canción sin identificar). Se le enviaron 4 opciones de Kevin MacLeod (incompetech.com, 1 Klockworx, 2 Mesmerizing Galaxy Loop, 3 Moon Lounge Omicron Prime, 4 Laconic Granny). Usar la que elija; si no contesta antes de hacer el siguiente Short, la 1. Crédito obligatorio en la descripción: `Música: "TÍTULO" Kevin MacLeod (incompetech.com), licencia Creative Commons Attribution 4.0`. Volumen bajo la voz, como en `bajar_con_voz`.
- **Voz de los Shorts nuevos (pedido del usuario, 2026-12-24):** la del Short 002 (ElevenLabs, narrador `nPczCjzI2devNBz1zQrb`, niños `cgSgspJ2msm6clMCkdW9`, abuelos `pqHfZKP75CvOlQylNhV4`, ajustes en `shorts/002/voces.py`). La de Chatterbox no le gusta; usarla solo si se acaban los créditos gratis, y avisarle. Con esta voz, crédito `Voces sintéticas: elevenlabs.io` y sin monetizar mientras el plan sea gratuito. La clave no permite leer los créditos que quedan: guiones de 650 caracteres o menos y una sola toma por línea.
- **DECISIÓN FINAL de música (usuario, 2026-12-24): "déjalo como antes".** Anula las dos reglas anteriores de música: ni `fondo.py` ni los beats de incompetech. Los Shorts llevan la música propia de piano y efectos como el 002 (`q.piano`, `q.pad`, `q.brillo`) y la voz del 002. No volver a proponer cambios de música.
- **Retención real (Windsor, 2026-12-27; campos average_view_percentage y subscribers_gained):** 002 89 % y 27 suscriptores de 14.743 vistas; 001 82 % y 15; 004 96 % y 6; 003 82 % y 4. La gente los ve casi enteros: lo que más falta es que el gancho y el tema atraigan a más gente. El 002 (hermanos, peligro inmediato) es el modelo que repetir.
- El largo L01 tuvo 1 vista en 15 h: revisar antes de gastar mucho en el siguiente; los Shorts son los que traen gente.
