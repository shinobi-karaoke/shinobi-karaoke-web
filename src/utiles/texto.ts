const FECHA = new Intl.DateTimeFormat('es', { dateStyle: 'long', timeZone: 'UTC' })

/** «2026-12-27» → «27 de diciembre de 2026». */
export const fechaLarga = (dia: string): string => FECHA.format(new Date(`${dia}T00:00:00Z`))

/** Convierte `[texto](dirección)` en enlaces. Solo para los textos de `datos/`, que son nuestros. */
export const conEnlaces = (texto: string): string =>
  texto.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
