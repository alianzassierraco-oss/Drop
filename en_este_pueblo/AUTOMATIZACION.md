# Publicación diaria de Villa Bloquín

Estado: **activa desde el 2026-12-23**. Se crea a las 6:17 y se publican 2 Shorts, a las 14:00 y a las 19:00 (America/Bogota).

Voces: ElevenLabs, plan sin confirmar (probablemente gratuito, sin licencia comercial). Mientras el canal no gane dinero, la descripción lleva `Voces sintéticas: elevenlabs.io`. Antes de monetizar hace falta un plan de pago y revisar los vídeos ya publicados.

## Reglas acordadas
- Dos Shorts distintos al día, 14:00 y 19:00 hora de Colombia (America/Bogota). No se pide confirmación por vídeo.
- Canal: @VillaBloquin, conector Windsor.ai `youtube`. Comprobar siempre que `channel_title` es "Villa Bloquín" antes de subir.
- Historias para mayores de 13 años y adultos; `made_for_kids: false`. El dueño del canal puede cambiarlo.
- Sin marcas, personajes ajenos ni personas reales. La descripción indica que las voces son sintéticas.

## Cada episodio
1. Leer `episodios.md`; no repetir premisa, género ni escenario de los 10 anteriores ni del otro Short del día (géneros en `marca/canal.md`).
2. Escribir la historia: gancho en los 3 primeros segundos, giro final, 35-55 s.
3. Generar voces, línea de tiempo, escena y render (ver `README.md`). Reutilizar el motor, no la historia.
4. Revisar antes de publicar: fotogramas de todo el vídeo, subtítulos legibles, 1080x1920, audio presente, menos de 100 MB. Si algo falla, no publicar y avisar.
5. Guardar el MP4 en `publicar/NNN_nombre.mp4`, subir en privado con `publish_at` en el siguiente hueco libre (14:00 o 19:00), usando el enlace raw del commit, y anotarlo en `episodios.md`.

## Parar y avisar si
- Windsor pide pagar o deja de estar conectado, se acaban los créditos de voz o YouTube avisa de un problema en el canal.
- Nunca contratar ni pagar nada.

## Vídeo largo semanal
- Sábados a las 15:00 (America/Bogota); se crea el viernes por la tarde. Duración: 8 a 10 minutos.
- Horizontal 1920x1080, con planos recompuestos: nunca un Short vertical con bandas a los lados.
- Contenido: una historia larga nueva (4 minutos o más) y las mejores historias de la semana, unidas por un narrador o personaje con escenas nuevas. No alargar con pausas ni repeticiones.
- Descripción con capítulos (empiezan en 0:00) y sin #shorts. Reutilizar las voces ya generadas de los Shorts para no gastar créditos.
- Máximo 95 MB (límite de Windsor y de GitHub: 100 MB); ajustar el bitrate a la duración.
- Los créditos de voz son primero para los Shorts diarios. Si no alcanzan, no hacer el largo y avisar.
- En `episodios.md` se numera como L01, L02...
