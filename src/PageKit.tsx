import { useState, type ReactNode } from 'react'
import { Art, Selection, asset, container, delay, ghost, glassCard, gradientDrift, glowingCta, italic, padding, primaryArrow, textLink } from './ui'

// Shared building blocks for the inner pages, in the same language as Home and About:
// dark sections with one Cloud Dancer section per page, glass cards, Gelasio italic accents,
// no eyebrows, no numbered cards and every card in a row the same height.

export const light = "font-[family-name:'Geist:Light'] font-light"
export const cardTitle = `${light} text-[clamp(22px,2vw,28px)] leading-[1.15] tracking-[-.01em]`
export const lightCard = 'rounded-2xl border border-[#242424]/10 bg-[#242424]/[.03]'
export const muted = 'text-[#f0eee9]/70'

// A shorter hero with the brand mark outline and one soft gradient, like the About hero.
export function PageHero({ top, accent, sub, actions, label, aside, compact = false, full = false }: {
  top: string; accent: string; sub?: string; actions?: ReactNode; label?: string; aside?: ReactNode; compact?: boolean; full?: boolean
}) {
  return <section className="relative isolate overflow-clip bg-carbon [container-type:inline-size]">
    <img src={asset('about/hero-mark.svg')} alt="" aria-hidden="true" draggable={false} className="pointer-events-none absolute top-[-7.08cqw] left-[42.85%] h-auto w-[125.6%] max-w-none opacity-[.12] select-none max-lg:top-[30%] max-lg:left-[30%] max-lg:w-[180%]" />
    <div aria-hidden="true" className="pointer-events-none absolute top-[-30%] right-[-10%] -z-10 aspect-square w-[min(70vw,900px)] rounded-full bg-[radial-gradient(circle,#eb5b2733,transparent_62%)]" />
    <div className={`${container} grid items-center gap-12 pt-[clamp(130px,11cqw,165px)] pb-[clamp(64px,7cqw,104px)] ${aside ? 'lg:grid-cols-[1fr_minmax(0,.95fr)]' : ''} ${full ? 'min-h-[calc(100svh-60px)]' : compact ? '' : 'min-h-[520px] lg:min-h-[600px]'}`}>
      <div className="relative max-w-[920px] text-white">
        <h1 className="grid">
          <span className={`${light} text-[clamp(25px,3.62vw,52px)] leading-[1.05] tracking-[-.01em] uppercase motion-safe:animate-[rise_820ms_var(--ease-reveal)_80ms_both]`}>{top}</span>
          <span className={`${italic} text-[clamp(48px,6.67vw,96px)] leading-[.98] tracking-[-.02em] motion-safe:animate-[rise_980ms_var(--ease-reveal)_190ms_both]`}>{accent}</span>
        </h1>
        {sub && <p className={`${light} mt-8 max-w-[520px] text-[20px] leading-[30px] text-sand motion-safe:animate-[rise_820ms_var(--ease-reveal)_365ms_both]`}>{sub}</p>}
        {actions && <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-2 motion-safe:animate-[rise_820ms_var(--ease-reveal)_480ms_both]">{actions}</div>}
      </div>
      {aside && <div className="relative motion-safe:animate-[rise_900ms_var(--ease-reveal)_300ms_both]">{aside}</div>}
      {label && !aside && <Selection drag className="absolute right-[12%] bottom-[22%] hidden text-white lg:block" stagger={1200} cycle={9}>{label}</Selection>}
    </div>
  </section>
}

export function Primary({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} className={`${glowingCta} rounded-xl`}>{children}<Art name="309911382fa3807c.svg" className={`w-[18px] ${primaryArrow}`} /></a>
}

export function Tertiary({ href, children, dark = false, className = '' }: { href: string; children: ReactNode; dark?: boolean; className?: string }) {
  return <a href={href} className={`${textLink} tertiary-fill ${dark ? 'text-[#242424]' : 'text-[#eb5b27]'} ${className}`}><span data-cta-label>{children}</span></a>
}

export function Ghost({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} className={ghost}>{children} <Art name="a5ee6cc14e604adc.svg" className={primaryArrow} /></a>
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
        <h2 data-reveal className="grid text-white"><span className="text-[clamp(26px,3.62vw,52px)] leading-[1.05] tracking-[-.01em] uppercase">{top}</span><span className={`${italic} text-[clamp(56px,10.42vw,150px)] leading-[.95] tracking-[-.03em]`}>{accent}</span></h2>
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

