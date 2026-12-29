// La letra avanza sola mientras está a la vista. Sin sonido ni dependencias.
type Voz = 'A' | 'L'
interface Cantante {
  nombre: string
  color: string
  /** Para fondos claros. */
  oscuro: string
}
const CANTANTES: Record<Voz, Cantante> = {
  A: { nombre: 'Ana', color: '#ffd400', oscuro: '#a3122a' },
  L: { nombre: 'Luis', color: '#35c6e8', oscuro: '#006a86' }
}
const LETRA: [Voz, string][] = [
  ['A', 'Se enciende la noche en la ciudad'],
  ['L', 'y el tejado empieza a cantar'],
  ['A', 'Nadie nos oye llegar'],
  ['L', 'pero todos van a corear']
]
const DURA = 3400
const PASO = DURA + 500
const TOTAL = PASO * LETRA.length
/** La insignia se enciende este tiempo antes de entrar. */
const AVISO = 2000

const escenario = document.getElementById('escenario')!
const lineas = document.getElementById('lineas')!
const pausa = document.getElementById('pausa')!
let t = 1900
let ultimo: number | null = null
let visible = false
let pagina = -1
let andando = !matchMedia('(prefers-reduced-motion: reduce)').matches

function crearLinea([voz, texto]: [Voz, string]): HTMLElement {
  const fila = document.createElement('div')
  const insignia = document.createElement('i')
  const letra = document.createElement('span')
  fila.dataset.voz = voz
  insignia.textContent = CANTANTES[voz].nombre
  letra.textContent = texto
  fila.append(insignia, letra)
  return fila
}

function pintar(): void {
  const actual = Math.floor(t / (PASO * 2))
  const solo = escenario.dataset.cantan === 'solo'
  const tono = escenario.dataset.fondo === 'papel' ? 'oscuro' : 'color'
  if (actual !== pagina) {
    pagina = actual
    lineas.replaceChildren(...LETRA.slice(actual * 2, actual * 2 + 2).map(crearLinea))
  }
  ;[...lineas.children].forEach((hija, i) => {
    const fila = hija as HTMLElement
    const inicio = (actual * 2 + i) * PASO
    const avance = (t - inicio) / DURA
    fila.style.setProperty('--voz', CANTANTES[solo ? 'A' : (fila.dataset.voz as Voz)][tono])
    fila.style.setProperty('--avance', `${Math.min(1, Math.max(0, avance)) * 100}%`)
    fila.className =
      avance >= 0 && avance <= 1.1 ? 'canta' : avance < 0 && t > inicio - AVISO ? 'entra' : ''
  })
}

function cuadro(ahora: number): void {
  if (!andando || !visible) {
    ultimo = null
    return
  }
  if (ultimo !== null) t = (t + Math.min(100, ahora - ultimo)) % TOTAL
  ultimo = ahora
  pintar()
  requestAnimationFrame(cuadro)
}
const arrancar = (): void => {
  if (andando && visible && ultimo === null) requestAnimationFrame(cuadro)
}
const rotular = (): void => {
  pausa.textContent = andando ? 'Pausar' : 'Reproducir'
}

pausa.addEventListener('click', () => {
  andando = !andando
  rotular()
  arrancar()
})
for (const boton of document.querySelectorAll<HTMLButtonElement>('[data-opcion]')) {
  boton.addEventListener('click', () => {
    for (const otro of boton.parentElement!.children)
      otro.setAttribute('aria-pressed', String(otro === boton))
    escenario.dataset[boton.dataset.opcion!] = boton.value
    pintar()
  })
}
new IntersectionObserver((vistos) => {
  visible = vistos.at(-1)!.isIntersecting
  arrancar()
}).observe(escenario)
rotular()
pintar()
