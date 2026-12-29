import type { Dato } from '../tipos'
import biblioteca from '../imagenes/biblioteca.png'
import buscador from '../imagenes/buscador.png'
import cola from '../imagenes/cola.png'
import editor from '../imagenes/editor.png'
import lineaDeTiempo from '../imagenes/linea-de-tiempo.png'
import reproductor from '../imagenes/reproductor.png'

export const DETALLES = [
  {
    id: 'canciones',
    titulo: 'Convierte tus canciones en karaoke',
    imagen: biblioteca,
    alt: 'Biblioteca de Shinobi Karaoke con nueve canciones y sus portadas',
    parrafos: [
      'Elige un archivo, pega un enlace de YouTube o búscalo desde la app. Shinobi Karaoke separa la voz de la música en tu propio equipo.',
      'Las canciones instrumentales van directo a la letra, y los karaokes que ya vienen en video se reproducen tal cual.'
    ]
  },
  {
    id: 'letra',
    titulo: 'La letra, a tiempo',
    imagen: lineaDeTiempo,
    alt: 'Editor con la línea de tiempo y un carril para cada cantante',
    parrafos: [
      'La app busca la letra y la pone a tiempo por ti. Tú la revisas: marca las líneas dudosas y te lleva de una en otra.',
      'En la línea de tiempo mueves cada línea a su sitio. Para las difíciles, el editor preciso marca palabra por palabra a media velocidad.'
    ]
  },
  {
    id: 'fiesta',
    titulo: 'La sala de tu fiesta',
    imagen: cola,
    alt: 'Cola de reproducción con la sala abierta, quién canta y los controles de la otra pantalla',
    parrafos: [
      'Tus invitados escanean un código QR y piden canciones desde el celular, en la misma wifi. Puedes aprobarlas una por una.',
      'La letra va a la tele o al proyector mientras tú manejas la cola, el volumen y la voz guía desde tu pantalla.'
    ]
  },
  {
    id: 'estilo',
    titulo: 'Tu propio estilo',
    imagen: editor,
    alt: 'Pestaña de estilo del editor con una imagen de fondo detrás de la letra',
    parrafos: [
      'Pon una imagen o un video de fondo, elige colores, tipo de letra y cómo cambian las líneas. El contorno y el fondo de lectura ayudan a leer sobre cualquier imagen.',
      'Guarda el resultado como tema y aplícalo a un artista, un álbum o varias canciones.'
    ]
  },
  {
    id: 'cantantes',
    titulo: 'Dúos, grupos y coros',
    imagen: reproductor,
    alt: 'Reproductor a pantalla completa: canta Ana y la insignia de Luis avisa que entra enseguida',
    parrafos: [
      'Hasta cuatro cantantes, cada uno con su nombre, su color y su zona. Dos segundos antes de cada entrada, la insignia se enciende.',
      'En los coros puedes dejar la voz original de fondo, y dos personas pueden cantar a la vez líneas distintas.'
    ]
  },
  {
    id: 'biblioteca',
    titulo: 'Encuentra cualquier canción',
    imagen: buscador,
    alt: 'Biblioteca con una búsqueda que encuentra tres canciones por un verso',
    parrafos: [
      'Busca por título, artista, álbum o por un verso que recuerdes.',
      'Crea listas, marca favoritas, filtra por etiquetas y añade hasta 50 canciones de una lista de YouTube.'
    ]
  }
]

export const OTRAS: Dato[] = [
  {
    titulo: 'Voz guía',
    texto: 'Sube o baja la voz original mientras cantas, si aún no te sabes la canción.'
  },
  {
    titulo: 'Música entre canciones',
    texto: 'Una lista o tus favoritas suenan en la otra pantalla mientras nadie canta.'
  },
  { titulo: 'Exportar a video', texto: 'Guarda el karaoke como video para verlo sin la app.' },
  {
    titulo: 'Cantadas hace poco',
    texto: 'Qué se cantó, cuándo y quién. Se guarda solo en tu equipo.'
  },
  {
    titulo: 'Canciones ligeras',
    texto: 'Unos 14 MB por canción si viene de YouTube, MP3, M4A u OGG.'
  },
  { titulo: 'Copias de seguridad', texto: 'Un solo archivo con tus canciones, temas y ajustes.' },
  {
    titulo: 'Letra en .lrc',
    texto: 'Exporta la letra sincronizada para usarla en otros reproductores.'
  },
  { titulo: 'En tu computadora', texto: 'Tus canciones se preparan y se guardan en tu equipo.' }
]
