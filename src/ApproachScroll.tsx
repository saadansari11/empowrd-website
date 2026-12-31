import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Blueprint, Implement, Radar } from './Approach'
import { container } from './ui'

// "Our approach" on Home (Saad's frames, Figma 454:2375 and 548:14039; headline, proportions and first step from his frame of 2026-12-31, other steps from the V2 copy): the section holds the screen while
// scrolling moves through the three steps. The line fills with the scroll itself; the step name, widget and words change
// over when the line passes into the next third. The Our Approach page (Process.tsx) shows the same widgets step by step.

const steps = [
  { name: 'We diagnose', title: 'The paid blueprint', body: 'We map business priorities, delivery steps, and manual bottlenecks to identify opportunities for smoother workflows.', Widget: Radar },
  { name: 'We blueprint', title: 'Designing practical systems', body: 'We turn opportunities into a clear 90-day execution plan with custom AI tools.', Widget: Blueprint },
  { name: 'We implement & evolve', title: 'Hands-on implementation', body: 'We integrate systems, train staff, measure performance, and scale without burnout.', Widget: Implement },
]

const clamp = (v: number) => Math.min(1, Math.max(0, v))
// The line starts filling a little before the section locks and is full a little before it lets go.
const lead = .3, tail = .25

// One word of the headline. They come up one after another.
const Rise = ({ at, children }: { at: number; children: ReactNode }) => <span className="steps-word" style={{ '--at': at } as CSSProperties}>{children}</span>

export default function ApproachScroll({ id }: { id: string }) {
  const section = useRef<HTMLElement>(null)
  const fill = useRef<HTMLSpanElement>(null)
  const [active, setActive] = useState(0)
  const [visible, setVisible] = useState(false)
  // The headline plays once the section is most of the way up, and resets when it has left below the screen.
  const [shown, setShown] = useState(false)
  // Counts how often each step has opened, so its widget starts from the beginning every time.
  const [opened, setOpened] = useState([0, 0, 0])

  useEffect(() => {
    let frame = 0, last = 0, seen = false
    const draw = () => {
      frame = 0
      const el = section.current
      if (!el) return
      const box = el.getBoundingClientRect(), H = window.innerHeight
      const travel = box.height - H + (lead - tail) * H
      const p = clamp((lead * H - box.top) / travel)
      if (fill.current) fill.current.style.transform = `scaleY(${p})`
      const next = Math.min(steps.length - 1, Math.floor(p * steps.length))
      const on = box.top < H * .7 && box.bottom > H * .3
      if (next !== last || (on && !seen)) setOpened((now) => now.map((n, i) => i === next ? n + 1 : n))
      last = next
      seen = on
      setActive(next)
      setVisible(on)
      setShown((now) => box.top < H * .45 || (now && box.top < H))
    }
    const queue = () => { if (!frame) frame = requestAnimationFrame(draw) }
    draw()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
  }, [])

  // A step name takes the page to where that step is open.
  const go = (i: number) => {
    const el = section.current
    if (!el) return
    const H = window.innerHeight, travel = el.offsetHeight - H + (lead - tail) * H
    const top = el.getBoundingClientRect().top + window.scrollY - lead * H + travel * (i + .4) / steps.length
    window.scrollTo({ top, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }

  const state = (i: number) => i === active ? 'on' : i < active ? 'past' : 'next'

  return <section ref={section} id={id} aria-labelledby={`${id}-title`} className="steps relative bg-carbon text-[#f0eee9]">
    <div className="steps-pin">
      <div className={`${container} steps-grid`}>
        <h2 id={`${id}-title`} data-shown={shown} className="steps-title">
          <Rise at={0}>From</Rise> <Rise at={1}>understanding</Rise> <Rise at={2}>the</Rise>{' '}
          {/* The second copy only carries the underline, so the line can draw itself and still skip the "g". */}
          <Rise at={3}>challenge<span aria-hidden="true" className="steps-underline">challenge</span></Rise>{' '}<br />
          <Rise at={4}>to</Rise> <Rise at={5}>transforming</Rise>{' '}
          <Rise at={6}><span className="steps-turn"><span>workflows.</span><em aria-hidden="true">workflows.</em></span></Rise>
        </h2>
        <ol className="steps-names">
          {steps.map(({ name }, i) => <li key={name}>
            <button type="button" aria-current={i === active ? 'step' : undefined} onClick={() => go(i)} className="steps-name">
              {/* Drawn, so the arrow looks the same whichever font has loaded. */}
              <svg aria-hidden="true" viewBox="0 0 42 34" className="steps-arrow"><path d="M1 17H40M25 2l15 15-15 15" /></svg>
              {name}
            </button>
          </li>)}
        </ol>
        <div aria-hidden="true" className="steps-line"><span ref={fill} /></div>
        <div aria-hidden="true" className="steps-widget">
          {steps.map(({ name, Widget }, i) => <div key={name} data-state={state(i)} className="steps-swap">
            <div key={opened[i]} data-run={visible && i === active} className="approach absolute inset-0"><Widget /></div>
          </div>)}
        </div>
        <div className="steps-copy">
          {steps.map(({ name, title, body }, i) => <div key={name} data-state={state(i)} className="steps-text">
            <h3>{title}</h3>
            <p>{body}</p>
          </div>)}
        </div>
      </div>
    </div>
  </section>
}
