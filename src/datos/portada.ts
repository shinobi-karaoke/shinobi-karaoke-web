import type { Dato } from '../tipos'
import buscador from '../imagenes/buscador.png'
import editor from '../imagenes/editor.png'
import lineaDeTiempo from '../imagenes/linea-de-tiempo.png'
import reproductor from '../imagenes/reproductor.png'

export const CIFRAS: Dato[] = [
  { titulo: '4', texto: 'cantantes a la vez, más coros' },
  { titulo: '14 MB', texto: 'por canción, aproximadamente' }
]

export const FIESTA: Dato[] = [
  {
    titulo: 'Piden desde el celular',
    texto:
      'Escanean un código QR y eligen de tu biblioteca. No instalan nada: solo hace falta la misma wifi.'
  },
  {
    titulo: 'Se sabe quién sigue',
    texto: 'El nombre de quien canta sale en la tele, y tú ordenas la cola desde tu computadora.'
  },
  {
    titulo: 'Nunca hay silencio',
    texto: 'Una lista tuya suena entre canción y canción, mientras alguien se anima.'
  }
]

export const PRINCIPIOS: Dato[] = [
  { titulo: 'Código abierto', texto: 'Puedes usarlo, estudiarlo, modificarlo y compartirlo.' },
  {
    titulo: 'Respeto a los autores',
    texto: 'La música es de quien la crea. Usa canciones que tengas derecho a utilizar.'
  }
]

/** `enfoque`: qué parte de la captura se ve en la tarjeta (object-position). */
export const PIEZAS = [
  {
    href: '/funciones#letra',
    imagen: lineaDeTiempo,
    titulo: 'Línea de tiempo por cantante',
    texto: 'Mueve cada línea hasta que entre justo a tiempo.',
    ancha: true,
    enfoque: 'abajo'
  },
  {
    href: '/funciones#estilo',
    imagen: editor,
    titulo: 'Estilo a tu manera',
    texto: 'Fondos con tus imágenes, colores, letras y temas.',
    enfoque: 'centro'
  },
  {
    href: '/funciones#biblioteca',
    imagen: buscador,
    titulo: 'Busca por un verso',
    texto: 'Aunque no recuerdes el título.',
    enfoque: 'arriba'
  },
  {
    href: '/funciones#cantantes',
    imagen: reproductor,
    titulo: 'Dúos, grupos y coros',
    texto: 'Cada voz con su color, su zona y su aviso de entrada.',
    ancha: true,
    enfoque: 'centro'
  }
] as const
