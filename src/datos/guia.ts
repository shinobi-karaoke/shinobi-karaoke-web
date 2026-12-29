import type { Dato } from '../tipos'
import { LINUX } from './proyecto'

/** El texto admite enlaces: `[texto](dirección)`. */
export const PREGUNTAS: Dato[] = [
  {
    titulo: '¿De verdad es gratis?',
    texto:
      'Sí. Shinobi Karaoke es software libre con licencia GPL-3.0: puedes usarlo, estudiarlo, modificarlo y compartirlo. Descargarlo y usarlo no cuesta nada.'
  },
  {
    titulo: '¿Cómo quito la voz de una canción?',
    texto:
      'Añade la canción y la app la divide en voz e instrumental. Lo hace en tu computadora, sin subirla a ningún servidor.'
  },
  {
    titulo: '¿Cuánto tarda en preparar una canción?',
    texto:
      'Depende de tu equipo. En una MacBook Air M1, separar la voz lleva poco más de un minuto por cada minuto de canción. Una tarjeta NVIDIA con 4 GB o más acelera el proceso.'
  },
  {
    titulo: '¿Funciona sin internet?',
    texto:
      'Sí, después de la primera instalación. Solo la necesitas para usar YouTube, buscar letras o descargar versiones nuevas.'
  },
  {
    titulo: 'Mis invitados no pueden entrar a la sala',
    texto:
      'Comprueba que el celular está en la misma wifi que tu computadora y que aceptaste el permiso de red de Windows o macOS. Las redes de hoteles, empresas o invitados suelen aislar los equipos: ahí no funciona.'
  },
  {
    titulo: '¿Puedo usar cualquier canción?',
    texto:
      'Usa canciones que tengas derecho a utilizar. La app es para uso personal y no comparte ni publica nada por ti.'
  },
  {
    titulo: '¿Y si tengo Linux o un Mac con Intel?',
    texto: `Para Linux, la última versión es la [${LINUX.version}](${LINUX.href}): sigue disponible, pero ya no se desarrolla. Los Mac con Intel no son compatibles.`
  },
  {
    titulo: '¿Qué datos salen de mi computadora?',
    texto:
      'El audio se procesa en tu equipo. Algunas funciones, como buscar letras o usar YouTube, se conectan a servicios de terceros: la [política de privacidad](/privacidad) explica cuáles y qué reciben.'
  },
  {
    titulo: '¿Se borran mis canciones si desinstalo la app?',
    texto: 'No. Tu biblioteca se queda en la carpeta de datos y sigue ahí si vuelves a instalarla.'
  }
]

export const ATAJOS = [
  { teclas: ['Espacio'], accion: 'Reproducir o pausar' },
  { teclas: ['←', '→'], accion: 'Retroceder o avanzar 5 segundos' },
  { teclas: ['↑', '↓'], accion: 'Subir o bajar el volumen' },
  { teclas: ['V'], accion: 'Quitar o poner la voz guía' },
  { teclas: ['Mayús', '↑', '↓'], accion: 'Subir o bajar la voz guía', combinada: true },
  { teclas: ['Inicio'], accion: 'Volver al principio' },
  { teclas: ['F'], accion: 'Pantalla completa' },
  { teclas: ['Esc'], accion: 'Salir' },
  { teclas: ['F1'], accion: 'Ver todos los atajos' }
]
