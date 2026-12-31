import { useState } from 'react'
import { glassCard, mono } from './ui'
import Closing from './Closing'
import { Band, IconCards, PageHero, Title } from './PageKit'
import { icon } from './content'

// Contact (#/contact): enquiry form in the hero, a booking widget, and what happens next.
// Nothing is sent from this preview.

const firmTypes = ['Founder-Led Consultancy', 'Enterprise Employer']
const constraints = ['Capacity limit', 'Founder dependency', 'Scattered client info', 'Unpredictable leads', 'AI tools not delivering']
// Saad (2026-12-23): heavier liquid glass so the background lines don't read through the form.
const liquidGlass = 'relative isolate overflow-hidden rounded-[28px] border border-white/20 bg-[#242424]/80 bg-[radial-gradient(120%_80%_at_0%_0%,#f0eee926,transparent_55%),radial-gradient(90%_70%_at_100%_100%,#eb5b2714,transparent_60%)] shadow-[0_30px_80px_#0008,inset_0_1px_0_#f0eee966,inset_1px_0_0_#f0eee926,inset_0_-1px_0_#f0eee91a,inset_0_0_40px_#f0eee90d] backdrop-blur-[60px] backdrop-saturate-[1.6] before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:bg-[linear-gradient(160deg,#f0eee91f_0%,transparent_28%,transparent_72%,#f0eee90f_100%)]'
const field = 'min-h-12 w-full rounded-xl border border-white/14 bg-white/[.04] px-4 text-base text-white outline-none transition-colors placeholder:text-[#f0eee9]/45 focus:border-[#eb5b27]'

function Choice({ label, options, value, onPick }: { label: string; options: string[]; value: string; onPick: (v: string) => void }) {
  return <fieldset className="grid gap-2">
    <legend className="mb-2 text-sm text-[#f0eee9]/70">{label}</legend>
    <div className="flex flex-wrap gap-2">{options.map((t) => <button key={t} type="button" aria-pressed={value === t} onClick={() => onPick(t)} className={`min-h-10 rounded-full border px-4 text-sm transition-colors ${value === t ? 'border-[#eb5b27] bg-[#eb5b27]/15 text-[#eb5b27]' : 'border-white/20 hover:border-white/40'}`}>{t}</button>)}</div>
  </fieldset>
}

function Enquiry() {
  const [firm, setFirm] = useState(firmTypes[0])
  const [constraint, setConstraint] = useState(constraints[0])
  const [sent, setSent] = useState(false)
  if (sent) return <div id="contact-form" role="status" className={`${liquidGlass} grid gap-4 p-[clamp(24px,3vw,40px)] text-[#f0eee9]`}>
    <h2 className="text-[28px] leading-tight">Thank you.</h2>
    <p className="text-lg text-[#f0eee9]/75">This preview does not send anything yet.</p>
    <button type="button" onClick={() => setSent(false)} className="w-fit text-[#eb5b27] underline decoration-dotted underline-offset-4">Back to the form</button>
  </div>
  return <form id="contact-form" onSubmit={(e) => { e.preventDefault(); setSent(true) }} className={`${liquidGlass} grid gap-4 p-[clamp(20px,2.6vw,36px)] text-[#f0eee9]`}>
    <h2 className="text-[clamp(24px,2vw,28px)] leading-tight">Diagnostic Intake Form</h2>
    <div className="grid gap-3 sm:grid-cols-2">
      <label className="grid content-start gap-1.5 text-sm text-[#f0eee9]/70">Full Name<input required autoComplete="name" className={field} /></label>
      <label className="grid content-start gap-1.5 text-sm text-[#f0eee9]/70">Work Email<input required type="email" autoComplete="email" className={field} /></label>
    </div>
    <label className="grid content-start gap-1.5 text-sm text-[#f0eee9]/70">Company Name & Website<input autoComplete="organization" className={field} /></label>
    <Choice label="Firm Type" options={firmTypes} value={firm} onPick={setFirm} />
    <label className="grid content-start gap-1.5 text-sm text-[#f0eee9]/70">Current Team Size / Monthly Revenue<input className={field} /></label>
    <Choice label="What is your single biggest operational constraint right now?" options={constraints} value={constraint} onPick={setConstraint} />
    <label className="flex items-center gap-3 text-sm text-[#f0eee9]/70"><input required type="checkbox" className="size-4 accent-[#eb5b27]" /><span>I agree to the <a href="#/privacy" className="underline decoration-dotted underline-offset-4">privacy policy</a>.</span></label>
    <button type="submit" className="cta-flow mt-2 min-h-12 w-fit rounded-xl bg-[#eb5b27] px-6 text-base whitespace-nowrap max-sm:px-4 max-sm:text-[15px] text-white shadow-[inset_0_1px_0_#ffffff40,0_4px_18px_#eb5b2759]">Confirm Diagnostic Booking</button>
  </form>
}

function Booking() {
  const days = Array.from({ length: 31 }, (_, i) => i + 1)
  const open = new Set([5, 6, 7, 12, 13, 14, 19, 20, 21, 26, 27, 28])
  const [day, setDay] = useState(13)
  const [time, setTime] = useState('11:00')
  const [booked, setBooked] = useState(false)
  return <div className="rounded-2xl bg-[#242424] p-[clamp(18px,2.2vw,28px)] text-[#f0eee9] shadow-[0_24px_60px_#24242440]">
    <p className={`${mono} mb-5 text-[11px] tracking-[.06em] text-[#eb5b27] uppercase`}>Diagnostic Blueprint · $2,500 / £2,000</p>
    <div className="grid gap-6 md:grid-cols-[1fr_190px]">
      <div>
        <p className="mb-4 text-lg">January 2027</p>
        <div className={`${mono} grid grid-cols-7 gap-1.5 text-center text-sm`}>
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <span key={i} className="pb-1 text-[11px] text-[#f0eee9]/45">{d}</span>)}
          {[0, 0, 0, 0].map((_, i) => <span key={`b${i}`} />)}
          {days.map((d) => open.has(d)
            ? <button key={d} type="button" aria-pressed={day === d} aria-label={`January ${d}`} onClick={() => { setDay(d); setBooked(false) }} className={`grid aspect-square place-items-center rounded-lg transition-colors ${day === d ? 'bg-[#eb5b27] text-white' : 'bg-white/8 hover:bg-white/16'}`}>{d}</button>
            : <span key={d} className="grid aspect-square place-items-center text-[#f0eee9]/30">{d}</span>)}
        </div>
      </div>
      <div className="grid content-start gap-2">
        {['09:30', '11:00', '13:30', '15:00', '16:30'].map((t) => <button key={t} type="button" aria-pressed={time === t} onClick={() => { setTime(t); setBooked(false) }} className={`${mono} flex min-h-11 items-center justify-between rounded-xl border px-4 text-sm transition-colors ${time === t ? 'border-[#eb5b27] text-[#eb5b27]' : 'border-white/15 hover:border-white/35'}`}>{t}{time === t && <span>Selected</span>}</button>)}
        <button type="button" onClick={() => setBooked(true)} className="cta-flow mt-2 min-h-11 rounded-xl bg-[#eb5b27] px-4 text-sm text-white">Confirm {day} Jan, {time}</button>
        <p role="status" className="min-h-5 text-xs text-[#f0eee9]/55">{booked ? 'Held in this preview only. No invite is sent.' : 'Times shown in your time zone'}</p>
      </div>
    </div>
  </div>
}

// The closing's button goes up to the form, also on a second press, and puts the cursor in it for mouse and keyboard users.
const toForm = () => {
  const form = document.getElementById('contact-form')
  form?.scrollIntoView()
  if (window.matchMedia('(pointer: fine)').matches) form?.querySelector('input')?.focus({ preventScroll: true })
}

export default function ContactPage() {
  return <main>
    <PageHero icon="contact" top="Take the first step toward" accent="reclaiming your time." aside={<Enquiry />} />

    <Band id="contact-book" tone="light">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <div data-reveal className="grid gap-6">
          <h2 className="grid"><span className="font-[family-name:'Geist:Light'] text-[clamp(25px,2.8vw,40px)] leading-[1.05] font-light">Book your</span><span className="font-[family-name:var(--serif)] text-[clamp(44px,5vw,72px)] leading-[1] tracking-[-.02em] text-[#eb5b27] italic">Diagnostic Blueprint.</span></h2>
          <p className="max-w-[420px] text-lg leading-[1.5] text-[#242424]/75">Book a paid Diagnostic Blueprint ($2,500 / £2,000). One-off diagnostic, credited in full toward month one.</p>
        </div>
        <div data-reveal><Booking /></div>
      </div>
    </Band>

    <Band id="contact-next">
      <Title title="What you get." />
      <IconCards items={[[icon('target'), 'Review', 'We will review your current operations.'], [icon('chat'), 'Map', 'We will map your delivery bottlenecks.'], [icon('check'), 'Roadmap', 'We will deliver an actionable 90-day roadmap.']]} />
    </Band>

    <Closing talk="#/contact/form" onTalk={toForm} />
  </main>
}
