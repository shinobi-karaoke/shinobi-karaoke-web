const REPO = 'https://github.com/shinobi-karaoke/shinobi-karaoke'
const ultima = (archivo: string) => `${REPO}/releases/latest/download/${archivo}`

export const NOMBRE = 'Shinobi Karaoke'
export const ORGANIZACION = 'https://github.com/shinobi-karaoke'

export const ENLACES = {
  codigo: REPO,
  problemas: `${REPO}/issues`,
  versiones: `${REPO}/releases`,
  instalar: `${REPO}/blob/main/INSTALAR.md`,
  licencia: `${REPO}/blob/main/LICENSE`,
  analitica:
    'https://developers.cloudflare.com/web-analytics/data-metrics/data-origin-and-collection/',
  notas: (version: string) => `${REPO}/releases/tag/v${version}`
}

/** Última versión con instaladores para Linux. */
export const LINUX = { version: '0.2.3', href: ENLACES.notas('0.2.3') }

export const DESCARGAS = [
  {
    so: 'windows',
    nombre: 'Windows',
    requisito: 'Windows 10 y 11 de 64 bits',
    accion: 'Descargar .exe',
    href: ultima('Shinobi-Karaoke-Windows-x64.exe')
  },
  {
    so: 'mac',
    nombre: 'Mac',
    requisito: 'Chip Apple (M1 o posterior), macOS 14 o posterior',
    accion: 'Descargar .dmg',
    href: ultima('Shinobi-Karaoke-Mac-chip-Apple.dmg')
  }
]

export const MENU = [
  { href: '/funciones', texto: 'Funciones' },
  { href: '/guia', texto: 'Guía' },
  { href: '/novedades', texto: 'Novedades' }
]

export const PIE = [
  { href: '/descargar', texto: 'Descargar' },
  { href: '/privacidad', texto: 'Privacidad' },
  { href: ENLACES.codigo, texto: 'Código' },
  { href: ENLACES.problemas, texto: 'Avisar de un problema' }
]

export const CREADORES = [
  { nombre: 'Diego Jimenez', usuario: 'Gogo677', href: 'https://github.com/Gogo677' },
  { nombre: 'Gilberto Monroy', usuario: 'GilSensei', href: 'https://github.com/GilbertoMonroy67' }
]
