import { describe, expect, test } from 'bun:test'
import { VERSIONES } from '../datos/novedades'
import { esquemasDePortada, migas } from './esquemas'
import { rutaPublica } from './rutas'
import { conEnlaces, fechaLarga } from './texto'

const SITIO = new URL('https://shinobikaraoke.app')

test.each([
  ['/', '/'],
  ['/index.html', '/'],
  ['/funciones.html', '/funciones'],
  ['/funciones', '/funciones'],
  ['/funciones/', '/funciones']
])('rutaPublica: %s es %s', (entrada, salida) => {
  expect(rutaPublica(entrada)).toBe(salida)
})

describe('textos', () => {
  test('la fecha no cambia de día por la zona horaria', () => {
    expect(fechaLarga('2026-12-27')).toBe('27 de diciembre de 2026')
  })
  test('convierte cada enlace y deja igual el resto', () => {
    expect(conEnlaces('Ver [uno](/a) y [dos](https://b.c).')).toBe(
      'Ver <a href="/a">uno</a> y <a href="https://b.c">dos</a>.'
    )
    expect(conEnlaces('Sin enlaces')).toBe('Sin enlaces')
  })
})

test('las versiones van de la más nueva a la más antigua, y solo una es la última con Linux', () => {
  const fechas = VERSIONES.map((v) => v.fecha)
  expect(fechas).toEqual([...fechas].sort().reverse())
  expect(VERSIONES.filter((v) => v.ultimaConLinux)).toHaveLength(1)
})

describe('datos estructurados', () => {
  const [sitio, , app] = esquemasDePortada(SITIO, 'Descripción', 'https://x.test/a.webp')
  test('la portada declara el sitio y la versión actual, gratis y sin valoraciones inventadas', () => {
    expect(sitio).toMatchObject({ '@type': 'WebSite', url: 'https://shinobikaraoke.app/' })
    expect(app).toMatchObject({ softwareVersion: VERSIONES[0].version, offers: { price: 0 } })
    expect(app).not.toHaveProperty('aggregateRating')
  })
  test('las migas usan direcciones completas', () => {
    expect(JSON.stringify(migas(SITIO, 'Guía', '/guia'))).toContain(
      'https://shinobikaraoke.app/guia'
    )
  })
})

test('el dominio coincide en Astro, robots.txt y Cloudflare', async () => {
  const leer = (ruta: string) => Bun.file(new URL(`../../${ruta}`, import.meta.url)).text()
  expect(await leer('astro.config.mjs')).toContain(`site: '${SITIO.origin}'`)
  expect(await leer('public/robots.txt')).toContain(`${SITIO.origin}/sitemap-index.xml`)
  expect(await leer('wrangler.jsonc')).toContain(`"pattern": "${SITIO.host}"`)
})
