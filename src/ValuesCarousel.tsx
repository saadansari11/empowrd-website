import { useEffect, useRef, useState } from 'react'

// "What we hold to" (Saad's reference, 2026-12-22): a slow endless carousel of value cards. It eases to a stop on hover
// and can be dragged or swiped. Every card shares one layout so titles, icons and lines line up from card to card.
// Icons are original 64-grid shapes with 45 degree cuts, drawn in the family of the Empowrd logomark.
export const values = [
  { title: 'Workflow-native design', body: 'We design around real work.', icon: 'workflow' as const },
  { title: 'Human judgment preserved', body: 'We preserve human judgment where it matters.', icon: 'human' as const },
  { title: 'Adoption built into delivery', body: 'We make adoption part of implementation.', icon: 'adoption' as const },
  { title: 'Auditable proof', body: 'We focus on verified outcomes.', icon: 'measured' as const },
]
// The About page keeps its original values until Saad moves it to the V2 copy above (2026-12-31).
const aboutValues: typeof values = [
  { title: 'Workflow first', body: 'Design around how the work really happens, not around the tool.', icon: 'workflow' },
  { title: 'Human judgement', body: 'Keep people in charge wherever experience and care matter.', icon: 'human' },
  { title: 'Adoption built in', body: 'Plan for how teams will change from the first conversation.', icon: 'adoption' },
  { title: 'Measured outcomes', body: 'Agree what success looks like, then measure it in the work.', icon: 'measured' },
]
type Kind = 'workflow' | 'human' | 'adoption' | 'measured'
const parts: Record<Kind, string[]> = {
  workflow: ['M8 8H40L28 20H8Z', 'M56 8V40L44 28V8Z', 'M56 56H24L36 44H56Z', 'M8 56V24L20 36V56Z', 'M32 24L40 32L32 40L24 32Z'],
  human: ['M10 24L32 46L54 24V39L32 61L10 39Z', 'M32 3A9 9 0 1 1 32 21A9 9 0 1 1 32 3Z'],
  adoption: [0, 12, 24, 36].map(y => `M8 ${28 + y}L32 ${4 + y}L56 ${28 + y}V${36 + y}L32 ${12 + y}L8 ${36 + y}Z`),
  measured: ['M51.75 23.86A24 24 0 1 1 40.14 12.25L36.34 20.41A15 15 0 1 0 43.59 27.66Z', 'M32.12 36.12L49.12 19.12L44.88 14.88L27.88 31.88Z', 'M37 34A7 7 0 1 1 23 34A7 7 0 1 1 37 34Z', 'M42 6H58V22Z'],
}
const ease = (t: number) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
const bump = (t: number) => Math.sin(Math.PI * Math.min(1, Math.max(0, t)))
const out = [[0, -1], [1, 0], [0, 1], [-1, 0]]
// Each icon's pose for a cycle position p (0 to 1). Pose 0 and pose 1 are both the still icon, so the loop has no seam.
function pose(kind: Kind, p: number): [string, number][] {
  const e = ease(p)
  if (kind === 'workflow') return [
    ...out.map(([x, y]): [string, number] => [`rotate(${90 * e} 32 32) translate(${x * 4 * bump(p)} ${y * 4 * bump(p)})`, 1]),
    [`rotate(${-90 * e} 32 32)`, 1],
  ]
  if (kind === 'human') return [
    [`translate(0 ${-3 * bump((p - .1) / .8)})`, 1],
    [`translate(0 ${-7 * bump(p / .75)})`, 1],
  ]
  if (kind === 'adoption') return [0, 1, 2, 3].map((k): [string, number] => [`translate(0 ${-12 * e})`, k === 0 ? 1 - e : k === 3 ? e : 1])
  const pull = 9 * (1 - Math.cos(2 * Math.PI * e)) / 2, hit = 1 + .06 * bump((p - .82) / .18)
  return [
    [`scale(${hit})`, 1], [`translate(${pull} ${-pull})`, 1], [`scale(${hit})`, 1], [`translate(${pull} ${-pull})`, 1],
  ]
}

// Still by default. While active it loops; when it stops being active it finishes the current turn and rests.
export function ValueIcon({ kind, active }: { kind: Kind; active: boolean }) {
  const refs = useRef<(SVGPathElement | null)[]>([])
  const on = useRef(active)
  const run = useRef(0)
  on.current = active
  useEffect(() => {
    if (!active || run.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let t = 0, last = performance.now()
    const tick = (now: number) => {
      const before = t
      t += Math.min(.05, (now - last) / 1000) / 1.7
      last = now
      if (!on.current && Math.floor(t) > Math.floor(before)) t = Math.floor(t)
      const p = t - Math.floor(t)
      pose(kind, p).forEach(([tf, o], k) => { const el = refs.current[k]; if (el) { el.setAttribute('transform', tf); el.style.opacity = String(o) } })
      if (!on.current && p === 0) { run.current = 0; return }
      run.current = requestAnimationFrame(tick)
    }
    run.current = requestAnimationFrame(tick)
  }, [active, kind])
  useEffect(() => () => cancelAnimationFrame(run.current), [])
  return <svg viewBox="0 0 64 64" aria-hidden="true" className={`size-[clamp(80px,6.67vw,96px)] self-center fill-[#eb5b27] ${kind === 'adoption' ? 'overflow-hidden' : 'overflow-visible'}`}>
    {parts[kind].map((d, k) => <path key={k} ref={el => { refs.current[k] = el }} d={d} style={{ transformOrigin: kind === 'measured' ? '30px 34px' : undefined, opacity: kind === 'adoption' && k === 3 ? 0 : undefined }} />)}
  </svg>
}


const sets = 3 // three copies cover screens up to about 2600px wide while one copy scrolls out of view

function ValueCard({ v, copy }: { v: typeof values[number]; copy: boolean }) {
  const [active, setActive] = useState(false)
  return <li aria-hidden={copy} onPointerEnter={e => { if (e.pointerType === 'mouse') setActive(true) }} onPointerLeave={e => { if (e.pointerType === 'mouse') setActive(false) }}
    onClick={e => { if ((e.nativeEvent as PointerEvent).pointerType !== 'mouse') setActive(a => !a) }}
    className="grid h-[clamp(320px,26.4vw,380px)] w-[clamp(264px,21.5vw,310px)] grid-rows-[auto_1fr_3lh] justify-items-center rounded-2xl border border-[#f0eee9]/8 bg-[#f0eee9]/[.04] px-[clamp(20px,2vw,28px)] pt-[clamp(28px,2.6vw,36px)] pb-[clamp(24px,2.2vw,32px)] text-center leading-[1.45] text-[#f0eee9] motion-safe:transition-colors motion-safe:duration-500 hover:border-[#f0eee9]/16 hover:bg-[#f0eee9]/[.06]">
    <h3 className="font-[family-name:var(--regular)] text-[clamp(20px,1.6vw,23px)] leading-[1.2] tracking-[-.01em] whitespace-nowrap">{v.title}</h3>
    <ValueIcon kind={v.icon} active={active} />
    <p className="max-w-[240px] self-start text-[15px] text-[#f0eee9]/64">{v.body}</p>
  </li>
}

export default function ValuesCarousel() {
  const track = useRef<HTMLDivElement>(null)
  const row = useRef<HTMLUListElement>(null)
  const hover = useRef(false)
  useEffect(() => {
    const el = track.current, list = row.current
    if (!el || !list) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let offset = 0, speed = 0, frame = 0, last = performance.now(), visible = false
    let drag: { x: number; offset: number; id: number } | null = null
    const period = () => (list.children[values.length] as HTMLElement).offsetLeft - (list.children[0] as HTMLElement).offsetLeft
    const watch = new IntersectionObserver(([e]) => { visible = e.isIntersecting }, { rootMargin: '100px' })
    watch.observe(el)
    const tick = (now: number) => {
      const dt = Math.min(.05, (now - last) / 1000)
      last = now
      const target = visible && !hover.current && !drag && !reduce.matches ? 30 : 0
      speed += (target - speed) * Math.min(1, dt * 2.5)
      offset += speed * dt
      const p = period()
      if (p > 0) list.style.transform = `translate3d(${(-(((offset % p) + p) % p)).toFixed(1)}px,0,0)`
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    const down = (e: PointerEvent) => { if (e.pointerType === 'mouse' && e.button !== 0) return; drag = { x: e.clientX, offset, id: e.pointerId } }
    const move = (e: PointerEvent) => { if (drag && e.pointerId === drag.id) offset = drag.offset - (e.clientX - drag.x) }
    const up = (e: PointerEvent) => { if (drag && e.pointerId === drag.id) drag = null }
    el.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    return () => {
      cancelAnimationFrame(frame); watch.disconnect()
      el.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
    }
  }, [])
  return <div ref={track} className="touch-pan-y overflow-hidden select-none" aria-roledescription="carousel" aria-label="What we hold to"
    onPointerEnter={e => { if (e.pointerType === 'mouse') hover.current = true }} onPointerLeave={() => { hover.current = false }}>
    <ul ref={row} className="flex w-max gap-[clamp(16px,1.67vw,24px)] px-[clamp(24px,5.56vw,80px)] will-change-transform">
      {Array.from({ length: sets }, (_, s) => aboutValues.map(v => <ValueCard key={`${s}-${v.title}`} v={v} copy={s > 0} />))}
    </ul>
  </div>
}
