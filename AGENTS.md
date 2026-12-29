# Web de Shinobi Karaoke — guía para agentes de código

Sitio estático de [shinobikaraoke.app](https://shinobikaraoke.app), hecho con Astro y alojado en Cloudflare. Estructura, comandos y despliegue: `README.md`.

Idioma: **español** en código, textos y commits.

## Forma de trabajar

- Este repositorio es **solo la web**: un `package.json` en la raíz, sin espacios de trabajo, otras apps ni servicios.
- Todo es Astro, sin React ni otra librería de interfaz. Una dependencia nueva se consulta antes.
- Los textos que se repiten o cambian con cada versión van en `src/datos/`; los estilos, dentro de su componente.
- Lo que se afirma de la app se comprueba en su repositorio (`shinobi-karaoke`): código, notas de versión y `README.md`.
- Capturas solo con canciones, artistas y letras inventados.
- Pruebas, lint, tipos y formato con Bun: `npm test`, `npm run lint`, `npm run check` y `npm run fmt`. `astro check` se conserva porque Bun no revisa los tipos de los `.astro`; Prettier, porque `bun fmt` le pasa esos archivos.
- Antes de dar algo por terminado, ejecuta `npm run comprobar` y mira las páginas cambiadas en escritorio y celular.
- **Pregunta antes** de cada commit, push, PR o despliegue. Un permiso vale solo para esa acción.

## Lenguaje

- El sitio trata de **tú**, con español de Latinoamérica («computadora», «celular», «video») y frases cortas.
- La política de privacidad trata de **usted**.
- Sin promesas sobre el futuro del proyecto: no escribas «sin cuentas», «sin anuncios», «sin suscripciones» ni «sin ánimo de lucro». Puede haber cuentas para salas y karaokes compartidos, y donaciones.

## Política de privacidad

Está en `src/pages/privacidad.astro`; las conexiones de la app y la fecha, en `src/datos/privacidad.ts`.

**Cuándo se actualiza:** antes de publicar cualquier cambio en qué datos se tratan, a qué servicios se conecta la app o el sitio, o qué se guarda en el navegador. Las cookies y la analítica se describen ahí antes de activarse.

**Cómo se escribe:**

- **Neutra y descriptiva.** Di qué información se trata, cuándo, con qué fin y quién la recibe. Sin presumir ni tranquilizar: nada de «no recogemos nada», «sin rastreo», «nunca» o «respetamos su privacidad». Tampoco en el resto del sitio.
- **Fechada, sin promesas.** Lo que hoy no se usa se dice con «en la fecha de esta versión» y sin cerrar la puerta a usarlo después.
- **Por acciones:** apartados como «Al usar la aplicación», «Al abrir una sala» o «Al visitar este sitio web».
- **Clara, no legalista:** «nosotros» es quien mantiene el proyecto. Nombra cada servicio de terceros.
- **Exacta:** comprueba cada dato en el código antes de escribirlo. Neutra no significa vaga: no omitas lo que ya se trata.
- **Texto propio.** La referencia de tono es la [política de osu!](https://osu.ppy.sh/legal/es/Privacy); no copies sus frases.

**Al terminar:** cambia `ACTUALIZADO`, revisa que Funciones y las preguntas frecuentes digan lo mismo y, si se añade un servicio externo, permítelo en `public/_headers`. Si la ley exige consentimiento, tiene que funcionar antes de activar la cookie o la herramienta.

Si cambia el tratamiento de datos, avisa al usuario de que conviene una revisión legal.
