import type { ReactNode } from 'react'
import LogomarkLines from './LogomarkLines'

// A slow, endless row of client logos just below the hero (Saad, 2026-12-30).
// SAMPLES: every company here is made up. To use a real logo, replace an entry's `logo` with
// <img src={asset('clients/name.svg')} alt="" className="h-8 w-auto" /> in one flat colour, and set its name.
// It stops on hover, with the footer's Pause animations button, and shows a still, wrapped row with reduced motion.

const mark = (children: ReactNode) => <svg aria-hidden="true" viewBox="0 0 32 32" className="h-[1.3em] w-auto shrink-0 fill-current">{children}</svg>
const sans = 'font-[family-name:var(--medium)] font-medium tracking-[-.03em]'
const serif = "font-[family-name:'Gelasio:Regular'] tracking-[-.01em]"
const mono = 'font-[family-name:var(--mono)] text-[.8em] tracking-[-.02em]'
const caps = 'font-[family-name:var(--regular)] text-[.72em] tracking-[.2em] uppercase'

const clients: { name: string; logo: ReactNode }[] = [
  { name: 'Northfield Mutual', logo: <>{mark(<path d="M16 2 30 28 16 21 2 28Z" />)}<span className={sans}>Northfield Mutual</span></> },
  { name: 'Carrow & Pike', logo: <span className={`${serif} text-[1.14em]`}>Carrow &amp; Pike</span> },
  { name: 'Velmoor', logo: <>{mark(<path d="M2 4h8l6 14 6-14h8L19 29h-6Z" />)}<span className={caps}>Velmoor</span></> },
  { name: 'Halden Group', logo: <>{mark(<path d="M3 3h8v10h10V3h8v26h-8V19H11v10H3Z" />)}<span className={sans}>Halden Group</span></> },
  { name: 'Quillbeck', logo: <>{mark(<path fillRule="evenodd" d="M16 2a14 14 0 1 0 0 28 14 14 0 0 0 0-28Zm0 7a7 7 0 1 1 0 14 7 7 0 0 1 0-14Z" />)}<span className={mono}>quillbeck</span></> },
  { name: 'Pellorin', logo: <>{mark(<><path d="M2 16A14 14 0 0 1 16 2v14Z" /><path d="M30 16a14 14 0 0 1-14 14V16Z" /></>)}<span className={`${serif} text-[1.08em]`}>Pellorin</span></> },
  { name: 'Ostrane', logo: <>{mark(<><rect x="2" y="17" width="7" height="13" /><rect x="12.5" y="9" width="7" height="21" /><rect x="23" y="2" width="7" height="28" /></>)}<span className={sans}>ostrane</span></> },
  { name: 'Thornewick', logo: <>{mark(<path d="M16 1 20 12 31 16 20 20 16 31 12 20 1 16 12 12Z" />)}<span className={caps}>Thornewick</span></> },
]

const Row = ({ copy = false }: { copy?: boolean }) => <ul aria-hidden={copy || undefined} className={`logos-row ${copy ? 'motion-reduce:hidden' : ''}`}>
  {clients.map(({ name, logo }) => <li key={name}>
    {!copy && <span className="sr-only">{name}</span>}
    <span aria-hidden="true" className="flex items-center gap-[.5em] whitespace-nowrap">{logo}</span>
  </li>)}
</ul>

// The 1px overlap keeps a hairline of the dark page from showing between sections at fractional heights.
export default function ClientLogos() {
  return <section aria-label="Sample client logos" className="relative isolate -my-px overflow-hidden bg-[#f0eee9] text-[#242424] [clip-path:inset(0)]">
    <LogomarkLines />
    <div className="logos relative"><div className="logos-track"><Row /><Row copy /></div></div>
  </section>
}
