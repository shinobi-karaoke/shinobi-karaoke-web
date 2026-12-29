# Web de Shinobi Karaoke

Código de [shinobikaraoke.app](https://shinobikaraoke.app), el sitio de [Shinobi Karaoke](https://github.com/shinobi-karaoke/shinobi-karaoke): karaoke gratis y de código abierto para Windows y Mac.

Es un sitio estático hecho con [Astro](https://astro.build), alojado en Cloudflare.

## Empezar

Necesitas Node 24. Bun se instala con `npm install`.

```sh
npm install
npm run dev         # http://localhost:4321, con recarga
```

| Comando             | Qué hace                                                                             |
| ------------------- | ------------------------------------------------------------------------------------ |
| `npm run build`     | Genera el sitio en `dist`                                                            |
| `npm run ver`       | Sirve lo generado en http://127.0.0.1:4173                                           |
| `npx wrangler dev`  | Sirve lo generado como Cloudflare, con sus cabeceras y su página 404                 |
| `npm test`          | Pruebas, con `bun test`                                                              |
| `npm run lint`      | Lint, con `bun lint`                                                                 |
| `npm run check`     | Tipos: `bun check` para TypeScript y `astro check` para los `.astro`                 |
| `npm run fmt`       | Da formato, con `bun fmt`                                                            |
| `npm run comprobar` | Todo lo anterior, la compilación y un ensayo del despliegue. Pásalo antes de cada PR |
| `npm run desplegar` | Compila y publica                                                                    |

## Dónde está cada cosa

```
public/            iconos, robots.txt, _headers e imagen para compartir
src/
  pages/           una página por archivo
  componentes/     piezas de las páginas, con sus estilos
  plantillas/      lo común a todas las páginas
  datos/           textos, enlaces, versiones, requerimientos y preguntas
  estilos/         colores, tipografías y estilos compartidos
  imagenes/        capturas; Astro las convierte a AVIF y WebP
  scripts/         fondos animados, demostración y detección del sistema
  utiles/          rutas, fechas y datos estructurados
herramientas/      generador de las capturas
wrangler.jsonc     despliegue en Cloudflare
```

## Tareas frecuentes

**Publicar una versión de la app.** Añádela al principio de `src/datos/novedades.ts`. De ahí salen Novedades, la página de descarga y los datos para buscadores. Los botones ya apuntan a la última versión estable de GitHub.

**Cambiar qué datos usan la app o el sitio.** Actualiza `src/pages/privacidad.astro`, y en `src/datos/privacidad.ts` las conexiones y la fecha. Hazlo antes de activar cookies o analítica.

**Añadir una página.** Usa la plantilla `Pagina` con un `titulo` y una `descripcion` propios. La URL canónica, las tarjetas para compartir y el sitemap se generan solos.

**Rehacer las capturas.** Copia `herramientas/web-capturas.spec.ts` a `app/e2e/` del repositorio de la app, compílala y, desde `app/`, ejecuta:

```sh
SHINOBI_CAPTURAS_WEB=<carpeta> npx playwright test e2e/web-capturas.spec.ts
```

Usa Microsoft Edge y una biblioteca temporal con canciones, artistas y letras inventados. No uses música ni letras reales.

## Despliegue

`wrangler.jsonc` publica `dist` en `shinobikaraoke.app`, sin código de Worker. Para que Cloudflare publique con cada cambio en `main`, conecta el repositorio en **Workers & Pages** con estos valores:

- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`
- **Root directory:** la raíz del repositorio

El dominio está en `astro.config.mjs`, `public/robots.txt` y `wrangler.jsonc`.

`public/_headers` lleva una política de seguridad estricta: el sitio solo carga archivos propios y el script de Cloudflare Web Analytics, que se activa en el panel de Cloudflare. Si algún día añades un servicio externo, permítelo ahí y descríbelo en la política de privacidad.

## Licencia

[GPL-3.0 o posterior](LICENSE). Las tipografías conservan la suya, SIL OFL 1.1, junto a sus archivos.
