"""002 - NO APAGUES LA LUZ (Short del 2026-12-23). (sección, voz, texto, imagen)"""
G=[
('gancho','nar','No apagues la luz. Aquí, lo que queda a oscuras desaparece.','Se apaga una lámpara y la silla de al lado se borra. Regla clara sin sonido.'),
('bucle','nar','Y esta noche se fue la luz en todo el pueblo.','Ventanas que se apagan una a una; las casas desaparecen hacia la cámara.'),
('historia','nar','A Leo le quedaba una vela. Solo alcanzaba para uno.','Círculo de luz que se encoge alrededor de Leo y su hermana Mía.'),
('historia','mia','Leo, tengo miedo.','La oscuridad borra la cama, el oso, los pies de Leo.'),
('clave','nar','Leo le dio la vela.','Primer plano de las manos. Leo sonríe y se borra. Silencio de 1 s.'),
('clave','mia','¿Leo?','Mía sola con la vela.'),
('historia','nar','Desde entonces, Mía deja una vela en la ventana. Y anoche, la luz tocó una mano.','Una mano aparece dentro de la luz y agarra la suya.'),
('cta','nar','Así que, si ves una vela encendida...','Texto en pantalla: "¿A quién le darías tu vela?". Enlaza con la primera frase: No apagues la luz.'),
]
if __name__=='__main__':print(sum(len(g[2]) for g in G),'caracteres')
