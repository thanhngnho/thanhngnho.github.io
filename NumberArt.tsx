import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react'

const names = ['Trefoil knot', 'Ripple torus', 'Figure eight']
const samples = [
  [315, 51],
  [250, 66],
  [252, 50],
]
const notes = [
  ['Why the knot?', 'I wondered if I could tie one with numbers.'],
  [
    'Count the ripples.',
    'One trip around this ring takes you over five waves.',
  ],
  ['Look closely.', 'Turn the eight on its side. The two strands never touch.'],
]
type V = [number, number, number]
const { sin, cos, PI, hypot } = Math
const unit = ([x, y, z]: V): V => {
  const r = hypot(x, y, z)
  return [x / r, y / r, z / r]
}
const cross = ([x, y, z]: V, [a, b, c]: V): V => [
  y * c - z * b,
  z * a - x * c,
  x * b - y * a,
]
function path(t: number, k: number): V {
  if (k === 0)
    return [
      sin(t) + 2 * sin(2 * t),
      cos(t) - 2 * cos(2 * t),
      -1.15 * sin(3 * t),
    ]
  if (k === 1) return [2.65 * cos(t), 2.45 * sin(t), 0.63 * cos(5 * t)]
  return [2.95 * cos(t), 1.92 * sin(2 * t), 1.4 * sin(t)]
}
function rotate([x, y, z]: V, a: number, b: number, c: number): V {
  const v = x * cos(a) + z * sin(a),
    w = z * cos(a) - x * sin(a)
  const h = y * cos(b) - w * sin(b)
  return [
    cos(c) * v - h * sin(c),
    sin(c) * v + h * cos(c),
    w * cos(b) + y * sin(b),
  ]
}

// Sample a ring of digits around each point on a 3D curve.
function shape(k: number) {
  const points: { p: V; n: V; d: number }[] = []
  const [N, M] = samples[k]
  let seed = 2029
  for (let i = 0; i < N; i++) {
    const t = (2 * PI * i) / N,
      p = path(t, k),
      q = path(t + 0.0001, k)
    const T = unit([q[0] - p[0], q[1] - p[1], q[2] - p[2]])
    const S = unit(cross(T, [0, 0, 1])),
      B = cross(S, T)
    const radius = k === 1 ? 1.01 : k === 2 ? 0.74 : 0.715
    for (let j = 0; j < M; j++) {
      const angle = (2 * PI * j) / M
      const n = S.map((v, u) => v * cos(angle) + B[u] * sin(angle)) as V
      seed = (1664525 * seed + 1013904223) >>> 0
      points.push({
        p: p.map((x, l) => x + radius * n[l]) as V,
        n,
        d: Math.floor((seed / 4294967296) * 10),
      })
    }
  }
  return points
}
function render(canvas: HTMLCanvasElement, k: number) {
  const ctx = canvas.getContext('2d')!
  const points = shape(k)
  // Cache glyphs. Sorting them in depth keeps distant strands behind the nearer ones.
  const tile = document.createElement('canvas')
  tile.width = 10 * 32
  tile.height = 32
  const tc = tile.getContext('2d')!
  tc.font = 'bold 27px monospace'
  tc.fillStyle = '#81152f'
  tc.textAlign = 'center'
  tc.textBaseline = 'middle'
  for (let i = 0; i < 10; i++) tc.fillText(String(i), i * 32 + 16, 17)
  let scale = 1,
    move = 0,
    tilt = 0
  const base = [
    [0.16, -0.21, -0.35],
    [0.17, 0.84, -0.31],
    [0.02, 0.08, -0.36],
  ][k]
  function draw() {
    const a = base[0] + move,
      b = base[1] + tilt,
      c = base[2]
    ctx.setTransform(scale, 0, 0, scale, 0, 0)
    ctx.clearRect(0, 0, 570, 440)
    let x1 = 10,
      x2 = -10,
      y1 = 10,
      y2 = -10
    const pts = []
    for (const { p, n, d } of points) {
      const [x, y, z] = rotate(p, a, b, c)
      x1 = Math.min(x, x1)
      x2 = Math.max(x, x2)
      y1 = Math.min(y, y1)
      y2 = Math.max(y, y2)
      const [i, j, f] = rotate(n, a, b, c)
      if (f > 0.025) pts.push({ x, y, z, i, j, f, d })
    }
    const zoom = Math.min(535 / (x2 - x1), 419 / (y2 - y1))
    const sx = 285 - (x2 + x1) * 0.5 * zoom,
      sy = 220 - (y2 + y1) * 0.5 * zoom
    // A small depth buffer culls rear surfaces where the knot crosses itself.
    const depth = new Float32Array(570 * 440).fill(-10)
    for (const p of pts) {
      const x = Math.round(p.x * zoom + sx),
        y = Math.round(p.y * zoom + sy)
      for (let j = -4; j <= 4; j++) {
        let id = (y + j) * 570 + x - 4
        for (let i = -4; i <= 4; i++, id++) if (p.z > depth[id]) depth[id] = p.z
      }
    }
    for (const p of pts) {
      const x = p.x * zoom + sx,
        y = p.y * zoom + sy
      if (p.z < depth[Math.round(y) * 570 + Math.round(x)] - 0.46) continue
      const light = -p.i * 0.45 - p.j * 0.58 + p.f * 0.41
      const sz = (0.149 + 0.017 * p.f) * zoom
      ctx.globalAlpha = Math.min(
        0.98,
        Math.max(0.32, 0.82 - 0.28 * light + p.z * 0.095),
      )
      ctx.drawImage(tile, p.d * 32, 0, 32, 32, x - sz / 2, y - sz / 2, sz, sz)
    }
    ctx.globalAlpha = 1
  }
  let frame = 0
  function paint() {
    if (!frame)
      frame = requestAnimationFrame(() => {
        frame = 0
        draw()
      })
  }
  function resize() {
    scale = Math.min(
      3,
      Math.max(1.6, (devicePixelRatio * canvas.clientWidth) / 570),
    )
    canvas.width = Math.ceil(570 * scale)
    canvas.height = Math.ceil(440 * scale)
    paint()
  }
  const ro = new ResizeObserver(resize)
  ro.observe(canvas)
  resize()
  let last: V | undefined
  function start(e: PointerEvent) {
    if (e.button !== 0) return
    canvas.setPointerCapture(e.pointerId)
    last = [e.clientX, e.clientY, e.pointerId]
  }
  function drag(e: PointerEvent) {
    if (!last || last[2] !== e.pointerId) return
    move += (e.clientX - last[0]) * 0.01
    tilt -= (e.clientY - last[1]) * 0.01
    last = [e.clientX, e.clientY, e.pointerId]
    paint()
  }
  function end() {
    last = undefined
  }
  function key(e: KeyboardEvent) {
    if (
      !['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown', 'Home'].includes(
        e.key,
      )
    )
      return
    e.preventDefault()
    if (e.key === 'Home') move = tilt = 0
    move += e.key === 'ArrowRight' ? 0.17 : e.key === 'ArrowLeft' ? -0.17 : 0
    tilt += e.key === 'ArrowUp' ? 0.17 : e.key === 'ArrowDown' ? -0.17 : 0
    paint()
  }
  canvas.addEventListener('pointerdown', start)
  canvas.addEventListener('pointermove', drag)
  canvas.addEventListener('lostpointercapture', end)
  canvas.addEventListener('keydown', key)
  return () => {
    ro.disconnect()
    cancelAnimationFrame(frame)
    canvas.removeEventListener('pointerdown', start)
    canvas.removeEventListener('pointermove', drag)
    canvas.removeEventListener('lostpointercapture', end)
    canvas.removeEventListener('keydown', key)
  }
}
export function NumberArt() {
  const [k, set] = useState(0),
    [reset, resetTo] = useState(0),
    ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => render(ref.current!, k), [k, reset])
  const digits = (samples[k][0] * samples[k][1]).toLocaleString('en-US')
  return (
    <figure className="figure">
      <div className="plot">
        <canvas
          ref={ref}
          role="img"
          title="Drag to rotate"
          tabIndex={0}
          aria-label={
            names[k] +
            ' made of digits. Drag or use arrow keys to rotate. Home resets.'
          }
        />
        <button
          className="reset"
          onClick={() => resetTo((x) => x + 1)}
          aria-label="Reset rotation"
          title="Reset rotation"
        >
          <RotateCcw size={14} />
        </button>
      </div>
      <figcaption>
        <button aria-label="Previous shape" onClick={() => set((k + 2) % 3)}>
          <ArrowLeft />
        </button>
        <span aria-live="polite">
          {names[k]} <span className="rotate-hint">Drag to rotate</span>
        </span>
        <button aria-label="Next shape" onClick={() => set((k + 1) % 3)}>
          <ArrowRight />
        </button>
      </figcaption>
      <p className="art-note" aria-live="polite">
        <strong>{notes[k][0]}</strong> {notes[k][1]}
        {k === 0 && <> {digits} digits later, I did.</>}
      </p>
    </figure>
  )
}
