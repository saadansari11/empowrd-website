import { useEffect, useRef, useState, type ComponentType } from 'react'
import { italic } from './ui'
import { Band, BlueprintClosing, Lead, PageHero, Primary, light, muted } from './PageKit'
import { Blueprint, Implement, Radar } from './Approach'
import { ValueIcon, values } from './ValuesCarousel'

// Our Approach (#/process, #/process/<diagnose|blueprint|implement|human>). Copy from the client's V2 document.

const steps: { id: string; name: string; title: string; body: string; price?: string; Widget: ComponentType }[] = [
  { id: 'diagnose', name: 'Diagnose', title: 'Look under the hood before changing how you operate.', body: 'We analyze your operations, interview key delivery staff, map workflow friction, and deliver a 90-day execution roadmap with verified baseline numbers.', price: '$2,500 / £2,000', Widget: Radar },
  { id: 'blueprint', name: 'Blueprint & Build', title: 'Turn diagnostic insights into custom tools and standardized workflows.', body: "We translate the founder's delivery method into custom prompts, automated templates, and clear operational guidelines.", Widget: Blueprint },
  { id: 'implement', name: 'Implement & Evolve', title: 'Embed systems into daily work and track auditable time returned.', body: 'We train your team on their actual deliverables, monitor weekly adoption, and refine systems to ensure ongoing ROI.', Widget: Implement },
]

function Step({ step, flip }: { step: (typeof steps)[number]; flip: boolean }) {
  const panel = useRef<HTMLDivElement>(null)
  const [run, setRun] = useState(false)
  useEffect(() => {
    const el = panel.current
    if (!el) return
    const watch = new IntersectionObserver(([entry]) => setRun(entry.isIntersecting), { threshold: .3 })
    watch.observe(el)
    return () => watch.disconnect()
  }, [])
  const { Widget } = step
  return <article id={`process-${step.id}`} className="grid scroll-mt-20 items-center gap-x-[clamp(40px,6vw,96px)] gap-y-8 border-t border-dashed border-[#f0eee9]/16 py-[clamp(48px,6vw,88px)] first:border-t-0 first:pt-0 last:pb-0 lg:grid-cols-2">
    <div data-reveal className="grid justify-items-start gap-5">
      <h2 className={`${light} text-[clamp(40px,4.45vw,64px)] leading-[1.05] tracking-[-.025em]`}>{step.name}</h2>
      <p className={`${light} max-w-[540px] text-[clamp(22px,1.95vw,28px)] leading-[1.25] tracking-[-.01em]`}>{step.title}</p>
      <p className={`max-w-[540px] text-lg leading-[1.55] ${muted}`}>{step.body}</p>
      {step.price && <div className="grid justify-items-start gap-4 pt-2"><Primary href="#/contact">Book a Diagnostic Blueprint</Primary><p className="text-base text-[#f0eee9]/60">{step.price} one-off diagnostic. Credited in full toward month one.</p></div>}
    </div>
    <div ref={panel} data-run={run} aria-hidden="true" className={`approach relative aspect-[400/320] w-full ${flip ? 'lg:-order-1' : ''}`}><Widget /></div>
  </article>
}

function Principle({ v }: { v: (typeof values)[number] }) {
  const [on, setOn] = useState(false)
  return <li onPointerEnter={() => setOn(true)} onPointerLeave={() => setOn(false)} className="grid content-start justify-items-start gap-4 border-t border-[#242424]/18 pt-6">
    <ValueIcon kind={v.icon} active={on} />
    <h3 className="mt-4 text-xl leading-tight">{v.title}</h3>
    <p className="text-base leading-[1.5] text-[#242424]/70">{v.body}</p>
  </li>
}

export default function ProcessPage() {
  return <main>
    <PageHero icon="process" top="Methodical," accent={"human\u2060-\u2060first transformation."} />

    <Lead text="We don't sell generic software or drop off long strategy slide decks. We diagnose operational constraints, build custom workflow systems, and train teams until measurable results are achieved." />

    <Band id="process-steps" className="bg-carbon">
      {steps.map((step, i) => <Step key={step.id} step={step} flip={i === 1} />)}
    </Band>

    <Band id="process-human" tone="light">
      <div className="mb-[clamp(44px,5vw,72px)] flex flex-wrap items-end justify-between gap-8">
        <div data-reveal className="grid max-w-[860px] gap-5">
          <h2 className={`${light} text-[clamp(40px,4.45vw,64px)] leading-[1.05] tracking-[-.025em]`}>Human <span className={`${italic} text-[#eb5b27]`}>by Design</span></h2>
          <p className={`${light} text-[clamp(22px,1.95vw,28px)] leading-[1.25] tracking-[-.01em]`}>Technology should work around people, not the other way around.</p>
        </div>
      </div>
      <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">{values.map((v) => <Principle key={v.title} v={v} />)}</ul>
    </Band>

    <BlueprintClosing secondary={['Explore Our Case Studies', '#/cases']} />
  </main>
}
