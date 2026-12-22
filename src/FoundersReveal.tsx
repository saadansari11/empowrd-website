import { useEffect, useRef, useState } from 'react'
import { asset, textLink } from './ui'

// About, founders (Saad's Figma "Founders & Leadership1" 465:35526 and "2" 465:35672, updated 2026-12-22).
// Pinned: "Meet the [pill] people who started it all" with both founders in a small Blaze pill inside the line.
// On scroll the pill grows into a full-width Blaze panel and the heading shrinks to one 44px line above it.
// Hover, focus or tap on a founder's half: their text turns Obsidian, the portrait steps aside and the bio
// plus a LinkedIn link appear. Portraits are Saad's B&W cutouts from Figma, only scaled and cropped.
// Founder bios (from the earlier founders section), shown on hover.
const founders = [
  {
    name: 'Zoe Walters', role: 'Co-founder, People & Organisations', photo: 'about/founder-zoe.jpg',
    bio: ['Nearly 30 years in HR, from coordinator to Chief People Officer, across sectors and organisations.', 'Understands workforce realities, organisational behaviour and the move from corporate leadership to building an independent business.'],
  },
  {
    name: 'Aman Singh', role: 'Co-founder, Systems & Execution', photo: 'about/founder-aman.jpg',
    bio: ['Brings operations, business-building, AI systems and commercial thinking.', 'Understands the capacity ceiling of a founder-led business and the difference between building a tool and changing how work gets done.'],
  },
]

type Box = { x: number; y: number; w: number; h: number }
const PILL_W = 237
const PANEL = { w: 1440, h: 529 }
const people = [
  { key: 'zoe', name: 'Zoe Walters', area: 'People & Organisations', small: { x: 6, y: 16, w: 119, h: 134 }, large: { x: 130, w: 328, aspect: 610 / 541 }, side: 'right' as const, edge: 609 },
  { key: 'aman', name: 'Aman Singh', area: 'Systems & Execution', small: { x: 98, y: 10, w: 134, h: 144.5 }, large: { x: 880, w: 362, aspect: 633 / 587 }, side: 'left' as const, edge: 740 },
]

const clamp = (v: number) => Math.min(1, Math.max(0, v))
const ease = (t: number) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const mix = (a: Box, b: Box, t: number): Box => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), w: lerp(a.w, b.w, t), h: lerp(a.h, b.h, t) })
const light = "font-[family-name:'Geist:Light'] font-light"
const semibold = "font-[family-name:'Geist:SemiBold'] font-semibold"

export default function FoundersReveal() {
  const wrap = useRef<HTMLElement>(null)
  const [active, setActive] = useState(-1)
  const ready = useRef(false)

  useEffect(() => {
    const section = wrap.current
    if (!section) return
    const stage = section.querySelector<HTMLElement>('[data-stage]')!
    const big = section.querySelector<HTMLElement>('[data-big]')!, small = section.querySelector<HTMLElement>('[data-small]')!
    const slot = section.querySelector<HTMLElement>('[data-slot]')!
    const pill = section.querySelector<HTMLElement>('[data-pill]')!
    const photos = [...section.querySelectorAll<HTMLElement>('[data-photo]')]
    const tags = [...section.querySelectorAll<HTMLElement>('[data-tag]')]
    const cards = [...section.querySelectorAll<HTMLElement>('[data-card]')]
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0

    const render = () => {
      raf = 0
      const r = section.getBoundingClientRect(), still = reduce.matches
      const p = still ? 1 : clamp(-r.top / Math.max(1, r.height - innerHeight))
      const grow = ease(clamp(p / .6)), reveal = ease(clamp((p - .55) / .3))
      ready.current = reveal > .9
      if (!ready.current) setActive(-1)
      const st = stage.getBoundingClientRect(), W = st.width, H = st.height, phone = W < 768

      // Heading: the big two-line heading shrinks onto the small one-line heading and hands over to it.
      big.style.transform = 'none'
      const b0 = big.getBoundingClientRect(), s0 = small.getBoundingClientRect()
      const k = lerp(1, parseFloat(getComputedStyle(small).fontSize) / parseFloat(getComputedStyle(big).fontSize), grow)
      big.style.transform = `translate(${(s0.left - b0.left) * grow}px,${(s0.top - b0.top) * grow}px) scale(${k})`
      big.style.opacity = `${clamp(1 - (grow - .45) / .3)}`
      small.style.opacity = `${clamp((grow - .5) / .3)}`

      const sl = slot.getBoundingClientRect()
      const top = s0.bottom - st.top + (phone ? 28 : 48)
      const panel = { x: 0, y: top, w: W, h: Math.max(260, H - top) }
      const start = { x: sl.left - st.left, y: sl.top - st.top, w: sl.width, h: sl.height }
      const box = mix(start, panel, grow)
      pill.style.cssText = `left:${box.x}px;top:${box.y}px;width:${box.w}px;height:${box.h}px;border-radius:${lerp(sl.height / 2, 0, grow)}px`

      // Founders sit on the 1440 x 529 panel design, scaled to fit and anchored to the bottom.
      // Phones give each founder half the width.
      const sc = Math.min(W / PANEL.w, panel.h / PANEL.h)
      const ox = (W - PANEL.w * sc) / 2, base = panel.h - PANEL.h * sc
      const pk = start.w / PILL_W
      people.forEach((f, i) => {
        const a = { x: f.small.x * pk, y: f.small.y * pk, w: f.small.w * pk, h: f.small.h * pk }
        let b: Box
        if (phone) {
          const w = W / 2 - 6, h = w * f.large.aspect
          b = { x: i ? W / 2 + 3 : 3, y: panel.h - h, w, h }
        } else {
          const w = f.large.w * sc, h = w * f.large.aspect
          b = { x: ox + f.large.x * sc, y: panel.h - h, w, h }
        }
        const m = mix(a, b, grow)
        Object.assign(photos[i].style, { left: `${m.x}px`, top: `${m.y}px`, width: `${m.w}px`, height: `${m.h}px` })

        const t = tags[i]
        const fs = phone
          ? { name: Math.min(26, W / 15), role: 15, area: 12, bio: 13, gap: 6, width: 0 }
          : { name: 96 * sc, role: Math.max(16, 32 * sc), area: Math.max(12, 20 * sc), bio: Math.max(14, 16 * sc), gap: 21 * sc, width: 0 }
        Object.entries(fs).forEach(([key, v]) => t.style.setProperty(`--${key}`, `${v}px`))
        const edge = phone ? W / 2 + (i ? 10 : -10) : ox + f.edge * sc
        const ty = phone ? b.y - fs.name * .7 - fs.gap - 15 * 1.2 - 12 * 1.4 - 12 : base + 63 * sc
        t.style.top = `${ty}px`
        if (f.side === 'right') { t.style.right = `${W - edge}px`; t.style.left = 'auto' } else { t.style.left = `${edge}px`; t.style.right = 'auto' }
        t.style.opacity = `${reveal}`
        t.style.transform = `translateY(${(1 - reveal) * 24}px)`
        t.style.filter = reveal < 1 ? `blur(${(1 - reveal) * 6}px)` : ''
        t.style.visibility = reveal > 0 ? 'visible' : 'hidden'
        // Bio card: left-aligned glass under the role, clear of the face; the portrait never moves.
        const c = cards[i]
        const cw = phone ? W - 24 : Math.max(250, 270 * sc)
        const below = ty + t.offsetHeight + (phone ? 10 : 16)
        c.style.width = `${cw}px`
        // On short screens widen the card so it stays under the role instead of covering it.
        if (!phone && below + c.offsetHeight > panel.h - 12) c.style.width = `${Math.min(360, cw * 1.35)}px`
        c.style.left = `${phone ? 12 : ox + (i ? 740 : 420) * sc}px`
        c.style.top = `${Math.max(8, Math.min(below, panel.h - c.offsetHeight - 12))}px`
        c.style.visibility = reveal > .9 ? 'visible' : 'hidden'
      })
    }
    const queue = () => { if (!raf) raf = requestAnimationFrame(render) }
    render()
    document.fonts?.ready.then(render)
    addEventListener('scroll', queue, { passive: true }); addEventListener('resize', queue)
    return () => { removeEventListener('scroll', queue); removeEventListener('resize', queue); cancelAnimationFrame(raf) }
  }, [])

  // Which founder is under the pointer: each one owns their half of the panel.
  const half = (e: { clientX: number; currentTarget: HTMLElement }) => {
    const r = e.currentTarget.getBoundingClientRect()
    return e.clientX < r.left + r.width / 2 ? 0 : 1
  }

  return <section ref={wrap} id="about-founders" aria-labelledby="about-founders-title" className="relative bg-[#242424] text-[#f0eee9] motion-safe:h-[280svh]">
    <div data-stage className="relative top-0 h-svh min-h-[620px] overflow-clip motion-safe:sticky">
      <div className="relative mx-auto max-w-[1440px] px-[clamp(24px,6.25vw,90px)] pt-[clamp(96px,12vh,112px)]">
        <h2 id="about-founders-title" data-big className={`${light} origin-top-left text-[clamp(44px,7.78vw,112px)] leading-[1.08] tracking-[-.018em] will-change-transform [text-wrap:wrap]`}>
          Meet the <span data-slot aria-hidden="true" className="mx-[.04em] inline-block h-[1.21em] w-[2.12em] align-baseline" /> people who started it all
        </h2>
        <p data-small aria-hidden="true" className={`${light} pointer-events-none absolute top-[clamp(96px,12vh,112px)] right-[clamp(24px,6.25vw,90px)] left-[clamp(24px,6.25vw,90px)] text-[clamp(28px,3.06vw,44px)] leading-[1.08] tracking-[-.045em] opacity-0`}>Meet the people who started it all</p>
      </div>
      <div data-pill className="absolute overflow-hidden bg-[#eb5b27]"
        onPointerMove={e => { if (e.pointerType === 'mouse' && ready.current) setActive(half(e)) }}
        onPointerLeave={e => { if (e.pointerType === 'mouse') setActive(-1) }}
        onPointerUp={e => { if (e.pointerType === 'mouse' || !ready.current || (e.target as HTMLElement).closest('a, [data-card]')) return; const h = half(e); setActive(a => a === h ? -1 : h) }}>
        {people.map((f, i) => <img key={f.key} data-photo src={asset(`about/founders/${f.key}-cutout.webp`)} alt={`Portrait of ${f.name}`} draggable={false}
          className="absolute max-w-none select-none" />)}
        {people.map((f, i) => {
          const on = active === i
          return <div key={f.key} data-tag className={`absolute grid motion-safe:transition-colors motion-safe:duration-500 ${f.side === 'right' ? 'justify-items-end text-right' : 'justify-items-start text-left'} ${on ? 'text-[#242424]' : 'text-[#f0eee9]'}`}>
            <p className="font-[family-name:var(--medium)] text-(length:--name) leading-[.69] font-medium tracking-[-.01em] whitespace-nowrap">{f.name}</p>
            <p className={`${semibold} mt-(--gap) text-(length:--role) leading-[1.19] tracking-[-.01em] whitespace-nowrap`}>Co-founder</p>
            <p className={`${semibold} text-(length:--area) leading-[1.4] whitespace-nowrap opacity-72`}>{f.area}</p>
          </div>
        })}
        {people.map((f, i) => {
          const on = active === i
          return <div key={f.key} data-card onFocus={() => setActive(i)} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setActive(-1) }}
            className={`absolute rounded-2xl border border-white/18 bg-[#242424]/62 bg-[linear-gradient(148.5deg,#fff2_7.7%,transparent_41.5%,transparent_66.9%,#fff1_92.3%)] p-[clamp(16px,1.4vw,20px)] text-[#f0eee9] shadow-[0_18px_44px_#0006,inset_0_1px_0_#fff5,inset_0_-1px_0_#fff1] backdrop-blur-[22px] backdrop-saturate-150 motion-safe:transition-[opacity,translate,filter] motion-safe:duration-500 motion-safe:ease-[cubic-bezier(.2,.8,.2,1)] ${on ? 'translate-y-0 opacity-100 blur-none' : 'pointer-events-none translate-y-3 opacity-0 blur-[3px]'}`}>
            {founders[i].bio.map((line, j) => <p key={line} className={`${light} ${j ? 'mt-2.5' : ''} text-[15px] leading-[1.5]`}>{line}</p>)}
            <a href="https://www.linkedin.com/company/empowrd/" target="_blank" rel="noreferrer" aria-label={`${f.name} on LinkedIn`}
              className={`${textLink} tertiary-fill mt-1 -mb-2 w-fit text-[#f0eee9]`}><span data-cta-label>LinkedIn</span></a>
          </div>
        })}
      </div>
    </div>
  </section>
}
