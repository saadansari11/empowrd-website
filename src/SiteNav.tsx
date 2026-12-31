import { useEffect, useRef, useState, type CSSProperties } from 'react'

// Site navigation (Saad, 2026-12-21). Desktop: a floating bar whose menus open on hover like apple.com: the bar grows
// into one panel holding big primary links and small secondary columns, and the page behind softens.
// Below 1280px: a Menu button opens a sheet with the same items, submenus as expandable groups.

type Link = [label: string, href: string]
type Menu = { big: { label: string; links: Link[] }; small: { label: string; links: Link[] }[] }
type Item = { label: string; href?: string; menu?: Menu; tag?: string; current?: boolean }

const items: Item[] = [
  { label: 'About', href: '#/about', menu: {
    big: { label: 'Get to know Empowrd', links: [['Our Story & Philosophy', '#/about/story'], ['Founders & Leadership', '#/about/founders'], ['Our Team', '#/about/team'], ['Careers', '#/careers']] },
    small: [{ label: 'Work with us', links: [['Book a Diagnostic Blueprint', '#/contact'], ['Explore our case studies', '#/cases']] }],
  } },
  { label: 'Solutions', href: '#/solutions', menu: {
    big: { label: 'Explore solutions', links: [['Enterprise AI Transformation', '#/solutions/enterprise-ai'], ['Workflow & Operational Transformation', '#/solutions/workflow'], ['Professional Services Growth', '#/solutions/growth']] },
    small: [{ label: 'Get started', links: [['Book a Diagnostic Blueprint', '#/contact'], ['Explore our approach', '#/process'], ['Explore our case studies', '#/cases']] }],
  } },
  { label: 'Built for', href: '#/who-we-help', menu: {
    big: { label: 'Who we help', links: [['Enterprise Leaders', '#/who-we-help/enterprise'], ['Founder-Led Professional Services Firms', '#/who-we-help/firms']] },
    small: [{ label: 'Find your starting point', links: [['Explore solutions', '#/solutions'], ['Explore our approach', '#/process'], ['Explore our case studies', '#/cases']] }],
  } },
  { label: 'Approach', href: '#/process', menu: {
    big: { label: 'Explore our approach', links: [['Diagnose', '#/process/diagnose'], ['Blueprint & Build', '#/process/blueprint'], ['Implement & Evolve', '#/process/implement'], ['Human by Design', '#/process/human']] },
    small: [{ label: 'Get started', links: [['Book a Diagnostic Blueprint', '#/contact'], ['Explore our case studies', '#/cases']] }],
  } },
  { label: 'Work', href: '#/cases', tag: '5' },
  { label: 'Insights', href: '#/resources', menu: {
    big: { label: 'Explore insights', links: [['Articles & Perspectives', '#/resources/articles'], ['Research & Reports', '#/resources/research'], ['Practical Guides & Masterclasses', '#/resources/guides']] },
    small: [{ label: 'More from Empowrd', links: [['Our case studies', '#/cases'], ['Our approach', '#/process']] }],
  } },
]

const chevron = <svg aria-hidden="true" viewBox="0 0 10 6" className="h-1.5 w-2.5 shrink-0 opacity-60 transition-transform duration-300 group-aria-expanded:rotate-180"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
const tagClass = 'ml-1.5 grid h-5 min-w-5 place-items-center rounded-md bg-[#eb5b27]/18 px-1.5 font-[family-name:var(--mono)] text-[11px] leading-none text-[#eb5b27]'

export default function SiteNav({ onSoon, logo }: { onSoon: (label: string) => void; logo: string }) {
  const [open, setOpen] = useState<string | null>(null) // desktop menu
  const [sheet, setSheet] = useState(false) // mobile sheet
  const [group, setGroup] = useState<string | null>(null) // mobile submenu
  const timer = useRef<number>(0)
  const toggle = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState(0)

  const enter = (label: string | null) => { window.clearTimeout(timer.current); setOpen(label) }
  const leave = () => { window.clearTimeout(timer.current); timer.current = window.setTimeout(() => setOpen(null), 160) }
  const close = () => { setOpen(null); setSheet(false); setGroup(null) }
  // Going to a page lands at its hero, even when that page is already open.
  const toTop = (href: string) => () => { close(); if (window.location.hash === href) window.scrollTo({ top: 0 }) }
  const go = (label: string, href: string) => (e: React.MouseEvent) => { if (!href) { e.preventDefault(); onSoon(label) } close() }

  // The browser's back and forward buttons close an open menu too.
  useEffect(() => {
    const shut = () => { setOpen(null); setSheet(false); setGroup(null) }
    window.addEventListener('popstate', shut)
    return () => window.removeEventListener('popstate', shut)
  }, [])

  // Measure the open menu so the bar can grow to exactly its height.
  useEffect(() => {
    const el = panel.current
    if (!el || !open) return setHeight(0)
    const measure = () => setHeight(el.scrollHeight)
    measure()
    const watch = new ResizeObserver(measure)
    watch.observe(el)
    return () => watch.disconnect()
  }, [open])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && (open || sheet)) { close(); toggle.current?.focus() } }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, sheet])

  const menu = items.find((i) => i.label === open)?.menu
  const linkBase = 'flex min-h-11 items-center rounded-xl px-3 transition-colors hover:bg-white/10 focus-visible:bg-white/10 xl:px-4'

  return <>
    <div aria-hidden="true" onMouseEnter={() => enter(null)} className={`fixed inset-0 z-30 bg-[#242424]/40 backdrop-blur-md transition-opacity duration-300 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`} />
    <header onMouseLeave={leave} className="fixed top-5 left-1/2 z-40 w-[calc(100%-32px)] max-w-[890px] -translate-x-1/2 xl:w-max xl:max-w-[calc(100%-48px)]">
      <nav aria-label="Main navigation" className="relative rounded-[18px] border border-white/16 bg-[rgb(23_22_21/var(--nav-solid,.9))] p-1.5 font-[family-name:var(--regular)] font-normal text-[#f0eee9] backdrop-blur-lg">
        <div className="flex items-center justify-between gap-1 xl:justify-start">
          <a href="#home" aria-label="Empowrd home" onClick={close} onMouseEnter={() => enter(null)} className="grid min-h-11 place-items-center rounded-xl px-2 xl:px-4"><img src={logo} alt="Empowrd" className="h-auto w-[157px]" /></a>

          {/* Desktop bar */}
          <ul className="hidden items-center text-[15px] xl:flex">
            {items.map((item) => <li key={item.label} onMouseEnter={() => enter(item.menu ? item.label : null)}>
              {item.menu
                ? item.href
                  // A menu with its own page: the label goes to the page; hover or keyboard focus opens its menu (Saad: no chevrons, hover is enough).
                  ? <div className={`flex items-center rounded-xl transition-colors ${open === item.label ? 'bg-white/10' : 'hover:bg-white/10'}`}>
                    <a href={item.href} onClick={toTop(item.href)} onFocus={() => setOpen(item.label)} className="flex min-h-11 items-center px-4">{item.label}</a>
                  </div>
                  : <button type="button" aria-expanded={open === item.label} aria-controls="mega-panel" onClick={() => setOpen(open === item.label ? null : item.label)} className={`group ${linkBase} ${open === item.label ? 'bg-white/10' : ''}`}>{item.label}</button>
                : <a href={item.href || '#'} aria-current={item.current ? 'page' : undefined} onClick={go(item.label, item.href ?? '')} className={`${linkBase} relative`}>
                  {item.label}{item.tag && <span className={tagClass}>{item.tag}<span className="sr-only"> case studies</span></span>}
                  {item.current && <span aria-hidden="true" className="absolute bottom-1.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-[#eb5b27]" />}
                </a>}
            </li>)}
          </ul>
          <a href="#/contact" onClick={close} onMouseEnter={() => enter(null)} className="group hidden min-h-11 items-center gap-3 rounded-xl bg-white/8 px-4 whitespace-nowrap transition-colors hover:bg-white/16 xl:ml-3 xl:flex">Book a call</a>

          <button ref={toggle} type="button" aria-expanded={sheet} aria-controls="mobile-menu" onClick={() => setSheet(!sheet)} className="min-h-11 rounded-xl bg-white/10 px-4 xl:hidden">{sheet ? 'Close' : 'Menu'} <span aria-hidden="true">{sheet ? '×' : '≡'}</span></button>
        </div>

        {/* Desktop mega panel: the bar grows down to fit the open menu and keeps its width, so the items stay under the pointer */}
        <div id="mega-panel" onMouseEnter={() => window.clearTimeout(timer.current)} style={{ height }} className="hidden overflow-hidden contain-inline-size transition-[height] duration-400 ease-[cubic-bezier(.2,.8,.2,1)] xl:block" inert={!open}>
          <div ref={panel}>
            {menu && <div key={open} className="grid grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)] gap-8 px-6 pt-8 pb-9">
              <div>
                <p className="mb-4 text-[13px] text-[#f0eee9]/50">{menu.big.label}</p>
                <ul className="grid gap-1.5">
                  {menu.big.links.map(([label, href], i) => <li key={label} style={{ '--i': i } as CSSProperties} className="mega-in">
                    <a href={href || '#'} onClick={go(label, href)} className="inline-block font-[family-name:'Geist:Light'] text-[28px] leading-[1.2] font-light tracking-[-.01em] transition-colors hover:text-[#eb5b27] focus-visible:text-[#eb5b27]">{label}</a>
                  </li>)}
                </ul>
              </div>
              {menu.small.map((col, c) => <div key={col.label}>
                <p className="mb-4 text-[13px] text-[#f0eee9]/50">{col.label}</p>
                <ul className="grid gap-2.5 text-[15px]">
                  {col.links.map(([label, href], i) => <li key={label} style={{ '--i': i + 2 + c } as CSSProperties} className="mega-in">
                    <a href={href || '#'} onClick={go(label, href)} className="transition-colors hover:text-[#eb5b27] focus-visible:text-[#eb5b27]">{label}</a>
                  </li>)}
                </ul>
              </div>)}
            </div>}
          </div>
        </div>

        {/* Mobile and tablet sheet */}
        <div id="mobile-menu" className={`${sheet ? 'flex' : 'hidden'} absolute inset-x-0 top-[calc(100%+8px)] max-h-[calc(100dvh-106px)] flex-col gap-1 overflow-y-auto rounded-xl border border-white/10 bg-carbon p-2 xl:hidden`}>
          {items.map((item) => item.menu
            ? <div key={item.label}>
              <button type="button" aria-expanded={group === item.label} onClick={() => setGroup(group === item.label ? null : item.label)} className={`group w-full justify-between ${linkBase}`}>{item.label}{chevron}</button>
              {group === item.label && <ul className="grid gap-1 pt-1 pb-3 pl-4">
                {item.href && <li><a href={item.href} onClick={toTop(item.href)} className="flex min-h-10 items-center rounded-lg px-3 text-[15px] text-[#f0eee9] hover:bg-white/10">Overview</a></li>}
                {[...item.menu.big.links, ...item.menu.small.flatMap((c) => c.links)].map(([label, href]) => <li key={label}>
                  <a href={href || '#'} onClick={go(label, href)} className="flex min-h-10 items-center rounded-lg px-3 text-[15px] text-[#f0eee9]/80 hover:bg-white/10">{label}</a>
                </li>)}
              </ul>}
            </div>
            : <a key={item.label} href={item.href || '#'} aria-current={item.current ? 'page' : undefined} onClick={go(item.label, item.href ?? '')} className={`${linkBase} ${item.current ? 'bg-white/8' : ''}`}>{item.label}{item.tag && <span className={tagClass}>{item.tag}</span>}</a>)}
          <a href="#/contact" onClick={close} className="group mt-1 flex min-h-11 items-center gap-3 rounded-xl bg-white/8 px-4 hover:bg-white/16">Book a call</a>
        </div>
      </nav>
    </header>
  </>
}
