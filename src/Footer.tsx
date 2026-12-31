import { useEffect, useState } from 'react'
import { asset, container, ghost } from './ui'
import { company } from './content'

// Site footer (Saad's reference of 2026-12-31, the bottom strip of xql.group, for layout only): page links on top, then a
// slim strip between two lines (Home shows only the strip, `slim`). Contact, social and copyright sit left, legal links and company details in the middle, back
// to top right, with city and local time under it. The email, registration and city are not known yet: add them to `company` in content.ts and they show.
const pages = [
  ['Solutions', '#/solutions'],
  ['Who We Help', '#/who-we-help'],
  ['Our Approach', '#/process'],
  ['Our Work', '#/cases'],
  ['Insights', '#/resources'],
  ['About Us', '#/about'],
  ['Careers', '#/careers'],
  ['Contact', '#/contact'],
] as const

const link = 'inline-flex min-h-11 items-center transition-colors hover:text-[#f0eee9] sm:min-h-8'

function LocalTime({ zone }: { zone: string }) {
  const read = () => new Date().toLocaleTimeString('en-GB', { timeZone: zone, hour: '2-digit', minute: '2-digit' })
  const [time, setTime] = useState(read)
  useEffect(() => {
    const timer = setInterval(() => setTime(read()), 10_000)
    return () => clearInterval(timer)
  }, [zone])
  return <time className="text-[#f0eee9]/60 tabular-nums">{time}</time>
}

// Smooth scroll to the top (a straight jump with reduced motion). Keyboard focus moves up to the logo as well.
const toTop = () => {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.querySelector<HTMLElement>('header a[href="#home"], nav a[href="#home"]')?.focus({ preventScroll: true })
  window.scrollTo({ top: 0, behavior: still ? 'instant' : 'smooth' })
}

export default function Footer({ slim = false, show, backgroundPaused, onBackgroundToggle }: { slim?: boolean; show: (title: string, copy: string) => void; backgroundPaused: boolean; onBackgroundToggle: () => void }) {
  const { email, place, registration, line } = company
  const pause = <button type="button" className={`${link} hidden motion-safe:inline-flex`} onClick={onBackgroundToggle}>{backgroundPaused ? 'Resume animations' : 'Pause animations'}</button>
  return <footer className="bg-[#242424] text-[15px] leading-[1.5] text-[#f0eee9]/72">
    <div className={container}>
      {!slim && <div className="grid gap-x-8 gap-y-5 py-8 lg:grid-cols-[34%_1fr] lg:items-center lg:py-10">
        <a href="#home" className="inline-flex min-h-11 w-fit items-center" aria-label="Empowrd home"><img src={asset('13cb2b0098dd5db6.svg')} alt="" className="h-auto w-[128px]" onError={(e) => { e.currentTarget.replaceWith('Empowrd') }} /></a>
        <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-6 sm:grid-cols-4 xl:flex xl:justify-between xl:gap-x-4">
          {pages.map(([label, href]) => <a href={href} key={label} className={link}>{label}</a>)}
        </nav>
      </div>}
      <div className={`grid gap-x-8 gap-y-6 lg:grid-cols-[34%_1fr] ${slim ? 'pt-8 pb-2' : 'border-y border-[#f0eee9]/16 py-7'}`}>
        <div>
          <div className="flex items-center gap-4 sm:min-h-11">
            <a href={email ? `mailto:${email}` : '#/contact'} className={`${link} text-[18px] text-[#f0eee9] hover:text-[#eb5b27]`}>{email ?? 'Contact us'}</a>
            <a href={company.linkedin} target="_blank" rel="noreferrer" aria-label="Empowrd on LinkedIn" className={`${link} min-w-8 justify-center`}>
              <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 fill-current"><path d="M1 5.6h2.9V15H1zM2.45 1a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4M5.9 5.6h2.8v1.3c.5-.9 1.5-1.55 2.9-1.55 2.7 0 3.4 1.7 3.4 4.1V15h-2.9v-5c0-1.2-.2-2.2-1.55-2.2-1.4 0-1.75 1-1.75 2.2v5H5.9z" /></svg>
            </a>
          </div>
          <p className="mt-2 text-[#f0eee9]/60">© {new Date().getFullYear()} Empowrd</p>
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-x-6">
            <a href="#/privacy" className={link}>Privacy policy</a>
            <button type="button" className={link} onClick={() => show('Cookies', 'This preview does not set application cookies.')}>Cookies</button>
            {pause}
            <div className="my-3 basis-full sm:my-0 sm:ml-auto sm:basis-auto"><button type="button" className={ghost} onClick={toTop}>Back to top</button></div>
          </div>
          <div className="mt-2 flex flex-wrap justify-between gap-x-6">
            <p className="text-[#f0eee9]/60">{registration ?? line}</p>
            {place && <p className="flex items-center gap-2 text-[#f0eee9]">{place.name} <LocalTime zone={place.zone} /></p>}
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="h-6" />
    </div>
  </footer>
}
