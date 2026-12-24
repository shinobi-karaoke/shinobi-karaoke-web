# Sitio web de Shinobi Karaoke

Página de presentación de [Shinobi Karaoke](https://github.com/Gomonsoft/shinobi-karaoke). HTML, CSS y JavaScript sin dependencias, y sin rastreo.

Páginas: Inicio, Funciones, Guía, Descargar y Novedades. El contenido se edita en `paginas/` y lo común en `plantilla.html`; **los `.html` de la raíz se generan** (Node, sin instalar nada):
```sh
node construir.mjs
python -m http.server 4173 --bind 127.0.0.1   # http://127.0.0.1:4173
```

- `img/logo.svg`: logo «3B · Aro», con las letras convertidas en trazos (Montserrat Bold). El encabezado y el pie lo llevan incrustado en `plantilla.html`.
- `img/icono.svg` y `img/favicon.svg`: copias de `app/build/icon.svg` e `icon-mini.svg` de la app.
- `img/*.png`: capturas de la app con canciones y letras inventadas.
- `fondos.js`: fondos animados. La portada elige uno al azar entre luna, ecualizador y luces; las demás páginas usan el ecualizador.
- `estilos.css` es la base y `tecno.css`, el estilo «consola» que va encima.
- `fuentes/`: tipografías incluidas en la app, con su licencia SIL OFL 1.1.
- Los botones de descarga apuntan a la última versión estable de GitHub Releases.

Licencia: GPL-3.0 o posterior. Las tipografías conservan la suya.

Al publicar una versión: cambia «En preparación» por la fecha en `paginas/novedades.html`.
