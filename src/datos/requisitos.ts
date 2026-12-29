export const COLUMNAS = ['Windows, mínimo', 'Windows, recomendado', 'Mac'] as const

/** Un valor por columna, en el mismo orden. En Mac, el mínimo ya va bien: no hay recomendado aparte. */
export const REQUISITOS: { nombre: string; valores: [string, string, string] }[] = [
  {
    nombre: 'Sistema',
    valores: ['Windows 10 de 64 bits', 'Windows 11 de 64 bits', 'macOS 14 Sonoma o posterior']
  },
  {
    nombre: 'Procesador',
    valores: ['x64 (Intel o AMD)', 'x64 (Intel o AMD)', 'Chip Apple M1 o posterior']
  },
  { nombre: 'Memoria', valores: ['8 GB', '16 GB', '8 GB'] },
  {
    nombre: 'Tarjeta gráfica',
    valores: ['No hace falta', 'NVIDIA con 4 GB o más', 'La del chip Apple']
  },
  // Lo que exige la app para prepararse (4 GB, o 10 GB con NVIDIA) más 1 GB para canciones.
  { nombre: 'Espacio libre', valores: ['5 GB', '11 GB', '5 GB'] },
  {
    nombre: 'Internet',
    valores: [
      'Para la preparación inicial',
      'Para la preparación inicial',
      'Para la preparación inicial'
    ]
  }
]
