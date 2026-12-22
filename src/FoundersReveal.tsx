import { useEffect, useRef } from 'react'
import { asset } from './ui'

// About, founders (Saad's Figma "Founders & Leadership1" 465:35526 and "2" 465:35672, 2026-12-22).
// Pinned: "Meet the [pill] people who started it all" with both founders in a small Blaze pill inside the line.
// On scroll the pill grows into a full-width Blaze panel under the heading, the portraits scale with it,
// then the names come in. Portraits are Saad's B&W cutouts from Figma, only scaled and cropped.
type Box = { x: number; y: number; w: number; h: number }
const DESIGN = { pillW: 237, pillH: 136, panelW: 1440, panelH: 748 }
const people = [
  { key: 'zoe', name: 'Zoe Walters', area: 'People & Organisations', small: { x: 6, y: 16, w: 119, h: 134 }, large: { x: 71, y: 138, w: 541, h: 610 }, align: 'right' as const, nameX: 647 },
  { key: 'aman', name: 'Aman Singh', area: 'Systems & Execution', small: { x: 98, y: 10, w: 134, h: 144.5 }, large: { x: 716, y: 115, w: 587, h: 633 }, align: 'left' as const, nameX: 740 },
]

const clamp = (v: number) => Math.min(1, Math.max(0, v))
const ease = (t: number) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const mix = (a: Box, b: Box, t: number): Box => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), w: lerp(a.w, b.w, t), h: lerp(a.h, b.h, t) })
const light = "font-[family-name:'Geist:Light'] font-light"

export default function FoundersReveal() {
  const wrap = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = wrap.current
    if (!section) return
    const stage = section.querySelector<HTMLElement>('[data-stage]')!
    const slot = section.querySelector<HTMLElement>('[data-slot]')!
    const heading = section.querySelector<HTMLElement>('h2')!
    const pill = section.querySelector<HTMLElement>('[data-pill]')!
    const photos = [...section.querySelectorAll<HTMLElement>('[data-photo]')]
    const tags = [...section.querySelectorAll<HTMLElement>('[data-tag]')]
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0

    const render = () => {
      raf = 0
      const r = section.getBoundingClientRect(), still = reduce.matches
      const p = still ? 1 : clamp(-r.top / Math.max(1, r.height - innerHeight))
      const grow = ease(clamp(p / .6)), reveal = ease(clamp((p - .55) / .3))
      const st = stage.getBoundingClientRect(), s0 = slot.getBoundingClientRect(), hd = heading.getBoundingClientRect()
      const W = st.width, H = st.height, phone = W < 768
      // End panel: full width, from just under the heading to the bottom of the screen.
      const top = hd.bottom - st.top + (phone ? 28 : 40)
      const panel = { x: 0, y: top, w: W, h: Math.max(240, H - top) }
      const start = { x: s0.left - st.left, y: s0.top - st.top, w: s0.width, h: s0.height }
      const box = mix(start, panel, grow)
      pill.style.cssText = `left:${box.x}px;top:${box.y}px;width:${box.w}px;height:${box.h}px;border-radius:${lerp(s0.height / 2, 0, grow)}px`

      // Founder content is laid out on the 1440 x 748 design, scaled to fit the panel and anchored to its bottom.
      const k = start.w / DESIGN.pillW
      // Desktop keeps the design scale where it can: names sit 40px under the panel top and the portraits
      // may run off the bottom, as in the Figma frame. Phones anchor the portraits to the bottom.
      const sc = phone ? Math.min(W / 1000, (panel.h - 24) / 685) : Math.min(W / 1440, (panel.h - 40) / 430)
      const ox = (W - DESIGN.panelW * sc) / 2
      const base = phone ? panel.h - DESIGN.panelH * sc : Math.max(40 - 63 * sc, panel.h - DESIGN.panelH * sc)
      const nameF = phone ? Math.min(26, W / 15) : Math.max(30, 96 * sc), roleF = Math.max(15, 28 * sc), areaF = Math.max(12, 19 * sc)
      people.forEach((f, i) => {
        const a = { x: f.small.x * k, y: f.small.y * k, w: f.small.w * k, h: f.small.h * k }
        const b = { x: ox + f.large.x * sc, y: base + f.large.y * sc, w: f.large.w * sc, h: f.large.h * sc }
        const m = mix(a, b, grow)
        photos[i].style.cssText = `left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px`
        const nx = phone ? W / 2 + (f.align === 'right' ? -10 : 10) : ox + f.nameX * sc, ny = base + 63 * sc - nameF * .12
        tags[i].style.cssText = `top:${ny}px;${f.align === 'right' ? `right:${W - nx}px;text-align:right` : `left:${nx}px`};opacity:${reveal};transform:translateY(${(1 - reveal) * 24}px);filter:blur(${(1 - reveal) * 6}px)`
        tags[i].style.setProperty('--name', `${nameF}px`); tags[i].style.setProperty('--role', `${roleF}px`); tags[i].style.setProperty('--area', `${areaF}px`)
      })
    }
    const queue = () => { if (!raf) raf = requestAnimationFrame(render) }
    render()
    document.fonts?.ready.then(render)
    addEventListener('scroll', queue, { passive: true }); addEventListener('resize', queue)
    return () => { removeEventListener('scroll', queue); removeEventListener('resize', queue); cancelAnimationFrame(raf) }
  }, [])

  return <section ref={wrap} id="about-founders" aria-labelledby="about-founders-title" className="relative bg-[#242424] text-[#f0eee9] motion-safe:h-[280svh]">
    <div data-stage className="relative top-0 h-svh min-h-[640px] overflow-clip motion-safe:sticky">
      <div className="mx-auto max-w-[1440px] px-[clamp(24px,6.3vw,91px)] pt-[clamp(104px,13vh,118px)]">
        <h2 id="about-founders-title" className={`${light} text-[clamp(44px,7.78vw,112px)] leading-[1.08] tracking-[-.018em] [text-wrap:wrap]`}>
          Meet the <span data-slot aria-hidden="true" className="mx-[.04em] inline-block h-[1.21em] w-[2.12em] align-baseline" /> people who started it all
        </h2>
      </div>
      <div data-pill className="absolute overflow-hidden bg-[#eb5b27]">
        {people.map(f => <img key={f.key} data-photo src={asset(`about/founders/${f.key}-cutout.webp`)} alt={`Portrait of ${f.name}`} draggable={false} className="absolute max-w-none select-none" />)}
        {people.map(f => <div key={f.key} data-tag className="absolute whitespace-nowrap opacity-0">
          <p className="font-[family-name:var(--medium)] whitespace-nowrap text-[length:var(--name)] leading-[1.1] font-medium tracking-[-.01em]">{f.name}</p>
          <p className="mt-[.5em] whitespace-nowrap font-[family-name:'Geist:SemiBold'] text-[length:var(--role)] leading-[1.15] font-semibold">Co-founder</p>
          <p className="font-[family-name:var(--medium)] whitespace-nowrap text-[length:var(--area)] leading-[1.4] font-medium text-[#f0eee9]/80">{f.area}</p>
        </div>)}
      </div>
    </div>
  </section>
}
