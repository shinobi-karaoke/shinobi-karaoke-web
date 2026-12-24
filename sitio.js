// Sin dependencias ni rastreo: la demostración, las ondas y la descarga según el sistema.
{
  const $ = (id) => document.getElementById(id)

  // --- Menú en pantallas chicas ---
  const menu = $('menu'), abrir = $('abrir-menu')
  const mostrar = (si) => { menu.classList.toggle('abierto', si); abrir.setAttribute('aria-expanded', String(si)) }
  abrir.onclick = () => mostrar(!menu.classList.contains('abierto'))
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('abierto')) { mostrar(false); abrir.focus() } })

  // --- Descarga recomendada según el sistema ---
  const agente = navigator.userAgent
  const movil = /Android|iPhone|iPad|Mobile/i.test(agente) || (/Mac/.test(agente) && navigator.maxTouchPoints > 1)
  const so = movil ? null : /Windows/.test(agente) ? 'windows' : /Mac/.test(agente) ? 'mac' : null
  const principal = $('descarga-principal')
  if (so) {
    document.querySelector(`[data-so=${so}]`)?.classList.add('tuyo')
    if (principal) principal.textContent = so === 'windows' ? 'Descargar para Windows' : 'Descargar para Mac'
  } else if (movil && principal) $('nota-sistema').textContent = 'Es una app de escritorio: descárgala desde una computadora con Windows o un Mac con chip Apple.'
}

// Solo en la portada
if (document.getElementById('escenario')) {
  const $ = (id) => document.getElementById(id)

  // --- Demostración ---
  const CANTANTES = { A: ['Ana', '#ffd400', '#a3122a'], L: ['Luis', '#35c6e8', '#006a86'] }
  const LETRA = [['A', 'Se enciende la noche en la ciudad'], ['L', 'y el tejado empieza a cantar'], ['A', 'Nadie nos oye llegar'], ['L', 'pero todos van a corear']]
  const DURA = 3400, ENTRE = 500, PASO = DURA + ENTRE, TOTAL = PASO * LETRA.length
  const escena = $('escenario'), lineas = $('lineas')
  let t = 1900, ultimo = null, visible = false, pagina = -1
  let andando = !matchMedia('(prefers-reduced-motion: reduce)').matches

  function pintar() {
    const p = Math.floor(t / (PASO * 2)), claro = escena.dataset.fondo === 'papel', solo = 'solo' in escena.dataset
    if (p !== pagina) {
      pagina = p
      lineas.replaceChildren(...LETRA.slice(p * 2, p * 2 + 2).map(([q, texto]) => {
        const fila = document.createElement('div'), marca = document.createElement('i'), s = document.createElement('span')
        marca.textContent = CANTANTES[q][0]; s.textContent = texto; fila.className = 'ln'; fila.dataset.q = q
        fila.append(marca, s)
        return fila
      }))
    }
    ;[...lineas.children].forEach((fila, i) => {
      const inicio = (p * 2 + i) * PASO, x = (t - inicio) / DURA
      fila.style.setProperty('--q', CANTANTES[solo ? 'A' : fila.dataset.q][claro ? 2 : 1])
      fila.style.setProperty('--p', `${Math.min(1, Math.max(0, x)) * 100}%`)
      fila.className = `ln ${x >= 0 && x <= 1.1 ? 'canta' : x < 0 && t > inicio - 2000 ? 'entra' : ''}`
    })
  }
  function cuadro(ahora) {
    if (!andando || !visible) { ultimo = null; return }
    if (ultimo !== null) t = (t + Math.min(100, ahora - ultimo)) % TOTAL
    ultimo = ahora
    pintar()
    requestAnimationFrame(cuadro)
  }
  const boton = () => { $('pausa').textContent = andando ? 'Pausar' : 'Reproducir' }
  const arrancar = () => { if (andando && visible && ultimo === null) requestAnimationFrame(cuadro) }
  $('pausa').onclick = () => { andando = !andando; boton(); arrancar() }
  const vigia = new IntersectionObserver(([e]) => { visible = e.isIntersecting; arrancar() })
  vigia.observe(escena)

  function opciones(id, lista, elegida, alElegir) {
    const botones = lista.map(([valor, nombre]) => {
      const b = document.createElement('button')
      b.type = 'button'; b.className = 'mando'; b.textContent = nombre
      b.setAttribute('aria-pressed', String(valor === elegida))
      b.onclick = () => { botones.forEach((o) => o.setAttribute('aria-pressed', String(o === b))); alElegir(valor); pintar() }
      return b
    })
    $(id).append(...botones)
  }
  opciones('fondos', [['noche', 'Noche'], ['mar', 'Mar'], ['papel', 'Papel'], ['bosque', 'Bosque']], 'noche', (v) => { escena.dataset.fondo = v })
  opciones('letras', [['montserrat', 'Montserrat'], ['oswald', 'Oswald'], ['lora', 'Lora'], ['bangers', 'Bangers']], 'montserrat', (v) => { escena.dataset.letra = v })
  opciones('cantan', [['duo', 'Dúo'], ['solo', 'Una persona']], 'duo', (v) => { if (v === 'solo') escena.dataset.solo = ''; else delete escena.dataset.solo })
  boton(); pintar()

  // --- Ondas de los pasos 1 y 2 ---
  const alto = (i, k) => Math.abs(Math.sin(i * 0.55 * k) * 0.6 + Math.sin(i * 0.21 * k + 1) * 0.4)
  const barras = (y, max, k, color, hueco = () => 1) => Array.from({ length: 50 }, (_, i) => {
    const h = 3 + alto(i, k) * max * hueco(i)
    return `<rect x="${i * 6}" y="${(y - h / 2).toFixed(1)}" width="3.4" height="${h.toFixed(1)}" rx="1.7" fill="${color}"/>`
  }).join('')
  $('onda-mezcla').innerHTML = barras(45, 76, 1, '#f2f3f7')
  $('onda-partida').innerHTML = barras(22, 38, 1.3, '#f0434e', (i) => (i % 17 > 11 ? 0.05 : 1)) + barras(68, 36, 0.8, '#f2f3f7')
}
