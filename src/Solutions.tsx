import { Art, delay, glassCard, mono } from './ui'
import { Band, Closing, Faq, PageHero, Photo, Primary, Tertiary, Title, cardTitle, light, lightCard, muted } from './PageKit'
import { audiences, cases, services, type Service } from './content'
import SolutionsBento from './SolutionsBento'

// Solutions overview (#/solutions) and one detail template for each service (#/solutions/<slug>).

function Overview() {
  return <main>
    <PageHero icon="solutions" top="AI that shows up" accent="in the numbers." sub="Three engagements for leaders who need AI to change how work gets done."
      actions={<><Primary href="#/contact">Discuss your priority workflow</Primary><Tertiary href="#/process">How we work</Tertiary></>} />

    <Band id="solutions-list">
      <Title title="Three engagements." line="Pick one, or we will recommend where to start." />
      <div className="border-t border-white/12">
        {services.map((s, i) => <article key={s.slug} data-reveal style={delay(i * 90)} className="group grid gap-6 border-b border-white/12 py-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.2fr)_minmax(0,.9fr)] lg:gap-12 lg:py-12">
          <div className="grid min-w-0 content-start gap-5">
            <Art name={s.icon} className="h-auto w-[40px]" />
            <h3 className={`${light} text-[clamp(28px,2.5vw,36px)] leading-[1.1] tracking-[-.01em]`}><a href={`#/solutions/${s.slug}`} className="transition-colors hover:text-[#eb5b27]">{s.title}</a></h3>
          </div>
          <div className="grid content-start gap-5">
            <p className={`text-lg leading-[1.5] ${muted}`}>{s.line}</p>
            <ul className="flex flex-wrap gap-2">{s.audience.map((a) => <li key={a} className={`${mono} rounded-full border border-white/20 px-3 py-1 text-xs text-[#f0eee9]/80`}>{a}</li>)}</ul>
            <Tertiary href={`#/solutions/${s.slug}`} className="w-fit">Explore {s.title}</Tertiary>
          </div>
          <ul className="grid content-start gap-3 text-base">{s.outcomes.map((o) => <li key={o} className="flex gap-3"><span aria-hidden="true" className="text-[#eb5b27]">↗</span>{o}</li>)}</ul>
        </article>)}
      </div>
    </Band>

    <Band id="solutions-audiences" tone="light">
      <Title tone="light" title="Who we work with." href="#/who-we-help" label="See who we help" />
      <div className="grid auto-rows-fr gap-6 md:grid-cols-2">
        {audiences.map((a, i) => <a key={a.id} href={`#/who-we-help/${a.id}`} data-reveal style={delay(i * 90)} className={`${lightCard} group grid h-full grid-rows-[auto_1fr] overflow-hidden transition-colors hover:bg-[#242424]/[.06]`}>
          <Photo src={a.photo} alt={a.alt} className="aspect-[16/9] rounded-none" />
          <div className="flex flex-col gap-3 p-[clamp(22px,2.4vw,34px)]">
            <h3 className={cardTitle}>{a.title}</h3>
            <p className="text-base leading-[1.5] text-[#242424]/70">{a.line}</p>
            <span className="mt-auto pt-2 text-[#eb5b27]">Talk to us <span aria-hidden="true">→</span></span>
          </div>
        </a>)}
      </div>
    </Band>

    <Band id="solutions-approach" className="bg-carbon">
      <Title title="Start with the work." href="#/process" label="Discover our approach" />
      <SolutionsBento />
    </Band>

    <Closing top="Not sure where" accent="to start?" sub="Bring one workflow. We will show you what could change." primary={['Discuss your priority workflow', '#/contact']} secondary={['See the case studies', '#/cases']} labels={['Start small', 'One workflow']} />
  </main>
}

function Detail({ s }: { s: Service }) {
  const study = cases.find((c) => c.slug === s.caseSlug)!
  const others = services.filter((o) => o.slug !== s.slug)
  return <main>
    <PageHero icon="solutions" top={s.hero[0]} accent={s.hero[1]} sub={s.hero[2]} label={s.title.split(' ')[0]}
      actions={<><Primary href="#/contact">Discuss your priority workflow</Primary><Tertiary href={`#/cases/${study.slug}`}>Read a case study</Tertiary></>} />

    <Band id="solution-stalls">
      <Title title="Why it stalls." line={s.line} />
      <div className="grid auto-rows-fr gap-6 md:grid-cols-3">
        {s.stalls.map(([title, body], i) => <article key={title} data-reveal style={delay(i * 90)} className={`${glassCard} flex h-full flex-col gap-3 p-[clamp(22px,2.25vw,32px)]`}>
          <h3 className={cardTitle}>{title}</h3>
          <p className={`text-base leading-[1.5] ${muted}`}>{body}</p>
        </article>)}
      </div>
    </Band>

    <Band id="solution-baseline" tone="light">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_minmax(0,1.15fr)] lg:gap-20">
        <div data-reveal className="grid gap-6">
          <h2 className="grid"><span className={`${light} text-[clamp(25px,2.8vw,40px)] leading-[1.05]`}>Baseline first.</span><span className="font-[family-name:var(--serif)] text-[clamp(44px,5vw,72px)] leading-[1] tracking-[-.02em] text-[#eb5b27] italic">Then improve.</span></h2>
          <p className="max-w-[440px] text-lg leading-[1.5] text-[#242424]/75">Every engagement starts with a measured baseline, so progress shows up in the work.</p>
        </div>
        <div data-reveal style={delay(120)} className="rounded-2xl bg-[#242424] p-[clamp(20px,2.4vw,32px)] text-[#f0eee9] shadow-[0_24px_60px_#24242440]">
          <table className="w-full text-left">
            <thead><tr className={`${mono} text-[11px] tracking-[.08em] text-[#f0eee9]/50 uppercase`}><th className="pb-3 font-normal">Measure</th><th className="pb-3 font-normal">Before</th><th className="pb-3 font-normal">After</th></tr></thead>
            <tbody>{s.baseline.map(([m, before, after]) => <tr key={m} className="border-t border-white/10"><td className="py-4 pr-4 text-base">{m}</td><td className={`${mono} py-4 text-lg text-[#f0eee9]/60`}>{before}</td><td className={`${mono} py-4 text-lg text-[#eb5b27]`}>{after}</td></tr>)}</tbody>
          </table>
          <p className={`${mono} mt-4 text-[11px] text-[#f0eee9]/45`}>Sample figures from a typical engagement</p>
        </div>
      </div>
    </Band>

    <Band id="solution-covers">
      <Title title="What the engagement covers." href="#/process" label="See how we work" />
      <div className="grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {s.covers.map(([title, body], i) => <article key={title} data-reveal style={delay(i * 60)} className={`${glassCard} flex h-full flex-col gap-2 p-[clamp(20px,2vw,28px)]`}>
          <h3 className="text-xl leading-tight">{title}</h3>
          <p className={`text-base leading-[1.45] ${muted}`}>{body}</p>
        </article>)}
      </div>
    </Band>

    <Band id="solution-faq">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] lg:gap-20">
        <a href={`#/cases/${study.slug}`} data-reveal className="group grid content-start gap-4">
          <Photo src={study.image} alt={study.alt} className="aspect-[4/3]" />
          <h3 className="text-[clamp(20px,1.8vw,24px)] leading-snug">{study.title}</h3>
          <span className="text-[#eb5b27]">Read the case study <span aria-hidden="true">→</span></span>
        </a>
        <div data-reveal style={delay(100)} className="grid content-start gap-8">
          <h2 className={`${light} text-[clamp(32px,3vw,44px)] leading-[1.08] tracking-[-.02em]`}>Questions leaders ask.</h2>
          <Faq items={s.faq} />
        </div>
      </div>
    </Band>

    <Band id="solution-more" tight className="border-t border-white/10">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <h2 className={`${light} text-[clamp(24px,2.2vw,32px)]`}>Other engagements</h2>
        <div className="flex flex-wrap gap-x-8 gap-y-2">{others.map((o) => <Tertiary key={o.slug} href={`#/solutions/${o.slug}`}>{o.title}</Tertiary>)}</div>
      </div>
    </Band>

    <Closing top="What could your business do with" accent="more capacity?" sub="Bring one priority workflow and we will map what could change." primary={['Discuss your priority workflow', '#/contact']} secondary={['Start a conversation', '#/contact']} labels={['Capacity', 'Practical progress']} />
  </main>
}

export default function SolutionsPage({ part }: { part?: string }) {
  const s = services.find((x) => x.slug === part)
  return s ? <Detail key={s.slug} s={s} /> : <Overview />
}
