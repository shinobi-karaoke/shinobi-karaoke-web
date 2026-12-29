import {
  _electron as electron,
  chromium,
  expect,
  test,
  type ElectronApplication,
  type Page
} from '@playwright/test'
import { createHash } from 'node:crypto'
import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { sembrar } from '../src/main/biblioteca/semilla'
import { cancionDosCantantes } from '../src/shared/__fixtures__/reparto'
import { linea } from '../src/shared/__fixtures__'
import { abrirEditor, idSemilla } from './fixtures/editor'
import { tarjeta } from './fixtures/separacion'
import { salirSinConfirmar } from './salir'
import { crearTemporal } from './temporales'

/** Capturas para la web, con canciones y letras inventadas. Uso: SHINOBI_CAPTURAS_WEB=<carpeta> */
const DIR = process.env.SHINOBI_CAPTURAS_WEB ?? ''
test.skip(!DIR, 'solo con SHINOBI_CAPTURAS_WEB')
test.describe.configure({ timeout: 100_000 })

let SEG = 184
const LETRA: [string, string?][] = [
  ['Se enciende la noche en la ciudad'],
  ['y el tejado empieza a cantar', 'c2'],
  ['Nadie nos oye llegar'],
  ['pero todos van a corear', 'todos'],
  ['Dejo mi sombra en la pared', 'c2'],
  ['y una canción bajo tus pies'],
  ['Luna roja, dime la verdad', 'todos'],
  ['(Ah, ah, luna roja)', 'coro'],
  ['Corre el viento, corre el mar'],
  ['nadie nos puede alcanzar', 'c2']
]
const OTRAS = [
  'Vuelvo a casa con el sol',
  'traigo arena en el pantalón',
  'Guarda un poco de calor',
  'para cuando llegue el frío',
  'Suena un tren a lo lejos',
  'y el barrio se pone a bailar',
  'Dime dónde quedó tu voz',
  'que la mía te va a buscar',
  'Tres estrellas y un balcón',
  'cuatro acordes y a volar',
  'Abre la ventana ya'
]
// título, artista, género, tonos [cielo, horizonte, astro, frente], motivo
const TEMAS: [string, string, string, string[], string][] = [
  ['Luna roja', 'Los del Tejado', 'Pop', ['#1b1238', '#7a1f4b', '#f0434e', '#0b0a18'], 'ciudad'],
  ['Marea alta', 'Costa Serena', 'Balada', ['#06233b', '#0d6c86', '#ffd98a', '#04121f'], 'olas'],
  [
    'Café a las seis',
    'Marta Luz',
    'Bolero',
    ['#3a1d12', '#b5633a', '#ffe0b0', '#1c0d08'],
    'colinas'
  ],
  [
    'Bailando en la azotea',
    'Radio Verbena',
    'Cumbia',
    ['#2a0d45', '#c2317f', '#ffcc4d', '#12061f'],
    'ciudad'
  ],
  ['Kilómetro cero', 'Norte Claro', 'Rock', ['#101820', '#c65a2e', '#ffb35c', '#07090c'], 'montes'],
  [
    'Bosque de papel',
    'Inés del Río',
    'Folk',
    ['#0c2b20', '#3f9a6b', '#f4f1c9', '#051510'],
    'montes'
  ],
  [
    'Domingo sin reloj',
    'La Quinta Silla',
    'Ranchera',
    ['#4a2207', '#e08a2c', '#fff0c2', '#1d0c02'],
    'colinas'
  ],
  [
    'Señal perdida',
    'Neón 84',
    'Electrónica',
    ['#0a0a2a', '#4a2bd1', '#35c6e8', '#050514'],
    'ciudad'
  ],
  [
    'Nieve en abril',
    'Trío Alameda',
    'Balada',
    ['#1f3350', '#9db9d6', '#ffffff', '#0c1626'],
    'montes'
  ]
]
function dibujo([a, b, sol, f]: string[], motivo: string, i: number): string {
  let s = ''
  const r = (n: number) => {
    const v = Math.sin(n * 91.7 + i * 13) * 9999
    return v - Math.floor(v)
  }
  if (motivo === 'ciudad')
    for (let k = 0; k < 17; k++) {
      const w = 80 + r(k) * 60,
        h = 170 + r(k + 40) * 330
      s += `<rect x="${k * 100 - 20}" y="${900 - h}" width="${w}" height="${h}" fill="${f}"/>`
      for (let q = 0; q < 9; q++)
        if (r(k * 9 + q) > 0.55)
          s += `<rect x="${k * 100 - 8 + (q % 3) * 26}" y="${922 - h + Math.floor(q / 3) * 40}" width="11" height="17" fill="${sol}" opacity=".75"/>`
    }
  else
    for (let c = 0; c < 4; c++) {
      let p = `M0 900 L0 ${560 + c * 85}`
      for (let x = 0; x <= 1600; x += motivo === 'montes' ? 160 : 40)
        p += ` L${x} ${motivo === 'montes' ? 470 + c * 95 + r(x + c * 7) * 150 : 560 + c * 85 + Math.sin(x / (motivo === 'olas' ? 60 : 210) + c * 1.7) * (motivo === 'olas' ? 13 : 48)}`
      s += `<path d="${p} L1600 900Z" fill="${f}" opacity="${0.35 + c * 0.2}"/>`
    }
  let e = ''
  for (let k = 0; k < 60; k++)
    e += `<circle cx="${r(k + 200) * 1600}" cy="${r(k + 300) * 420}" r="${0.8 + r(k) * 1.8}" fill="#fff" opacity="${0.2 + r(k + 5) * 0.6}"/>`
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" style="display:block"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="1600" height="900" fill="url(#g)"/>${e}<circle cx="${620 + r(1) * 500}" cy="${330 + r(2) * 90}" r="${130 + r(3) * 60}" fill="${sol}"/>${s}</svg>`
}
/** WAV con forma de voz: ruido modulado mientras se canta y silencio entre líneas. */
function voz(): Buffer {
  const hz = 8000,
    n = SEG * hz,
    b = Buffer.alloc(44 + n * 2)
  b.write('RIFF', 0)
  b.writeUInt32LE(36 + n * 2, 4)
  b.write('WAVEfmt ', 8)
  b.writeUInt32LE(16, 16)
  b.writeUInt16LE(1, 20)
  b.writeUInt16LE(1, 22)
  b.writeUInt32LE(hz, 24)
  b.writeUInt32LE(hz * 2, 28)
  b.writeUInt16LE(2, 32)
  b.writeUInt16LE(16, 34)
  b.write('data', 36)
  b.writeUInt32LE(n * 2, 40)
  for (let i = 0; i < n; i++) {
    const t = i / hz,
      u = (t - 4) % 4
    const canta = t > 4 && t < 4 + LETRA.length * 4 && u < 3.4
    const env = canta
      ? Math.sin((u / 3.4) * Math.PI) ** 0.4 *
        (0.35 + 0.65 * Math.abs(Math.sin(u * 5.3) * Math.cos(u * 2.1)))
      : 0.004
    b.writeInt16LE(Math.round(Math.sin(t * 1400) * env * 21000), 44 + i * 2)
  }
  return b
}
async function preparar(): Promise<string> {
  const datos = crearTemporal('web')
  await sembrar(datos)
  for (const d of readdirSync(join(datos, 'biblioteca')))
    if (/^5eed/.test(d)) rmSync(join(datos, 'biblioteca', d), { recursive: true })
  mkdirSync(join(datos, 'fondos'), { recursive: true })
  const nav = await chromium.launch({ channel: 'msedge' })
  const p = await nav.newPage({ viewport: { width: 1600, height: 900 } })
  const audio = voz()
  for (const [i, [titulo, artista, genero, tonos, motivo]] of TEMAS.entries()) {
    await p.setContent(`<body style="margin:0">${dibujo(tonos, motivo, i)}`)
    const jpg = await p.screenshot({ type: 'jpeg', quality: 92 })
    const id = createHash('sha256').update(jpg).digest('hex')
    writeFileSync(join(datos, 'fondos', `${id}.jpg`), jpg)
    const c = cancionDosCantantes()
    const cid = idSemilla(i + 1)
    c.id = cid
    c.modificada = new Date(Date.UTC(2026, 11, 28, 20, 50 - i)).toISOString()
    c.creada = c.modificada
    Object.assign(c.metadatos, { titulo, artista, genero, duracion_ms: SEG * 1000, album: null })
    c.portada = {
      formato: 'panoramica',
      x: 0.5,
      y: 0.5,
      zoom: 1,
      fondo: 'difuminado',
      imagen: id,
      original: id
    }
    c.letra!.lineas = LETRA.map(([texto, parte], k) =>
      linea(
        `w${k}`,
        i % 4 === 0
          ? texto.replace(/luna roja/i, i ? titulo : '$&')
          : OTRAS[(k + i * 3) % OTRAS.length]!,
        4000 + k * 4000,
        { fin_ms: 7400 + k * 4000, ...(parte ? { parte: parte as never } : {}) }
      )
    )
    c.estilo.fondo_medio = {
      id,
      tipo: 'imagen',
      ajuste: 'llenar',
      x: 0.5,
      y: 0.5,
      zoom: 1,
      oscurecer: 0.4
    }
    const dir = join(datos, 'biblioteca', cid)
    mkdirSync(join(dir, 'fuente'), { recursive: true })
    mkdirSync(join(dir, 'pistas'))
    for (const f of ['fuente/mezcla.flac', 'pistas/voz.flac', 'pistas/instrumental.flac'])
      writeFileSync(join(dir, f), audio)
    writeFileSync(join(dir, 'cancion.json'), JSON.stringify(c))
  }
  await nav.close()
  return datos
}
async function abrir(datos: string): Promise<[ElectronApplication, Page]> {
  const app = await electron.launch({
    args: ['--force-color-profile=srgb', '--force-device-scale-factor=1.5', '.'],
    cwd: process.cwd(),
    env: {
      ...process.env,
      SHINOBI_DATOS: datos,
      SHINOBI_SILENCIAR_AUDIO: '1',
      SHINOBI_LRCLIB_URL: 'http://127.0.0.1:1',
      SHINOBI_SALA_HOST: '127.0.0.1',
      SHINOBI_PANTALLA_COMPLETA_SIMULADA: '1',
      SHINOBI_PANTALLAS_SIMULADAS: JSON.stringify(
        [1, 2].map((id) => ({
          id,
          label: id === 1 ? 'Principal' : 'Tele',
          bounds: { x: 0, y: 0, width: 1280, height: 720 }
        }))
      )
    }
  })
  const v = await app.firstWindow()
  await expect(v.getByRole('heading', { level: 1, name: /Biblioteca/ })).toBeVisible()
  await medir(v, 1280, 720)
  return [app, v]
}
async function medir(v: Page, width: number, height: number, deviceScaleFactor = 1.5) {
  const cdp = await v.context().newCDPSession(v)
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor,
    mobile: false
  })
  await v.waitForTimeout(700)
}
const foto = async (p: Page, n: string) => {
  await p.addStyleTag({ content: '::-webkit-scrollbar{display:none!important}' })
  // La sala de prueba escucha en 127.0.0.1; en la imagen va una dirección de red local de ejemplo.
  await p.evaluate(() => {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    while (w.nextNode())
      w.currentNode.nodeValue = w.currentNode.nodeValue!.replace('127.0.0.1', '192.168.1.20')
  })
  await p.mouse.move(0, 0).catch(() => undefined)
  await p.waitForTimeout(700)
  await p.screenshot({ path: join(DIR, `${n}.png`) })
}

test('biblioteca, buscador y reproductor', async () => {
  const [app, v] = await abrir(await preparar())
  try {
    await foto(v, 'biblioteca')
    const b = v.getByRole('searchbox', { name: /^Buscar título/ })
    await b.fill('bajo tus pies')
    await foto(v, 'buscador')
    await b.fill('Luna roja')
    await tarjeta(v, 'Luna roja')
      .getByRole('button', { name: /^Reproducir/ })
      .click()
    const capa = v.getByRole('dialog', { name: 'Reproductor de «Luna roja»' })
    await capa.getByRole('button', { name: /^Pausa/ }).click()
    await capa.getByRole('slider', { name: 'Barra de tiempo' }).fill('6300')
    await foto(v, 'reproductor')
  } finally {
    await salirSinConfirmar(app)
  }
})
test('editor', async () => {
  SEG = 46 // la letra llena la línea de tiempo
  const [app, v] = await abrir(await preparar())
  try {
    await abrirEditor(v, 'Luna roja')
    await v.waitForTimeout(2500)
    await foto(v, 'linea-de-tiempo')
    await v.getByRole('radio', { name: /^Estilo/ }).click()
    await foto(v, 'editor')
  } finally {
    await salirSinConfirmar(app)
  }
})
test('sala', async () => {
  const [app, v] = await abrir(await preparar())
  try {
    await v.locator('[data-boton-cola]').click()
    await v.getByRole('button', { name: 'Pedir desde el celular…' }).click()
    const d = v.getByRole('dialog')
    await d.getByRole('button', { name: 'Abrir la sala' }).click()
    const enlace = (await d.locator('[data-qr]').getAttribute('data-qr'))!
    for (const [nombre, canciones] of [
      ['Ana', ['Luna roja', 'Marea alta']],
      ['Luis', ['Kilómetro cero', 'Señal perdida']]
    ] as const) {
      const nueva = app.waitForEvent('window')
      await app.evaluate(
        ({ BrowserWindow }, [url, n]) => {
          void new BrowserWindow({
            width: 390,
            height: 760,
            useContentSize: true,
            webPreferences: { partition: n, sandbox: true }
          }).loadURL(url!)
        },
        [enlace, nombre]
      )
      const cel = await nueva
      await medir(cel, 390, 780, 2)
      await cel.getByLabel('Tu nombre').fill(nombre)
      await cel.getByRole('button', { name: 'Entrar', exact: true }).click()
      for (const c of canciones) {
        await cel.getByRole('button', { name: `Pedir «${c}»` }).click()
        await cel.waitForTimeout(500)
      }
      if (nombre === 'Ana') {
        await cel.waitForTimeout(6000)
        await cel.evaluate(() => scrollTo(0, 0))
        await foto(cel, 'celular')
      }
    }
    await foto(v, 'sala-dialogo')
    await d.getByRole('button', { name: 'Listo' }).click()
    const ventana = app.waitForEvent('window')
    await v.evaluate(() =>
      (
        window as never as { shinobi: { sesion: { abrir(p: unknown): Promise<unknown> } } }
      ).shinobi.sesion.abrir({ pantallaId: 2, pantallaCompleta: true, inicio: { tipo: 'cola' } })
    )
    const tele = await ventana
    await medir(tele, 0, 0, 2)
    await tele.waitForTimeout(5000)
    await v.getByRole('button', { name: 'Mostrar el QR en pantalla' }).click()
    await tele.waitForTimeout(900)
    await foto(tele, 'tele')
    await foto(v, 'cola')
  } finally {
    await salirSinConfirmar(app)
  }
})
