import { useEffect, useRef } from 'react'
import { container, italic } from './ui'

// About, after the hero (Saad's screens belief1 to belief3, 2026-12-22). Pinned on Cloud Dancer.
// The headline stays top left. Four labelled blocks balance on each other (Saad, 2026-12-23); on scroll the block
// for the current line turns Sunset Blaze while the line below the headline changes to match. Then the blocks
// shrink into small dots that leave the stack for a thin orbit around a Blaze disc with the logomark, keep
// circling slowly like a solar system, and the closing statement eases in.
const items = [
  { label: 'People', line: 'Every business has its own way of working.', angle: -53, side: 0, stack: [38, -80, 8] },
  { label: 'Processes', line: 'Its people, processes, decisions, and relationships shape how things get done.', angle: -165, side: 1, stack: [-37, -24, -3] },
  { label: 'Decisions', line: 'Technology should fit the work,', angle: 5, side: 0, stack: [67, 32, 8] },
  { label: 'Relationships', line: 'not force people to work around it.', angle: 94, side: 1, stack: [-56, 77, 0] },
]

const clamp = (v: number) => Math.min(1, Math.max(0, v))
const ease = (t: number) => t * t * (3 - 2 * t)
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const light = "font-[family-name:'Geist:Light'] font-light"
const statement = `${light} text-[clamp(30px,3.2vw,46px)] leading-[1.04] tracking-[-.02em]`

export default function BeliefOrbit() {
  const wrap = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = wrap.current
    if (!section) return
    const q = <T extends Element>(s: string) => [...section.querySelectorAll<T>(s)]
    const box = section.querySelector<HTMLElement>('[data-diagram]')!
    const dots = q<HTMLElement>('[data-dot]'), texts = q<HTMLElement>('[data-dot-text]'), labels = q<HTMLElement>('[data-label]'), lines = q<HTMLElement>('[data-line]')
    const ring = section.querySelector<SVGCircleElement>('[data-ring]')!, disc = section.querySelector<HTMLElement>('[data-disc]')!
    const comma = section.querySelector<HTMLElement>('[data-comma]')!, closing = section.querySelector<HTMLElement>('[data-closing]')!
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0, last = performance.now(), spin = 0, visible = false

    const frame = (now: number) => {
      const dt = Math.min(.05, (now - last) / 1000); last = now
      const r = section.getBoundingClientRect(), still = reduce.matches
      const p = still ? 1 : clamp(-r.top / Math.max(1, r.height - innerHeight))
      // Steps: each dot lights at its own point; the orbit takes over from .58 to .8, the closing line after.
      const lit = items.map((_, i) => still ? 1 : ease(clamp((p - i * .13 + .05) / .05)))
      const active = still ? -1 : Math.min(3, Math.floor(p / .13))
      const fin = still ? 1 : ease(clamp((p - .58) / .22))
      const close = still ? 1 : ease(clamp((p - .78) / .14))
      if (!still && fin > .99) spin += dt * 4.5 // degrees per second, one turn in 80s

      const W = box.clientWidth, H = box.clientHeight, phone = innerWidth < 768
      const R = Math.min(252, H / 2 - 24, W / 2 - (phone ? 86 : 132))
      const cx = W / 2, cy = H / 2, gap = phone ? 28 : 31
      ring.setAttribute('cx', `${cx}`); ring.setAttribute('cy', `${cy}`); ring.setAttribute('r', `${R}`)
      const len = 2 * Math.PI * R
      ring.style.strokeDasharray = `${len}`; ring.style.strokeDashoffset = `${len * (1 - fin)}`
      const d = R * .74 * fin
      disc.style.cssText = `width:${d}px;height:${d}px;left:${cx}px;top:${cy}px;opacity:${fin}`

      // Block size measured once from its text; it shrinks to a dot as the orbit takes over.
      const k = phone ? .7 : 1.12, shrink = ease(clamp(fin / .6))
      items.forEach((it, i) => {
        const a = (it.angle + spin * fin) * Math.PI / 180
        const ox = cx + Math.cos(a) * R, oy = cy + Math.sin(a) * R
        const [bx, by, rot] = it.stack
        const sx = cx + bx * k, sy = cy + by * k
        const x = lerp(sx, ox, fin), y = lerp(sy, oy, fin)
        const size = phone ? 10 : 12
        const t = texts[i], bw = t.offsetWidth + (phone ? 20 : 32), bh = t.offsetHeight + (phone ? 12 : 18)
        const w = lerp(bw, size, shrink), h = lerp(bh, size, shrink)
        const on = i === active && fin < .01 ? 1 : 0
        // Blaze when it is the current line, a quiet grey block otherwise; every dot is Blaze in the orbit.
        const blaze = Math.max(on, shrink)
        dots[i].style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${lerp(phone ? 9 : 12, size / 2, shrink)}px;transform:translate(-50%,-50%) rotate(${rot * (1 - shrink)}deg) scale(${1 + on * .06});background:color-mix(in srgb,#eb5b27 ${blaze * 100}%,#c9c6bf);opacity:${still ? 1 : .55 + .45 * Math.max(lit[i], shrink)}`
        t.style.opacity = `${1 - clamp(shrink * 2.2)}`
        t.style.color = on ? '#242424' : 'rgb(36 36 36 / .5)'
        // Orbit labels sit on the outer side of the ring so they never cross it or leave the screen.
        const side = clamp(.5 - Math.cos(a) * 3)
        const font = phone ? 16 : 24
        labels[i].style.cssText = `left:${x}px;top:${y}px;font-size:${font}px;transform:translate(calc(${-100 * side}% + ${(1 - 2 * side) * (size / 2 + 12)}px),calc(-50% + ${Math.sin(a) * Math.max(0, 1 - Math.abs(Math.cos(a)) * 2.5) * font * 1.1}px));opacity:${ease(clamp((fin - .55) / .35))}`
      })
      // Entries build a stack under the heading: the newest at full strength, earlier ones dimmed above it.
      // On phones only the newest line stays; earlier ones fold away to leave room for the orbit.
      const compact = phone
      lines.forEach((l, i) => {
        const shown = still ? 0 : lit[i], newest = i === active
        const o = shown * (newest ? 1 : .4) * clamp(1 - close * 2.5)
        l.style.opacity = `${o}`
        l.style.transform = `translateY(${(1 - shown) * 14}px)`
        l.style.filter = `blur(${close * 4}px)`
        const fold = l.lastElementChild as HTMLElement
        fold.style.gridTemplateRows = compact && !newest ? '0fr' : '1fr'
      })
      comma.style.opacity = `${close}`
      closing.style.opacity = `${close}`; closing.style.transform = `translateY(${(1 - close) * 24}px)`
      closing.style.filter = `blur(${(1 - close) * 6}px)`
      if (visible) raf = requestAnimationFrame(frame)
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible) { last = performance.now(); raf = requestAnimationFrame(frame) }
    })
    io.observe(section)
    frame(performance.now())
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [])

  return <section ref={wrap} id="about-belief" aria-label="How we work" className="relative bg-[#f0eee9] text-[#242424] motion-safe:h-[460svh]">
    <div className="top-0 grid h-svh min-h-[620px] overflow-clip motion-safe:sticky">
      <div className={`${container} grid grid-rows-[auto_1fr] gap-6 pt-[clamp(112px,16vh,150px)] pb-[clamp(40px,7vh,96px)] lg:grid-cols-[minmax(0,560px)_1fr] lg:gap-x-10`}>
        <div className="relative flex flex-col lg:row-span-2">
          <h2 className={statement}>Start with the people. Understand the work<span data-comma className="opacity-0">.</span></h2>
          <div className="relative mt-[clamp(16px,2.8vh,25px)] flex flex-1 flex-col">
          <ol className="grid content-start gap-[clamp(10px,1.8vh,16px)]">
            {items.map(it => <li key={it.label} data-line className="grid opacity-0 motion-safe:transition-[opacity,transform] motion-safe:duration-500 motion-safe:ease-out">
              <span className="grid overflow-hidden motion-safe:transition-[grid-template-rows] motion-safe:duration-500"><span className={`${light} min-h-0 max-w-[472px] text-[clamp(17px,1.4vw,20px)] leading-[1.5] text-[#242424]/72`}>{it.line}</span></span>
            </li>)}
          </ol>
          <p data-closing className={`${statement} max-w-[560px] opacity-0 max-lg:absolute max-lg:inset-x-0 max-lg:top-0 lg:mt-auto lg:pt-8 lg:pb-[clamp(0px,5vh,48px)]`}>Then bring in <span className={`${italic} text-[#eb5b27] whitespace-nowrap`}>the technology.</span></p>
          </div>
        </div>
        <div data-diagram className="relative min-h-[260px] lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <svg className="absolute inset-0 size-full overflow-visible" aria-hidden="true"><circle data-ring fill="none" stroke="#242424" strokeOpacity=".32" strokeWidth="1" /></svg>
          <div data-disc className="absolute grid -translate-1/2 place-items-center rounded-full bg-[#eb5b27] text-[#f0eee9]">
            <svg viewBox="41 41 66.5 66.5" fill="currentColor" aria-hidden="true" className="w-[27%]">
              <path d="M107.322 41.5564V107.127H106.246L105.734 106.608L88.5169 89.3545V89.4123L83.639 84.5343V107.329H82.5638L82.1669 106.947L64.8343 89.6143L59.9492 84.7364L41.1445 65.8884V41.5564H59.9492V83.7694L62.2222 86.0424C63.1891 87.0021 64.8343 86.3238 64.8343 84.96V64.7772L83.639 83.5674L85.912 85.8404C86.8717 86.8001 88.5169 86.1218 88.5169 84.758V41.5564H107.322Z" />
              <circle cx="74.2373" cy="52.1493" r="10.997" />
            </svg>
          </div>
          {items.map(it => <span key={it.label}>
            <span data-dot className="absolute grid place-items-center overflow-hidden"><span data-dot-text className="leading-none whitespace-nowrap text-[clamp(18px,1.9vw,26px)] max-md:text-[15px]">{it.label}</span></span>
            <span data-label className="absolute leading-none whitespace-nowrap">{it.label}</span>
          </span>)}
        </div>
      </div>
    </div>
  </section>
}
