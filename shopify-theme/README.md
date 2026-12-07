# Maison Or: tema de Shopify para perfumería de lujo

Tema Online Store 2.0 en negro, blanco y dorado, hecho para vender perfumes, combos y promociones.
Todo se edita desde **Tienda online › Temas › Personalizar**, sin tocar código.

## 1. Instalación

1. En Shopify ve a **Tienda online › Temas › Agregar tema › Subir archivo ZIP**.
2. Sube `tema-perfumeria-shopify.zip` (está en la raíz del repositorio).
3. Pulsa **Personalizar** para editarlo y **Publicar** cuando esté listo.

## 2. Primeros ajustes (Configuración del tema)

| Dónde | Qué completar |
|---|---|
| Marca | Logo (PNG transparente), favicon, imagen para redes |
| WhatsApp | Número con código de país (ej. 57300…). Si está vacío, el botón no aparece |
| Redes sociales | Instagram, TikTok, Facebook, YouTube |
| Carrito | Monto de envío gratis (0 = no se muestra la barra) |
| Etiquetas de productos | Tags que activan MÁS VENDIDO / OFERTA ESPECIAL / ÚLTIMAS UNIDADES / 2x1 |

## 3. Cómo cargar los datos (nada viene inventado)

- **Precios y descuentos**: salen de Shopify. El precio tachado y el % solo aparecen si el producto tiene **"Precio de comparación"**.
- **Etiquetas**: agrega al producto el tag `mas-vendido`, `oferta-especial`, `ultimas-unidades` o `2x1`. Usa "Últimas unidades" solo si es real.
- **Combos**: crea cada combo como un producto (ej. "Combo Dúo") con su precio y precio de comparación, y selecciónalo en la sección *Combos*. El ahorro ("Ahorras $X") se calcula solo.
- **Promociones**: en la sección *Promociones* elige un producto por tarjeta, su etiqueta y el sello (2x1, -20%…). La primera en modo *Destacada* aparece en grande.
- **Filtros del catálogo**: por defecto usan el **Tipo de producto** (ej. Hombre, Mujer, Unisex). También pueden usar la marca o tags con prefijo `familia:` (ej. `familia:Amaderado`).
- **Testimonios**: la sección está oculta hasta que agregues opiniones reales.
- **Políticas**: créalas en **Configuración › Políticas**; aparecen solas en el pie de página.
- **Menú**: el encabezado usa el menú `main-menu`. Sugerido: Promociones (`/#promociones`), Combos (`/#combos`), Catálogo (`/#catalogo`), Contacto.

Los textos entre corchetes, como `[Condiciones de envío]`, son espacios para que pongas tu información real.

## 4. Secciones de la página de inicio

Barra de promociones rotativa · Encabezado fijo · Portada con fotografía · Franja de confianza ·
**Promociones** · **Combos** · **Catálogo con filtros** · Compra con tranquilidad (envíos, pagos, atención, cambios) ·
Testimonios (opcional) · Llamado a la acción · Pie de página con contacto, redes, políticas y medios de pago.

Además incluye: carrito lateral sin recargar la página, página de producto con galería y zoom, selector de variantes,
botón de pago rápido, "Pedir por WhatsApp", barra fija de compra en celular, botón flotante de WhatsApp y
animaciones suaves que respetan la opción "reducir movimiento" del dispositivo.

## 5. Fotografías recomendadas

- Portada: 2400 × 1400 px (y opcional 1100 × 1600 px para celular), fondo oscuro.
- Productos: cuadradas o verticales 4:5, mínimo 1200 px, fondo uniforme.

Mientras no subas una foto, el tema muestra una silueta dorada de frasco como marcador.

## 6. Rendimiento

Las fuentes (Cormorant Garamond y Montserrat, licencia OFL) se sirven desde el CDN de Shopify. Las imágenes son
responsivas con carga diferida, el JavaScript no tiene dependencias y el tema pasa **Shopify Theme Check** sin errores.
