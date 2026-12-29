import type { Dato } from '../tipos'

interface Version {
  version: string
  /** Día de publicación, AAAA-MM-DD. */
  fecha: string
  cambios: Dato[]
  antesDeActualizar?: string
  /** Es la última con instaladores para Linux. */
  ultimaConLinux?: boolean
}

/** De la más nueva a la más antigua: la primera es la versión actual en todo el sitio. */
export const VERSIONES: [Version, ...Version[]] = [
  {
    version: '0.3.0',
    fecha: '2026-12-27',
    cambios: [
      {
        titulo: 'Sala para tus invitados',
        texto:
          'Escanean un código QR y piden canciones desde el celular, en la misma wifi. Tú decides si las apruebas antes de que entren en la cola.'
      },
      {
        titulo: 'Quién canta y música entre canciones',
        texto: 'El nombre sale en la otra pantalla, y una lista puede sonar mientras nadie canta.'
      },
      {
        titulo: 'Karaokes en video',
        texto:
          'Añade videos que ya traen la letra, de tu equipo o de YouTube, y búscalos sin salir de la app.'
      },
      {
        titulo: 'Imagen o video de fondo',
        texto: 'Muévelo, acércalo y oscurécelo. También sale en el video exportado.'
      },
      {
        titulo: 'Vista «Estilos»',
        texto:
          'Crea temas con una letra de ejemplo. Hay cambios de línea nuevos, contorno y fondo de lectura.'
      },
      {
        titulo: 'Listas, favoritos e historial',
        texto: 'Ordena tus listas, mándalas enteras a la cola y consulta qué se cantó.'
      },
      {
        titulo: 'Canciones instrumentales',
        texto: 'Las que ya vienen sin voz se saltan la separación y pasan directo a la letra.'
      }
    ],
    antesDeActualizar:
      'haz una copia en Ajustes › Copia de seguridad: lo que crees con esta versión puede no abrirse bien en las anteriores.'
  },
  {
    version: '0.2.3',
    fecha: '2026-12-26',
    cambios: [
      {
        titulo: 'Varios cantantes y coros',
        texto:
          'Hasta cuatro cantantes por canción, cada uno con su color y su zona. La insignia avisa dos segundos antes de cada entrada.'
      },
      {
        titulo: 'Preparación automática',
        texto:
          'Al añadir una canción, la app propone sus datos, separa la voz y busca la letra. Tú solo la revisas.'
      },
      {
        titulo: 'Buscador por letra',
        texto: 'Escribe unas palabras de un verso y aparece la canción.'
      },
      {
        titulo: 'Canciones cinco veces más ligeras',
        texto: 'De unos 68 MB a unos 14 MB. «Liberar espacio» convierte las que ya tienes.'
      },
      {
        titulo: 'Más cosas a la vez',
        texto:
          'Importar hasta 50 canciones, acciones sobre varias, copias de seguridad y exportar la letra a .lrc.'
      }
    ],
    antesDeActualizar:
      'copia tu carpeta «biblioteca»: las versiones anteriores no abren las canciones nuevas.',
    ultimaConLinux: true
  },
  {
    version: '0.2.1',
    fecha: '2026-11-22',
    cambios: [
      {
        titulo: 'Editor preciso de línea',
        texto:
          'Marca el inicio y el fin de cada palabra sobre la onda de la voz, a velocidad normal o más lenta.'
      },
      {
        titulo: 'Pestaña «Funciones»',
        texto: 'Exportar a video y ajustar los silencios, a la vista y no en un menú.'
      },
      {
        titulo: 'Reproducir y editar desde la Biblioteca',
        texto: 'Los dos botones están en cada tarjeta.'
      }
    ]
  }
]

export const VERSION_ACTUAL = VERSIONES[0]
