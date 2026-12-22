import type { CSSProperties, ReactNode } from 'react'

// Shared styling and small building blocks used by every page.
export const asset = (name: string) => `/assets/${name}`
export const container = 'relative mx-auto w-full max-w-[1440px] px-[clamp(24px,5.56vw,80px)]'
export const padding = 'py-[clamp(76px,8.9vw,128px)]'
export const display = 'text-[clamp(36px,3.9vw,56px)] leading-[1.08] tracking-[-.02em]'
export const italic = 'font-[family-name:var(--serif)] font-normal italic'
export const mono = 'font-[family-name:var(--mono)] font-normal'
export const medium = 'font-[family-name:var(--medium)] font-medium'
export const grid = 'grid gap-6 md:grid-cols-3'
export const ctaBase = `group inline-flex min-h-11 items-center justify-center gap-3 rounded px-6 py-3.5 text-base text-white ${medium}`
export const cta = `${ctaBase} cta-flow bg-[#eb5b27] shadow-[inset_0_1px_#ffffff40,0_8px_16px_#eb5b273d] transition-[filter,box-shadow] hover:brightness-105 hover:shadow-[inset_0_1px_#ffffff40,0_10px_22px_#eb5b2766]`
export const glowingCta = `${ctaBase} cta-flow bg-[#eb5b27] shadow-[inset_0_1px_0_#ffffff40,0_4px_18px_#eb5b2759] transition-[filter] hover:drop-shadow-[0_0_10px_#eb5b2780] focus-visible:drop-shadow-[0_0_10px_#eb5b2780] group-data-[background-paused=true]/site:[animation-play-state:paused]`
// Primary and secondary (ghost) buttons: the arrow points up-right and turns to point right on hover or keyboard focus.
export const primaryArrow = 'inline-block motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-[var(--ease-reveal)] group-hover:rotate-45 group-focus-visible:rotate-45'
export const arrow = 'inline-block motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1'
export const gradientDrift = 'motion-safe:animate-[gradient-drift_var(--drift-duration)_ease-in-out_var(--drift-delay,0s)_infinite_alternate] group-data-[background-paused=true]/site:[animation-play-state:paused]'
export const stopLoop = 'group-data-[background-paused=true]/site:animate-none'
export const textLink = `group inline-flex min-h-11 items-center gap-2 text-base ${medium}`
// Ghost (secondary) button and the frosted glass card used across pages.
export const ghost = `${medium} group ghost-stroke inline-flex min-h-11 items-center gap-3 rounded-xl bg-white/8 px-[18px] py-[11px] text-sm leading-[18px] text-white backdrop-blur-[8px] hover:bg-white/16`
export const glassCard = 'rounded-2xl border border-white/16 bg-white/[.055] bg-[linear-gradient(148.5deg,#fff2_7.735%,transparent_41.547%,transparent_66.9%,#fff1_92.265%)] shadow-[0_14px_38px_#0005,inset_0_1px_0_#fff4,inset_0_-1px_0_#fff1] backdrop-blur-[24px]'
export const index = (n: number) => String(n).padStart(2, '0')
export const delay = (ms: number) => ({ '--delay': `${ms}ms` }) as CSSProperties

export function Art({ name, className = '', style }: { name: string; className?: string; style?: CSSProperties }) {
  return <img src={asset(name)} alt="" draggable={false} className={`pointer-events-none max-w-none select-none ${className}`} style={style} onError={(e) => { e.currentTarget.hidden = true }} />
}

export function Link({ href, children, primary = false, accent = false }: { href: string; children: ReactNode; primary?: boolean; accent?: boolean }) {
  return <a href={href} className={primary ? `${glowingCta} rounded-xl` : `${textLink} tertiary-fill ${accent ? 'text-ember' : ''}`}>{primary ? children : <span data-cta-label>{children}</span>}{primary && <Art name="309911382fa3807c.svg" className={`w-[18px] ${primaryArrow}`} />}</a>
}

export function SectionHeading({ title, href, label, approach = false }: { title: ReactNode; href?: string; label?: string; approach?: boolean }) {
  return <header data-reveal className="relative mb-12 flex flex-wrap items-end justify-between gap-x-10 gap-y-5 lg:mb-16">
    <h2 className={`font-[family-name:'Geist:Light'] font-light leading-[1.08] tracking-[-.02em] ${approach ? 'max-w-[595px] text-[clamp(36px,3.89vw,56px)] text-[#f0eee9]' : 'max-w-[760px] text-[clamp(36px,3.47vw,49.92px)] text-chalk'}`}>{title}</h2>
    {href && label && <a href={href} className={ghost}>{label} <Art name="a5ee6cc14e604adc.svg" className={primaryArrow} /></a>}
  </header>
}

// A design-tool style selection label (box, corner handles, optional cursor that draws it).
export function Selection({ children, className = '', stagger = 0, drag = false, cycle = 9 }: { children: ReactNode; className?: string; stagger?: number; drag?: boolean; cycle?: number }) {
  return <span data-reveal={drag ? undefined : ''} style={{ ...delay(stagger), '--cycle': `${cycle}s` } as CSSProperties} className={`pointer-events-none ${className}`}>
    <span className={`relative block border border-current px-3 py-[7px] font-[family-name:var(--regular)] text-[15px] font-normal tracking-[.02em] uppercase ${drag ? `motion-safe:animate-[selection-draw_var(--cycle)_ease-in-out_var(--delay)_infinite_both] ${stopLoop}` : ''}`}>
      {children}
      {['-left-[4px] -top-[4px]', '-right-[4px] -top-[4px]', '-left-[4px] -bottom-[4px]', '-right-[4px] -bottom-[4px]'].map((position) => <span aria-hidden="true" key={position} className={`absolute size-1.5 bg-current ${position}`} />)}
    </span>
    {drag && <svg aria-hidden="true" focusable="false" viewBox="0 0 18 22" className={`absolute top-[calc(100%+4px)] left-[calc(100%+4px)] z-10 h-[20px] w-[16px] overflow-visible drop-shadow-[0_1px_2px_#0009] motion-safe:animate-[selection-cursor_var(--cycle)_ease-in-out_var(--delay)_infinite_both] ${stopLoop}`}>
      <path d="M1 1 16 12l-7 1.4L6 20 1 1Z" fill="#fff" stroke="#171615" strokeWidth="1.25" strokeLinejoin="round" />
    </svg>}
  </span>
}
