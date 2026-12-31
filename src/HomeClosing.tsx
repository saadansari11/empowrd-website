import { useEffect, useRef } from 'react'
import LiquidGradient from './LiquidGradient'
import { company } from './content'
import { asset, container, Link } from './ui'

// Closing section on Home only (Saad's frame, Figma 555:2553, 2026-12-31). The other pages keep the dark one in PageKit.tsx.
// Everything moves at its own speed as the section scrolls in: the portrait drops in from the top edge and travels furthest,
// the words rise a little, the gradient drifts the other way. All of it lands on the frame when the section is fully in view.
// With reduced motion it simply sits in place.

const clamp = (v: number) => Math.min(1, Math.max(0, v))

export default function HomeClosing({ id }: { id: string }) {
  const section = useRef<HTMLElement>(null)
  const portrait = useRef<HTMLImageElement>(null)
  const glow = useRef<HTMLDivElement>(null)
  const words = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    const draw = () => {
      frame = 0
      const el = section.current
      if (!el) return
      const { bottom, height } = el.getBoundingClientRect()
      const still = reduce.matches
      // 0 as the section enters from below, 1 once its last line is on screen. Each layer slows down as it lands.
      const p = still ? 1 : clamp(1 - (bottom - window.innerHeight) / height)
      const left = (1 - p) ** 1.6
      if (portrait.current) portrait.current.style.transform = `translate3d(0, ${-88 * left}%, 0)`
      if (glow.current) glow.current.style.transform = `translate3d(0, ${still ? 0 : (p - 1) * -9 - 4.5}%, 0)`
      words.current.forEach((node, i) => { if (node) node.style.transform = `translate3d(0, ${left * (70 + i * 60)}px, 0)` })
    }
    const queue = () => { if (!frame) frame = requestAnimationFrame(draw) }
    draw()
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
    <div ref={glow} aria-hidden="true" className="absolute inset-x-0 -top-[12%] -bottom-[12%] -z-10 will-change-transform"><LiquidGradient className="absolute inset-0" /></div>
    <img ref={portrait} src={asset('closing/portrait.webp')} alt="" width={1200} height={1026} className="closing-portrait pointer-events-none absolute top-0 -z-10 max-w-none will-change-transform" />
    <div className={`${container} closing-text`}>
      <div ref={(node) => { words.current[0] = node }}>
        <svg viewBox="0 0 15.225 15.2231" aria-hidden="true" className="closing-mark fill-[#eb5b27]"><path d="M15.225 0.0929203V15.1766H14.9777L14.8597 15.0572L10.8987 11.0883V11.1016L9.77645 9.97945V15.2231H9.52909L9.43779 15.1352L5.4502 11.1481L4.32633 10.0259L0 5.6902V0.0929203H4.32633V9.80346L4.84921 10.3264C5.07172 10.5471 5.4502 10.3911 5.4502 10.0774V5.43457L9.77645 9.75704L10.2994 10.2799C10.5202 10.5006 10.8987 10.3446 10.8987 10.0309V0.0929203H15.225Z" /><path d="M7.61332 5.05939C9.01063 5.05939 10.1434 3.9268 10.1434 2.52974C10.1434 1.13259 9.01063 0 7.61332 0C6.21601 0 5.08329 1.13259 5.08329 2.52974C5.08329 3.9268 6.21601 5.05939 7.61332 5.05939Z" /></svg>
        <h2 id={`${id}-title`} className="closing-title">What’s holding<br />you&nbsp;back?</h2>{' '}
        <a href={`mailto:${company.email}`} className="closing-email">{company.email}</a>
      </div>
      <div ref={(node) => { words.current[1] = node }}>
        <p className="closing-copy">Whether scaling a consultancy or enabling an enterprise team, start by understanding what work needs to change.</p>
      </div>
      <div ref={(node) => { words.current[2] = node }}><Link href="#/contact" primary>Let’s talk</Link></div>
    </div>
  </section>
}
