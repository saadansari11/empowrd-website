import { useEffect, useRef, useState } from 'react'
import LogomarkLines from './LogomarkLines'

// "Human by design": a pinned, full-viewport sequence driven by scroll.
// 1. A small circular photo grows until it fills the screen and the headline appears.
// 2. The photo shrinks into a pill below the headline as the page turns Cloud Dancer.
// 3. The pill moves to the top right and the four value cards rise in below.
// With reduced motion the section shows the final state without pinning.

const asset = (name: string) => `/assets/${name}`
const italic = 'font-[family-name:var(--serif)] font-normal italic'

const values = [
  { title: 'Judgement', clip: 'judgment', detail: 'AI brings the insight, so your people can make sharper, faster calls.' },
  { title: 'Creativity', clip: 'creativity', detail: 'Less time on tasks means more time for the conversations that build trust.' },
  { title: 'Relationships', clip: 'relationships', detail: 'Time back to listen, collaborate and build trust with colleagues and clients.' },
  { title: 'Meaningful contribution', clip: 'meaningful-contribution', detail: 'AI that lifts every role, so people see the difference their work makes.' },
]

type Box = { x: number; y: number; w: number; h: number; r: number }


// Line drawings for the value cards (Saad: minimal, line and circle strokes only). Still by default; the open card's
// drawing eases into a slow seamless loop and eases back to the still pose when it closes.
const strokeAttrs = { fill: 'none', stroke: '#eb5b27', strokeWidth: 1.5, vectorEffect: 'non-scaling-stroke', strokeLinecap: 'round' } as const
const focusAttrs = { ...strokeAttrs, stroke: '#f0eee9' } as const
type Shape = { tag: 'path' | 'circle'; focus?: boolean; o?: number; at: (t: number, a: number) => Record<string, number | string> }
const TAU = Math.PI * 2
const sin = (t: number, period: number, phase = 0) => Math.sin(t / period * TAU + phase)
const ring = (i: number) => (t: number, a: number) => {
  // Rings drift outwards and fade at the edge, so the loop is seamless; a blends from the still rings.
  const still = [34, 60, 86][i], f = ((t / 6 + i / 3) % 1), r = 14 + f * 76
  return { r: still + (r - still) * a, 'stroke-opacity': ([1, .6, .3][i]) * (1 - a) + (Math.sin(f * Math.PI) * .9) * a }
}
const shapes: Record<string, Shape[]> = {
  // Many inputs narrow to one clear call.
  judgment: [
    { tag: 'path', o: .9, at: (t, a) => { const y1 = 40 + 10 * a * sin(t, 5), y2 = 100 + 8 * a * sin(t, 5, 2.1), y3 = 160 + 10 * a * sin(t, 5, 4.2); return { d: `M30 ${y1}L150 100M30 ${y2}L150 100M30 ${y3}L150 100` } } },
    { tag: 'circle', focus: true, at: (t, a) => ({ cx: 162, cy: 100, r: 12 + 2.5 * a * (sin(t, 5) * .5 + .5) }) },
  ],
  // Overlapping circles: ideas combining into something new.
  creativity: [0, 1, 2].map((i): Shape => ({ tag: 'circle', at: (t, a) => {
    const base = [-135, -45, 90][i] * Math.PI / 180, spin = a * t / 14 * TAU, d = 22.6 * (1 + .18 * a * sin(t, 6))
    return { cx: 100 + Math.cos(base + spin) * d, cy: 94 + Math.sin(base + spin) * d, r: 40 }
  } })).concat([{ tag: 'circle', focus: true, at: () => ({ cx: 100, cy: 94, r: 6 }) }]),
  // Three people, connected.
  relationships: (() => {
    const node = (i: number, t: number, a: number) => { const b = [[50, 62], [150, 62], [100, 152]][i]; return [b[0] + 7 * a * sin(t, 7, i * 2.1), b[1] + 7 * a * sin(t, 7, i * 2.1 + 1.57)] }
    const edge = (p: number[], q: number[]) => { const dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy); return `M${p[0] + dx / l * 11} ${p[1] + dy / l * 11}L${q[0] - dx / l * 11} ${q[1] - dy / l * 11}` }
    return [
      { tag: 'path', o: .9, at: (t, a) => { const [p, q, r] = [0, 1, 2].map((i) => node(i, t, a)); return { d: edge(p, q) + edge(p, r) + edge(q, r) } } } as Shape,
      ...[0, 1, 2].map((i): Shape => ({ tag: 'circle', focus: true, at: (t, a) => { const [cx, cy] = node(i, t, a); return { cx, cy, r: 11 } } })),
    ]
  })(),
  // One contribution that ripples outwards.
  'meaningful-contribution': [
    { tag: 'circle', focus: true, at: () => ({ cx: 100, cy: 100, r: 8 }) },
    ...[0, 1, 2].map((i): Shape => ({ tag: 'circle', at: (t, a) => ({ cx: 100, cy: 100, ...ring(i)(t, a) }) })),
  ],
}

function Drawing({ kind, live, className }: { kind: string; live: boolean; className: string }) {
  const svg = useRef<SVGSVGElement>(null)
  const list = shapes[kind]
  useEffect(() => {
    const el = svg.current
    if (!el) return
    const nodes = [...el.children] as SVGElement[]
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    let amp = Number(el.dataset.amp ?? 0), t = Number(el.dataset.t ?? 0), last = performance.now(), frame = 0
    const target = live && !reduce ? 1 : 0
    const step = (now: number) => {
      const dt = Math.min(.05, (now - last) / 1000)
      last = now
      amp += (target - amp) * Math.min(1, dt * 2.2) // eases in and out over about a second
      if (Math.abs(target - amp) < .002) amp = target
      if (amp > 0) t += dt
      el.dataset.amp = String(amp)
      el.dataset.t = String(t)
      const a = amp * amp * (3 - 2 * amp)
      list.forEach((shape, i) => { for (const [k, v] of Object.entries(shape.at(t, a))) nodes[i]?.setAttribute(k, String(v)) })
      if (amp !== target || target) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [live, list])
  return <svg ref={svg} aria-hidden="true" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid meet" className={className}>
    {list.map((shape, i) => {
      const Tag = shape.tag
      return <Tag key={i} {...(shape.focus ? focusAttrs : strokeAttrs)} strokeOpacity={shape.o} {...(shape.at(0, 0) as object)} />
    })}
  </svg>
}

const clamp = (v: number) => Math.min(1, Math.max(0, v))
const span = (p: number, from: number, to: number) => clamp((p - from) / (to - from))
const ease = (t: number) => (t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const mixBox = (a: Box, b: Box, t: number): Box => ({ x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), w: mix(a.w, b.w, t), h: mix(a.h, b.h, t), r: mix(a.r, b.r, t) })
const mixColor = (a: number[], b: number[], t: number) => `rgb(${a.map((c, i) => Math.round(mix(c, b[i], t))).join(' ')})`

const cloud = [240, 238, 233]
const obsidian = [36, 36, 36]
const blaze = [235, 91, 39]

// Key frames in pixels, from the four Figma frames (1440 x 1034) scaled to the viewport.
function layout(W: number, H: number, headingH: number) {
  const inner = Math.min(W, 1440)
  const pad = Math.min(80, Math.max(24, W * .0556))
  const left = (W - inner) / 2 + pad
  const width = inner - pad * 2
  const wide = W >= 1024
  const top = wide ? Math.max(H * .112, 112) : Math.max(H * .11, 96)
  const below = top + headingH + (wide ? 70 : 24) // 70px from the headline to what sits under it (24px on mobile)
  const bottom = wide ? Math.max(H * .062, 40) : 24
  const dot = wide ? Math.min(185, H * .18) : Math.min(120, H * .15)
  const start: Box = { x: (W - dot) / 2, y: Math.max(H * (wide ? .066 : .05), wide ? 120 : 100), w: dot, h: dot, r: dot / 2 }
  const full: Box = { x: 0, y: 0, w: W, h: H, r: 0 }
  const pillH = Math.min(wide ? H * .5 : H * .3, H - below - bottom)
  const pill: Box = { x: left, y: below, w: width, h: pillH, r: pillH / 2 }
  const cornerW = wide ? width * .412 : width
  const cornerH = wide ? H * .207 : H * .15
  const corner: Box = { x: left + width - cornerW, y: wide ? top : below, w: cornerW, h: cornerH, r: cornerH / 2 }
  const cardsY = wide ? top + headingH + 28 : below + cornerH + 12 // Saad: tighter gap between the headline and the cards
  const cards = { x: left, y: cardsY, w: width, h: H - cardsY - bottom }
  return { start, full, pill, corner, cards, left, wide, top }
}

export default function HumanByDesign() {
  const section = useRef<HTMLElement>(null)
  const photo = useRef<HTMLDivElement>(null)
  const shade = useRef<HTMLDivElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const lead = useRef<HTMLSpanElement>(null)
  const word = useRef<HTMLSpanElement>(null)
  const deck = useRef<HTMLDivElement>(null)
  const cards = useRef<(HTMLDivElement | null)[]>([])
  const [active, setActive] = useState(0)
  const [hovered, setHovered] = useState<number | null>(null)
  const touch = typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [wide, setWide] = useState(() => window.innerWidth >= 1024)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduced(query.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    let frame = 0
    const draw = () => {
      frame = 0
      const el = section.current
      if (!el) return
      const W = el.clientWidth
      const H = window.innerHeight
      const L = layout(W, H, heading.current?.offsetHeight ?? 0)
      setWide(L.wide)
      const scrollable = el.offsetHeight - H
      const p = reduced || scrollable <= 0 ? 1 : clamp(-el.getBoundingClientRect().top / scrollable)

      const grow = ease(span(p, 0, .28))
      const shrink = ease(span(p, .38, .62))
      const move = ease(span(p, .66, .86))
      const box = p < .38 ? mixBox(L.start, L.full, grow) : p < .66 ? mixBox(L.full, L.pill, shrink) : mixBox(L.pill, L.corner, move)

      const ph = photo.current
      if (ph) {
        ph.style.transform = `translate3d(${box.x}px, ${box.y}px, 0)`
        ph.style.width = `${box.w}px`
        ph.style.height = `${box.h}px`
        ph.style.borderRadius = `${box.r}px`
      }
      if (shade.current) shade.current.style.opacity = String(span(p, .12, .28) * (1 - shrink))
      if (heading.current) {
        heading.current.style.left = `${L.left}px`
        heading.current.style.top = `${L.top}px`
        heading.current.style.opacity = String(span(p, .16, .3))
        heading.current.style.transform = `translateY(${(1 - span(p, .16, .3)) * 24}px)`
      }
      // Each headline line stays light while the photo is behind it and darkens as the photo's top edge slides past it.
      const tone = (line: HTMLElement) => p >= .66 ? 1 : clamp((box.y - (L.top + line.offsetTop)) / line.offsetHeight)
      if (lead.current) lead.current.style.color = mixColor(cloud, obsidian, tone(lead.current))
      if (word.current) word.current.style.color = mixColor(cloud, blaze, tone(word.current))
      if (deck.current) {
        deck.current.style.left = `${L.cards.x}px`
        deck.current.style.top = `${L.cards.y}px`
        deck.current.style.width = `${L.cards.w}px`
        deck.current.style.height = `${L.cards.h}px`
        deck.current.style.pointerEvents = p > .8 ? 'auto' : 'none'
      }
      cards.current.forEach((card, i) => {
        if (!card) return
        const t = ease(span(p, .72 + i * .04, .86 + i * .04))
        card.style.opacity = String(t)
        card.style.transform = `translateY(${(1 - t) * 60}px)`
      })
    }
    const queue = () => { if (!frame) frame = requestAnimationFrame(draw) }
    draw()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
  }, [reduced])

  // A keyboard user tabbing into the cards jumps to the end of the sequence so the cards are visible.
  const revealCards = () => {
    const el = section.current
    if (!el || reduced) return
    const end = el.getBoundingClientRect().top + window.scrollY + (el.offsetHeight - window.innerHeight) * .95
    if (window.scrollY < end - 4) window.scrollTo({ top: end, behavior: 'instant' })
  }

  return <section id="human" ref={section} aria-labelledby="human-title" className="relative bg-[#f0eee9]" style={{ height: reduced ? '100svh' : '360svh', minHeight: 640 }}>
    <div className="sticky top-0 h-svh min-h-[640px] overflow-hidden [clip-path:inset(0)]">
      <LogomarkLines />
      <div ref={photo} className="absolute top-0 left-0 overflow-hidden bg-[#242424] will-change-transform">
        <img src={asset('4c456a6477133f8d.png')} alt="Two people looking up between canyon walls" className="size-full object-cover" />
        <div ref={shade} aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-black/55 via-black/10 to-transparent" />
      </div>

      <h2 ref={heading} id="human-title" className="absolute grid max-w-[min(633px,calc(100%-48px))]">
        <span ref={lead} className="text-[clamp(22px,2.72vw,39px)] leading-[1.1] tracking-[-.01em]">Technology should give people more room to be</span>
        <span ref={word} className={`${italic} text-[clamp(64px,9.26vw,133px)] leading-[.95] tracking-[-.03em]`}>human.</span>
      </h2>

      <div ref={deck} onFocus={revealCards} className={`absolute ${wide ? 'flex gap-3' : 'grid grid-cols-2 grid-rows-2 gap-3'}`}>
        {values.map(({ title, clip, detail }, i) => {
          const open = active === i
          return <div key={title} ref={(node) => { cards.current[i] = node }}
            className={`relative min-h-0 min-w-0 overflow-hidden rounded-xl bg-[#242424] text-[#f0eee9] motion-safe:transition-[flex-grow] motion-safe:duration-500 motion-safe:ease-[var(--ease-reveal)] ${wide ? (open ? 'grow-[2.25] basis-0' : 'grow basis-0') : ''}`}
            onPointerEnter={(event) => { if (event.pointerType === 'mouse') { setActive(i); setHovered(i) } }}
            onPointerLeave={(event) => { if (event.pointerType === 'mouse') setHovered(null) }}
          >
            <Drawing kind={clip} live={hovered === i || (touch && open)} className={`pointer-events-none absolute inset-x-[12%] top-[26%] h-[52%] w-[76%] transition-opacity duration-300 ${!wide && open ? 'opacity-15' : ''}`} />
            <button type="button" aria-expanded={open} aria-controls={`human-value-${i}`} onClick={() => setActive(i)}
              className="relative flex size-full flex-col justify-between gap-3 p-[clamp(14px,1.8vw,26px)] text-left outline-offset-[-4px]">
              <span className={`leading-[1.15] tracking-[-.01em] motion-safe:transition-[font-size] motion-safe:duration-500 ${wide && open ? 'text-[clamp(26px,2.8vw,40px)]' : 'text-[clamp(17px,1.95vw,28px)]'}`}>{title}</span>
              <span id={`human-value-${i}`} className={`max-w-[330px] text-[clamp(13px,1.1vw,16px)] leading-snug text-[#f0eee9]/85 motion-safe:transition-opacity motion-safe:duration-300 ${open ? 'opacity-100 motion-safe:delay-200' : 'opacity-0'}`}>{detail}</span>
            </button>
          </div>
        })}
      </div>
    </div>
  </section>
}
