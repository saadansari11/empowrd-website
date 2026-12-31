import { useEffect, useRef } from 'react'
import LiquidGradient from './LiquidGradient'
import { company } from './content'
import { asset, container, Link } from './ui'

// Closing section on Home only (Saad's frame, Figma 555:2553, words from his second layout, 2026-12-31). It leads straight
// into the slim footer strip; the other pages keep the dark closing in PageKit.tsx.
// The layers cross as the page scrolls to its end: the portrait drops in from the top edge and travels furthest, the words
// rise line by line, the gradient drifts on its own. They follow the scroll with a little lag, so wheel steps stay smooth,
// and all land in place at the very bottom of the page. With reduced motion nothing moves.

const clamp = (v: number) => Math.min(1, Math.max(0, v))

export default function HomeClosing({ id }: { id: string }) {
  const section = useRef<HTMLElement>(null)
  const portrait = useRef<HTMLImageElement>(null)
  const glow = useRef<HTMLDivElement>(null)
  const words = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let last = 0
    let at = -1
    const draw = (now: number) => {
      frame = 0
      const el = section.current
      if (!el) return
      // 0 as the section enters from below, 1 at the end of the page (below it there is only the footer strip).
      const page = document.documentElement
      const below = page.scrollHeight - window.innerHeight - window.scrollY
      const range = page.scrollHeight - (el.getBoundingClientRect().top + window.scrollY)
      const goal = reduce.matches ? 1 : clamp(1 - below / range)
      at = at < 0 || reduce.matches ? goal : at + (goal - at) * (1 - Math.exp(-Math.min(now - last || 16, 50) / 90))
      if (Math.abs(goal - at) < .0005) at = goal
      last = now
      const left = (1 - at) ** 1.25
      const unit = el.clientWidth < 768 ? .6 : 1
      if (portrait.current) portrait.current.style.transform = `translate3d(0, ${-125 * left}%, 0)`
      if (glow.current) glow.current.style.transform = `translate3d(0, ${reduce.matches ? 0 : (at - .5) * -18}%, 0)`
      words.current.forEach((node, i) => { if (node) node.style.transform = `translate3d(0, ${left * unit * (220 + i * 170)}px, 0)` })
      if (at !== goal) frame = requestAnimationFrame(draw)
      else last = 0
    }
    const queue = () => { if (!frame) frame = requestAnimationFrame(draw) }
    queue()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    reduce.addEventListener('change', queue)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
      reduce.removeEventListener('change', queue)
    }
  }, [])

  return <section ref={section} id={id} aria-labelledby={`${id}-title`} className="closing relative isolate overflow-clip bg-[#f0eee9] text-[#242424]">
    <div ref={glow} aria-hidden="true" className="absolute inset-x-0 -top-[14%] -bottom-[14%] -z-10 will-change-transform"><LiquidGradient className="absolute inset-0" /></div>
    <img ref={portrait} src={asset('closing/portrait.webp')} alt="" width={1200} height={1026} className="closing-portrait pointer-events-none absolute top-0 -z-10 max-w-none will-change-transform" />
    <div className={`${container} closing-text`}>
      <div ref={(node) => { words.current[0] = node }} className="whitespace-nowrap">
        <h2 id={`${id}-title`} className="closing-title"><svg viewBox="0 0 15.225 15.2231" aria-hidden="true" className="closing-mark fill-[#eb5b27]"><path d="M15.225 0.0929203V15.1766H14.9777L14.8597 15.0572L10.8987 11.0883V11.1016L9.77645 9.97945V15.2231H9.52909L9.43779 15.1352L5.4502 11.1481L4.32633 10.0259L0 5.6902V0.0929203H4.32633V9.80346L4.84921 10.3264C5.07172 10.5471 5.4502 10.3911 5.4502 10.0774V5.43457L9.77645 9.75704L10.2994 10.2799C10.5202 10.5006 10.8987 10.3446 10.8987 10.0309V0.0929203H15.225Z" /><path d="M7.61332 5.05939C9.01063 5.05939 10.1434 3.9268 10.1434 2.52974C10.1434 1.13259 9.01063 0 7.61332 0C6.21601 0 5.08329 1.13259 5.08329 2.52974C5.08329 3.9268 6.21601 5.05939 7.61332 5.05939Z" /></svg>What’s<br />holding you<br />back?</h2>{' '}
        <a href={`mailto:${company.email}`} className="closing-email">{company.email}</a>
      </div>
      <div ref={(node) => { words.current[1] = node }} className="closing-row">
        <p className="closing-copy">Explore what’s holding you<br />back and what could change.</p>
        <Link href="#/contact" primary>Let’s talk</Link>
      </div>
    </div>
  </section>
}
