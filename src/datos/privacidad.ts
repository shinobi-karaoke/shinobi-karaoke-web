import type { Dato } from '../tipos'

/** Al cambiar el contenido, cambia también esta fecha. */
export const ACTUALIZADO = '2026-12-29'

/** Conexiones de la app de escritorio. Se comprueban contra su código en cada versión. */
export const CONEXIONES: Dato[] = [
  {
    titulo: 'Al preparar la aplicación',
    texto:
      'Se descarga el motor de audio desde GitHub, Hugging Face, PyPI y PyTorch. Puede repetirse si una versión nueva lo cambia.'
  },
  {
    titulo: 'Al buscar una letra',
    texto:
      'Se envían a LRCLIB el título, el artista, el álbum y la duración de la canción. La búsqueda automática se puede desactivar en Ajustes.'
  },
  {
    titulo: 'Al usar YouTube',
    texto:
      'YouTube recibe las búsquedas y las solicitudes de video que haga usted o que hagan sus invitados desde una sala.'
  },
  {
    titulo: 'Al comprobar si hay versiones nuevas',
    texto:
      'Se consulta a GitHub, como máximo una vez al día, con el nombre y la versión de la aplicación. Se puede desactivar en Ajustes › Acerca de.'
  }
]
