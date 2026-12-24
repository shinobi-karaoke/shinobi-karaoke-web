// Une plantilla.html con cada archivo de paginas/ y escribe el HTML final en la raíz. Uso: node construir.mjs
import { readFileSync, writeFileSync } from 'node:fs'

const MENU = [['funciones', 'Funciones'], ['guia', 'Guía'], ['novedades', 'Novedades'], ['descargar', 'Descargar']]
const PAGINAS = {
  index: ['Shinobi Karaoke · Convierte tus canciones en karaoke', 'Programa libre y gratuito para Windows y Mac: separa la voz, sincroniza la letra y canta a pantalla completa.'],
  funciones: ['Funciones · Shinobi Karaoke', 'Separación de voz, letra sincronizada, editor, varios cantantes, segunda pantalla, cola y exportación a video.'],
  guia: ['Guía · Shinobi Karaoke', 'Prepara tu primera canción paso a paso, atajos de teclado y preguntas frecuentes.'],
  descargar: ['Descargar · Shinobi Karaoke', 'Descarga Shinobi Karaoke para Windows o Mac y sigue los pasos de instalación.'],
  novedades: ['Novedades · Shinobi Karaoke', 'Qué cambia en cada versión de Shinobi Karaoke.'],
}
const leer = (ruta) => readFileSync(new URL(ruta, import.meta.url), 'utf8')
const plantilla = leer('plantilla.html')
for (const [id, [titulo, descripcion]] of Object.entries(PAGINAS)) {
  const menu = MENU.map(([m, texto]) => `<a href="${m}.html"${m === id ? ' aria-current="page"' : ''}>${texto}</a>`).join('')
  const datos = { titulo, descripcion, menu, contenido: leer(`paginas/${id}.html`).trim() }
  writeFileSync(new URL(`${id}.html`, import.meta.url), plantilla.replace(/{{(\w+)}}/g, (_, k) => datos[k]))
}
console.log(`${Object.keys(PAGINAS).length} páginas`)
