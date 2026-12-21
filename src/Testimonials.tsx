import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, PointerEvent, RefObject } from 'react'

// "In their words." testimonials, rebuilt from the Figma layer "testimonial" (1440 x 1840) on the Home page.
// Hover: 3D tilt towards the pointer plus a brand glow. The 4.9 rolls in like an odometer. On desktop the cards start as one stack that rides in the middle of the
// screen and fan out to their places as you scroll; on smaller screens each card rises in when it scrolls into view.
// All names, companies and the rating are placeholders.

type Tone = 'glow' | 'blazeFade' | 'cloud' | 'obsidianFade' | 'sheen' | 'cloudGlow'

// Every card is the same size. Positions are on a 1440 x 900 board that scales to fit one screen,
// so the whole fanned-out set is visible at once on desktop.
const card = { w: 320, h: 310 }
const reviews: { initials: string; name: string; role: string; quote: string; tone: Tone; x: number; y: number; tilt: number }[] = [
  { initials: 'PR', name: 'Priya Raman', role: 'COO, Halden Logistics', quote: 'We cut 40 approval steps to 9. Nobody lost their job. Everyone got their Fridays back.', tone: 'glow', x: 100, y: 135, tilt: -3 },
  { initials: 'SL', name: 'Sofia Lindqvist', role: 'COO, Tarn Manufacturing', quote: 'They talked to our floor managers before our board. It showed.', tone: 'cloud', x: 430, y: 165, tilt: 2 },
  { initials: 'TI', name: 'Tomás Ibarra', role: 'Head of IT, Castell Insurance', quote: 'Clear scope, clear guardrails, no black boxes. Security signed off in one meeting.', tone: 'obsidianFade', x: 760, y: 125, tilt: -2.2 },
  { initials: 'AK', name: 'Aisha Karim', role: 'CHRO, Meridian Health Partners', quote: 'They spent the first two weeks with our recruiters, not our data. That is why adoption stuck.', tone: 'cloud', x: 1080, y: 160, tilt: 3.4 },
  { initials: 'MF', name: 'Marcus Feld', role: 'CFO, Norland Foods Group', quote: 'Month-end close went from eleven days to six. The agents do the matching. My team does the judgement.', tone: 'blazeFade', x: 265, y: 500, tilt: 2.6 },
  { initials: 'DO', name: 'Daniel Osei', role: 'MD Commercial Banking, Brightwater Bank', quote: 'One workflow, live in nine weeks, measured in hours saved. Then we funded the next three.', tone: 'sheen', x: 595, y: 530, tilt: -2.4 },
  { initials: 'EV', name: 'Elena Varga', role: 'Head of Professional Services, Kestrel Advisory', quote: 'Proposal turnaround dropped from five days to two. Our partners noticed before the numbers did.', tone: 'cloudGlow', x: 925, y: 500, tilt: 2.1 },
]

// Brand colours only: Sunset Blaze #EB5B27, Obsidian #242424, Cloud Dancer #F0EEE9.
const tones: Record<Tone, { card: string; text: string; role: string; mark: string }> = {
  glow: { card: 'bg-[linear-gradient(150deg,#242424_34%,#eb5b27_150%)]', text: 'text-[#f0eee9]', role: 'text-[#f0eee9]/70', mark: 'bg-[#eb5b27] text-[#f0eee9]' },
  blazeFade: { card: 'bg-[linear-gradient(180deg,#eb5b27_0%,#eb5b27_42%,#242424_100%)]', text: 'text-[#f0eee9]', role: 'text-[#f0eee9]/70', mark: 'bg-[#242424] text-[#f0eee9]' },
  cloud: { card: 'bg-[#f0eee9] border border-[#242424]/10', text: 'text-[#242424]', role: 'text-[#242424]/65', mark: 'bg-[#242424] text-[#eb5b27]' },
  obsidianFade: { card: 'bg-[linear-gradient(180deg,#242424_0%,#242424_42%,#f0eee9_100%)]', text: 'text-[#f0eee9]', role: 'text-[#242424]/65', mark: 'bg-[#eb5b27] text-[#f0eee9]' },
  sheen: { card: 'bg-[linear-gradient(200deg,#f0eee92e,#f0eee900_45%),linear-gradient(#242424,#242424)]', text: 'text-[#f0eee9]', role: 'text-[#f0eee9]/70', mark: 'bg-[#f0eee9] text-[#242424]' },
  cloudGlow: { card: 'bg-[radial-gradient(110%_120%_at_100%_100%,#eb5b2773,#eb5b2726_40%,#f0eee9_75%),linear-gradient(#f0eee9,#f0eee9)]', text: 'text-[#242424]', role: 'text-[#242424]/65', mark: 'bg-[#242424] text-[#f0eee9]' },
}

const u = (px: number) => `calc(var(--u) * ${px})`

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

function Review({ review, index, placed }: { review: (typeof reviews)[number]; index: number; placed: boolean }) {
  const [ref, inView] = useInView<HTMLElement>(.15)
  const seen = placed || inView
  const tone = tones[review.tone]
  const style: CSSProperties = placed
    ? { left: u(review.x), top: u(review.y), width: u(card.w), height: u(card.h), padding: u(28), ['--tilt' as string]: `${review.tilt}deg`, zIndex: index + 1 }
    : { ['--tilt' as string]: `${review.tilt * .4}deg` }
  // Hover: the card tilts in 3D towards the pointer and a brand glow follows it.
  const onMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = event.currentTarget
    const r = el.getBoundingClientRect()
    const x = (event.clientX - r.left) / r.width, y = (event.clientY - r.top) / r.height
    el.style.setProperty('--tx', `${((.5 - y) * 14).toFixed(2)}deg`)
    el.style.setProperty('--ty', `${((x - .5) * 16).toFixed(2)}deg`)
    el.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`)
    el.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`)
  }
  const onLeave = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty('--tx', '0deg')
    event.currentTarget.style.setProperty('--ty', '0deg')
  }
  return <figure ref={ref} data-review={placed ? index : undefined} onPointerMove={onMove} onPointerLeave={onLeave} style={{ ...style, transitionDelay: !placed && seen ? `${(index % 3) * 90}ms` : '0ms' }}
    className={`group/review flex flex-col [transform:perspective(900px)_translate(var(--dx,0px),var(--dy,0px))_rotate(var(--dr,0deg))_rotateX(var(--tx))_rotateY(var(--ty))] justify-between rounded-3xl ${placed ? 'absolute' : 'relative p-7'} ${tone.card} ${tone.text} shadow-[0_18px_40px_#24242426]
      [rotate:var(--r)] motion-safe:transition-[opacity,translate,rotate,scale,box-shadow,--tx,--ty] motion-safe:duration-700 motion-safe:ease-[cubic-bezier(.2,.7,.2,1)]
      ${seen ? 'opacity-100 translate-y-0 [--r:var(--tilt)]' : 'opacity-0 motion-safe:translate-y-16 [--r:calc(var(--tilt)*2.2)] motion-reduce:[--r:var(--tilt)]'}
      hover:z-50! hover:duration-300 hover:delay-0! hover:shadow-[0_0_0_1px_#eb5b2799,0_26px_70px_-14px_#eb5b27b3] motion-safe:hover:-translate-y-1.5`}>
    <span aria-hidden="true" className={`pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover/review:opacity-100 ${review.tone === 'blazeFade' ? 'bg-[radial-gradient(circle_at_var(--gx,50%)_var(--gy,50%),#f0eee966,#f0eee900_55%)]' : 'bg-[radial-gradient(circle_at_var(--gx,50%)_var(--gy,50%),#eb5b2766,#eb5b2700_60%)]'}`} />
    <blockquote className="relative leading-[1.18] tracking-[-.02em]" style={{ fontSize: placed ? u(21) : undefined }}>
      <span aria-hidden="true" className="text-[#eb5b27]">“</span>{review.quote}
    </blockquote>
    <figcaption className="relative mt-6 flex items-center gap-3 leading-snug" style={{ fontSize: placed ? u(15) : undefined, gap: placed ? u(12) : undefined }}>
      <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-lg font-medium ${tone.mark}`}
        style={{ width: placed ? u(44) : 44, height: placed ? u(44) : 44 }}>{review.initials}</span>
      <span><strong className="block font-medium">{review.name}</strong><span className={tone.role} style={{ fontSize: placed ? u(13) : undefined }}>{review.role}</span></span>
    </figcaption>
  </figure>
}

// Scroll-driven fan-out: 0 = all cards stacked in the middle of the board, 1 = every card in its spot.
function useFanOut(field: RefObject<HTMLDivElement | null>, active: boolean) {
  useEffect(() => {
    const el = field.current
    if (!active || !el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const figures = [...el.querySelectorAll<HTMLElement>('[data-review]')]
    const n = figures.length
    let frame = 0
    const ease = (t: number) => 1 - Math.pow(1 - t, 3)
    const update = () => {
      frame = 0
      const box = el.getBoundingClientRect()
      const wrap = (el.parentElement!.parentElement as HTMLElement).getBoundingClientRect()
      const vh = window.innerHeight
      const unit = box.width / 1440
      // The board pins full screen; the cards fan out over that pinned stretch.
      const travel = wrap.height - vh
      const raw = travel > 0 ? -wrap.top / travel : 1
      const p = reduce.matches ? 1 : Math.min(1, Math.max(0, (raw - .08) / .84))
      // The stack sits in the middle of the board.
      const pileX = 720 * unit
      const pileY = 470 * unit
      figures.forEach((figure) => {
        const i = Number(figure.dataset.review)
        const r = reviews[i]
        const order = n - 1 - i // the top card of the stack leaves first
        const t = ease(Math.min(1, Math.max(0, (p - order * .07) / (1 - (n - 1) * .07))))
        const cx = (r.x + card.w / 2) * unit, cy = (r.y + card.h / 2) * unit
        const ox = (i - (n - 1) / 2) * 7 * unit, oy = (i - (n - 1) / 2) * -6 * unit
        figure.style.setProperty('--dx', `${((pileX + ox - cx) * (1 - t)).toFixed(1)}px`)
        figure.style.setProperty('--dy', `${((pileY + oy - cy) * (1 - t)).toFixed(1)}px`)
        figure.style.setProperty('--dr', `${(((i % 2 ? 1 : -1) * (2 + i * .8) - r.tilt) * (1 - t)).toFixed(2)}deg`)
      })
    }
    const queue = () => { if (!frame) frame = requestAnimationFrame(update) }
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    reduce.addEventListener('change', queue)
    update()
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
      reduce.removeEventListener('change', queue)
    }
  }, [field, active])
}

export default function Testimonials() {
  const [wide, setWide] = useState(() => window.matchMedia('(min-width: 1024px)').matches)
  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)')
    const onChange = () => setWide(query.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])
  const field = useRef<HTMLDivElement>(null)
  useFanOut(field, wide)

  return <section aria-labelledby="reviews-heading" className="overflow-clip bg-[#f0eee9] text-[#242424]">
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
    {wide
      ? <div className="relative mx-auto w-full max-w-[1440px] [container-type:inline-size]">
        <div className="h-[190svh] motion-reduce:h-auto">
        <div className="sticky top-0 flex h-svh items-center [--u:min(calc(100cqw/1440),calc(100svh/900))] motion-reduce:static">
        <div ref={field} className="relative mx-auto" style={{ width: u(1440), height: u(900) }}>
          {reviews.map((review, i) => <Review key={review.name} review={review} index={i} placed />)}
        </div>
        </div>
        </div>
      </div>
      : <div className="mx-auto grid w-full max-w-[1440px] gap-6 px-[clamp(24px,5.56vw,80px)] pt-14 pb-[clamp(64px,8.3vw,120px)] text-[22px] md:grid-cols-2">
        {reviews.map((review, i) => <Review key={review.name} review={review} index={i} placed={false} />)}
      </div>}
  </section>
}
