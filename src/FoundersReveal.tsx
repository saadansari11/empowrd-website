import { useEffect, useRef, useState } from 'react'
import { asset, textLink } from './ui'

// About, founders (Saad's Figma "Founders & Leadership1" 465:35526 and "2" 465:35672, updated 2026-12-22).
// Pinned: "Different [pill] perspectives. A shared belief in what's possible." (V2 copy) with both founders in a small Blaze pill inside the line.
// On scroll the pill grows into a full-width Blaze panel and the heading shrinks to one 44px line above it.
// Hover, focus or tap on a founder's half: their text turns Obsidian, the portrait shrinks a little and the bio
// plus a LinkedIn link appear. Portraits are Saad's B&W cutouts from Figma, only scaled and cropped.
// Founder bios (from the earlier founders section), shown on hover.
const founders = [
  {
    name: 'Zoë Walters', role: 'HR & Human Dynamics Lead', photo: 'about/founder-zoe.jpg',
    bio: ['Brings nearly 30 years of senior HR credibility and organizational experience.', 'Having experienced the friction of founder burnout firsthand, Zoë ensures that every system protects human relationships, employee trust, and professional standards.'],
  },
  {
    name: 'Aman Singh', role: 'Systems & Commercial Growth Lead', photo: 'about/founder-aman.jpg',
    bio: ['Operations and software architecture specialist.', 'Aman designs backend workflows, data tracking, and automation pipelines that eliminate manual grunt work and restore operational freedom.'],
  },
]

type Box = { x: number; y: number; w: number; h: number }
const PILL_W = 237
const PANEL = { w: 1440, h: 529 }
const people = [
  { key: 'zoe', name: 'Zoë Walters', area: 'HR & Human Dynamics Lead', small: { x: 6, y: 16, w: 119, h: 134 }, large: { x: 348, w: 328, aspect: 610 / 541 }, edge: 92, bioW: 300, shrink: .9 },
  { key: 'aman', name: 'Aman Singh', area: 'Systems & Commercial Growth Lead', small: { x: 98, y: 10, w: 134, h: 144.5 }, large: { x: 900, w: 362, aspect: 633 / 587 }, edge: 740, bioW: 262, shrink: .8 },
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
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    const bigWords = [...big.querySelectorAll<HTMLElement>('[data-word]')], smallWords = [...small.querySelectorAll<HTMLElement>('[data-word]')]
    const words = { measured: false, w: 0, k: 1, list: [] as { dx: number; dy: number; jump: boolean }[] }
    const measure = (w: number) => {
      bigWords.forEach(el => { el.style.transform = 'none' })
      words.k = parseFloat(getComputedStyle(small).fontSize) / parseFloat(getComputedStyle(big).fontSize)
      words.list = bigWords.map((el, i) => {
        const a = el.getBoundingClientRect(), b = smallWords[i].getBoundingClientRect(), first = bigWords[0].getBoundingClientRect()
        return { dx: b.left - a.left, dy: b.top - a.top, jump: Math.abs(a.top - first.top) > a.height / 2 }
      })
      words.measured = true; words.w = w
    }
    let raf = 0

    const render = () => {
      raf = 0
      const r = section.getBoundingClientRect(), still = reduce.matches
      const p = still ? 1 : clamp(-r.top / Math.max(1, r.height - innerHeight))
      const grow = ease(clamp(p / .6)), reveal = ease(clamp((p - .55) / .3))
      ready.current = reveal > .9
      if (!ready.current) setActive(-1)
      const st = stage.getBoundingClientRect(), W = st.width, H = st.height, phone = W < 768

      // Heading: one set of words. Each word moves and scales from its place in the big two-line heading
      // to its place in the one-line heading (measured from a hidden copy), so nothing doubles up.
      if (!words.measured || words.w !== W) measure(W)
      const s0 = small.getBoundingClientRect()
      // Words close up along their line first; words that change line rise into place only after that,
      // so no two words cross on the way.
      const gx = ease(clamp(grow / .75)), lift = ease(clamp((grow - .35) / .65))
      bigWords.forEach((el, i) => {
        const m = words.list[i], gy = m.jump ? lift : gx
        el.style.transform = `translate(${m.dx * gx}px,${m.dy * gy}px) scale(${lerp(1, words.k, gx)})`
      })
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
        photos[i].style.setProperty('--shrink', `${phone ? .85 : f.shrink}`)

        const t = tags[i]
        const fs = phone
          ? { name: Math.min(26, W / 15), role: 15, area: 12, bio: 13, gap: 6, width: W / 2 - 20, areaw: W / 2 - 20 }
          : { name: 96 * sc, role: Math.max(16, 32 * sc), area: Math.max(12, 20 * sc), bio: Math.max(14, 16 * sc), gap: 21 * sc, width: Math.max(190, f.bioW * sc), areaw: Math.max(180, 300 * sc) }
        Object.entries(fs).forEach(([key, v]) => t.style.setProperty(`--${key}`, `${v}px`))
        const edge = phone ? (i ? W / 2 + 8 : 12) : ox + f.edge * sc
        const ty = phone ? b.y - fs.name * .7 - fs.gap - 15 * 1.2 - 12 * 2.6 - 12 : base + 63 * sc - Math.max(0, 1 - sc) * 170
        t.style.top = `${ty}px`
        t.style.left = `${edge}px`
        t.style.opacity = `${reveal}`
        t.style.transform = `translateY(${(1 - reveal) * 24}px)`
        t.style.filter = reveal < 1 ? `blur(${(1 - reveal) * 6}px)` : ''
        t.style.visibility = reveal > 0 ? 'visible' : 'hidden'
      })
    }
    const queue = () => { if (!raf) raf = requestAnimationFrame(render) }
    const remeasure = () => { words.measured = false; queue() }
    render()
    document.fonts?.ready.then(remeasure)
    addEventListener('scroll', queue, { passive: true }); addEventListener('resize', remeasure)
    return () => { removeEventListener('scroll', queue); removeEventListener('resize', remeasure); cancelAnimationFrame(raf) }
  }, [])

  // Which founder is under the pointer: each one owns their half of the panel.
  const half = (e: { clientX: number; currentTarget: HTMLElement }) => {
    const r = e.currentTarget.getBoundingClientRect()
    return e.clientX < r.left + r.width / 2 ? 0 : 1
  }

  return <section ref={wrap} id="about-founders" aria-labelledby="about-founders-title" className="relative bg-[#242424] text-[#f0eee9] motion-safe:h-[280svh]">
    <div data-stage className="relative top-0 h-svh min-h-[620px] overflow-clip motion-safe:sticky">
      <div className="relative z-10 mx-auto max-w-[1440px] px-[clamp(24px,6.25vw,90px)] pt-[clamp(96px,12vh,112px)] pointer-events-none">
        <h2 id="about-founders-title" data-big className={`${light} relative z-10 text-[clamp(38px,5.4vw,78px)] leading-[1.08] tracking-[-.018em] [text-wrap:wrap]`}>
          <span data-word className="inline-block origin-top-left will-change-transform">Different</span> <span data-slot aria-hidden="true" className="mx-[.04em] inline-block h-[1.21em] w-[2.12em] align-baseline" /> <span data-word className="inline-block origin-top-left will-change-transform">perspectives.</span><br className="max-md:hidden" /> <span data-word className="inline-block origin-top-left will-change-transform">A</span> <span data-word className="inline-block origin-top-left will-change-transform">shared</span> <span data-word className="inline-block origin-top-left will-change-transform">belief</span> <span data-word className="inline-block origin-top-left will-change-transform">in</span> <span data-word className="inline-block origin-top-left will-change-transform">what’s</span> <span data-word className="inline-block origin-top-left will-change-transform">possible.</span>
        </h2>
        <p data-small aria-hidden="true" className={`${light} pointer-events-none invisible absolute top-[clamp(96px,12vh,112px)] right-[clamp(24px,6.25vw,90px)] left-[clamp(24px,6.25vw,90px)] text-[clamp(28px,3.06vw,44px)] leading-[1.08] tracking-[-.018em]`}><span data-word>Different</span> <span data-word>perspectives.</span> <span data-word>A</span> <span data-word>shared</span> <span data-word>belief</span> <span data-word>in</span> <span data-word>what’s</span> <span data-word>possible.</span></p>
      </div>
      <div data-pill className="absolute overflow-hidden bg-[#eb5b27]"
        onPointerMove={e => { if (e.pointerType === 'mouse' && ready.current) setActive(half(e)) }}
        onPointerLeave={e => { if (e.pointerType === 'mouse') setActive(-1) }}
        onPointerUp={e => { if (e.pointerType === 'mouse' || !ready.current || (e.target as HTMLElement).closest('a')) return; const h = half(e); setActive(a => a === h ? -1 : h) }}>
        {people.map((f, i) => <img key={f.key} data-photo src={asset(`about/founders/${f.key}-cutout.webp`)} alt={`Portrait of ${f.name}`} draggable={false}
          className={`absolute max-w-none select-none origin-bottom-right motion-safe:transition-[scale,opacity] motion-safe:duration-700 motion-safe:ease-[cubic-bezier(.2,.8,.2,1)] ${active === i ? 'scale-(--shrink) max-md:opacity-25' : ''}`} />)}
        {people.map((f, i) => {
          const on = active === i, bio = founders[i].bio
          return <div key={f.key} data-tag onFocus={() => setActive(i)} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setActive(-1) }}
            className={`absolute grid motion-safe:transition-colors motion-safe:duration-500 justify-items-start text-left ${on ? 'text-[#242424]' : 'text-[#f0eee9]'}`}>
            <p className="font-[family-name:var(--medium)] text-(length:--name) leading-[.69] font-medium tracking-[-.01em] whitespace-nowrap">{f.name}</p>
            <p className={`${semibold} mt-(--gap) text-(length:--role) leading-[1.19] tracking-[-.01em] whitespace-nowrap`}>Co-founder</p>
            <p className={`${semibold} text-(length:--area) max-w-(--areaw) leading-[1.3] opacity-72`}>{f.area}</p>
            <div className={`grid w-(--width) motion-safe:transition-[opacity,translate] motion-safe:duration-500 ${on ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0'}`}>
              {bio.map(line => <p key={line} className="mt-3 font-[family-name:'Geist:Regular'] text-(length:--bio) leading-[1.5]">{line}</p>)}
              <a href="https://www.linkedin.com/company/empowrd/" target="_blank" rel="noreferrer" aria-label={`${f.name} on LinkedIn`}
                className={`${textLink} tertiary-fill mt-1 w-fit text-[#242424]`}><span data-cta-label>LinkedIn</span></a>
            </div>
          </div>
        })}
      </div>
    </div>
  </section>
}
