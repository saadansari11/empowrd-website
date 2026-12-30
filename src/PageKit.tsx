import { useEffect, useRef, useState, type ReactNode } from 'react'
import LogomarkLines from './LogomarkLines'
import { pageIcons, type PageIcon } from './pageIcons'
import { Art, Selection, asset, container, delay, ghost, glassCard, gradientDrift, glowingCta, italic, padding, textLink } from './ui'

// Shared building blocks for the inner pages, in the same language as Home and About:
// dark sections with one Cloud Dancer section per page, glass cards, Gelasio italic accents,
// no eyebrows, no numbered cards and every card in a row the same height.

export const light = "font-[family-name:'Geist:Light'] font-light"
export const cardTitle = `${light} text-[clamp(22px,2vw,28px)] leading-[1.15] tracking-[-.01em]`
export const lightCard = 'rounded-2xl border border-[#242424]/10 bg-[#242424]/[.03]'
export const muted = 'text-[#f0eee9]/70'

// Inner page hero after the About hero (Saad, 2026-12-23): the page's icon top left, one short statement below
// with its last part in Blaze Gelasio italic, and the same icon drawn very large as a faint outline behind.
// No CTAs and no floating labels. sub, actions and label are accepted but no longer shown.
export function PageHero({ top, accent, icon, aside, compact = false, full = false }: {
  top: string; accent: string; icon?: PageIcon; sub?: string; actions?: ReactNode; label?: string; aside?: ReactNode; compact?: boolean; full?: boolean
}) {
  const art = icon && pageIcons[icon]
  return <section className="relative isolate overflow-clip border-b border-[#f0eee9]/12 bg-carbon [container-type:inline-size]">
    {art && <svg viewBox={art.box} aria-hidden="true" preserveAspectRatio="xMidYMid meet" className="pointer-events-none absolute top-[-12%] right-[-14%] h-[135%] w-auto fill-none stroke-[#f0eee9]/[.09] max-lg:top-[18%] max-lg:right-[-40%] max-lg:h-[95%]">
      {art.d.map((d, i) => <path key={i} d={d} strokeWidth="1" vectorEffect="non-scaling-stroke" />)}
    </svg>}
    <div className={`${container} grid items-end gap-12 pt-[clamp(130px,11cqw,165px)] pb-[clamp(64px,7cqw,104px)] ${aside ? 'lg:grid-cols-[1fr_minmax(0,.95fr)]' : ''} ${full ? 'min-h-[calc(100svh-60px)]' : compact ? '' : 'min-h-[520px]'}`}>
      <div className="relative flex h-full max-w-[880px] flex-col justify-end text-[#f0eee9]">
        {art && <svg viewBox={art.box} aria-hidden="true" className="mb-[clamp(48px,7.4cqw,106px)] h-[clamp(44px,4.03cqw,58px)] w-auto self-start fill-[#eb5b27] motion-safe:animate-[rise_820ms_var(--ease-reveal)_both]">{art.d.map((d, i) => <path key={i} d={d} />)}</svg>}
        <h1 className={`${light} text-[clamp(32px,3.62vw,52px)] leading-[1.15] tracking-[-1px] motion-safe:animate-[rise_900ms_var(--ease-reveal)_120ms_both]`}>{top} <span className={`${italic} inline-block text-[#eb5b27]`}>{accent}</span></h1>
      </div>
      {aside && <div className="relative motion-safe:animate-[rise_900ms_var(--ease-reveal)_300ms_both]">{aside}</div>}
    </div>
  </section>
}

export function Primary({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} className={`${glowingCta} rounded-xl`}>{children}</a>
}

export function Tertiary({ href, children, dark = false, className = '' }: { href: string; children: ReactNode; dark?: boolean; className?: string }) {
  return <a href={href} className={`${textLink} tertiary-fill ${dark ? 'text-[#242424]' : 'text-[#eb5b27]'} ${className}`}><span data-cta-label>{children}</span></a>
}

export function Ghost({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} className={ghost}>{children}</a>
}

export function Band({ id, tone = 'dark', children, className = '', tight = false }: { id?: string; tone?: 'dark' | 'light'; children: ReactNode; className?: string; tight?: boolean }) {
  return <section id={id} className={`relative isolate overflow-clip ${tone === 'light' ? 'bg-[#f0eee9] text-[#242424]' : 'text-[#f0eee9]'} ${className}`}>
    <div className={`${container} ${tight ? 'py-[clamp(56px,6vw,88px)]' : padding}`}>{children}</div>
  </section>
}

// Section heading: title on the left, an optional short line under it and an optional ghost button on the right.
export function Title({ title, line, href, label, tone = 'dark' }: { title: ReactNode; line?: string; href?: string; label?: string; tone?: 'dark' | 'light' }) {
  return <header data-reveal className="relative mb-12 flex flex-wrap items-end justify-between gap-x-10 gap-y-5 lg:mb-16">
    <div className="grid max-w-[760px] gap-4">
      <h2 className={`${light} text-[clamp(36px,3.47vw,50px)] leading-[1.08] tracking-[-.02em]`}>{title}</h2>
      {line && <p className={`text-lg leading-[1.5] ${tone === 'light' ? 'text-[#242424]/70' : muted}`}>{line}</p>}
    </div>
    {href && label && (tone === 'light'
      ? <a href={href} className={`${textLink} tertiary-fill text-[#242424]`}><span data-cta-label>{label}</span></a>
      : <Ghost href={href}>{label}</Ghost>)}
  </header>
}

// A row of equal-height cards with a pixel icon, a title and one line.
export function IconCards({ items, tone = 'dark', columns = 'md:grid-cols-3' }: { items: [icon: string, title: string, body: string][]; tone?: 'dark' | 'light'; columns?: string }) {
  return <div className={`grid auto-rows-fr gap-6 ${columns}`}>
    {items.map(([icon, title, body], i) => <article key={title} data-reveal style={delay(i * 80)} className={`${tone === 'light' ? lightCard : glassCard} flex h-full flex-col gap-3 p-[clamp(22px,2.25vw,32px)]`}>
      <Art name={icon} className={`h-auto w-[40px] [image-rendering:pixelated] ${tone === 'light' ? 'invert-[.86]' : ''}`} />
      <h3 className={`${cardTitle} mt-[clamp(40px,4.5vw,72px)]`}>{title}</h3>
      <p className={`text-base leading-[1.45] ${tone === 'light' ? 'text-[#242424]/70' : muted}`}>{body}</p>
    </article>)}
  </div>
}

export function Faq({ items, tone = 'dark' }: { items: [string, string][]; tone?: 'dark' | 'light' }) {
  const [open, setOpen] = useState(0)
  const line = tone === 'light' ? 'border-[#242424]/15' : 'border-white/12'
  return <div className={`border-t ${line}`}>
    {items.map(([q, a], i) => <div key={q} className={`border-b ${line}`}>
      <h3>
        <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} className="flex min-h-16 w-full items-center justify-between gap-6 py-4 text-left text-[clamp(18px,1.6vw,21px)] leading-snug">
          {q}<span aria-hidden="true" className={`text-xl text-[#eb5b27] transition-transform duration-300 ${open === i ? 'rotate-45' : ''}`}>+</span>
        </button>
      </h3>
      <div className={`grid motion-safe:transition-[grid-template-rows] motion-safe:duration-300 ${open === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <p className={`min-h-0 overflow-hidden pr-10 text-base leading-[1.55] ${tone === 'light' ? 'text-[#242424]/70' : muted} ${open === i ? 'pb-5' : ''}`}>{a}</p>
      </div>
    </div>)}
  </div>
}

export function Photo({ src, alt, className = '', position }: { src: string; alt: string; className?: string; position?: string }) {
  return <div className={`relative overflow-hidden rounded-xl bg-[#242424] ${className}`}>
    <img src={asset(src)} alt={alt} loading="lazy" style={{ objectPosition: position }} className="absolute inset-0 size-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.04]" />
  </div>
}

// The page's main statement (V2 copy) on Cloud Dancer with the logomark outline behind, the way Home opens under its film.
// The words come up one after another as the statement scrolls through the screen.
export function Lead({ id, text, children }: { id?: string; text: string; children?: ReactNode }) {
  const copy = useRef<HTMLParagraphElement>(null)
  const list = text.split(' ')
  const words = [...list.slice(0, -2), list.slice(-2).join('\u00a0')]
  useEffect(() => {
    const el = copy.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    const draw = () => {
      frame = 0
      const { top } = el.getBoundingClientRect(), H = window.innerHeight
      // Starts as the statement enters and is complete while it is still in the lower half of the screen.
      const p = reduce.matches ? 1 : Math.min(1, Math.max(0, (H * .92 - top) / (H * .46)))
      const spans = el.children
      for (let i = 0; i < spans.length; i++) (spans[i] as HTMLElement).style.opacity = String(.16 + .84 * Math.min(1, Math.max(0, p * (spans.length + 5) / 5 - i / 5)))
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
  }, [text])
  return <section id={id} className="relative isolate bg-[#f0eee9] text-[#242424] [clip-path:inset(0)]">
    <div className="absolute inset-0 -z-10"><LogomarkLines /></div>
    <div className={`${container} ${padding} grid justify-items-start gap-[clamp(28px,3vw,44px)]`}>
      <p ref={copy} className={`${light} max-w-[1060px] text-[clamp(25px,2.92vw,42px)] leading-[1.24] tracking-[-.02em]`}>{words.map((word, i) => <span key={i}>{word}{i < words.length - 1 ? ' ' : ''}</span>)}</p>
      {children && <div className="flex flex-wrap items-center gap-x-7 gap-y-3">{children}</div>}
    </div>
  </section>
}

// A short list set large between thin rules, a heading beside it. Hovering a row fills it Sunset Blaze, like the team list.
export function Rows({ title, items, tone = 'dark' }: { title: string; items: string[]; tone?: 'dark' | 'light' }) {
  const rule = tone === 'light' ? 'border-[#242424]/18' : 'border-[#f0eee9]/16'
  return <div className="grid gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,.72fr)_minmax(0,1.28fr)]">
    <h2 data-reveal className={`${light} text-[clamp(36px,3.47vw,50px)] leading-[1.08] tracking-[-.02em]`}>{title}</h2>
    <ul className={`border-t ${rule}`}>
      {items.map((item, i) => <li key={item} data-reveal style={delay(i * 70)} className={`group border-b ${rule} px-[clamp(0px,1.2vw,18px)] py-[clamp(18px,2vw,28px)] motion-safe:transition-colors motion-safe:duration-500 hover:bg-[#eb5b27] hover:text-[#242424]`}>
        <span className={`${light} block text-[clamp(22px,2.4vw,34px)] leading-[1.15] tracking-[-.015em] motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-[cubic-bezier(.2,.8,.2,1)] group-hover:translate-x-2`}>{item}</span>
      </li>)}
    </ul>
  </div>
}

// The V2 closing message, used on Home and every page.
export function BlueprintClosing({ secondary = ['Explore Solutions', '#/solutions'] }: { secondary?: [string, string] }) {
  return <Closing top="What could your business do with" accent="more capacity?" sub={"Whether you're looking to scale a consultancy without working 60\u2060-\u2060hour weeks or enable an enterprise team, the starting point is understanding the work that needs to change."} primary={['Book Your Diagnostic Blueprint', '#/contact']} secondary={secondary} />
}

// The closing call to action with the moon gradient, shared by every page.
export function Closing({ id = 'contact', top, accent, sub, primary, secondary, labels = ['Capacity', 'Practical progress'] }: {
  id?: string; top: string; accent: string; sub: string; primary: [string, string]; secondary?: [string, string]; labels?: [string, string]
}) {
  return <section id={id} className="relative isolate overflow-clip bg-carbon shadow-[0_4px_4px_0_rgba(0,0,0,0.25)]">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <Art name="0d243d42451fbd52.svg" className={`absolute top-1/2 left-1/2 w-[max(158.6%,1650px)] -translate-x-[31.5%] -translate-y-[45%] [--drift-duration:24s] [--drift-x:-28px] [--drift-y:-22px] ${gradientDrift}`} />
    </div>
    <div className={`${container} ${padding}`}>
      <div className="relative grid justify-items-center gap-10 text-center lg:py-12">
        <h2 data-reveal className="grid text-white"><span className="text-[clamp(26px,3.62vw,52px)] leading-[1.05] tracking-[-.01em]">{top}</span><span className={`${italic} text-[clamp(56px,10.42vw,150px)] leading-[.95] tracking-[-.03em]`}>{accent}</span></h2>
        <p data-reveal className="max-w-[620px] text-xl leading-normal text-sand">{sub}</p>
        <div data-reveal className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2">
          <Primary href={primary[1]}>{primary[0]}</Primary>
          {secondary && <a href={secondary[1]} className={`${textLink} tertiary-fill`}><span data-cta-label>{secondary[0]}</span></a>}
        </div>
        <Selection drag className="absolute -top-8 left-[9%] hidden lg:block" stagger={190}>{labels[0]}</Selection>
        <Selection drag className="absolute top-[63%] right-[8%] hidden lg:block" stagger={270}>{labels[1]}</Selection>
      </div>
    </div>
  </section>
}

