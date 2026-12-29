import { VERSION_ACTUAL } from '../datos/novedades'
import { CREADORES, ENLACES, NOMBRE, ORGANIZACION } from '../datos/proyecto'

/** Datos estructurados de schema.org. Sin valoraciones: no las hay, y Google exige que sean reales. */
export type Esquema = Record<string, unknown>

export function esquemasDePortada(sitio: URL, descripcion: string, captura: string): Esquema[] {
  const url = sitio.href
  const organizacion = { '@id': `${url}#organizacion` }
  return [
    {
      '@type': 'WebSite',
      '@id': `${url}#sitio`,
      name: NOMBRE,
      alternateName: ['ShinobiKaraoke', sitio.host],
      url,
      inLanguage: 'es',
      publisher: organizacion,
    },
    {
      '@type': 'Organization',
      ...organizacion,
      name: NOMBRE,
      url,
      logo: new URL('/icono-512.png', sitio).href,
      sameAs: [ORGANIZACION],
      founder: CREADORES.map(({ nombre, href }) => ({ '@type': 'Person', name: nombre, url: href })),
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${url}#app`,
      name: NOMBRE,
      description: descripcion,
      url,
      applicationCategory: 'MultimediaApplication',
      operatingSystem: 'Windows 10, Windows 11, macOS 14',
      softwareVersion: VERSION_ACTUAL.version,
      dateModified: VERSION_ACTUAL.fecha,
      releaseNotes: ENLACES.notas(VERSION_ACTUAL.version),
      downloadUrl: new URL('/descargar', sitio).href,
      screenshot: captura,
      image: new URL('/compartir.jpg', sitio).href,
      inLanguage: 'es',
      isAccessibleForFree: true,
      license: ENLACES.licencia,
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
      publisher: organizacion,
    },
  ]
}

export const migas = (sitio: URL, nombre: string, ruta: string): Esquema => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Inicio', item: sitio.href },
    { '@type': 'ListItem', position: 2, name: nombre, item: new URL(ruta, sitio).href },
  ],
})
