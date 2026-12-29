// Fondos animados. La portada elige uno al azar en cada visita; las demás páginas usan el ecualizador.
// Cada fondo dibuja en función del tiempo, sin acumular estado, y se detiene fuera de la vista.
const lienzoFondo = document.querySelector<HTMLCanvasElement>('[data-fondo-animado]')
if (lienzoFondo) {
  const lienzo = lienzoFondo,
    c = lienzo.getContext('2d')!,
    ninja = document.querySelector('[data-ninja]'),
    ventana = document.querySelector('[data-ventana]')
  const TAU = Math.PI * 2
  const azar = (n: number) => {
    const v = Math.sin(n * 127.1 + 11.7) * 43758.5453
    return v - Math.floor(v)
  }
  const mod = (a: number, n: number) => ((a % n) + n) % n
  let W = 0,
    H = 0,
    nx = 0,
    ny = 0,
    nr = 0,
    suelo = 0,
    t = 6,
    antes: number | null = null,
    visible = true,
    elegido = 'ecualizador'
  const andando = !matchMedia('(prefers-reduced-motion: reduce)').matches

  const estrellas = (n: number, vel: number, brillo: number) => {
    for (let i = 0; i < n; i++) {
      const capa = 0.3 + azar(i) * 0.7
      const x = mod(azar(i + 500) * (W + 40) - t * vel * capa, W + 40) - 20,
        y = azar(i + 900) * H
      c.globalAlpha = brillo * capa * (0.65 + 0.35 * Math.sin(t * (0.8 + azar(i + 3) * 1.6) + i))
      c.fillStyle = i % 7 ? '#f2f3f7' : '#ff9aa1'
      c.beginPath()
      c.arc(x, y, 0.5 + capa * 1.3, 0, TAU)
      c.fill()
    }
    c.globalAlpha = 1
  }
  const brillo = (x: number, y: number, r: number, color: string, a: number) => {
    const g = c.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, `rgba(${color},${a})`)
    g.addColorStop(1, `rgba(${color},0)`)
    c.fillStyle = g
    c.fillRect(x - r, y - r, r * 2, r * 2)
  }

  function luna() {
    estrellas(Math.min(170, W / 7), 14, 1)
    // Estrella fugaz: una cada 7 s, por un lugar distinto
    const n = Math.floor(t / 7),
      f = (t % 7) / 0.9
    if (f < 1) {
      const x = W * (0.25 + azar(n) * 0.7) - f * 320,
        y = 90 + azar(n + 40) * 170 + f * 130
      const g = c.createLinearGradient(x, y, x + 130, y - 53)
      g.addColorStop(0, `rgba(255,255,255,${Math.sin(f * Math.PI)})`)
      g.addColorStop(1, 'rgba(255,255,255,0)')
      c.strokeStyle = g
      c.lineWidth = 2
      c.beginPath()
      c.moveTo(x, y)
      c.lineTo(x + 130, y - 53)
      c.stroke()
    }
    const r = nr * 1.25,
      y = ny + Math.sin(t * 0.25) * 5
    brillo(nx, y, r * 2.1, '240,67,78', 0.34)
    const g = c.createRadialGradient(nx - r * 0.3, y - r * 0.4, 0, nx, y, r)
    g.addColorStop(0, '#f0434e')
    g.addColorStop(1, '#a8121d')
    c.fillStyle = g
    c.beginPath()
    c.arc(nx, y, r, 0, TAU)
    c.fill()
    c.save()
    c.beginPath()
    c.arc(nx, y, r, 0, TAU)
    c.clip()
    c.fillStyle = 'rgba(120,10,20,.32)'
    for (const [a, b, d] of [
      [-0.45, -0.35, 0.17],
      [0.3, -0.55, 0.1],
      [0.55, 0.05, 0.2],
      [-0.6, 0.3, 0.12],
      [0.1, 0.45, 0.14]
    ] as const) {
      c.beginPath()
      c.arc(nx + a * r, y + b * r, d * r, 0, TAU)
      c.fill()
    }
    c.restore()
    // Nubes finas que pasan por delante de la luna
    for (let i = 0; i < 4; i++) {
      const w = r * (1.3 + azar(i) * 0.9),
        x = mod(azar(i + 7) * (W + w * 2) + t * (9 + i * 4), W + w * 2) - w,
        h = y + (i / 3 - 0.35) * r * 1.1
      c.fillStyle = i % 2 ? 'rgba(20,10,18,.62)' : 'rgba(62,17,29,.7)'
      c.beginPath()
      c.ellipse(x, h, w / 2, r * 0.055, 0, 0, TAU)
      c.ellipse(x + w * 0.12, h - r * 0.05, w * 0.27, r * 0.07, 0, 0, TAU)
      c.fill()
    }
  }

  function ecualizador() {
    const paso = W < 600 ? 11 : 16,
      n = Math.ceil(W / paso / 2) + 1
    brillo(W / 2, suelo, W * 0.5, '200,48,59', 0.3)
    for (let i = 0; i < n; i++)
      for (const lado of i ? [-1, 1] : [1]) {
        const pulso = Math.pow(Math.abs(Math.sin(t * 1.9 - i * 0.09)), 3)
        const v =
          0.18 +
          0.4 * Math.abs(Math.sin(t * (1.1 + azar(i) * 1.5) + azar(i + 60) * 9)) +
          0.42 * pulso
        const h = v * (90 + (i / n) * H * 0.34),
          x = W / 2 + lado * i * paso - paso * 0.3
        const g = c.createLinearGradient(0, suelo - h, 0, suelo + h * 0.7)
        g.addColorStop(0, 'rgba(255,112,121,.95)')
        g.addColorStop(0.55, 'rgba(200,48,59,.6)')
        g.addColorStop(1, 'rgba(200,48,59,0)')
        c.fillStyle = g
        c.beginPath()
        c.roundRect(x, suelo - h, paso * 0.6, h * 1.7, paso * 0.3)
        c.fill()
      }
  }

  // En las páginas interiores crece hacia la derecha, para dejar limpio el título
  function ecualizadorLateral() {
    const paso = W < 600 ? 11 : 16,
      n = Math.ceil(W / paso)
    brillo(W * 0.85, suelo, W * 0.4, '200,48,59', 0.3)
    for (let i = 0; i < n; i++) {
      const u = i / n,
        pulso = Math.pow(Math.abs(Math.sin(t * 1.9 - (n - i) * 0.09)), 3)
      const v =
        0.18 + 0.4 * Math.abs(Math.sin(t * (1.1 + azar(i) * 1.5) + azar(i + 60) * 9)) + 0.42 * pulso
      const h = v * (16 + u * u * (suelo - 100) * (W < 600 ? 0.45 : 0.85))
      const g = c.createLinearGradient(0, suelo - h, 0, suelo)
      g.addColorStop(0, `rgba(255,112,121,${0.25 + u * 0.65})`)
      g.addColorStop(1, `rgba(200,48,59,${0.08 + u * 0.3})`)
      c.fillStyle = g
      c.beginPath()
      c.roundRect(i * paso, suelo - h, paso * 0.6, h + 4, [paso * 0.3, paso * 0.3, 0, 0])
      c.fill()
    }
  }

  function luces() {
    c.globalCompositeOperation = 'lighter'
    const focos = [
      [0.06, 0.55, '240,67,78'],
      [0.3, 0.38, '150,110,255'],
      [0.7, 0.44, '53,198,232'],
      [0.94, 0.5, '240,67,78']
    ] as const
    focos.forEach(([px, vel, color], i) => {
      const x = W * px,
        a = Math.sin(t * vel + i * 1.9) * 0.42 + (0.5 - px) * 0.75,
        L = H * 1.15,
        m = 0.1
      const g = c.createRadialGradient(x, -30, 0, x, -30, L)
      g.addColorStop(0, `rgba(${color},.3)`)
      g.addColorStop(0.5, `rgba(${color},.09)`)
      g.addColorStop(1, `rgba(${color},0)`)
      c.fillStyle = g
      for (const k of [1, 0.55]) {
        c.beginPath()
        c.moveTo(x, -30)
        c.lineTo(x + Math.sin(a - m * k) * L, Math.cos(a - m * k) * L)
        c.lineTo(x + Math.sin(a + m * k) * L, Math.cos(a + m * k) * L)
        c.fill()
      }
    })
    c.globalCompositeOperation = 'source-over'
    for (let i = 0; i < 70; i++) {
      const x = azar(i) * W + Math.sin(t * 0.4 + i) * 18,
        y = mod(azar(i + 200) * H - t * (6 + azar(i + 9) * 14), H)
      c.globalAlpha = 0.12 + 0.4 * Math.abs(Math.sin(t * 0.7 + i * 2))
      c.fillStyle = '#fff'
      c.beginPath()
      c.arc(x, y, 0.8 + azar(i + 5) * 1.3, 0, TAU)
      c.fill()
    }
    c.globalAlpha = 1
  }

  const control = document.getElementById('selector-de-fondo')
  const FONDOS: Record<string, () => void> = control
    ? { luna, ecualizador, luces }
    : { ecualizador: ecualizadorLateral }
  const dibujar = () => {
    c.clearRect(0, 0, W, H)
    FONDOS[elegido]!()
  }
  const cuadro = (ms: number) => {
    if (!andando || !visible) {
      antes = null
      return
    }
    if (antes !== null) t += Math.min(0.1, (ms - antes) / 1000)
    antes = ms
    dibujar()
    requestAnimationFrame(cuadro)
  }
  const arrancar = () => {
    if (andando && visible && antes === null) {
      antes = performance.now()
      requestAnimationFrame(cuadro)
    }
  }
  const medida = new ResizeObserver(() => {
    const d = Math.min(devicePixelRatio, 1.5),
      o = lienzo.getBoundingClientRect(),
      n = ninja?.getBoundingClientRect()
    W = lienzo.clientWidth
    H = lienzo.clientHeight
    lienzo.width = W * d
    lienzo.height = H * d
    c.setTransform(d, 0, 0, d, 0, 0)
    if (n) {
      nx = n.left - o.left + n.width * 0.45
      ny = n.top - o.top + n.height * 0.5
      nr = n.height * 0.62
    }
    suelo = ventana ? ventana.getBoundingClientRect().top - o.top + 40 : H
    dibujar()
  })
  medida.observe(lienzo)
  const vista = new IntersectionObserver((vistos) => {
    visible = vistos.at(-1)!.isIntersecting
    arrancar()
  })
  vista.observe(lienzo)

  if (control) {
    const botones = [...control.querySelectorAll<HTMLButtonElement>('[data-fondo]')]
    const elegir = (id: string) => {
      elegido = id
      for (const b of botones) b.setAttribute('aria-pressed', String(b.dataset.fondo === id))
      try {
        localStorage.setItem('fondo', id)
      } catch {
        /* sin almacenamiento: solo puede repetirse */
      }
      dibujar()
    }
    for (const b of botones) b.onclick = () => elegir(b.dataset.fondo!)
    // Al azar en cada visita, sin repetir el último
    let ultimo: string | null = null
    try {
      ultimo = localStorage.getItem('fondo')
    } catch {
      /* igual */
    }
    const otros = Object.keys(FONDOS).filter((id) => id !== ultimo)
    elegir(otros[Math.floor(Math.random() * otros.length)]!)
  }
  arrancar()
}

export {}
