import { Art, delay } from './ui'
import { Band, BlueprintClosing, Lead, PageHero, Photo, Primary, Rows, Tertiary, Title, cardTitle, light, lightCard, muted } from './PageKit'
import { audiences, cases, services, type Service } from './content'
import SolutionsBento from './SolutionsBento'

// Solutions overview (#/solutions) and one detail template for each service (#/solutions/<slug>).
// Copy from the client's V2 document.

function Overview() {
  return <main>
    <PageHero icon="solutions" top="Better ways of working begin with" accent="understanding the work." />

    <Lead text="Businesses face different challenges as they grow. Empowrd helps identify what needs to change and brings people, processes, and intelligent technology together to make that change practical.">
      <Primary href="#solutions-list">Explore Solutions</Primary>
    </Lead>

    <Band id="solutions-list">
      <div className="border-t border-white/12">
        {services.map((s, i) => <article key={s.slug} data-reveal style={delay(i * 90)} className="group grid gap-6 border-b border-white/12 py-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12 lg:py-12">
          <div className="grid min-w-0 content-start gap-5">
            <Art name={s.icon} className="h-auto w-[40px]" />
            <h2 className={`${light} text-[clamp(28px,2.5vw,36px)] leading-[1.1] tracking-[-.01em]`}><a href={`#/solutions/${s.slug}`} className="transition-colors hover:text-[#eb5b27]">{s.title}</a></h2>
          </div>
          <div className="grid content-start gap-5">
            <p className={`text-lg leading-[1.5] ${muted}`}>{s.line}</p>
            <Tertiary href={`#/solutions/${s.slug}`} className="w-fit">Explore {s.title}</Tertiary>
          </div>
          <ul className="grid content-start gap-3 text-base">{s.help.map((o) => <li key={o} className="flex gap-3"><span aria-hidden="true" className="text-[#eb5b27]">↗</span>{o}</li>)}</ul>
        </article>)}
      </div>
    </Band>

    <Band id="solutions-audiences" tone="light">
      <Title tone="light" title="Two tailored pathways for growing organizations." href="#/who-we-help" label="Who We Help" />
      <div className="grid auto-rows-fr gap-6 md:grid-cols-2">
        {[...audiences].reverse().map((a, i) => <a key={a.id} href={`#/who-we-help/${a.id}`} data-reveal style={delay(i * 90)} className={`${lightCard} group grid h-full grid-rows-[auto_1fr] overflow-hidden transition-colors hover:bg-[#242424]/[.06]`}>
          <Photo src={a.photo} alt={a.alt} className="aspect-[16/9] rounded-none" />
          <div className="flex flex-col gap-3 p-[clamp(22px,2.4vw,34px)]">
            <h3 className={cardTitle}>{a.title}</h3>
            <p className="text-base leading-[1.5] text-[#242424]/70">{a.line}</p>
            <span className="mt-auto pt-2 text-[#eb5b27]">{a.short}</span>
          </div>
        </a>)}
      </div>
    </Band>

    <Band id="solutions-approach" className="bg-carbon">
      <Title title="Start with the people. Understand the work. Then bring in the technology." href="#/process" label="Explore Our Approach" />
      <SolutionsBento />
    </Band>

    <BlueprintClosing secondary={['Explore Our Case Studies', '#/cases']} />
  </main>
}

function Detail({ s }: { s: Service }) {
  const study = cases.find((c) => c.slug === s.caseSlug)!
  const others = services.filter((o) => o.slug !== s.slug)
  return <main>
    <PageHero icon="solutions" top={s.hero[0]} accent={s.hero[1]} />

    <Lead text={s.body}><Primary href="#/contact">{s.cta}</Primary></Lead>

    <Band id="solution-help">
      <Rows title="Where We Help" items={s.help} />
      <Photo src={s.photo} alt={s.alt} className="mt-[clamp(48px,6vw,88px)] aspect-[16/9] rounded-2xl lg:aspect-[21/9]" position="50% 35%" />
    </Band>

    <Band id="solution-case" tone="light">
      <a href={`#/cases/${study.slug}`} className="group grid items-center gap-x-20 gap-y-8 lg:grid-cols-2">
        <Photo src={study.image} alt={study.alt} className="aspect-[4/3]" />
        <div data-reveal className="grid gap-5">
          <h2 className={`${light} text-[clamp(32px,3.47vw,50px)] leading-[1.08] tracking-[-.02em]`}>{study.title}</h2>
          <p className="-mt-1 text-base text-[#eb5b27]">{study.client}</p>
          <p className="text-lg leading-[1.55] text-[#242424]/75">{study.outcome}</p>
          <span className="underline decoration-dotted underline-offset-4">Read the case study</span>
        </div>
      </a>
    </Band>

    <Band id="solution-more" tight>
      <div className="flex flex-wrap items-center justify-between gap-6">
        <h2 className={`${light} text-[clamp(24px,2.2vw,32px)]`}>Explore Solutions</h2>
        <div className="flex flex-wrap gap-x-8 gap-y-2">{others.map((o) => <Tertiary key={o.slug} href={`#/solutions/${o.slug}`}>{o.title}</Tertiary>)}</div>
      </div>
    </Band>

    <BlueprintClosing secondary={['Explore Our Approach', '#/process']} />
  </main>
}

export default function SolutionsPage({ part }: { part?: string }) {
  const s = services.find((x) => x.slug === part)
  return s ? <Detail key={s.slug} s={s} /> : <Overview />
}
