import { useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'

// "In their words." testimonials, after Saad's Figma frames "Cards (coded state) · Desktop 1441/1442" (2026-12-22).
// When the section comes into view the stacked cards fan out into a row, then the row drifts as a slow endless carousel.
// Hovering a card stops the carousel and the card tilts towards the pointer with a shine that follows it.
// Touch: swipe the row. All names, companies and the rating are placeholders.

// SAMPLE content: names, companies, quotes and figures are placeholders until the client supplies real reviews.
// A mix of short quotes, long quotes (up to about 60 words fit) and result cards with a figure, so the layout can be judged.
type Review = { initials: string; name: string; role: string; quote: string; stat?: { value: string; label: string } }
const reviews: Review[] = [
  { initials: 'PR', name: 'Priya Raman', role: 'COO, Halden Logistics', stat: { value: '40 → 9', label: 'approval steps' }, quote: 'Nobody lost their job. Everyone got their Fridays back.' },
  { initials: 'SL', name: 'Sofia Lindqvist', role: 'COO, Tarn Manufacturing', quote: 'They talked to our floor managers before our board, and it showed. The people who run the lines every day shaped the new workflow, so on launch day nobody needed a manual. Six months on it is simply how we work, and the team keeps suggesting the next thing to fix.' },
  { initials: 'TI', name: 'Tomás Ibarra', role: 'Head of IT, Castell Insurance', quote: 'Clear scope, clear guardrails, no black boxes. Security signed off in one meeting.' },
  { initials: 'AK', name: 'Aisha Karim', role: 'CHRO, Meridian Health Partners', quote: 'They spent the first two weeks with our recruiters, not our data. That is why adoption stuck. Screening that used to eat whole afternoons now takes minutes, and the team spends that time talking to candidates. Our hiring managers noticed before we told them anything had changed.' },
  { initials: 'MF', name: 'Marcus Feld', role: 'CFO, Norland Foods Group', stat: { value: '11 → 6', label: 'days to close the month' }, quote: 'The agents do the matching. My team does the judgement.' },
  { initials: 'DO', name: 'Daniel Osei', role: 'MD Commercial Banking, Brightwater Bank', quote: 'One workflow, live in nine weeks, measured in hours saved. Then we funded the next three.' },
  { initials: 'EV', name: 'Elena Varga', role: 'Head of Professional Services, Kestrel Advisory', stat: { value: '60%', label: 'faster proposal turnaround' }, quote: 'Five days became two. Our partners noticed before the numbers did.' },
]

// Card designs from Figma: flat brand colour with a large cropped logomark shape. Brand colours only.
type Tone = 'dark' | 'cloud' | 'blaze'
const toneOrder: Tone[] = ['dark', 'cloud', 'blaze', 'dark', 'blaze', 'cloud', 'blaze']
const tones: Record<Tone, { card: string; role: string; mark: string; shine: string }> = {
  dark: { card: 'bg-[#242424] text-[#f0eee9]', role: 'text-[#f0eee9]/70', mark: 'bg-[#eb5b27] text-[#f0eee9]', shine: '#ffffff40' },
  cloud: { card: 'bg-[#f0eee9] text-[#242424]', role: 'text-[#242424]/70', mark: 'bg-[#eb5b27] text-[#f0eee9]', shine: '#eb5b272e' },
  blaze: { card: 'bg-[#eb5b27] text-[#f0eee9]', role: 'text-[#f0eee9]/75', mark: 'bg-[#242424] text-[#f0eee9]', shine: '#ffffff45' },
}
const shapes: Record<Tone, { d: string; fill: string; opacity: number }> = {
  dark: { fill: '#eb5b27', opacity: .3, d: 'M396.87 290.12L398.549 295.183L458.255 425.43L351.591 474.325L242.255 235.809L222.467 228.015C220.118 227.143 217.487 227.057 215.339 228.042C211.056 230.005 207.956 235.967 210.169 240.794L263.482 357.098L87.4005 289.93C85.051 289.057 82.4201 288.972 80.272 289.956C75.9889 291.92 73.4195 297.639 75.632 302.465L188.651 549.016L82.5375 597.659L-89.4485 222.472L-84.098 220.019L105.27 292.121L45.0749 160.806L50.969 158.105L396.87 290.12ZM270.121 511.67C235.817 527.395 194.391 512.006 178.666 477.702C162.941 443.398 178.078 401.438 212.382 385.713C246.686 369.988 288.653 385.122 304.624 419.963C320.595 454.804 304.962 495.699 270.121 511.67Z' },
  cloud: { fill: '#eb5b27', opacity: .2, d: 'M296.153 766.13L289.282 769.149L114.703 869.942L32.1597 726.973L351.858 542.395L360.169 513.65C361.081 510.244 360.855 506.548 359.192 503.668C355.878 497.928 347.118 494.371 340.649 498.106L184.758 588.109L255.645 332.611C256.558 329.205 256.332 325.508 254.669 322.629C251.355 316.888 243.005 314.042 236.536 317.778L-93.933 508.574L-176.05 366.342L326.838 75.9998L330.979 83.1715L254.931 357.93L430.94 256.311L435.502 264.211L296.153 766.13ZM-30.8867 617.773C-57.433 571.794 -41.3337 511.738 4.64596 485.192C50.6256 458.645 111.396 474.32 137.942 520.3C164.489 566.28 148.819 627.059 102.119 654.021C55.42 680.983 -3.92471 664.473 -30.8867 617.773Z' },
  blaze: { fill: '#f0eee9', opacity: .2, d: 'M195 143L199.818 143.53L330 143.53L330 250.124L91.6035 250.124L77.6741 263.514C76.0638 265.124 74.9969 267.264 74.9969 269.411C74.9969 273.691 78.7476 278.508 83.5718 278.508L199.818 278.508L77.6741 398.492C76.0638 400.102 74.9969 402.242 74.9969 404.389C74.9969 408.669 78.7476 412.956 83.5718 412.956L330 412.956L330 519L-45 519L-45 513.653L86.249 384.565L-44.9999 384.565L-44.9999 378.675L195 143ZM330 331.54C330 365.821 301.604 394.206 267.318 394.206C233.031 394.206 204.105 365.821 204.105 331.54C204.105 297.259 232.494 268.331 267.318 268.331C302.141 268.331 330 296.722 330 331.54Z' },
}

function useInView<T extends Element>(threshold = .2) {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const watcher = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setSeen(true); watcher.disconnect() }
    }, { threshold })
    watcher.observe(el)
    return () => watcher.disconnect()
  }, [threshold])
  return [ref, seen] as const
}

// Each digit is a column of 0 to 9 that slides up to its value, like an odometer.
function Odometer({ value }: { value: string }) {
  const [ref, seen] = useInView<HTMLSpanElement>(.4)
  return <span ref={ref} role="img" aria-label={value} className="inline-flex">
    {[...value].map((char, i) => {
      if (!/\d/.test(char)) return <span key={i} aria-hidden="true">{char}</span>
      const digit = Number(char)
      const turns = 10 + digit // one full turn before settling, so even small digits roll
      return <span key={i} aria-hidden="true" className="relative inline-block h-[1em] overflow-hidden">
        <span className="invisible">{char}</span>
        <span className="absolute top-0 left-0 flex flex-col motion-safe:transition-transform motion-safe:duration-[1800ms] motion-safe:ease-[cubic-bezier(.16,1,.3,1)]"
          style={{ transform: `translateY(${seen ? -turns : 0}em)`, transitionDelay: `${i * 140}ms` }}>
          {Array.from({ length: 20 }, (_, n) => <span key={n} className="h-[1em]">{n % 10}</span>)}
        </span>
      </span>
    })}
  </span>
}


function Card({ review, tone, copy, onHover }: { review: Review; tone: Tone; copy: boolean; onHover: (on: boolean) => void }) {
  const t = tones[tone], shape = shapes[tone]
  const move = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return
    const el = event.currentTarget, r = el.getBoundingClientRect()
    const x = (event.clientX - r.left) / r.width, y = (event.clientY - r.top) / r.height
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.style.setProperty('--tx', `${still ? 0 : ((.5 - y) * 12).toFixed(2)}deg`)
    el.style.setProperty('--ty', `${still ? 0 : ((x - .5) * 14).toFixed(2)}deg`)
    el.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`)
    el.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`)
  }
  return <figure aria-hidden={copy || undefined}
    onPointerEnter={(e) => { if (e.pointerType === 'mouse') onHover(true) }}
    onPointerMove={move}
    onPointerLeave={(e) => { e.currentTarget.style.setProperty('--tx', '0deg'); e.currentTarget.style.setProperty('--ty', '0deg'); if (e.pointerType === 'mouse') onHover(false) }}
    className={`group/card relative flex size-full flex-col justify-between overflow-hidden rounded-3xl p-7 shadow-[0_18px_40px_#24242426] [transform:perspective(900px)_rotateX(var(--tx,0deg))_rotateY(var(--ty,0deg))] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(.2,.7,.2,1)] hover:shadow-[0_28px_60px_-12px_#24242459] ${t.card}`}>
    <svg aria-hidden="true" viewBox="0 0 320 425" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 size-full"><path d={shape.d} fill={shape.fill} opacity={shape.opacity} /></svg>
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100" style={{ background: `radial-gradient(circle at var(--gx,50%) var(--gy,50%), ${t.shine}, transparent 48%)` }} />
    <div className="relative grid gap-4">
      {review.stat && <p className="grid gap-1.5">
        <span className="font-[family-name:'Geist:Thin'] text-[56px] leading-[.95] font-thin tracking-[-.04em] whitespace-nowrap">{review.stat.value}</span>
        <span className={`text-[13px] leading-snug ${t.role}`}>{review.stat.label}</span>
      </p>}
      <blockquote className="text-[16px] leading-[1.38] tracking-[-.005em] sm:text-[17px]">“{review.quote}</blockquote>
    </div>
    <figcaption className="relative flex items-center gap-3 text-[15px] leading-snug">
      <span aria-hidden="true" className={`grid size-11 shrink-0 place-items-center rounded-lg font-medium ${t.mark}`}>{review.initials}</span>
      <span><strong className="block font-medium">{review.name}</strong><span className={`text-[13px] ${t.role}`}>{review.role}</span></span>
    </figcaption>
  </figure>
}

// The row: 7 cards plus a copy so it loops seamlessly. Positions are set every frame.
function Carousel() {
  const track = useRef<HTMLDivElement>(null)
  const slots = useRef<(HTMLDivElement | null)[]>([])
  const hover = useRef(false)
  useEffect(() => {
    const el = track.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const n = reviews.length, total = n * 2
    let fan = reduce.matches ? 1 : 0, fanning = false, hold = 0
    let scroll = 0, speed = 0, frame = 0, last = performance.now()
    let drag: { x: number; scroll: number; id: number } | null = null
    const ease = (t: number) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
    // The stack waits until the whole row is on screen, holds for a beat, then fans out.
    // Once the section has left the screen completely the cards gather back into the stack, so it replays next time.
    const watch = new IntersectionObserver(([entry]) => {
      if (reduce.matches) return
      if (entry.intersectionRatio >= .9 && fan === 0 && !fanning) { clearTimeout(hold); hold = window.setTimeout(() => { fanning = true }, 450) }
      else if (!entry.isIntersecting) { clearTimeout(hold); fanning = false; fan = 0; scroll = 0; speed = 0 }
    }, { threshold: [0, .9] })
    watch.observe(el)
    const tick = (now: number) => {
      const dt = Math.min(.05, (now - last) / 1000)
      last = now
      const W = el.clientWidth, s = W < 640 ? .9 : 1, cw = 320 * s, gap = 38 * s, step = cw + gap, loop = total * step
      if (fanning) { fan = Math.min(1, fan + dt / 2.4); if (fan >= 1) fanning = false }
      // The drift eases to a stop on hover or while dragging and eases back up afterwards.
      const target = fan >= 1 && !hover.current && !drag && !reduce.matches ? 34 * s : 0
      speed += (target - speed) * Math.min(1, dt * 2.5)
      scroll += speed * dt
      const centre = (W - cw) / 2, start = centre - 3 * step // card 3 sits in the middle once fanned out
      const pileStart = (W - (cw + (n - 1) * 48 * s)) / 2
      slots.current.forEach((slot, k) => {
        if (!slot) return
        const row = ((((k * step - scroll) % loop) + loop) % loop) + start - (start > 0 ? Math.ceil(start / step) * step : 0)
        let x = row, o = 1
        if (fan < 1) {
          if (k < n) {
            const t = ease(Math.min(1, Math.max(0, (fan - (n - 1 - k) * .05) / (1 - (n - 1) * .05))))
            const pile = pileStart + k * 48 * s
            x = pile + (row - pile) * t
          } else o = fan
        }
        slot.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`
        slot.style.opacity = String(o)
        slot.style.width = `${cw}px`
        slot.style.height = '425px'
      })
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    const down = (e: PointerEvent) => { if (e.pointerType === 'mouse' && e.button !== 0) return; drag = { x: e.clientX, scroll, id: e.pointerId }; fan = 1; fanning = false }
    const moveDrag = (e: PointerEvent) => { if (drag && e.pointerId === drag.id) scroll = drag.scroll - (e.clientX - drag.x) }
    const up = (e: PointerEvent) => { if (drag && e.pointerId === drag.id) drag = null }
    el.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', moveDrag)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    return () => {
      cancelAnimationFrame(frame); clearTimeout(hold); watch.disconnect()
      el.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', moveDrag)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
    }
  }, [])
  return <div ref={track} className="relative h-[505px] touch-pan-y select-none" aria-roledescription="carousel" aria-label="Client reviews">
    {[...reviews, ...reviews].map((review, k) => <div key={k} ref={(node) => { slots.current[k] = node }} className="absolute top-6 left-0 will-change-transform" style={{ zIndex: k < reviews.length ? k + 1 : 0 }}>
      <Card review={review} tone={toneOrder[k % reviews.length]} copy={k >= reviews.length} onHover={(on) => { hover.current = on }} />
    </div>)}
  </div>
}

export default function Testimonials() {
  return <section id="reviews" aria-labelledby="reviews-heading" className="overflow-clip bg-[#f0eee9] text-[#242424]">
    <div className="mx-auto w-full max-w-[1440px] px-[clamp(24px,5.56vw,80px)] pt-[clamp(64px,8.3vw,120px)]">
      <div className="grid items-start gap-8 lg:grid-cols-[1fr_auto]">
        <div data-reveal className="grid gap-[34px] lg:pt-0">
          <h2 id="reviews-heading" className="font-[family-name:'Geist:Light'] text-[clamp(40px,11vw,54px)] sm:text-[clamp(54px,6.67vw,96px)] leading-none font-light tracking-[-.03em]">In their words.</h2>
          <p className="max-w-[520px] text-xl leading-[1.4] text-[#242424]/75">Operations, finance, people and technology leaders on what changed once the first workflow went live.</p>
        </div>
        <div className="grid justify-items-start lg:-mt-[50px] lg:justify-items-end">
          <p className="font-[family-name:'Geist:Thin'] text-[clamp(120px,16.67vw,240px)] leading-none font-thin tracking-[-.04em]"><Odometer value="4.9" /></p>
          <p className="mt-4 text-lg text-[#242424]/75">Average across 18 client reviews</p>
          <a href="#contact" className="tertiary-fill mt-2 inline-flex min-h-11 items-center text-base text-[#eb5b27]"><span data-cta-label>Discuss your priority workflow</span></a>
        </div>
      </div>
    </div>
    <div className="pt-[clamp(32px,4vw,56px)] pb-[clamp(48px,6vw,96px)]"><Carousel /></div>
  </section>
}
