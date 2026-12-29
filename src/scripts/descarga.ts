/** Sistema de quien visita, si la app funciona en él. Un iPad se presenta como Mac: se reconoce por el tacto. */
const agente = navigator.userAgent
export const esMovil =
  /Android|iPhone|iPad|Mobile/i.test(agente) || (/Mac/.test(agente) && navigator.maxTouchPoints > 1)
export const sistema = esMovil
  ? null
  : /Windows/.test(agente)
    ? 'windows'
    : /Mac/.test(agente)
      ? 'mac'
      : null
