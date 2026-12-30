import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import VideoHero from './VideoHero'
import HumanByDesign from './HumanByDesign'
import { CaseStudies } from './HomeSections'
import Challenge from './Challenge'
import Approach from './Approach'
import SiteNav from './SiteNav'
import SharedBelief from './SharedBelief'
import Testimonials from './Testimonials'
import AboutPage from './About'
import SolutionsPage from './Solutions'
import WhoWeHelpPage from './WhoWeHelp'
import ProcessPage from './Process'
import CasesPage from './Cases'
import ResourcesPage from './Resources'
import CareersPage from './Careers'
import ContactPage from './Contact'
import { NotFoundPage, PrivacyPage } from './Legal'
import { Closing } from './PageKit'
import WhoStack from './WhoStack'
import { asset, container, padding, display, italic, mono, medium, grid, ctaBase, cta, glowingCta, gradientDrift, stopLoop, textLink, index, delay, Art, Link, SectionHeading } from './ui'

const sections = [
  ['home', 'Home'], ['human', 'Human by Design'], ['about', 'About Empowrd'], ['challenge', 'The business challenge'],
  ['services', 'What we do'], ['approach', 'Our approach'], ['who', 'Who we help'],
  ['work', 'Our work'], ['reviews', 'In their words'], ['contact', 'Start a conversation'],
]
const services = [
  ['01a9411064633d1a.svg', 'Enterprise AI Transformation', 'Create greater capacity, reduce dependency on key individuals and build a business that can grow beyond its founders.', 'ai'],
  ['c4af4d1c02b8a6a8.svg', 'Workflow & Operational Transformation', 'Improve the systems and processes that connect your people, operations and business performance.', 'workflow'],
  ['edbe90cbfb370a79.svg', 'Professional Services Growth', 'Create greater capacity, reduce dependency on key individuals and build a business that can grow beyond its founders.', 'growth'],
] as const
const cases = [
  { image: 'our-work-team.png', alt: 'Empowrd colleagues gathered around an outdoor table with laptops', title: 'Rethinking month-end close', tag: 'Finance operations', extras: ['Enterprise AI', 'Reconciliation'], objectPosition: '44% center' },
  { image: '6feb840a3ee506bc.png', alt: 'Colleagues working on laptops at a shared table', title: 'A simpler start for new hires', tag: 'People & HR', extras: ['Onboarding', 'Workflow design'] },
  { image: 'ad3e63807af0af49.png', backdrop: '278472049914e7a6.png', alt: 'A person in headphones working on a laptop at an outdoor café', title: 'More time for client work', tag: 'Professional services', extras: ['Service delivery', 'Automation'], mark: 'ea0b2a3c0fa9b63d.svg', markClass: 'top-[2.95%] left-[3.36%] w-[115.39%]' },
] as const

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
      if (document.querySelector('dialog[open]') || (event.target instanceof Element && event.target.closest('#mobile-menu, #mega-panel, textarea, select, [contenteditable]'))) { stopScroll(); return }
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


const serviceLinks = { ai: 'enterprise-ai', workflow: 'workflow', growth: 'growth' } as const
// Back-of-card copy. Enterprise uses its Solutions page line, since its old copy repeated Professional Services Growth.
const serviceBacks = {
  ai: 'We help leadership teams move AI from pilots into daily operations, with clear owners and measures.',
} as const

// Saad's "What we do card" (Figma 288:2311): dark glass front with the Blaze icon, Blaze back with the icon in Cloud Dancer.
// It turns over like a physical card: on hover with a mouse, or with the View details button on touch and keyboard.
function ServiceCard({ service: [icon, title, description, kind], i }: {
  service: (typeof services)[number]
  i: number
}) {
  const [pinned, setPinned] = useState(false)
  const [hovered, setHovered] = useState(false)
  const flipped = pinned || hovered
  const frontButton = useRef<HTMLButtonElement>(null)
  const backButton = useRef<HTMLButtonElement>(null)
  const moveFocus = useRef(false)
  const detailsId = `service-details-${i + 1}`
  const face = 'col-start-1 row-start-1 flex min-w-0 flex-col rounded-2xl border border-white/16 p-[clamp(20px,2.25vw,32px)] text-[#f0eee9] motion-safe:backface-hidden'
  const heading = "font-[family-name:'Geist:Light'] text-[clamp(24px,2.5vw,30px)] leading-[1.15] font-light tracking-[-.01em] text-pretty"
  const mark = (color: string) => <div aria-hidden="true" className="mb-auto flex justify-end pt-6">
    <span className={`block h-[clamp(64px,6.5vw,93px)] w-[clamp(70px,7.1vw,102px)] mask-contain mask-right-top mask-no-repeat ${color}`} style={{ maskImage: `url(${asset(icon)})` }} />
  </div>
  const toggle = () => {
    moveFocus.current = true
    setPinned((value) => !value)
  }
  useEffect(() => {
    if (!moveFocus.current) return
    moveFocus.current = false
    const button = pinned ? backButton.current : frontButton.current
    button?.focus({ preventScroll: true })
  }, [pinned])

  return <article
    id={`service-${i + 1}`}
    data-reveal
    style={delay(i * 95)}
    className="group/card relative grid min-w-0 perspective-[1400px] focus-within:z-10"
    onPointerEnter={({ pointerType }) => { if (pointerType === 'mouse') setHovered(true) }}
    onPointerLeave={({ pointerType }) => { if (pointerType === 'mouse') { setHovered(false); setPinned(false) } }}
    onKeyDown={(event) => { if (event.key === 'Escape' && pinned) { event.stopPropagation(); toggle() } }}
  >
    <div className={`grid min-h-[405px] rounded-2xl shadow-[0_14px_38px_#0005] motion-safe:transform-3d motion-safe:transition-[transform,box-shadow] motion-safe:duration-[900ms] motion-safe:ease-[cubic-bezier(.2,.85,.25,1.08)] lg:min-h-[440px] ${flipped ? 'shadow-[0_28px_60px_-12px_#eb5b2759] motion-safe:[transform:translateY(-6px)_rotateY(180deg)]' : 'motion-safe:[transform:rotateY(0deg)]'}`}>
      <div
        inert={flipped}
        className={`${face} relative isolate gap-5 bg-white/[.055] bg-[linear-gradient(148.5deg,#fff2_7.735%,transparent_41.547%,transparent_66.9%,#fff1_92.265%)] shadow-[inset_0_1px_0_#fff4,inset_0_-1px_0_#fff1] backdrop-blur-[24px] ${flipped ? 'motion-reduce:invisible' : ''}`}
      >
        {mark('bg-[#eb5b27]')}
        <h3 className={`${heading} ${kind === 'workflow' ? '' : 'max-w-[297px]'}`}>{title}</h3>
        <button ref={frontButton} type="button" aria-label={`View details about ${title}`} aria-expanded={flipped} aria-controls={detailsId} onClick={toggle} className="tertiary-fill -mt-3 inline-flex min-h-11 w-fit items-center font-[family-name:var(--regular)] text-base font-normal text-ember"><span data-cta-label>View details</span></button>
      </div>
      <div id={detailsId} inert={!flipped} className={`${face} gap-5 bg-[#eb5b27] shadow-[inset_0_1px_0_#fff5] motion-safe:rotate-y-180 ${!flipped ? 'motion-reduce:invisible' : ''}`}>
        {mark('bg-[#f0eee9]')}
        <h3 className={heading}>{title}</h3>
        <p className="font-[family-name:var(--regular)] text-base leading-[1.35] font-normal">{kind in serviceBacks ? serviceBacks[kind as keyof typeof serviceBacks] : description}</p>
        <div className="-my-2 flex flex-wrap items-center gap-x-6">
          <a href={`#/solutions/${serviceLinks[kind]}`} className="tertiary-fill inline-flex min-h-11 w-fit items-center font-[family-name:var(--regular)] text-sm font-normal text-[#f0eee9]"><span data-cta-label>Explore the service</span></a>
          <button ref={backButton} type="button" aria-label={`Back to ${title} overview`} aria-expanded={flipped} aria-controls={detailsId} onClick={toggle} className="tertiary-fill inline-flex min-h-11 w-fit items-center font-[family-name:var(--regular)] text-sm font-normal text-[#242424] [@media(hover:hover)]:hidden"><span data-cta-label>Back</span></button>
        </div>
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


function Section({ n, children, className = '' }: { n: number; children: ReactNode; className?: string }) {
  return <section id={sections[n - 1][0]} className={`relative isolate overflow-clip ${className}`}><div className={`${container} ${padding}`}>{children}</div></section>
}


// Lines blend against whatever is behind them (dark on light sections, light on dark ones). The Sunset Blaze marker sits
// in its own layer so the blend never shifts its colour. VideoHero sets --rail-in so the rail joins after the film folds.
const railBox = 'fixed top-1/2 right-1 z-30 hidden h-[clamp(396px,58vh,520px)] w-11 -translate-y-1/2 opacity-[var(--rail-in,1)] [@media(min-width:1100px)_and_(min-height:480px)]:block'

function Rail({ active }: { active: number }) {
  const step = 100 / sections.length
  const last = sections.length - 1
  return <>
    <nav aria-label="Page sections" className={`${railBox} text-white mix-blend-difference`}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-3 w-px bg-current opacity-80" />
      <span aria-hidden="true" className="pointer-events-none absolute right-3 bottom-0 h-px w-2 bg-current" />
      {active !== last && <span aria-hidden="true" className={`${mono} pointer-events-none absolute right-[26px] bottom-0 text-[10px] leading-none`}>{index(last + 1)}</span>}
      {sections.map(([id, label], i) => <a href={`#${id}`} key={id} title={label} aria-label={`${index(i + 1)}. ${label}`} aria-current={active === i ? 'location' : undefined} style={{ height: `${step}%` }} className="group relative flex items-start justify-end rounded-md pr-2">
        <span aria-hidden="true" className={`h-px bg-current opacity-80 group-hover:w-4 group-hover:opacity-100 group-focus-visible:w-4 group-focus-visible:opacity-100 ${i % 3 === 0 ? 'w-2' : 'w-1'} mr-1`} />
      </a>)}
    </nav>
    <div aria-hidden="true" className={`${railBox} pointer-events-none text-[#eb5b27]`}>
      <div className="absolute inset-x-0 top-0 motion-safe:transition-transform motion-safe:duration-500" style={{ height: `${step}%`, transform: `translateY(${active * 100}%)` }}>
        <span className="absolute inset-y-0 right-3 w-[2px] bg-current" />
        <span className={`${mono} absolute top-1.5 right-[26px] text-[10px] leading-none`}>{index(active + 1)}</span>
      </div>
    </div>
  </>
}

const footerLinks = [
  ['Solutions', '#/solutions'],
  ['Cases', '#/cases'],
  ['Resources', '#/resources'],
  ['About', '#/about'],
  ['Careers', '#/careers'],
  ['Contact', '#/contact'],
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
        <a href="#/privacy" className="inline-flex min-h-11 items-center hover:text-white">Privacy</a>
        <button type="button" className="min-h-11 hover:text-white" onClick={() => show('Cookies', 'This preview does not set application cookies.')}>Cookies</button>
        <button type="button" className="hidden min-h-11 hover:text-white motion-safe:inline-block" onClick={onBackgroundToggle}>{backgroundPaused ? 'Resume animations' : 'Pause animations'}</button>
      </nav>
    </div>
  </footer>
}

// Hash routes: #/<page> or #/<page>/<part>. Any other hash is a section on the current page (Home by default).
const pages = ['about', 'solutions', 'who-we-help', 'process', 'cases', 'resources', 'careers', 'contact', 'privacy']
const routeOf = (hash: string) => {
  const name = hash.match(/^#\/([\w-]+)/)?.[1]
  return !name ? 'home' : pages.includes(name) ? name : 'missing'
}
const partOf = (hash: string) => hash.match(/^#\/[\w-]+\/([\w-]+)/)?.[1]

export default function App() {
  const [active, setActive] = useState(0)
  const [backgroundPaused, setBackgroundPaused] = useState(false)
  const [detail, setDetail] = useState({ title: '', copy: '', contact: false })
  const [copyStatus, setCopyStatus] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const draft = useRef<HTMLTextAreaElement>(null)
  const opener = useRef<HTMLElement | null>(null)

  const [hash, setHash] = useState(window.location.hash)
  const [page, setPage] = useState(routeOf(window.location.hash))
  const show = (title: string, copy: string, contact = false) => {
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setCopyStatus('')
    setDetail({ title, copy, contact })
    dialog.current?.showModal()
  }
  const soon = (label: string) => label === 'Careers' ? show('Careers', 'Current openings are not listed in this preview.') : show(label, 'This page is coming next. It is not part of this preview yet.')
  const closing = <Closing top="What could your business do with" accent="more capacity?" sub="Let's understand what's holding you back and explore what could change." primary={['Start a conversation', '#/contact']} secondary={['Explore what we do', '#/solutions']} />

  // Simple hash routes: #/about (optionally #/about/<part>) is the About page; any other hash is a Home section.
  useEffect(() => {
    const onHash = () => {
      const next = window.location.hash
      setHash(next)
      // A plain section link stays on the current page when that page has the section (the closing #contact is on both).
      if (next.startsWith('#/') || !next || !document.getElementById(next.slice(1))) setPage(routeOf(next))
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  useEffect(() => {
    const part = partOf(hash)
    const target = part ? document.getElementById(`${page}-${part}`) : hash && !hash.startsWith('#/') ? document.getElementById(hash.slice(1)) : null
    if (target) requestAnimationFrame(() => target.scrollIntoView())
    else if (hash.startsWith('#/')) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [hash, page])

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
  }, [page])

  return <div className="group/site bg-carbon text-chalk" data-background-paused={backgroundPaused}>
    <PointerAndScroll />
    <a href="#human" className="sr-only z-50 bg-carbon p-4 focus:not-sr-only focus:fixed focus:top-0 focus:left-0">Skip to content</a>
    <SiteNav logo={asset('1f25ea150df77674.svg')} onSoon={soon} />
    {page === 'home' && <Rail active={active} />}
    {page === 'about' && <AboutPage closing={closing} />}
    {page === 'solutions' && <SolutionsPage part={partOf(hash)} />}
    {page === 'who-we-help' && <WhoWeHelpPage />}
    {page === 'process' && <ProcessPage />}
    {page === 'cases' && <CasesPage part={partOf(hash)} />}
    {page === 'resources' && <ResourcesPage part={partOf(hash)} />}
    {page === 'careers' && <CareersPage />}
    {page === 'contact' && <ContactPage />}
    {page === 'privacy' && <PrivacyPage />}
    {page === 'missing' && <NotFoundPage />}
    {page === 'home' && <main>
      <VideoHero paused={backgroundPaused} />

      <HumanByDesign />

      <SharedBelief />

      <Challenge />

      <Section n={5}>
        <SectionHeading title={<>We put AI to work.<br />Where it matters most.</>} href="#solutions" label="Explore our solutions" />
        <div id="solutions" className="relative grid gap-[27px] md:grid-cols-3">
          <div aria-hidden="true" className="pointer-events-none absolute -inset-y-16 inset-x-0 bg-[radial-gradient(ellipse_at_40%_82%,#a73c1e28,transparent_66%)]" />
          {services.map((service, i) => <ServiceCard key={service[1]} service={service} i={i} />)}
        </div>
      </Section>

      <Section n={6} className="bg-carbon">
        <SectionHeading approach title="Three steps to real progress." href="#work" label="Discover our approach" />
        <Approach />
      </Section>

      <WhoStack id="who" />

      <Section n={8}>
        <CaseStudies onRead={show} />
      </Section>

      <Testimonials />

      {closing}
    </main>}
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
