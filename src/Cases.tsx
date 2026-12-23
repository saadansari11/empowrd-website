import { delay, glassCard, italic, mono } from './ui'
import { Band, Closing, PageHero, Photo, Primary, Tertiary, Title, cardTitle, light, muted } from './PageKit'
import { cases, type CaseStudy } from './content'

// Cases (#/cases) and one page per case study (#/cases/<slug>). Metrics sit top-aligned, like Home.

function Metrics({ items, large = false }: { items: [string, string][]; large?: boolean }) {
  return <dl className="grid grid-cols-3 gap-4 border-t border-white/15 pt-5">
    {items.map(([value, label]) => <div key={label} className="flex flex-col-reverse justify-end gap-2">
      <dt className="text-[13px] text-sand xl:text-sm">{label}</dt>
      <dd className={`${large ? 'text-[clamp(32px,4vw,56px)]' : 'text-[clamp(24px,2.5vw,36px)]'} leading-none`}>{value}</dd>
    </div>)}
  </dl>
}

function Hub() {
  return <main>
    <PageHero icon="cases" top="Progress you can" accent="measure." sub="Three recent engagements. Each one tied to a number the client already reported to their board." label="Practical progress"
      actions={<><Primary href="#/contact">Discuss your priority workflow</Primary><Tertiary href="#/process">How we work</Tertiary></>} />

    <Band id="cases-list">
      <div className="grid gap-8">
        {cases.map((c, i) => <a key={c.slug} href={`#/cases/${c.slug}`} data-reveal style={delay(i * 60)} className="group grid overflow-hidden rounded-[28px] border border-white/12 bg-[#242424] transition-colors hover:border-white/25 lg:grid-cols-[1.25fr_1fr]">
          <Photo src={c.image} alt={c.alt} className="aspect-[16/10] rounded-none lg:aspect-auto lg:min-h-[440px]" />
          <div className="flex flex-col gap-5 p-[clamp(22px,3.4vw,48px)]">
            <h2 className="text-[clamp(26px,2.8vw,40px)] leading-[1.08] tracking-[-.02em]">{c.title}</h2>
            <p className="-mt-2 text-sm text-[#eb5b27]">{c.client} · {c.sector}</p>
            <p className={`text-base leading-relaxed lg:text-lg ${muted}`}>{c.story}</p>
            <div className="mt-auto grid gap-6 pt-4"><Metrics items={c.metrics} /><span className="text-[#eb5b27]">Read the case study <span aria-hidden="true">→</span></span></div>
          </div>
        </a>)}
      </div>
      <p className={`${mono} mt-8 text-xs text-[#f0eee9]/45`}>Client names and figures are samples for layout.</p>
    </Band>

    <Closing top="What would your" accent="case study say?" sub="Bring one priority workflow and we will map what could change." primary={['Discuss your priority workflow', '#/contact']} secondary={['Explore solutions', '#/solutions']} labels={['Measured', 'Your numbers']} />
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
            <p className="mt-5 text-sm text-[#eb5b27] motion-safe:animate-[rise_820ms_var(--ease-reveal)_260ms_both]">{c.client} · {c.sector}</p>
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
        <h2 data-reveal className={`${light} text-[clamp(36px,3.47vw,50px)] leading-[1.08] tracking-[-.02em]`}>The challenge.</h2>
        <p data-reveal style={delay(100)} className={`text-[clamp(19px,1.6vw,22px)] leading-[1.55] ${muted}`}>{c.challenge}</p>
      </div>
    </Band>

    <Band id="case-approach">
      <Title title="What we did." href="#/process" label="Our process" />
      <div className="grid auto-rows-fr gap-6 md:grid-cols-3">
        {c.steps.map(([title, body], i) => <article key={title} data-reveal style={delay(i * 90)} className={`${glassCard} flex h-full flex-col gap-3 p-[clamp(22px,2.25vw,32px)]`}>
          <span aria-hidden="true" className="h-px w-full bg-linear-to-r from-[#eb5b27] to-transparent" />
          <h3 className={`${cardTitle} mt-4`}>{title}</h3>
          <p className={`text-base leading-[1.5] ${muted}`}>{body}</p>
        </article>)}
      </div>
    </Band>

    <Band id="case-quote" tone="light">
      <figure data-reveal className="mx-auto grid max-w-[960px] gap-8 text-center">
        <blockquote className={`${italic} text-[clamp(32px,4vw,58px)] leading-[1.1] tracking-[-.02em] text-[#eb5b27]`}>“{c.quote[0]}”</blockquote>
        <figcaption className="text-base text-[#242424]/70">{c.quote[1]}</figcaption>
      </figure>
    </Band>

    <Band id="case-next" tight>
      <a href={`#/cases/${next.slug}`} className="group grid items-center gap-6 md:grid-cols-[auto_1fr_auto]">
        <Photo src={next.image} alt={next.alt} className="aspect-square w-24" />
        <div><p className={`text-sm ${muted}`}>Next case study</p><p className="text-[clamp(22px,2.2vw,30px)] leading-tight transition-colors group-hover:text-[#eb5b27]">{next.title}</p></div>
        <span aria-hidden="true" className="text-2xl text-[#eb5b27]">→</span>
      </a>
    </Band>

    <Closing top="What would your" accent="case study say?" sub="Bring one priority workflow and we will map what could change." primary={['Discuss your priority workflow', '#/contact']} secondary={['All case studies', '#/cases']} labels={['Measured', 'Your numbers']} />
  </main>
}

export default function CasesPage({ part }: { part?: string }) {
  const c = cases.find((x) => x.slug === part)
  return c ? <Detail key={c.slug} c={c} /> : <Hub />
}
