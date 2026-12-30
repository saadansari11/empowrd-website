import { useEffect, useRef, useState } from 'react'
import { Blueprint, Implement, Radar } from './Approach'
import { container, medium } from './ui'

// "Our approach" on Home (Saad's frames, Figma 454:2375 and 548:14039, 2026-12-30): the section holds the screen while
// scrolling moves through the three steps. The line fills with the scroll itself; the step name, widget and words change
// over when the line passes into the next third. The Our Approach page (Process.tsx) shows the same widgets step by step.

const steps = [
  { name: ['We diagnose'], title: 'We scan how your teams really work', body: 'Understand business priorities, people, workflows and operational constraints. Identify where meaningful opportunities exist.', Widget: Radar },
  { name: ['We blueprint'], title: 'We draw a clear plan for what changes', body: 'Turn those opportunities into a practical roadmap with clear priorities, ownership and measures of success.', Widget: Blueprint },
  { name: ['We implement', '& evolve'], title: 'We go live and keep improving', body: 'Put the right systems in place, enable people and measure what improves.', Widget: Implement },
]

const clamp = (v: number) => Math.min(1, Math.max(0, v))
// The line starts filling a little before the section locks and is full a little before it lets go.
const lead = .3, tail = .25

export default function ApproachScroll({ id }: { id: string }) {
  const section = useRef<HTMLElement>(null)
  const fill = useRef<HTMLSpanElement>(null)
  const [active, setActive] = useState(0)
  const [visible, setVisible] = useState(false)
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
        <h2 id={`${id}-title`} className={`steps-label ${medium} uppercase`}>Our approach</h2>
        <ol className="steps-names">
          {steps.map(({ name }, i) => <li key={name[0]}>
            <button type="button" aria-current={i === active ? 'step' : undefined} onClick={() => go(i)} className="steps-name">
              {/* Drawn, so the arrow looks the same whichever font has loaded. */}
              <svg aria-hidden="true" viewBox="0 0 42 34" className="steps-arrow"><path d="M1 17H40M25 2l15 15-15 15" /></svg>
              {name[0]}{name[1] && <>{' '}<br />{name[1]}</>}
            </button>
          </li>)}
        </ol>
        <div aria-hidden="true" className="steps-line"><span ref={fill} /></div>
        <div aria-hidden="true" className="steps-widget">
          {steps.map(({ name, Widget }, i) => <div key={name[0]} data-state={state(i)} className="steps-swap">
            <div key={opened[i]} data-run={visible && i === active} className="approach absolute inset-0"><Widget /></div>
          </div>)}
        </div>
        <div className="steps-copy">
          {steps.map(({ name, title, body }, i) => <div key={name[0]} data-state={state(i)} className="steps-text">
            <h3>{title}</h3>
            <p>{body}</p>
          </div>)}
        </div>
      </div>
    </div>
  </section>
}
