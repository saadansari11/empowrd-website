import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { BeliefMosaic, CaseStudies, ServiceDiagram, Testimonials, ToolStack } from './HomeSections'

const asset = (name: string) => `/assets/${name}`
const sections = [
  ['home', 'Home'], ['challenge', 'The business challenge'], ['about', 'About Empowrd'],
  ['belief', 'Our belief'], ['services', 'What we do'], ['approach', 'Our approach'],
  ['human', 'Human by Design'], ['work', 'Our work'], ['contact', 'Start a conversation'],
]
const services = [
  ['01a9411064633d1a.svg', 'Enterprise AI Transformation', 'Create greater capacity, reduce dependency on key individuals and build a business that can grow beyond its founders.', 'ai'],
  ['c4af4d1c02b8a6a8.svg', 'Workflow & Operational Transformation', 'Improve the systems and processes that connect your people, operations and business performance.', 'workflow'],
  ['edbe90cbfb370a79.svg', 'Professional Services Growth', 'Create greater capacity, reduce dependency on key individuals and build a business that can grow beyond its founders.', 'growth'],
] as const
const stages = [
  ['Diagnose', 'Understand the business, its people, workflows and constraints.', 'workflow', '.diagnose()', '5745ee2e98e53919.svg'],
  ['Blueprint', 'Identify what needs to change and build a practical roadmap.', 'roadmap', '.blueprint()', 'af35e5ca211036fb.svg'],
  ['Implement & Evolve', 'Put the right systems in place, enable people and measure what improves.', 'systems', '.implement().evolve()', '6c1a2708a715fb23.svg'],
]
const diagonalPattern = [
  ['243deca48b6ecf84.svg', '0.86%'],
  ['c598801312a379ee.svg', '20.24%'],
  ['84eb7a8cf1c6a7da.svg', '39.62%'],
  ['c9d859eda4688e9b.svg', '59%'],
  ['01e6bc33f63abab2.svg', '78.38%'],
] as const
const approachPattern = ['598e3dd5a265605b.svg', 'c500e7ffdd3ada84.svg', '0193e1e041e518a8.svg', 'e2e1006488aad0eb.svg', '05608b60a07572f4.svg']
const cases = [
  { image: 'our-work-team.png', alt: 'Empowrd colleagues gathered around an outdoor table with laptops', title: 'Rethinking month-end close', tag: 'Finance operations', extras: ['Enterprise AI', 'Reconciliation'], objectPosition: '44% center' },
  { image: '6feb840a3ee506bc.png', alt: 'Colleagues working on laptops at a shared table', title: 'A simpler start for new hires', tag: 'People & HR', extras: ['Onboarding', 'Workflow design'] },
  { image: 'ad3e63807af0af49.png', backdrop: '278472049914e7a6.png', alt: 'A person in headphones working on a laptop at an outdoor café', title: 'More time for client work', tag: 'Professional services', extras: ['Service delivery', 'Automation'], mark: 'ea0b2a3c0fa9b63d.svg', markClass: 'top-[2.95%] left-[3.36%] w-[115.39%]' },
] as const
const container = 'relative mx-auto w-full max-w-[1440px] px-[clamp(24px,5.56vw,80px)]'
const padding = 'py-[clamp(76px,8.9vw,128px)]'
const display = 'text-[clamp(36px,3.9vw,56px)] leading-[1.08] tracking-[-.02em]'
const italic = 'font-[family-name:var(--serif)] font-normal italic'
const mono = 'font-[family-name:var(--mono)] font-normal'
const medium = 'font-[family-name:var(--medium)] font-medium'
const grid = 'grid gap-6 md:grid-cols-3'
const ctaBase = `group inline-flex min-h-11 items-center justify-center gap-3 rounded px-6 py-3.5 text-base text-white ${medium}`
const cta = `${ctaBase} bg-[#eb5b27] shadow-[inset_0_1px_#ffffff40,0_8px_16px_#eb5b273d] transition-[filter,box-shadow] hover:brightness-105 hover:shadow-[inset_0_1px_#ffffff40,0_10px_22px_#eb5b2766]`
const glowingCta = `${ctaBase} bg-[#eb5b27] shadow-[inset_0_1px_0_#ffffff40,0_4px_18px_#eb5b2759] transition-[filter] hover:drop-shadow-[0_0_10px_#eb5b2780] focus-visible:drop-shadow-[0_0_10px_#eb5b2780] motion-safe:animate-[cta-glow_4s_ease-in-out_infinite_alternate] group-data-[background-paused=true]/site:[animation-play-state:paused]`
// Primary and secondary (ghost) buttons: the arrow points up-right and turns to point right on hover or keyboard focus.
const primaryArrow = 'inline-block motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-[var(--ease-reveal)] group-hover:rotate-45 group-focus-visible:rotate-45'
const arrow = 'inline-block motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1'
const gradientDrift = 'motion-safe:animate-[gradient-drift_var(--drift-duration)_ease-in-out_var(--drift-delay,0s)_infinite_alternate] group-data-[background-paused=true]/site:[animation-play-state:paused]'
const stopLoop = 'group-data-[background-paused=true]/site:animate-none'
const textLink = `group inline-flex min-h-11 items-center gap-2 text-base ${medium}`
const index = (n: number) => String(n).padStart(2, '0')
const delay = (ms: number) => ({ '--delay': `${ms}ms` }) as CSSProperties

function PointerAndScroll() {
  const cursor = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const root = document.documentElement
    const desktop = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)')
    let cursorFrame = 0
    let scrollFrame = 0
    let x = 0, y = 0, nextX = 0, nextY = 0, scrollTarget = 0

    const draw = () => {
      cursorFrame = 0
      x += (nextX - x) * .45
      y += (nextY - y) * .45
      const settled = Math.hypot(nextX - x, nextY - y) < .5
      if (settled) { x = nextX; y = nextY }
      if (cursor.current) cursor.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
      if (!settled) cursorFrame = requestAnimationFrame(draw)
    }
    const hide = () => {
      delete root.dataset.dotActive
      cancelAnimationFrame(cursorFrame)
      cursorFrame = 0
      if (cursor.current) cursor.current.hidden = true
    }
    const move = (event: PointerEvent) => {
      if (!desktop.matches || event.pointerType !== 'mouse') { hide(); return }
      nextX = event.clientX
      nextY = event.clientY
      if (!root.dataset.dotActive && cursor.current) {
        x = nextX; y = nextY
        draw()
        cursor.current.hidden = false
        root.dataset.dotActive = 'true'
      }
      if (!cursorFrame) cursorFrame = requestAnimationFrame(draw)
    }

    const stopScroll = () => { cancelAnimationFrame(scrollFrame); scrollFrame = 0 }
    const glide = () => {
      scrollFrame = 0
      const distance = scrollTarget - window.scrollY
      const settled = Math.abs(distance) < 3
      window.scrollTo({ top: settled ? scrollTarget : window.scrollY + distance * .24, behavior: 'instant' })
      if (!settled) scrollFrame = requestAnimationFrame(glide)
    }
    const wheel = (event: WheelEvent) => {
      const mode = event.deltaMode
      if (!desktop.matches || event.ctrlKey || event.shiftKey || event.defaultPrevented || !event.cancelable || event.deltaX !== 0 || !event.deltaY) return
      if (document.querySelector('dialog[open]') || (event.target instanceof Element && event.target.closest('#main-menu, textarea, select, [contenteditable]'))) { stopScroll(); return }
      // Keep fine-grained trackpad gestures native; ease larger mouse-wheel steps.
      if (!mode && (Math.abs(event.deltaY) < 60 || !Number.isInteger(event.deltaY))) { stopScroll(); return }
      const max = Math.max(0, root.scrollHeight - window.innerHeight)
      const target = Math.min(max, Math.max(0, (scrollFrame ? scrollTarget : window.scrollY) + event.deltaY * (mode === 1 ? 16 : mode === 2 ? window.innerHeight : 1)))
      if (!scrollFrame && Math.abs(target - window.scrollY) < 1) return
      event.preventDefault()
      scrollTarget = target
      if (!scrollFrame) scrollFrame = requestAnimationFrame(glide)
    }
    const reset = () => { hide(); stopScroll() }
    root.addEventListener('pointerleave', hide)
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('wheel', wheel, { passive: false })
    window.addEventListener('pointerdown', stopScroll)
    window.addEventListener('keydown', reset)
    window.addEventListener('blur', reset)
    desktop.addEventListener('change', reset)
    return () => {
      reset()
      root.removeEventListener('pointerleave', hide)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('wheel', wheel)
      window.removeEventListener('pointerdown', stopScroll)
      window.removeEventListener('keydown', reset)
      window.removeEventListener('blur', reset)
      desktop.removeEventListener('change', reset)
    }
  }, [])

  return <span ref={cursor} hidden aria-hidden="true" data-orange-dot className="pointer-events-none fixed top-0 left-0 z-[100]">
    <span className="absolute -top-1.5 -left-1.5 size-3 rounded-full bg-ember motion-safe:animate-[orange-dot-pulse_1.8s_ease-in-out_infinite] group-data-[background-paused=true]/site:animate-none" />
  </span>
}

function Art({ name, className = '', style }: { name: string; className?: string; style?: CSSProperties }) {
  return <img src={asset(name)} alt="" draggable={false} className={`pointer-events-none max-w-none select-none ${className}`} style={style} onError={(e) => { e.currentTarget.hidden = true }} />
}

function Photo({ name, alt, objectPosition }: { name: string; alt: string; objectPosition?: string }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <div role="img" aria-label={alt} className="grid size-full place-items-center bg-[#292725] p-4 text-center text-sm text-white">{alt}</div>
    : <img src={asset(name)} alt={alt} loading="lazy" style={{ objectPosition }} onError={() => setFailed(true)} className="size-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.04]" />
}

function CaseCard({ item, i }: { item: (typeof cases)[number]; i: number }) {
  const [pointer, setPointer] = useState(false)
  const [focused, setFocused] = useState(false)
  const [tapped, setTapped] = useState(false)
  const [dismissed, setDismissed] = useState(false)
  const expanded = !dismissed && (pointer || focused || tapped)
  const tagsId = `case-tags-${i + 1}`

  return <article data-reveal style={delay(i * 100)} className="relative grid min-w-0 content-start gap-3">
    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-black">
      <div className={`absolute inset-0 grayscale motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out ${expanded ? 'motion-safe:scale-[1.065]' : ''}`}>
        {'backdrop' in item && <Art name={item.backdrop} className="absolute inset-0 w-full" />}
        {'mark' in item && <Art name={item.mark} className={`absolute ${item.markClass}`} />}
        <div className="absolute inset-0"><Photo name={item.image} alt={item.alt} objectPosition={'objectPosition' in item ? item.objectPosition : undefined} /></div>
      </div>
      <ul id={tagsId} aria-hidden={!expanded} className={`pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap gap-2 bg-linear-to-t from-black via-black/85 to-transparent px-4 pt-10 pb-4 motion-safe:transition-opacity motion-safe:duration-200 ${expanded ? 'opacity-100' : 'opacity-0'}`}>
        {item.extras.map((tag) => <li key={tag} className={`${mono} rounded-full border border-white/35 bg-[#24201e] px-3 py-1 text-xs leading-5 text-white`}>{tag}</li>)}
      </ul>
    </div>
    <p className={`${mono} mt-1 text-xs leading-[21px] tracking-[.03em] text-ember uppercase`}>{item.tag}</p>
    <h3 className="text-[clamp(19px,2vw,26px)] leading-[1.2] tracking-[-.005em]">{item.title}</h3>
    <button
      type="button"
      aria-label={`${item.title}: more tags`}
      aria-expanded={expanded}
      aria-controls={tagsId}
      className="absolute inset-0 rounded-xl"
      onPointerEnter={(event) => { if (event.pointerType === 'mouse') { setPointer(true); setDismissed(false) } }}
      onPointerLeave={() => setPointer(false)}
      onFocus={(event) => { if (event.currentTarget.matches(':focus-visible')) { setFocused(true); setDismissed(false) } }}
      onBlur={() => { setFocused(false); setTapped(false) }}
      onClick={() => { setTapped(!expanded); setDismissed(expanded) }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && expanded) { setTapped(false); setDismissed(true); event.stopPropagation() }
      }}
    />
  </article>
}

function Eyebrow({ n, light = false }: { n: number; light?: boolean }) {
  return <p className={`${mono} text-[13px] leading-[21px] tracking-[.04em] uppercase ${light ? 'text-[#eb5b27]' : 'text-ember'}`}>{index(n)} / {sections[n - 1][1]}</p>
}

function Link({ href, children, primary = false, accent = false }: { href: string; children: ReactNode; primary?: boolean; accent?: boolean }) {
  return <a href={href} className={primary ? `${glowingCta} rounded-xl` : `${textLink} tertiary-fill ${accent ? 'text-ember' : ''}`}>{primary ? children : <span data-cta-label>{children}</span>}{primary && <Art name="309911382fa3807c.svg" className={`w-[18px] ${primaryArrow}`} />}</a>
}

function ServiceCard({ service: [icon, title, description, diagram], i }: {
  service: (typeof services)[number]
  i: number
}) {
  const [flipped, setFlipped] = useState(false)
  const frontButton = useRef<HTMLButtonElement>(null)
  const backButton = useRef<HTMLButtonElement>(null)
  const moveFocus = useRef(false)
  const detailsId = `service-details-${i + 1}`
  const face = 'col-start-1 row-start-1 flex min-w-0 flex-col rounded-2xl border border-white/16 p-[clamp(20px,2.25vw,32px)] text-[#f0eee9] shadow-[0_14px_38px_#0005,inset_0_1px_0_#fff4,inset_0_-1px_0_#fff1] motion-safe:backface-hidden'
  const heading = "font-[family-name:'Geist:Light'] text-[clamp(24px,2.5vw,30px)] leading-[1.15] font-light tracking-[-.01em] text-pretty"
  const toggle = () => {
    moveFocus.current = true
    setFlipped((value) => !value)
  }
  useEffect(() => {
    if (!moveFocus.current) return
    moveFocus.current = false
    const button = flipped ? backButton.current : frontButton.current
    button?.focus({ preventScroll: true })
  }, [flipped])

  return <article
    id={`service-${i + 1}`}
    data-reveal
    style={delay(i * 95)}
    className="relative grid min-w-0 perspective-[950px] focus-within:z-10"
    onKeyDown={(event) => { if (event.key === 'Escape' && flipped) { event.stopPropagation(); toggle() } }}
  >
    <div className={`grid min-h-[405px] motion-safe:transform-3d motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out lg:min-h-[440px] ${flipped ? 'motion-safe:rotate-y-180' : ''}`}>
      <div
        inert={flipped}
        className={`${face} group/service relative isolate gap-2 bg-white/[.055] bg-[linear-gradient(148.5deg,#fff2_7.735%,transparent_41.547%,transparent_66.9%,#fff1_92.265%)] backdrop-blur-[24px] motion-safe:[--light-x:var(--pointer-x,50%)] motion-safe:[--light-y:var(--pointer-y,40%)] ${flipped ? 'motion-reduce:invisible' : ''}`}
        onPointerMove={({ currentTarget, clientX, clientY, pointerType }) => {
          if (flipped || pointerType === 'touch') return
          const { left, top, width, height } = currentTarget.getBoundingClientRect()
          if (!width || !height) return
          currentTarget.style.setProperty('--pointer-x', `${(clientX - left) / width * 100}%`)
          currentTarget.style.setProperty('--pointer-y', `${(clientY - top) / height * 100}%`)
        }}
        onPointerLeave={({ currentTarget }) => {
          currentTarget.style.removeProperty('--pointer-x')
          currentTarget.style.removeProperty('--pointer-y')
        }}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-[radial-gradient(ellipse_at_var(--light-x,50%)_var(--light-y,40%),#ffad7940,#e65d2420_36%,transparent_72%)] opacity-0 motion-safe:transition-opacity motion-safe:duration-300 group-hover/service:opacity-100 group-has-[:focus-visible]/service:opacity-100" />
        <div className="mb-auto pt-6"><Art name={icon} /></div>
        <h3 className={`${heading} ${diagram === 'workflow' ? '' : 'max-w-[297px]'}`}>{title}</h3>
        <button ref={frontButton} type="button" aria-label={`View details about ${title}`} aria-expanded={flipped} aria-controls={detailsId} onClick={toggle} className="tertiary-fill inline-flex min-h-11 w-fit items-center font-[family-name:var(--regular)] text-base font-normal text-ember"><span data-cta-label>View details</span></button>
      </div>
      <div id={detailsId} inert={!flipped} className={`${face} gap-3 bg-[#eb5b27] motion-safe:rotate-y-180 ${!flipped ? 'motion-reduce:invisible' : ''}`}>
        <ServiceDiagram type={diagram} />
        <h3 className={heading}>{title}</h3>
        <p className="font-[family-name:var(--regular)] text-base leading-[1.3] font-normal">{description}</p>
        <button ref={backButton} type="button" aria-label={`Back to ${title} overview`} aria-expanded={flipped} aria-controls={detailsId} onClick={toggle} className="tertiary-fill -mb-3 inline-flex min-h-11 w-fit items-center font-[family-name:var(--regular)] text-sm font-normal text-[#242424]"><span data-cta-label>Back to overview</span></button>
      </div>
    </div>
  </article>
}

const vennDiscs = [
  { left: 11.11, top: 4.17, labelX: 27, labelY: 27, title: 'People & organisations', label: ['People &', 'organisations'], detail: 'Help teams adopt new ways of working while keeping human judgement where it matters.' },
  { left: 37.04, top: 4.17, labelX: 75, labelY: 27, title: 'Business operations', label: ['Business', 'operations'], detail: 'Simplify handoffs, clarify who owns each step and remove repetitive work.' },
  { left: 24.07, top: 31.25, labelX: 50.92, labelY: 79, title: 'AI systems', label: ['AI systems'], detail: 'Build AI tools around real workflows, with people reviewing important decisions.' },
] as const
const vennDiameter = 53.7
const vennCenter = { x: 50.92, y: 44.5 }
const vennDiscPosition = (left: number, top: number) => ({ left: `${left}%`, top: `${top}%` })

function VennDiagram() {
  const [hovered, setHovered] = useState<number | null>(null)
  const [focused, setFocused] = useState<number | null>(null)
  const [selected, setSelected] = useState<number | null>(null)
  const active = hovered ?? focused ?? selected
  const detail = active === null ? null : vennDiscs[active]

  return <figure className="w-full max-w-[540px] justify-self-center" aria-label="Three overlapping perspectives with Empowrd at the intersection">
    <div
      className="relative isolate aspect-[540/480]"
      onPointerMove={({ currentTarget, clientX, clientY, pointerType }) => {
        if (pointerType === 'touch') return
        const bounds = currentTarget.getBoundingClientRect()
        const px = clientX - bounds.left
        const py = clientY - bounds.top
        const diameter = bounds.width * vennDiameter / 100
        const center = { x: bounds.width * vennCenter.x / 100, y: bounds.height * vennCenter.y / 100 }
        let nearest = diameter / 2
        let next: number | null = null
        if (Math.hypot(px - center.x, py - center.y) > bounds.width * .12) {
          vennDiscs.forEach(({ left, top }, i) => {
            const x = px - bounds.width * left / 100
            const y = py - bounds.height * top / 100
            const distance = Math.hypot(x - diameter / 2, y - diameter / 2)
            if (distance > nearest) return
            nearest = distance
            next = i
            currentTarget.style.setProperty(`--venn-light-${i}`, `${x / diameter * 100}% ${y / diameter * 100}%`)
          })
        }
        setHovered(next)
      }}
      onPointerLeave={() => setHovered(null)}
      onPointerCancel={() => setHovered(null)}
      onKeyDown={(event) => {
        if (event.key === 'Escape') { setHovered(null); setFocused(null); setSelected(null) }
      }}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {vennDiscs.map(({ left, top, title }, i) => <div key={title} data-reveal style={{ ...delay(i * 135), ...vennDiscPosition(left, top), '--venn-light': hovered === i ? `var(--venn-light-${i},50% 50%)` : '50% 50%' } as CSSProperties} className={`absolute aspect-square w-[53.7%] rounded-full bg-[#a68c78]/8 shadow-[inset_0_1px_12px_#fff2] motion-safe:transition-transform motion-safe:duration-300 ${active === i ? 'motion-safe:scale-110' : ''}`}>
          <div className={`absolute inset-0 rounded-full bg-[radial-gradient(circle_at_var(--venn-light),#eb5b2740,#eb5b271a_36%,transparent_74%)] motion-safe:transition-opacity ${active === i ? 'opacity-100' : 'opacity-0'}`} />
        </div>)}
        {vennDiscs.map(({ left, top, title }, i) => <div key={title} data-reveal style={{ ...delay(i * 135), ...vennDiscPosition(left, top) }} className={`absolute aspect-square w-[53.7%] rounded-full border motion-safe:transition-[color,transform] motion-safe:duration-300 ${active === i ? 'border-[#ffc2a7] motion-safe:scale-110' : 'border-[#d6c6ba]/75'}`} />)}
      </div>
      {vennDiscs.map(({ labelX, labelY, title, label }, i) => <button
        key={title}
        type="button"
        aria-label={title}
        aria-controls={`venn-detail-${i}`}
        aria-expanded={active === i}
        style={vennDiscPosition(labelX, labelY)}
        className={`${mono} absolute grid min-h-11 max-w-[44%] -translate-1/2 place-content-center rounded px-1 text-center text-sm leading-tight tracking-[-.045em] ${active === i ? 'text-[#ffd4c0]' : 'text-white'}`}
        onFocus={(event) => { if (event.currentTarget.matches(':focus-visible')) setFocused(i) }}
        onBlur={() => setFocused(null)}
        onClick={() => {
          setHovered(null)
          if (active === i && (selected === i || focused === i)) { setSelected(null); setFocused(null) }
          else setSelected(i)
        }}
      >{label.map((line) => <span key={line}>{line}</span>)}</button>)}
      <div style={vennDiscPosition(vennCenter.x, vennCenter.y)} className="pointer-events-none absolute z-10 grid -translate-1/2 justify-items-center gap-1 text-center text-[#ffc2a7]">
        <Art name="31e11c267ad2de52.svg" className={`w-8 sm:w-11 motion-safe:animate-[venn-pulse_3.2s_ease-out_infinite] ${stopLoop}`} />
        <span className={`${mono} text-sm leading-none`}>empowrd</span>
      </div>
    </div>
    <figcaption className="grid min-h-[6rem] place-content-start justify-center border-t border-white/15 px-2 pt-3 text-center text-sm leading-relaxed text-sand">
      {detail === null && <p>Explore how each perspective contributes.</p>}
      {vennDiscs.map(({ title, detail: copy }, i) => <p id={`venn-detail-${i}`} key={title} hidden={active !== i}><strong className="font-medium text-white">{title}.</strong> {copy}</p>)}
    </figcaption>
  </figure>
}

const humanValues = [
  ['Judgement', 'Give people the context and time to make decisions that need experience and care.'],
  ['Creativity', 'Make room to explore ideas, try new approaches and solve unfamiliar problems.'],
  ['Relationships', 'Free up time to listen, collaborate and build trust with colleagues and clients.'],
  ['Meaningful contribution', 'Spend less time on repetitive tasks and more on work that makes a difference.'],
]

function HumanValueCards() {
  const [hovered, setHovered] = useState<number | null>(null)
  const [opened, setOpened] = useState<number | null>(null)
  const active = hovered ?? opened

  useEffect(() => {
    if (active === null) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setHovered(null); setOpened(null) }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [active])

  return <div data-reveal className="relative isolate flex min-h-[430px] items-end overflow-hidden rounded-2xl bg-[#292725] px-4 pt-32 pb-4 sm:px-8 sm:pb-8 lg:min-h-[480px]">
    <div className="absolute inset-0 -z-20"><Photo name="human-by-design-canyon.png" alt="Two people looking up between rocky canyon walls" /></div>
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-transparent from-30% to-[#1c1a1ae8]" />
    <div className="grid w-full max-w-[1140px] items-end gap-3 min-[420px]:grid-cols-2 lg:grid-cols-4">
      {humanValues.map(([title, detail], i) => {
        const expanded = active === i
        const detailId = `human-value-detail-${i}`
        return <div key={title} data-reveal style={delay(i * 80)}
          className="relative isolate min-w-0 rounded-xl border border-white/20 bg-[#252321d9] bg-[linear-gradient(145deg,#fff2,transparent_46%,#fff0_74%,#fff1)] text-white shadow-[inset_0_1px_0_#fff4,0_10px_30px_#0005] backdrop-blur-xl"
          onPointerEnter={(event) => {
            if (event.pointerType === 'mouse' && window.matchMedia('(any-hover: hover)').matches) setHovered(i)
          }}
          onPointerMove={({ currentTarget, pointerType, clientX, clientY }) => {
            if (pointerType !== 'mouse') return
            const { left, top, width, height } = currentTarget.getBoundingClientRect()
            currentTarget.style.setProperty('--value-x', `${(clientX - left) / width * 100}%`)
            currentTarget.style.setProperty('--value-y', `${(clientY - top) / height * 100}%`)
          }}
          onPointerLeave={() => setHovered((current) => current === i ? null : current)}
          onPointerCancel={() => setHovered((current) => current === i ? null : current)}
        >
          <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-[radial-gradient(ellipse_at_var(--value-x,50%)_var(--value-y,40%),#ffac794a,#de652329_40%,transparent_78%)] motion-safe:transition-opacity motion-safe:duration-300 ${expanded ? 'opacity-100' : 'opacity-0'}`} />
          <button type="button" aria-expanded={expanded} aria-controls={detailId}
            className="flex min-h-18 w-full items-end justify-between gap-2 rounded-[inherit] px-3 py-3 text-left outline-offset-[-4px] sm:px-4"
            onClick={() => {
              setOpened(expanded ? null : i)
              setHovered(null)
            }}
          >
            <span className="grid gap-1.5">
              <span className={`${mono} text-xs text-[#ffc2a7]`}>{index(i + 1)}</span>
              <span className="text-base leading-snug sm:text-xl">{title}</span>
            </span>
            <span aria-hidden="true" className="text-lg leading-snug text-[#ffc2a7]">{expanded ? '−' : '+'}</span>
          </button>
          <div id={detailId} aria-hidden={!expanded} className={`grid motion-safe:transition-[grid-template-rows] motion-safe:duration-300 motion-safe:ease-out ${expanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
            <div className="min-h-0 overflow-hidden">
              <p className="mx-3 border-t border-white/20 pt-2 pb-3 text-sm leading-relaxed text-[#f5eee8] sm:mx-4">{detail}</p>
            </div>
          </div>
        </div>
      })}
    </div>
  </div>
}

function Selection({ children, className = '', stagger = 0, drag = false }: { children: ReactNode; className?: string; stagger?: number; drag?: boolean }) {
  return <span data-reveal={drag ? undefined : ''} style={delay(stagger)} className={`pointer-events-none ${className}`}>
    <span className={`relative block border border-current px-3 py-[7px] font-[family-name:var(--regular)] text-[15px] font-normal tracking-[.02em] uppercase ${drag ? `motion-safe:animate-[selection-draw_9s_ease-in-out_var(--delay)_infinite_both] ${stopLoop}` : ''}`}>
      {children}
      {['-left-[4px] -top-[4px]', '-right-[4px] -top-[4px]', '-left-[4px] -bottom-[4px]', '-right-[4px] -bottom-[4px]'].map((position) => <span aria-hidden="true" key={position} className={`absolute size-1.5 bg-current ${position}`} />)}
    </span>
    {drag && <svg aria-hidden="true" focusable="false" viewBox="0 0 18 22" className={`absolute top-[calc(100%+4px)] left-[calc(100%+4px)] z-10 h-[20px] w-[16px] overflow-visible drop-shadow-[0_1px_2px_#0009] motion-safe:animate-[selection-cursor_9s_ease-in-out_var(--delay)_infinite_both] ${stopLoop}`}>
      <path d="M1 1 16 12l-7 1.4L6 20 1 1Z" fill="#fff" stroke="#171615" strokeWidth="1.25" strokeLinejoin="round" />
    </svg>}
  </span>
}

function CodeCard({ enable = false }: { enable?: boolean }) {
  const lines = enable ? ['✓  roles mapped to new workflow', '✓  adoption plan drafted', '→  rollout in 3 phases'] : ['✓  14 manual handoffs mapped', '✓  3 duplicate systems found', '→  blueprint ready for review']
  const command = enable ? 'people' : 'workflow'
  const call = enable ? '.enable( "ops-team" )' : '.diagnose( "finance-ops" )'
  const lineMotion = [
    'motion-safe:animate-[type-first_14s_linear_var(--delay)_infinite_both]',
    'motion-safe:animate-[type-second_14s_linear_var(--delay)_infinite_both]',
    'motion-safe:animate-[type-third_14s_linear_var(--delay)_infinite_both]',
    'motion-safe:animate-[type-fourth_14s_linear_var(--delay)_infinite_both]',
  ]
  return <div style={delay(enable ? 1200 : 600)} className={`${mono} pointer-events-none absolute z-[2] grid gap-2.5 rounded-[14px] border border-white/16 bg-[#fff]/[.035] px-5 py-[18px] text-[13px] text-white shadow-[0_20px_30px_#0004,inset_0_1px_#fff3] backdrop-blur-[3px] group-data-[background-paused=true]/site:[animation-play-state:running,paused] ${enable
    ? 'top-[16%] right-[4.7%] hidden w-[270px] px-[18px] py-4 text-[12px] [--drift-x:0px] [--drift-y:-12px] motion-safe:animate-[rise_900ms_var(--ease-reveal)_350ms_both,gradient-drift_5s_ease-in-out_calc(var(--delay)+1s)_infinite_alternate] lg:grid'
    : 'bottom-[2%] left-0 w-[min(340px,100%)] motion-safe:animate-[rise_900ms_var(--ease-reveal)_350ms_both,code-float_5s_ease-in-out_calc(var(--delay)+1s)_infinite_alternate] sm:bottom-[10%] lg:bottom-auto lg:top-[67.8%] lg:left-[47.15%]'}`}>
    <p style={{ '--chars': command.length + call.length } as CSSProperties} className={`w-fit ${lineMotion[0]} ${stopLoop}`}>{enable ? command : <span className="text-ember">{command}</span>}{call}</p>
    {lines.map((line, i) => <p key={line} style={{ '--chars': [...line].length } as CSSProperties} className={`w-fit whitespace-pre-wrap font-[family-name:var(--mono-light)] font-light ${lineMotion[i + 1]} ${stopLoop}`}>{line}</p>)}
    {!enable && <div aria-hidden="true" className="h-[3px] overflow-hidden rounded bg-white/10"><div className={`h-full w-[72%] rounded bg-linear-to-r from-[#eb5b27] to-[#eb5b27] [--chars:30] ${lineMotion[3]} ${stopLoop}`} /></div>}
  </div>
}

function SiteHeader({ onCareers }: { onCareers: () => void }) {
  const [menu, setMenu] = useState(false)
  const menuToggle = useRef<HTMLButtonElement>(null)
  const nav = [['Services', '#services'], ['Resources', '#work'], ['About', '#about'], ['Careers', '']]
  return <header className="fixed top-5 left-1/2 z-40 w-[calc(100%-32px)] max-w-[890px] -translate-x-1/2 lg:w-max">
      <nav aria-label="Main navigation" onKeyDown={(e) => { if (e.key === 'Escape' && menu) { setMenu(false); menuToggle.current?.focus() } }} className="relative flex items-center justify-between gap-1 rounded-[18px] border border-white/10 bg-carbon/90 p-1.5 font-[family-name:var(--regular)] font-normal backdrop-blur-lg lg:justify-start">
        <a href="#home" aria-label="Empowrd home" onClick={() => setMenu(false)} className="grid min-h-11 place-items-center rounded-xl px-2 lg:px-4"><img src={asset('1f25ea150df77674.svg')} alt="Empowrd" className="h-auto w-[157px]" onError={(e) => { e.currentTarget.replaceWith('Empowrd') }} /></a>
        <button ref={menuToggle} type="button" aria-expanded={menu} aria-controls="main-menu" onClick={() => setMenu(!menu)} className="min-h-11 rounded-xl bg-white/10 px-4 lg:hidden">{menu ? 'Close' : 'Menu'} <span aria-hidden="true">{menu ? '×' : '≡'}</span></button>
        <div id="main-menu" className={`${menu ? 'flex' : 'hidden'} absolute inset-x-0 top-[calc(100%+8px)] max-h-[calc(100dvh-106px)] flex-col gap-1 overflow-y-auto rounded-xl border border-white/10 bg-[#171615] p-2 *:shrink-0 lg:static lg:flex lg:max-h-none lg:flex-row lg:items-center lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0`}>
          {nav.map(([label, href]) => href
            ? <a key={label} href={href} onClick={() => setMenu(false)} className="flex min-h-11 items-center rounded-xl px-4 transition-colors hover:bg-white/10">{label}</a>
            : <button key={label} type="button" onClick={() => { if (menu) menuToggle.current?.focus(); setMenu(false); onCareers() }} className="flex min-h-11 items-center rounded-xl px-4 transition-colors hover:bg-white/10">{label}</button>)}
          <a href="#contact" onClick={() => setMenu(false)} className="group flex min-h-11 items-center gap-3 rounded-xl bg-white/8 px-4 transition-colors hover:bg-white/16 lg:ml-5 lg:whitespace-nowrap">Start a conversation <span aria-hidden="true" className={`text-ember ${primaryArrow}`}>↗</span></a>
        </div>
      </nav>
  </header>
}

function Hero() {
  return <section id="home" className="relative isolate overflow-clip bg-black">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <Art name="cbcc710fdd04a918.svg" className="absolute top-0 left-1/2 w-[max(1350px,115%)] -translate-x-[52%] lg:w-[max(1657px,115%)]" />
      <Art name="0d05fd7fabe6959f.svg" className="absolute top-[-27%] left-[60%] w-[max(1440px,139%)] -translate-x-1/2 opacity-20" style={{ maskImage: `url(${asset('d84515becc02b974.svg')})`, maskSize: '80% auto', maskRepeat: 'no-repeat', maskPosition: '14% 34%' }} />
      <div className={`absolute inset-0 [--drift-duration:19s] [--drift-delay:-7s] [--drift-x:max(-13vw,-140px)] [--drift-y:62px] ${gradientDrift}`}>
        <Art name="0044a7e9a7459b1f.svg" className="absolute top-[57%] left-[77%] w-[min(72vw,784px)] -translate-1/2" />
      </div>
    </div>
    <div className={`${container} min-h-[830px] pt-[clamp(142px,15.97vw,230px)] pb-[350px] lg:h-[900px] lg:pb-0`}>
      <div aria-hidden="true" className="pointer-events-none absolute right-[-6%] bottom-[22px] w-[min(84vw,580px)] scale-95 lg:top-[9.2%] lg:right-[-2%] lg:bottom-auto lg:w-[51%]">
        <Art name="747e784af33c3003.png" className="w-full motion-safe:animate-[object-in_1300ms_var(--ease-reveal)_100ms_both,object-float_5s_ease-in-out_1400ms_infinite_alternate] group-data-[background-paused=true]/site:[animation-play-state:running,paused]" />
      </div>
      <CodeCard enable />
      <div className="pointer-events-none absolute inset-x-[clamp(24px,5.56vw,80px)] bottom-6 z-[2] h-[160px] lg:inset-0 lg:h-auto"><CodeCard /></div>
      <div className="relative z-[3] max-w-[790px] text-white">
        <h1 className="grid gap-0">
          <span className="text-[clamp(25px,3.62vw,52px)] leading-[1.05] tracking-[-.01em] uppercase motion-safe:animate-[rise_820ms_var(--ease-reveal)_80ms_both]">Turn AI ambition into</span>
          <span className={`${italic} text-[clamp(51px,6.67vw,96px)] leading-[.92] tracking-[-.02em] motion-safe:animate-[rise_980ms_var(--ease-reveal)_190ms_both]`}>practical business<br className="hidden sm:block" /> progress.</span>
        </h1>
        <p className="mt-8 max-w-[500px] text-[20px] leading-[30px] text-sand motion-safe:animate-[rise_820ms_var(--ease-reveal)_365ms_both]">People, operations and intelligent technology, brought together to rethink how work gets done.</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-2 motion-safe:animate-[rise_820ms_var(--ease-reveal)_480ms_both]"><Link primary href="#contact">Start a conversation</Link><a href="#services" className={`${textLink} tertiary-fill`}><span data-cta-label>Explore what we do</span></a></div>
      </div>
    </div>
  </section>
}

function Section({ n, children, className = '' }: { n: number; children: ReactNode; className?: string }) {
  return <section id={sections[n - 1][0]} className={`relative isolate overflow-clip ${className}`}><div className={`${container} ${padding}`}>{children}</div></section>
}

function SectionHeading({ title, href, label, approach = false }: { title: string; href: string; label: string; approach?: boolean }) {
  return <header data-reveal className="relative mb-12 flex flex-wrap items-end justify-between gap-x-10 gap-y-5 lg:mb-16">
    <h2 className={`font-[family-name:'Geist:Light'] font-light leading-[1.08] tracking-[-.02em] ${approach ? 'max-w-[595px] text-[clamp(36px,3.89vw,56px)] text-[#f0eee9]' : 'max-w-[760px] text-[clamp(36px,3.47vw,49.92px)] text-chalk'}`}>{title}</h2>
    <a href={href} className={`${medium} group inline-flex min-h-11 items-center gap-3 rounded-xl border-[1.5px] border-[#eb5b27] bg-white/8 px-[18px] py-[11px] text-sm leading-[18px] text-white backdrop-blur-[8px] hover:bg-white/16`}>{label} <Art name="a5ee6cc14e604adc.svg" className={primaryArrow} /></a>
  </header>
}

function Rail({ active }: { active: number }) {
  return <nav aria-label="Page sections" className="fixed top-1/2 right-1 z-30 hidden h-[clamp(396px,58vh,520px)] w-11 -translate-y-1/2 text-white mix-blend-difference [@media(min-width:1100px)_and_(min-height:480px)]:block">
    <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-2 w-px bg-current opacity-45" />
    <span aria-hidden="true" className="pointer-events-none absolute top-0 right-2 h-[11.111%] w-[2px] bg-current motion-safe:transition-transform motion-safe:duration-500" style={{ transform: `translateY(${active * 100}%)` }} />
    {sections.map(([id, label], i) => <a href={`#${id}`} key={id} title={label} aria-label={`${index(i + 1)}. ${label}`} aria-current={active === i ? 'location' : undefined} className="group relative flex h-[11.111%] min-h-11 items-start justify-end rounded-md pr-2">
      <span aria-hidden="true" className={`mt-0.5 h-px bg-current opacity-75 group-hover:w-3 group-hover:opacity-100 group-focus-visible:w-3 group-focus-visible:opacity-100 ${i % 3 === 0 ? 'w-2' : 'w-1'}`} />
      {active === i && <span aria-hidden="true" className={`${mono} absolute top-1 left-1 text-xs`}>{index(i + 1)}</span>}
    </a>)}
  </nav>
}

const footerLinks = [
  ['About', '#about'],
  ['Contact', '#contact'],
  ['LinkedIn', 'https://www.linkedin.com/company/empowrd/'],
] as const

function Footer({ show, backgroundPaused, onBackgroundToggle }: { show: (title: string, copy: string) => void; backgroundPaused: boolean; onBackgroundToggle: () => void }) {
  return <footer className="border-t border-white/12 bg-black">
    <div className={`${container} flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-4 text-sm text-sand`}>
      <div className="flex flex-wrap items-center gap-x-5">
        <a href="#home" className="inline-flex min-h-11 items-center" aria-label="Empowrd home"><img src={asset('13cb2b0098dd5db6.svg')} alt="" className="h-auto w-[112px]" onError={(e) => { e.currentTarget.replaceWith('Empowrd') }} /></a>
        <p>© {new Date().getFullYear()} Empowrd</p>
      </div>
      <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-4 sm:gap-x-5">
        {footerLinks.map(([label, href]) => <a href={href} key={label} className="inline-flex min-h-11 items-center hover:text-white">{label}</a>)}
        <button type="button" className="min-h-11 hover:text-white" onClick={() => show('Privacy policy', 'This preview does not send conversation drafts to a server.')}>Privacy</button>
        <button type="button" className="min-h-11 hover:text-white" onClick={() => show('Cookies', 'This preview does not set application cookies.')}>Cookies</button>
        <button type="button" className="hidden min-h-11 hover:text-white motion-safe:inline-block" onClick={onBackgroundToggle}>{backgroundPaused ? 'Resume animations' : 'Pause animations'}</button>
      </nav>
    </div>
  </footer>
}

export default function App() {
  const [active, setActive] = useState(0)
  const [backgroundPaused, setBackgroundPaused] = useState(false)
  const [detail, setDetail] = useState({ title: '', copy: '', contact: false })
  const [copyStatus, setCopyStatus] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const draft = useRef<HTMLTextAreaElement>(null)
  const opener = useRef<HTMLElement | null>(null)
  const beliefPortrait = useRef<HTMLDivElement>(null)

  const show = (title: string, copy: string, contact = false) => {
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setCopyStatus('')
    setDetail({ title, copy, contact })
    dialog.current?.showModal()
  }

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const running = new Set<Animation>()
    const reveal = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return
        if (!reduce.matches) {
          const animation = target.animate([
            { opacity: .15, transform: 'translateY(22px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ], { duration: 740, delay: parseInt(getComputedStyle(target).getPropertyValue('--delay'), 10) || 0, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' })
          running.add(animation)
          animation.onfinish = () => { running.delete(animation) }
        }
        reveal.unobserve(target)
      })
    }, { threshold: .12 })
    document.querySelectorAll('[data-reveal]').forEach((el) => reveal.observe(el))
    const stopMotion = () => { if (reduce.matches) { running.forEach((item) => item.cancel()); running.clear() } }
    reduce.addEventListener('change', stopMotion)
    const nodes = sections.map(([id]) => document.getElementById(id))
    let frame = 0
    const update = () => {
      frame = 0
      const viewportHeight = window.innerHeight
      const marker = viewportHeight * .4
      let current = 0
      for (let i = 0; i < nodes.length; i++) {
        const bounds = nodes[i]?.getBoundingClientRect()
        if (!bounds) continue
        if (bounds.top <= marker) current = i
        if (nodes[i]?.id === 'belief') {
          const distance = Math.max(0, Math.min(1, bounds.top / viewportHeight))
          const offset = -distance * Math.min(bounds.width * .045, 44)
          beliefPortrait.current?.style.setProperty('--portrait-offset', `${offset.toFixed(2)}px`)
        }
      }
      setActive(current)
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      reveal.disconnect()
      running.forEach((item) => item.cancel())
      reduce.removeEventListener('change', stopMotion)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return <div className="group/site bg-carbon text-chalk" data-background-paused={backgroundPaused}>
    <PointerAndScroll />
    <a href="#challenge" className="sr-only z-50 bg-carbon p-4 focus:not-sr-only focus:fixed focus:top-0 focus:left-0">Skip to content</a>
    <SiteHeader onCareers={() => show('Careers', 'Current openings are not listed in this preview.')} />
    <Rail active={active} />
    <main>
      <Hero />

      <section id="challenge" className="relative isolate overflow-clip">
        <div data-tool-panel className="relative isolate grid min-h-svh items-center motion-safe:sticky motion-safe:top-[var(--tool-pin-top,0px)]">
          <div aria-hidden="true" className="pointer-events-none absolute top-0 left-[35%] -z-10 aspect-video w-[1920px] opacity-4">
            {diagonalPattern.map(([name, left]) => <Art key={name} name={name} style={{ left }} className="absolute top-0 w-[20.76%]" />)}
          </div>
          <div className={`${container} grid items-center gap-10 py-[clamp(32px,6svh,72px)] lg:grid-cols-[.9fr_1.1fr] lg:gap-24`}>
            <div data-reveal className="grid gap-5"><h2 className={display}>More tech.<br />Same complexity.</h2></div>
            <ToolStack paused={backgroundPaused} />
          </div>
        </div>
        <div aria-hidden="true" className="motion-safe:h-[85svh]" />
      </section>

      <Section n={3} className="bg-[#171615]">
        <Art name="c41ba15851b1f000.png" className="absolute top-[57%] left-1/2 -z-10 w-[max(110%,1200px)] -translate-1/2 opacity-35" />
        <div className="grid items-center gap-10 lg:grid-cols-[1.12fr_1fr] lg:gap-[6.67vw]">
          <div data-reveal className="grid gap-6"><h2 className="max-w-[556px] text-[clamp(36px,3.47vw,49.92px)] leading-[1.08] tracking-[-.02em]">Intelligent systems. Different perspectives. One shared belief.</h2><p className="max-w-[445px] text-xl leading-8 text-sand">We combine expertise in people, operations, and AI to help businesses thrive.</p><a href="#belief" className="tertiary-fill inline-flex min-h-11 w-fit items-center text-base text-ember"><span data-cta-label>About Empowrd</span></a></div>
          <VennDiagram />
        </div>
      </Section>

      <section
        id="belief"
        className="relative isolate overflow-clip bg-[#f0eee9] text-[#242424]"
        onPointerMove={({ currentTarget, clientX, clientY, pointerType }) => {
          if (pointerType !== 'mouse') return
          const { left, top, width, height } = currentTarget.getBoundingClientRect()
          const travel = Math.min(width * .02, 28)
          beliefPortrait.current?.style.setProperty('--portrait-hover-x', `${((clientX - left) / width - .5) * travel}px`)
          beliefPortrait.current?.style.setProperty('--portrait-hover-y', `${((clientY - top) / height - .5) * travel}px`)
        }}
        onPointerLeave={() => {
          beliefPortrait.current?.style.removeProperty('--portrait-hover-x')
          beliefPortrait.current?.style.removeProperty('--portrait-hover-y')
        }}
      >
        <div className="relative mx-auto max-w-[1440px] [container-type:inline-size]">
          <Art name="6d5374f84c3bb437.svg" className="absolute top-[-29.07cqw] left-[50.93%] h-auto w-[49.49%]" />
          <div ref={beliefPortrait} aria-hidden="true" className="pointer-events-none absolute top-[-.09cqw] left-[47%] aspect-[570.442/277.324] w-[56%] motion-safe:[translate:0_var(--portrait-position,var(--portrait-offset,0px))] group-data-[background-paused=true]/site:[--portrait-position:0px] lg:left-[59.04%] lg:w-[39.61%]">
            <div className="size-full mask-no-repeat mask-alpha motion-safe:[translate:var(--portrait-hover-x,0px)_var(--portrait-hover-y,0px)] motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-data-[background-paused=true]/site:[translate:none]" style={{ maskImage: `url(${asset('ee18dc31067ab305.svg')})`, maskPosition: '52.28% -14.77%', maskSize: '53.32% auto' }}>
              <Art name="c85c178d55bcbe5a.png" className="size-full object-cover" />
            </div>
          </div>
          <div className="relative px-[clamp(24px,5.56cqw,80px)] pt-[max(108px,22cqw)] pb-16 text-left lg:pt-[6.32cqw] lg:pb-[7.5cqw]">
            <h2 data-reveal className="grid gap-2 lg:gap-[.57cqw]">
              <span className="font-[family-name:'Geist:Light'] text-[clamp(25px,3.889cqw,56px)] leading-[1.05] font-light tracking-[-.01em] whitespace-pre-wrap uppercase">{'Start with  the work.'}</span>
              <span className={`${italic} text-[clamp(44px,8.89cqw,128px)] leading-[.95] tracking-[-.03em] text-[#eb5b27]`}>Not the tool.</span>
            </h2>
            <p data-reveal className="mt-4 max-w-[501px] font-[family-name:'Geist:Light'] text-xl leading-[1.5] font-light text-[#242424b8] lg:mt-[.45cqw]">Understand your business goals and workflows first. Then build and uncover what’s holding you back.</p>
            <BeliefMosaic />
          </div>
        </div>
      </section>

      <Section n={5}>
        <SectionHeading title="Understand the problem. Build what moves you forward." href="#solutions" label="Explore our solutions" />
        <div id="solutions" className="relative grid gap-[27px] md:grid-cols-3">
          <div aria-hidden="true" className="pointer-events-none absolute -inset-y-16 inset-x-0 bg-[radial-gradient(ellipse_at_40%_82%,#a73c1e28,transparent_66%)]" />
          {services.map((service, i) => <ServiceCard key={service[1]} service={service} i={i} />)}
        </div>
      </Section>

      <Section n={6} className="bg-carbon">
        <div aria-hidden="true" className="pointer-events-none absolute top-0 left-[34.72%] aspect-[1332/749] w-[max(800px,92.5%)] opacity-4">
          {diagonalPattern.map(([, left], i) => <Art key={approachPattern[i]} name={approachPattern[i]} style={{ left }} className="absolute top-0 h-auto w-[20.76%]" />)}
        </div>
        <SectionHeading approach title="Progress doesn't happen by accident." href="#stages" label="Discover our approach" />
        <div id="stages" className={`${grid} relative gap-y-10 text-white md:gap-x-0`}>
          {stages.map(([title, description, command, rest, icon], i) => <article data-reveal style={delay(i * 115)} className="grid min-w-0 content-start justify-items-start gap-6 md:pr-[clamp(24px,3.33vw,48px)]" key={title}>
            <div aria-hidden="true" className="relative flex h-3 w-full items-center"><Art name="24a21eebe52bec7b.svg" className="absolute -left-3" /><span className="ml-3 h-px flex-1 bg-white/16" /></div>
            <div className="flex w-full items-start justify-between gap-4">
              <span className="font-[family-name:var(--mono-light)] text-[clamp(50px,5vw,72px)] leading-none font-light">{index(i + 1)}</span>
              <Art name={icon} className="mt-[11px] mr-[3px] shrink-0" />
            </div>
            <h3 className="font-[family-name:'Geist:Light'] text-[34px] leading-[38px] font-light tracking-[-.01em]">{title}</h3><p className="font-[family-name:'Geist:Light'] text-[17px] leading-normal font-light">{description}</p>
            <code className={`${mono} max-w-full rounded-md border border-white/8 bg-white/8 px-3 py-2 text-[13px] leading-[21px] [overflow-wrap:anywhere]`}>
              <span className="text-[#eb5b27]">{command}</span>{rest}
            </code>
          </article>)}
        </div>
      </Section>

      <Section n={7} className="min-h-[max(570px,71.8vw)] bg-[#f0eee9] [&>div]:static">
        <div className="absolute inset-0 -z-10 bg-carbon"><Photo name="4c456a6477133f8d.png" alt="Two people looking up between canyon walls" /></div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-black/50 via-transparent to-transparent" />
        <h2 data-reveal className="grid max-w-[633px] text-[#f0eee9]"><span className="text-[clamp(27px,2.72vw,39.168px)] leading-[1.1] tracking-[-.01em] uppercase">Technology should give people more room to be</span><span className={`${italic} text-[clamp(70px,9.26vw,133.376px)] leading-[.95] tracking-[-.03em]`}>human.</span></h2>
      </Section>

      <Section n={8}>
        <CaseStudies onRead={show} />
      </Section>

      <Testimonials />

      <Section n={9} className="bg-carbon shadow-[0_4px_4px_0_rgba(0,0,0,0.25)] [&>div]:static">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <Art name="0d243d42451fbd52.svg" className={`absolute top-1/2 left-1/2 w-[max(158.6%,1650px)] -translate-x-[31.5%] -translate-y-[45%] [--drift-duration:24s] [--drift-x:-28px] [--drift-y:-22px] ${gradientDrift}`} />
        </div>
        <div className="relative grid justify-items-center gap-10 text-center lg:py-12">
          <h2 data-reveal className="grid text-white"><span className="text-[clamp(26px,3.62vw,52px)] leading-[1.05] tracking-[-.01em] uppercase">What could your business do with</span><span className={`${italic} text-[clamp(59px,10.42vw,150px)] leading-[.95] tracking-[-.03em]`}>more capacity?</span></h2>
          <p data-reveal className="max-w-[620px] text-xl leading-normal text-sand">Let's understand what's holding you back and explore what could change.</p>
          <div data-reveal className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2">
            <button type="button" className={`${glowingCta} rounded-xl`} onClick={() => show('Start a conversation', 'Use this space to draft what you’d like to discuss. Nothing is sent from this preview.', true)}>Start a conversation <Art name="309911382fa3807c.svg" className={`w-[18px] ${primaryArrow}`} /></button>
            <Link href="#services">Explore what we do</Link>
          </div>
          <Selection drag className="absolute top-[12%] left-[9%] hidden lg:block" stagger={190}>Capacity</Selection>
          <Selection drag className="absolute top-[63%] right-[8%] hidden lg:block" stagger={270}>Practical progress</Selection>
        </div>
      </Section>
    </main>
    <Footer show={show} backgroundPaused={backgroundPaused} onBackgroundToggle={() => setBackgroundPaused((paused) => !paused)} />
    <dialog ref={dialog} aria-labelledby="dialog-title" onClose={() => opener.current?.focus()} onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close() }} className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[min(540px,calc(100%-2rem))] overflow-y-auto rounded-2xl border border-white/16 bg-carbon p-0 text-chalk backdrop:bg-black/75 open:motion-safe:animate-[rise_260ms_var(--ease-reveal)_both]">
      <div className="grid gap-5 p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4"><h2 id="dialog-title" className="text-[30px] leading-tight">{detail.title}</h2><button type="button" aria-label="Close dialog" autoFocus className="min-h-11 min-w-11 rounded bg-white/8 text-xl" onClick={() => dialog.current?.close()}>×</button></div>
        <p className="text-base leading-relaxed text-sand">{detail.copy}</p>
        {detail.contact ? <>
          <label className="grid gap-2 text-base">What would you like to improve?<textarea ref={draft} rows={4} placeholder="Describe your priority workflow" className="rounded-md border border-white/20 p-3 text-base placeholder:text-sand" /></label>
          <div className="flex flex-wrap items-center gap-4"><button className={cta} type="button" onClick={async () => {
            const value = draft.current?.value.trim()
            if (!value) { setCopyStatus('Add a few details first.'); draft.current?.focus(); return }
            try { await navigator.clipboard.writeText(value); setCopyStatus('Draft copied.') }
            catch { draft.current?.select(); setCopyStatus('Copy unavailable. Your draft is selected so you can copy it manually.') }
          }}>Copy draft</button><p role="status" className="text-sm text-sand">{copyStatus}</p></div>
        </> : services.some(([, title]) => title === detail.title) && <a className={`${textLink} tertiary-fill text-ember`} href="#contact" onClick={() => dialog.current?.close()}><span data-cta-label>Discuss your priority workflow</span></a>}
      </div>
    </dialog>
  </div>
}
