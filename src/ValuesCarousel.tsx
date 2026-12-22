import { useEffect, useRef } from 'react'

// "What we hold to" (Saad's reference, 2026-12-22): a slow endless carousel of value cards. It eases to a stop on hover
// and can be dragged or swiped. Every card shares one layout so titles, icons and lines line up from card to card.
// Icons are original 64-grid shapes with 45 degree cuts, drawn in the family of the Empowrd logomark.
const values = [
  { title: 'Workflow first', body: 'Design around how the work really happens, not around the tool.', d: 'M8 8H40L28 20H8ZM56 8V40L44 28V8ZM56 56H24L36 44H56ZM8 56V24L20 36V56ZM32 24L40 32L32 40L24 32Z' },
  { title: 'Human judgement', body: 'Keep people in charge wherever experience and care matter.', d: 'M10 24L32 46L54 24V39L32 61L10 39ZM32 3A9 9 0 1 1 32 21A9 9 0 1 1 32 3Z' },
  { title: 'Adoption built in', body: 'Plan for how teams will change from the first conversation.', d: 'M8 28L32 4L56 28V36L32 12L8 36ZM8 40L32 16L56 40V48L32 24L8 48ZM8 52L32 28L56 52V60L32 36L8 60Z' },
  { title: 'Measured outcomes', body: 'Agree what success looks like, then measure it in the work.', d: 'M51.75 23.86A24 24 0 1 1 40.14 12.25L36.34 20.41A15 15 0 1 0 43.59 27.66ZM32.12 36.12L49.12 19.12L44.88 14.88L27.88 31.88ZM37 34A7 7 0 1 1 23 34A7 7 0 1 1 37 34ZM42 6H58V22Z' },
]
const sets = 3 // three copies cover screens up to about 2600px wide while one copy scrolls out of view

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
      {Array.from({ length: sets }, (_, s) => values.map(v => <li key={`${s}-${v.title}`} aria-hidden={s > 0}
        className="grid h-[clamp(320px,26.4vw,380px)] w-[clamp(264px,21.5vw,310px)] grid-rows-[auto_1fr_3lh] justify-items-center rounded-2xl border border-[#f0eee9]/8 bg-[#f0eee9]/[.04] px-[clamp(20px,2vw,28px)] pt-[clamp(28px,2.6vw,36px)] pb-[clamp(24px,2.2vw,32px)] text-center leading-[1.45] text-[#f0eee9] motion-safe:transition-colors motion-safe:duration-500 hover:border-[#f0eee9]/16 hover:bg-[#f0eee9]/[.06]">
        <h3 className="font-[family-name:var(--regular)] text-[clamp(20px,1.6vw,23px)] leading-[1.2] tracking-[-.01em] whitespace-nowrap">{v.title}</h3>
        <svg viewBox="0 0 64 64" aria-hidden="true" className="size-[clamp(80px,6.67vw,96px)] self-center fill-[#eb5b27]"><path fillRule="evenodd" d={v.d} /></svg>
        <p className="max-w-[240px] self-start text-[15px] text-[#f0eee9]/64">{v.body}</p>
      </li>))}
    </ul>
  </div>
}
