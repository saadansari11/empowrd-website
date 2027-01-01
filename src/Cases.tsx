import { container, delay } from './ui'
import Closing from './Closing'
import { Band, Lead, PageHero, Photo, Title, light, muted } from './PageKit'
import IndustryCases from './IndustryCases'
import { cases, industries, workMetrics, type CaseStudy } from './content'

// Cases (#/cases) and one page per case study (#/cases/<slug>). Metrics sit top-aligned, like Home.

function Metrics({ items, large = false }: { items: [string, string][]; large?: boolean }) {
  return <dl className={`grid gap-6 border-t border-white/15 pt-5 ${items.length > 2 ? 'grid-cols-[auto_auto_auto] justify-between' : 'grid-cols-2'}`}>
    {items.map(([value, label]) => <div key={label} className="flex flex-col-reverse justify-end gap-2">
      <dt className="text-[13px] text-sand xl:text-sm">{label}</dt>
      <dd className={`${large ? 'text-[clamp(30px,3.6vw,52px)]' : 'text-[clamp(24px,2.5vw,36px)]'} leading-none`}>{value}</dd>
    </div>)}
  </dl>
}

// Headline figures under the hero's line, after Saad's reference (2027-01-01): thin dividers, unit a step quieter.
function HeroMetrics() {
  return <section aria-label="Measured results" className="bg-carbon text-[#f0eee9]">
    <dl className={`${container} grid grid-cols-2 gap-y-10 pb-[clamp(40px,4.4vw,64px)] max-lg:pt-8 lg:grid-cols-4`}>
      {workMetrics.map(({ value, unit, label }, i) => <div key={label} style={{ animationDelay: `${240 + i * 80}ms` }} className="flex flex-col-reverse justify-end gap-3 border-[#f0eee9]/12 pr-4 motion-safe:animate-[rise_820ms_var(--ease-reveal)_both] max-lg:even:border-l max-lg:even:pl-4 lg:pt-7 lg:pb-8 lg:not-first:border-l lg:not-first:pl-5">
        <dt className={`max-w-[230px] text-[15px] leading-[1.4] lg:text-base ${muted}`}>{label}</dt>
        <dd className={`${light} text-[clamp(40px,4.2vw,60px)] leading-none tracking-[-.04em]`}>{value}<span className="text-[#f0eee9]/55">{unit}</span></dd>
      </div>)}
    </dl>
  </section>
}

function Hub() {
  return <main>
    <PageHero icon="cases" top="Proven results across real" accent="consultancies and organizations." />
    <HeroMetrics />

    <Lead text="Every case study follows our strict evidence protocol: distinguishing measured time returned from modeled projections." />

    <Band id="cases-industries">
      <Title title="Case studies by industry" />
      <IndustryCases />
    </Band>

    <Band id="cases-list" className="[&>div]:pt-0">
      <div className="grid gap-[clamp(64px,7vw,104px)]">
        {industries.map((industry) => <section key={industry.slug} id={`cases-${industry.slug}`} aria-labelledby={`cases-${industry.slug}-title`} className="grid gap-8">
        <h2 id={`cases-${industry.slug}-title`} data-reveal className={`${light} text-[clamp(36px,3.47vw,50px)] leading-[1.08] tracking-[-.02em]`}>{industry.name}</h2>
        {industry.cases.map((c, i) => <a key={c.slug} href={`#/cases/${c.slug}`} data-reveal style={delay(i * 60)} className="group grid overflow-hidden rounded-[28px] border border-white/12 bg-[#242424] transition-colors hover:border-white/25 lg:grid-cols-[1.25fr_1fr]">
          <Photo src={c.image} alt={c.alt} className="aspect-[16/10] rounded-none lg:aspect-auto lg:min-h-[440px]" />
          <div className="flex flex-col gap-5 p-[clamp(22px,3.4vw,48px)]">
            <h3 className="text-[clamp(26px,2.8vw,40px)] leading-[1.08] tracking-[-.02em]">{c.title}</h3>
            <p className="-mt-2 text-sm text-[#eb5b27]">{c.client}</p>
            <p className={`text-base leading-relaxed lg:text-lg ${muted}`}>{c.challenge}</p>
            <div className="mt-auto grid gap-6 pt-4"><Metrics items={c.metrics} /><span className="text-[#eb5b27]">Read the case study</span></div>
          </div>
        </a>)}
        </section>)}
      </div>
    </Band>

    <Closing />
  </main>
}

function Detail({ c }: { c: CaseStudy }) {
  const next = cases[(cases.indexOf(c) + 1) % cases.length]
  return <main>
    <section className="relative isolate overflow-clip bg-carbon">
      <div className="mx-auto grid w-full max-w-[1440px] px-[clamp(24px,5.56vw,80px)] pt-[clamp(120px,10vw,150px)] pb-[clamp(56px,6vw,88px)]">
        <a href="#/cases" className="mb-8 w-fit text-sm text-[#f0eee9]/70 hover:text-[#eb5b27]"><span aria-hidden="true">←</span> All case studies</a>
        <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <h1 className={`${light} text-[clamp(40px,4.9vw,72px)] leading-[1.04] tracking-[-.025em] text-white motion-safe:animate-[rise_980ms_var(--ease-reveal)_160ms_both]`}>{c.title}</h1>
            <p className="mt-5 text-sm text-[#eb5b27] motion-safe:animate-[rise_820ms_var(--ease-reveal)_260ms_both]">{c.client}</p>
          </div>
          <div className="motion-safe:animate-[rise_820ms_var(--ease-reveal)_320ms_both]"><Metrics items={c.metrics} large /></div>
        </div>
      </div>
      <div className="mx-auto w-full max-w-[1440px] px-[clamp(24px,5.56vw,80px)]">
        <Photo src={c.image} alt={c.alt} className="aspect-[21/9] rounded-2xl" />
      </div>
    </section>

    <Band id="case-challenge">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <h2 data-reveal className={`${light} text-[clamp(36px,3.47vw,50px)] leading-[1.08] tracking-[-.02em]`}>Starting challenge</h2>
        <p data-reveal style={delay(100)} className={`${light} text-[clamp(24px,2.4vw,34px)] leading-[1.3] tracking-[-.01em]`}>{c.challenge}</p>
      </div>
    </Band>

    <Band id="case-outcome" tone="light">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <h2 data-reveal className={`${light} text-[clamp(36px,3.47vw,50px)] leading-[1.08] tracking-[-.02em]`}>Verified measured outcome</h2>
        <p data-reveal style={delay(100)} className={`${light} text-[clamp(24px,2.4vw,34px)] leading-[1.3] tracking-[-.01em]`}>{c.outcome}</p>
      </div>
    </Band>

    <Band id="case-next" tight>
      <a href={`#/cases/${next.slug}`} className="group grid items-center gap-6 md:grid-cols-[auto_1fr_auto]">
        <Photo src={next.image} alt={next.alt} className="aspect-square w-24" />
        <div><p className={`text-sm ${muted}`}>Next case study</p><p className="text-[clamp(22px,2.2vw,30px)] leading-tight transition-colors group-hover:text-[#eb5b27]">{next.title}</p></div>
        <span aria-hidden="true" className="text-2xl text-[#eb5b27]">→</span>
      </a>
    </Band>

    <Closing />
  </main>
}

export default function CasesPage({ part }: { part?: string }) {
  const c = cases.find((x) => x.slug === part)
  return c ? <Detail key={c.slug} c={c} /> : <Hub />
}
