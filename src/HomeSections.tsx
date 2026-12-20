import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'

const asset = (name: string) => `/assets/${name}`
const mono = 'font-[family-name:var(--mono)] font-normal'

function Artwork({ name, className, style }: { name: string; className: string; style?: CSSProperties }) {
  return <img alt="" draggable={false} src={asset(name)} className={`pointer-events-none max-w-none ${className}`} style={style} onError={(event) => { event.currentTarget.hidden = true }} />
}

const aiStages = [
  ['Your people', '1edda0a1a921a249.svg', 'ecb701536d43e530.svg', 18.33, 112.79, 163.13],
  ['Map workflows', '1b108de7cd3042c4.svg', '621144036fa54b85.svg', 68.05, 59.97, 47.85],
  ['Redesign the work', '5a21b4ac93e23e9b.svg', 'a8d8ece2c2796fb3.svg', 117.76, 112.79, 163.13],
  ['Clear guardrails', 'a7260f6eca01bd27.svg', 'e1e35052fe78a18f.svg', 167.48, 59.97, 47.85],
  ['Hands-on adoption', 'b792b7547ae6f765.svg', 'ab8519a451b71bdb.svg', 217.19, 112.79, 163.13],
  ['New operating model', '2fc0889177c4cc22.svg', '9592eee9fe010d89.svg', 266.9, 59.97, 40.7],
] as const

const workflowStages = [
  ['Your people', '9789085f7dd70204.svg', '69d0104a7ca67f08.svg', 13.05, 40.02],
  ['Map workflows', 'd286598ee87acb98.svg', '79708895b4133aea.svg', 130.5, 40.02],
  ['Redesign', '26f078350792c9bd.svg', '36dd72dd74e46e58.svg', 247.95, 40.02],
  ['Set guardrails', 'be6c1e17cc67cf48.svg', 'b0b31d4539dca6bc.svg', 247.95, 131.37],
  ['Hands-on adoption', 'b4747946a25fef8b.svg', '69d0104a7ca67f08.svg', 130.5, 131.37],
  ['New operating model', '953f638db3354e14.svg', '0baff43744781ea7.svg', 13.05, 131.37],
] as const

const growthStages = [
  ['Talent', '05331bfe58a1cb56.svg', 132.38, 40.42],
  ['Demand', 'd551a185cec7559c.svg', 191.31, 40.42],
  ['Conversion', '6efbc9345213863a.svg', 217.23, 92.57],
  ['Delivery', 'e0391b09153440cb.svg', 191.62, 144.41],
  ['Value', '87fa958a839a4940.svg', 132.38, 144.41],
  ['Economics', '729701ca4c309313.svg', 98.13, 92.57],
] as const

const diagramBase = {
  ai: '63e1f9fdad88bf69.svg',
  workflow: 'fbabe975614871bc.svg',
  growth: 'fc010015ddf2a578.svg',
}
const diagramPosition = (x: number, y: number, w: number, base = 348) => ({
  left: `${100 * x / base}%`, top: `${160 * y / base}%`, width: `${100 * w / base}%`,
})

export function ServiceDiagram({ type }: { type: keyof typeof diagramBase }) {
  return <div className="relative mx-auto aspect-[8/5] w-full max-w-[348px] [container-type:inline-size] font-[family-name:var(--medium)] font-medium text-[#242424]">
    <Artwork name={diagramBase[type]} className="absolute inset-0 h-auto w-full" />
    {type === 'ai' && aiStages.map(([label, tile, icon, x, y, labelY], i) => <div key={label}>
      <Artwork name={tile} className="absolute h-auto" style={diagramPosition(x, y, 62.764)} />
      <Artwork name={icon} className="absolute h-auto" style={diagramPosition(x + 20.82, y + 8.39, 21.129)} />
      <span className="absolute -translate-x-1/2 text-center text-[1.786cqw] leading-[1.15]" style={diagramPosition(x + 31.38, labelY, i === 5 ? 52.821 : 71.464)}>{label}</span>
    </div>)}
    {type === 'workflow' && workflowStages.map(([label, icon, chip, x, y]) => <div key={label} className="absolute aspect-[87/65.25]" style={diagramPosition(x, y, 87)}>
      <div className="absolute top-0 left-[26%] aspect-square w-[48%] rounded-[1.75cqw] bg-[#242424]" />
      <Artwork name={icon} className="absolute top-[9.33%] left-[33%] h-auto w-[34%]" />
      <div className="absolute top-[-10.67%] left-[61%] aspect-square w-[23%] rounded-[1.25cqw] border-[.375cqw] border-[#eb5b27] bg-[#f0eee9]" />
      <Artwork name={chip} className="absolute top-[-6.67%] left-[64%] h-auto w-[17%]" />
      <span className="absolute inset-x-0 top-[76%] text-center text-[2.125cqw] leading-[1.2]">{label}</span>
    </div>)}
    {type === 'growth' && <>
      {growthStages.map(([label, icon, x, y]) => <div key={label} className="absolute flex flex-col items-center gap-[.714cqw] whitespace-nowrap" style={{ left: `${x / 3.456}%`, top: `${y / 2.16}%` }}>
        <Artwork name={icon} className="h-auto w-[6.07cqw]" />
        <span className="text-[1.696cqw] leading-normal">{label}</span>
      </div>)}
      <Artwork name="89fbceb95f9784c3.svg" className="absolute h-auto" style={diagramPosition(157.06, 92.26, 31.474, 345.6)} />
    </>}
  </div>
}

const tools = [['Chat assistant', 'New tools arrive.'], ['Workflow app', 'Processes don’t change.'], ['Dashboard', 'People stay stretched.'], ['Automation', 'Impact stalls.']] as const
const windowLights = ['b1bd223c7f907243.svg', 'f9df2520d75381f3.svg']
const stackRevealPositions = [.14, .30, .46, .64, .82] as const

export function ToolStack({ paused }: { paused: boolean }) {
  const stack = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState(0)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(preference.matches)
    update()
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const panel = stack.current?.closest<HTMLElement>('[data-tool-panel]')
    const section = panel?.closest<HTMLElement>('#challenge')
    if (!panel || !section || reduced) return
    let frame = 0
    const update = () => {
      frame = 0
      const panelHeight = panel.offsetHeight
      const pinTop = Math.min(0, window.innerHeight - panelHeight)
      panel.style.setProperty('--tool-pin-top', `${pinTop}px`)
      if (paused) return
      const distance = Math.max(1, section.offsetHeight - panelHeight)
      const progress = (pinTop - section.getBoundingClientRect().top) / distance
      setStep(stackRevealPositions.filter((threshold) => progress >= threshold).length)
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    const resize = new ResizeObserver(schedule)
    resize.observe(panel)
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      resize.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [paused, reduced])

  const merged = step === 4
  const done = reduced || step === stackRevealPositions.length
  return <div ref={stack} className="relative">
    <p className="sr-only">Tools alone don’t change the work. It’s making it count.</p>
    <div aria-hidden="true" className="relative min-h-[365px] w-full lg:min-h-[535px]">
      {tools.map(([name, text], i) => <span key={name} aria-hidden="true" style={{ '--stack-shift': `${merged ? 0 : i * 39}px` } as CSSProperties} className={`absolute inset-x-0 top-4 block h-[190px] translate-y-(--stack-shift) overflow-hidden rounded-[22px] border border-white/25 bg-[linear-gradient(150deg,#55514b,#302d29_78%)] shadow-[0_24px_48px_#1513118c,inset_0_1px_#fff2] motion-safe:transition-[translate,opacity,scale] motion-safe:duration-600 motion-safe:ease-out lg:top-10 lg:h-[320px] ${i > step || done || (merged && i !== 3) ? 'scale-95 opacity-0' : ''}`}>
        <span className="relative grid grid-cols-[1fr_auto_1fr] items-center gap-2 border-b border-white/12 px-4 py-3 text-sm text-sand">
          <span className="flex items-center gap-1.5"><span className="size-3 rounded-full bg-[radial-gradient(circle_at_30%_25%,#ffc5a7,#eb5b27_75%)]" />{windowLights.map((light) => <Artwork key={light} name={light} className="size-3" />)}</span>
          <span>{merged ? 'Workflow' : name}</span><span className={`${mono} justify-self-end text-xs`}>{merged ? 'MERGED' : 'NEW TOOL'}</span>
        </span>
        <span className="relative block px-5 pt-6 text-[clamp(24px,3vw,36px)] leading-tight lg:px-8 lg:pt-10">{merged ? 'Tools alone don’t change the\u00a0work.' : text}</span>
      </span>)}
      {done && <span className="absolute inset-x-0 top-[35%] text-center text-[clamp(32px,3.6vw,52px)] tracking-[-.03em] motion-safe:animate-[rise_600ms_ease-out_both]">It’s making it <span className="text-ember">count.</span></span>}
    </div>
  </div>
}

const tiles = [
  { title: 'Processes', image: 'd21b168b23ff5886.png', layout: 'aspect-[463/247] bg-[#eb5b27]', imageLayout: 'left-0 top-[-1.85%] h-[107.5%] w-full' },
  { title: 'Challenges', image: '7d90a2b7a2924060.png', layout: 'aspect-[463/247] bg-carbon', imageLayout: 'left-[.9%] top-[-3.25%] h-[106%] w-[98%]' },
  { title: 'Build around how your people work', image: '7ceed1d6aaf4f79b.png', layout: 'min-h-56 bg-[#a74620] sm:col-span-2 lg:min-h-0 lg:aspect-[938/305]', imageLayout: 'inset-0 size-full object-right', wide: true },
  { title: 'People', image: '2b0d39d28e92b549.png', layout: 'aspect-[331/563] bg-[#242424] lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:aspect-auto', imageLayout: 'left-[-.9%] top-0 h-[102.3%] w-[102.1%]' },
] as const

export function BeliefMosaic() {
  return <div className="relative mt-8 grid gap-3 sm:grid-cols-2 lg:mt-[2.85cqw] lg:grid-cols-[463fr_463fr_331fr]">
    {tiles.map((tile) => <article data-reveal key={tile.title} className={`relative isolate flex min-w-0 items-end overflow-hidden rounded-xl px-[clamp(14px,1.31cqw,19px)] pb-[clamp(12px,1.18cqw,17px)] ${tile.layout}`}>
      <Artwork name={tile.image} className={`absolute -z-10 object-cover ${tile.imageLayout}`} />
      <h3 className={`font-[family-name:'Geist:Light'] text-[clamp(25px,2.78cqw,40px)] leading-[1.348] font-light tracking-[-.9984px] text-[#f0eee9] ${'wide' in tile ? 'max-w-[min(100%,305px)] text-pretty lg:max-w-[33%] lg:pb-[1.2cqw]' : ''}`}>{tile.title}</h3>
    </article>)}
  </div>
}

const cases = [
  { image: '0930871f79bf1f84.png', client: 'Northfield Mutual', sector: 'Insurance', year: '2026', title: 'Claims triage cut from four days to four hours', story: 'Adjusters sorted every claim by hand before work could start. We rebuilt triage around an AI model with clear sign-off rules, then trained 140 staff to run it.', metrics: [['4h', 'Average triage time'], ['−62%', 'Manual handling'], ['$3.4M', 'Annual savings']] },
  { image: '119a4f29fd6f706e.png', client: 'Halden Group', sector: 'Manufacturing', year: '2026', title: 'Month-end close in three days, not nine', story: 'Finance pulled data from six plants into spreadsheets every month. We automated reconciliation and kept controllers in charge of every exception.', metrics: [['3 days', 'Month-end close'], ['85%', 'Reconciliations automated'], ['0', 'Audit findings']] },
  { image: '278472049914e7a6.png', client: 'Carrow & Pike', sector: 'Professional services', year: '2025', title: 'Proposals out in a day, win rate up by a third', story: 'Partners spent evenings rebuilding proposals from old files. We built an assistant on the firm’s own past work and pricing, with a partner sign-off on every draft.', metrics: [['1 day', 'Proposal turnaround'], ['+34%', 'Win rate'], ['1,900', 'Partner hours back a year']] },
]

function CaseStudy({ item, onRead }: { item: (typeof cases)[number]; onRead: (title: string, copy: string) => void }) {
  return <article data-reveal className="group grid overflow-hidden rounded-[28px] border border-white/12 bg-white/[.04] lg:min-h-[560px] lg:grid-cols-[1.37fr_1fr] xl:min-h-[640px]">
    <div className="relative isolate aspect-[4/3] overflow-hidden bg-carbon lg:aspect-auto">
      <Artwork name={item.image} className="absolute inset-0 -z-10 size-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.04]" />
      <p className={`${mono} relative m-6 w-fit rounded-[10px] bg-carbon/90 px-4 py-2.5 text-sm`}>{item.client}</p>
    </div>
    <div className="flex min-w-0 flex-col gap-6 p-[clamp(24px,3.4vw,48px)]">
      <p className={`${mono} text-sm text-ember uppercase`}>{item.sector} <span aria-hidden="true">/</span> {item.year}</p>
      <h3 className="text-[clamp(30px,3.1vw,46px)] leading-[1.07] tracking-[-.03em]">{item.title}</h3>
      <p className="text-lg leading-relaxed text-sand">{item.story}</p>
      <dl className="mt-auto grid grid-cols-2 gap-4 border-t border-white/15 pt-6 sm:grid-cols-3">
        {item.metrics.map(([value, label]) => <div className="flex flex-col-reverse gap-2" key={label}><dt className="text-sm text-sand">{label}</dt><dd className="text-[clamp(24px,2.5vw,36px)] leading-none">{value}</dd></div>)}
      </dl>
      <button className="tertiary-fill inline-flex min-h-11 items-center gap-2 self-start text-base text-ember" type="button" onClick={() => onRead(item.title, `${item.story} ${item.metrics.map(([value, label]) => `${label}: ${value}.`).join(' ')}`)}><span data-cta-label>Read the case study</span></button>
    </div>
  </article>
}

export function CaseStudies({ onRead }: { onRead: (title: string, copy: string) => void }) {
  return <>
    <header data-reveal className="mb-12 grid items-end gap-8 lg:mb-[72px] lg:grid-cols-[1fr_minmax(230px,28%)]">
      <h2 className="text-[clamp(47px,6.67vw,96px)] leading-none tracking-[-.03em]">Outcomes, measured<br className="hidden xl:block" /> in your numbers.</h2>
      <div className="grid justify-items-start gap-5"><p className="text-lg leading-relaxed text-sand">Three recent engagements. Each one tied to a number the client already reported to their board.</p><a href="#case-studies" className="group ghost-stroke inline-flex min-h-11 items-center gap-3 rounded-xl bg-white/8 [--stroke-width:1px] px-[18px] text-sm text-white hover:bg-white/15">All case studies <Artwork name="309911382fa3807c.svg" className="w-[18px] motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-[var(--ease-reveal)] group-hover:rotate-45 group-focus-visible:rotate-45" /></a></div>
    </header>
    <div id="case-studies" className="grid gap-6">{cases.map((item) => <CaseStudy key={item.client} item={item} onRead={onRead} />)}</div>
  </>
}

const reviews = [
  ['PR', 'Priya Raman', 'COO, Halden Logistics', 'We cut 40 approval steps to 9. Nobody lost their job. Everyone got their Fridays back.', 'bg-[radial-gradient(at_bottom_left,#a64624,#242424_60%)] text-chalk lg:-rotate-7 lg:col-span-6'],
  ['SL', 'Sofia Lindqvist', 'COO, Tarn Manufacturing', 'They talked to our floor managers before our board. It showed.', 'bg-transparent text-carbon lg:col-span-5 lg:col-start-8'],
  ['MF', 'Marcus Feld', 'CFO, Norland Foods Group', 'Month-end close went from eleven days to six. The agents do the matching. My team does the judgement.', 'bg-linear-to-br from-[#eb5b27] to-carbon text-white lg:rotate-6 lg:col-span-5 lg:col-start-5 lg:-mt-16'],
  ['AK', 'Aisha Karim', 'CHRO, Meridian Health Partners', 'They spent the first two weeks with our recruiters, not our data. That is why adoption stuck.', 'bg-[#f5f3f0] text-carbon lg:-rotate-4 lg:col-span-3'],
  ['TI', 'Tomás Ibarra', 'Head of IT, Castell Insurance', 'Clear scope, clear guardrails, no black boxes. Security signed off in one meeting.', 'bg-linear-to-br from-[#242424] to-[#4a423e] text-white lg:rotate-3 lg:col-span-4 lg:-mt-16'],
  ['DO', 'Daniel Osei', 'MD Commercial Banking, Brightwater Bank', 'One workflow, live in nine weeks, measured in hours saved. Then we funded the next three.', 'bg-linear-to-br from-[#242424] to-[#3b3937] text-chalk lg:-rotate-3 lg:col-span-5'],
  ['EV', 'Elena Varga', 'Head of Professional Services, Kestrel Advisory', 'Proposal turnaround dropped from five days to two. Our partners noticed before the numbers did.', 'bg-linear-to-br from-[#f5f3f0] to-[#ffc4a8] text-carbon lg:rotate-5 lg:col-span-4'],
] as const

export function Testimonials() {
  return <section aria-labelledby="reviews-heading" className="overflow-clip bg-[#f0eee9] text-carbon">
    <div className="mx-auto w-full max-w-[1440px] px-[clamp(24px,5.56vw,80px)] py-[clamp(76px,8.9vw,128px)]">
      <div className="grid items-start gap-8 lg:grid-cols-[1fr_auto]">
        <div data-reveal className="grid gap-5">
          <h2 id="reviews-heading" className="text-[clamp(54px,6.67vw,96px)] leading-none tracking-[-.03em]">In their words.</h2>
          <p className="max-w-[520px] text-xl leading-[1.4] text-[#4d4843]">Operations, finance, people and technology leaders on what changed once the first workflow went live.</p>
        </div>
        <div data-reveal className="grid justify-items-start lg:justify-items-end">
          <p className="font-[family-name:'Geist:Thin'] text-[clamp(112px,16.67vw,240px)] leading-none font-thin tracking-[-.04em]">4.9</p>
          <p className="text-lg">Average across 18 client reviews</p>
          <a href="#contact" className="tertiary-fill inline-flex min-h-11 items-center text-base text-[#eb5b27]"><span data-cta-label>Discuss your priority workflow</span></a>
        </div>
      </div>
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-28 lg:grid-cols-12 lg:items-start lg:gap-x-4 lg:gap-y-14 xl:gap-y-20">
        {reviews.map(([initials, name, role, quote, style]) => <figure key={name} data-reveal className={`relative grid gap-8 rounded-2xl p-[clamp(24px,3vw,44px)] ${style} ${initials === 'SL' ? '' : 'shadow-[0_20px_48px_#21191125]'}`}>
          <blockquote className="text-[clamp(20px,2.3vw,33px)] leading-[1.16] tracking-[-.025em]"><span aria-hidden="true" className="mr-1">“</span>{quote}</blockquote>
          <figcaption className="flex items-center gap-3 text-sm leading-snug">
            <span aria-hidden="true" className={`${mono} grid size-10 shrink-0 place-items-center rounded-lg border border-current`}>{initials}</span>
            <span><strong className="block font-medium">{name}</strong>{role}</span>
          </figcaption>
        </figure>)}
      </div>
    </div>
  </section>
}
