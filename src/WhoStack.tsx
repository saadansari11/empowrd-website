import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { heroMarkPath } from './About'
import { asset, container, ghost, medium } from './ui'

// "Who we help" (Saad's frames, Figma 543:13936 and 543:13993, 2026-12-30): two full-screen panels that stack.
// Enterprise Leaders holds the screen, then Professional Services Firms slides up over it while the first one steps back.
// Each panel's words, photo, line and keywords ease in once the panel has mostly arrived, and reset after it has left below.
// With reduced motion the panels simply follow one another with everything in place.

const panels = [
  {
    id: 'enterprise', action: 'For enterprise leaders', title: ['Enterprise', 'Leaders'],
    copy: ['Move beyond experimentation and make AI useful across the organisation.', 'Connect strategy, workflow redesign, workforce enablement and implementation to measurable business priorities.'],
    image: 'who/enterprise.webp', alt: 'Two colleagues in tailored suits leaning back against a canyon wall',
    words: [['Strategy', 'Vision', 'Priorities', 'Investment', 'Governance', 'Alignment'], ['Workflows', 'Operations', 'Processes', 'Decisions'], ['People', 'Leadership', 'Skills', 'Culture']],
    mark: { x: 596, y: -141 },
  },
  {
    id: 'firms', action: 'For professional services firms', title: ['Professional', 'Services Firms'],
    copy: ['Build capacity without compromising expertise, quality or client relationships.', 'Create systems and workflows that help the business grow without everything depending on the founder.'],
    image: 'who/firms.webp', alt: 'The same two colleagues sitting side by side on a mossy rock',
    words: [['Expertise', 'Knowledge', 'Advisory', 'Judgement'], ['Clients', 'Relationships', 'Proposals', 'Onboarding', 'Service'], ['Projects', 'Research', 'Reporting', 'Collaboration']],
    mark: { x: 383, y: -100 },
  },
]

const clamp = (v: number) => Math.min(1, Math.max(0, v))

export default function WhoStack({ id }: { id: string }) {
  const cards = useRef<(HTMLElement | null)[]>([])
  const marks = useRef<(SVGSVGElement | null)[]>([])
  const [shown, setShown] = useState([false, false])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    const draw = () => {
      frame = 0
      const still = reduce.matches
      const H = window.innerHeight
      // How far each panel has travelled up the screen: 0 waiting below, 1 in place.
      const arrived = cards.current.map((el) => el ? clamp(1 - el.parentElement!.getBoundingClientRect().top / H) : 0)
      const [first, second] = cards.current
      if (first) {
        const back = still ? 0 : arrived[1]
        first.style.transform = back ? `scale(${1 - back * .07})` : ''
        first.style.filter = back ? `brightness(${1 - back * .5})` : ''
        first.style.borderRadius = `${back * 28}px`
      }
      if (second) second.style.borderRadius = still ? '' : `${(1 - arrived[1]) * 28}px ${(1 - arrived[1]) * 28}px 0 0`
      marks.current.forEach((el, i) => {
        const section = cards.current[0]?.closest('section')
        if (!el || !section) return
        const turn = still ? 0 : (section.getBoundingClientRect().top / H + i * 1.6)
        el.style.transform = `translate3d(0, ${turn * 5}%, 0) rotate(${turn * -2.4}deg)`
      })
      setShown((now) => {
        const next = arrived.map((t, i) => still || (now[i] ? t > .02 : t > .55))
        return next.every((v, i) => v === now[i]) ? now : next
      })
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

  // The panels cover each other, so tabbing to a button moves the page to where its panel is in place.
  const revealPanel = (link: HTMLElement, i: number) => {
    const section = link.closest('section')
    if (!section || !link.matches(':focus-visible')) return
    const each = section.offsetHeight / panels.length
    window.scrollTo({ top: section.getBoundingClientRect().top + window.scrollY + each * i + (i ? 2 : 0), behavior: 'instant' })
  }

  return <section id={id} aria-label="Who we help" className="who-stack relative bg-[#171615] text-[#f0eee9]">
    {panels.map((panel, i) => <div key={panel.id} className="contents">
      <div className="who-panel">
        <article ref={(node) => { cards.current[i] = node }} aria-labelledby={`${id}-${panel.id}-title`} data-shown={shown[i]} className={`who-card relative h-full overflow-hidden bg-[#242424] ${i ? 'border-t border-[#f0eee9]/14' : ''}`}>
          <svg ref={(node) => { marks.current[i] = node }} aria-hidden="true" viewBox="0 0 1527 1232" className="who-mark pointer-events-none absolute max-w-none fill-none stroke-[#f0eee9]/[.09]" style={{ '--mx': panel.mark.x, '--my': panel.mark.y } as CSSProperties}>
            <path d={heroMarkPath} strokeWidth="1" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className={`${container} who-grid h-full`}>
            <header>
              <p className={`who-label who-rise ${medium} uppercase`}>Who we help</p>
              <h2 id={`${id}-${panel.id}-title`} className="who-title">
                {panel.title.map((line, n) => <span key={line} className="who-line block overflow-hidden"><span className="block" style={{ '--i': n } as CSSProperties}>{line}{n ? '' : ' '}</span></span>)}
              </h2>
            </header>
            <div className="who-body">
              <div className="who-copy">{panel.copy.map((line, n) => <p key={line} className="who-rise" style={{ '--i': n + 2 } as CSSProperties}>{line}</p>)}</div>
              <div className="who-photo"><img src={asset(panel.image)} alt={panel.alt} width={1200} height={675} className="size-full object-cover" /></div>
              <div aria-hidden="true" className="who-rule h-px bg-[#f0eee9]/60" />
              <div className="who-words grid grid-cols-3">
                {panel.words.map((list, c) => <ul key={list[0]}>{list.map((word, r) => <li key={word} className="who-rise" style={{ '--i': 6 + c * 1.2 + r * .6 } as CSSProperties}>{word}</li>)}</ul>)}
              </div>
            </div>
            <div className="who-action who-rise" style={{ '--i': 5 } as CSSProperties}><a href={`#/who-we-help/${panel.id}`} onFocus={(event) => revealPanel(event.currentTarget, i)} className={ghost}>{panel.action}</a></div>
          </div>
        </article>
      </div>
      <div aria-hidden="true" className="who-hold" />
    </div>)}
  </section>
}
