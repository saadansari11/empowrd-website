import { useState } from 'react'
import { Art, delay, glassCard, italic, mono } from './ui'
import { Band, Closing, PageHero, Photo, Primary, Tertiary, Title, cardTitle, light, lightCard, muted } from './PageKit'
import { icon, resources, type Resource } from './content'

// Resources hub (#/resources, #/resources/<articles|research|guides>) and an article template (#/resources/<slug>).

const filters = [['all', 'All'], ['articles', 'Articles & Perspectives'], ['research', 'Research & Reports'], ['guides', 'Guides & Masterclasses']] as const
const kindOf = { articles: 'Article', research: 'Report', guides: 'Guide' } as const
type Filter = (typeof filters)[number][0]

function Newsletter() {
  const [done, setDone] = useState(false)
  return <Band id="resources-newsletter" tight className="border-t border-white/10">
    <div className="mx-auto grid max-w-[640px] justify-items-center gap-6 text-center">
      <Art name={icon('mail')} className="w-9 [image-rendering:pixelated]" />
      <h2 className="grid"><span className={`${light} text-[clamp(24px,2.6vw,36px)]`}>One idea a month,</span><span className={`${italic} text-[clamp(40px,4.4vw,60px)] leading-[1] tracking-[-.02em]`}>worth acting on.</span></h2>
      {done
        ? <p role="status" className="text-lg text-[#eb5b27]">Thanks. This preview does not store your email.</p>
        : <form onSubmit={(e) => { e.preventDefault(); setDone(true) }} className="flex w-full max-w-[460px] gap-2 rounded-xl border border-white/16 bg-white/5 p-1.5">
          <label className="sr-only" htmlFor="newsletter-email">Work email</label>
          <input id="newsletter-email" type="email" required placeholder="Work email" className="min-h-11 flex-1 bg-transparent px-3 text-base text-white outline-none placeholder:text-[#f0eee9]/45" />
          <button type="submit" className="cta-flow min-h-11 rounded-lg bg-[#eb5b27] px-5 text-sm text-white">Subscribe</button>
        </form>}
    </div>
  </Band>
}

function ArticleCard({ r, i }: { r: Resource; i: number }) {
  return <a href={`#/resources/${r.slug}`} data-reveal style={delay((i % 3) * 80)} className="group grid h-full grid-rows-[auto_1fr] gap-4">
    <Photo src={r.image} alt="" className="aspect-[16/10]" />
    <div className="grid content-start gap-2">
      <h3 className="text-[clamp(19px,1.6vw,22px)] leading-snug transition-colors group-hover:text-[#eb5b27]">{r.title}</h3>
      <p className={`text-base leading-[1.45] ${muted}`}>{r.line}</p>
      <p className={`${mono} text-xs text-[#f0eee9]/50`}>{r.meta}</p>
    </div>
  </a>
}

function Hub({ part }: { part?: string }) {
  const [filter, setFilter] = useState<Filter>((filters.find(([id]) => id === part)?.[0]) ?? 'all')
  const show = (kind: Resource['kind']) => filter === 'all' || kindOf[filter as keyof typeof kindOf] === kind
  const articles = resources.filter((r) => r.kind === 'Article')
  const reports = resources.filter((r) => r.kind === 'Report')
  const guides = resources.filter((r) => r.kind === 'Guide')
  return <main>
    <PageHero icon="resources" top="Research and ideas" accent="for leaders." sub="Articles, reports and sessions on making AI pay off in the work." label="Human by design"
      actions={<div role="group" aria-label="Filter resources" className="flex flex-wrap gap-2">
        {filters.map(([id, label]) => <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)} className={`min-h-10 rounded-full border px-4 text-sm transition-colors ${filter === id ? 'border-[#eb5b27] bg-[#eb5b27] text-white' : 'border-white/20 text-[#f0eee9]/80 hover:border-white/40'}`}>{label}</button>)}
      </div>} />

    {filter === 'all' && <Band id="resources-featured" tight>
      <a href={`#/resources/${reports[0].slug}`} data-reveal className={`${glassCard} group grid overflow-hidden lg:grid-cols-[1.1fr_1fr]`}>
        <div className="relative isolate min-h-[260px] overflow-hidden bg-[radial-gradient(ellipse_at_70%_60%,#eb5b27,#eb5b2766_35%,#242424_75%)]">
          <Art name="about/hero-mark.svg" className="absolute top-[-20%] left-[30%] w-[120%] opacity-25" />
        </div>
        <div className="flex flex-col justify-center gap-5 p-[clamp(24px,3.4vw,52px)]">
          <h2 className={`${light} text-[clamp(28px,2.8vw,40px)] leading-[1.1] tracking-[-.02em]`}>Where AI is paying back: a survey of leaders</h2>
          <p className={`text-lg leading-[1.5] ${muted}`}>Which workflows return value first, and what the leaders behind them did differently.</p>
          <span className="text-[#eb5b27]">Read the summary <span aria-hidden="true">→</span></span>
        </div>
      </a>
    </Band>}

    {show('Article') && <Band id="resources-articles">
      <Title title="Articles and perspectives." line="Short reads on the work behind AI progress." />
      <div className="grid auto-rows-fr gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{articles.map((r, i) => <ArticleCard key={r.slug} r={r} i={i} />)}</div>
    </Band>}

    {show('Report') && <Band id="resources-research" tone="light">
      <Title tone="light" title="Research and reports." line="Evidence for your next decision." />
      <div className="grid auto-rows-fr gap-6 md:grid-cols-2">
        {reports.map((r, i) => <a key={r.slug} href={`#/resources/${r.slug}`} data-reveal style={delay(i * 90)} className={`${lightCard} group flex h-full flex-col gap-4 p-[clamp(20px,2.2vw,30px)] transition-colors hover:bg-[#242424]/[.06]`}>
          <div className="aspect-[16/6] rounded-xl bg-linear-to-b from-[#242424] to-[#eb5b27]" />
          <h3 className={cardTitle}>{r.title}</h3>
          <p className="text-base text-[#242424]/70">{r.line}</p>
          <p className={`${mono} mt-auto text-xs text-[#242424]/55`}>{r.meta}</p>
        </a>)}
      </div>
    </Band>}

    {show('Guide') && <Band id="resources-guides">
      <Title title="Guides and masterclasses." line="Practical sessions for leadership teams." />
      <ul className="border-t border-white/12">
        {guides.map((r) => <li key={r.slug} data-reveal className="border-b border-white/12">
          <a href={`#/resources/${r.slug}`} className="group grid items-center gap-3 py-7 md:grid-cols-[1fr_auto] md:gap-10">
            <div className="grid gap-1.5"><h3 className="text-[clamp(20px,1.8vw,26px)] leading-snug transition-colors group-hover:text-[#eb5b27]">{r.title}</h3><p className={`${mono} text-xs text-[#f0eee9]/50`}>{r.meta}</p></div>
            <span className="w-fit rounded-xl border border-[#eb5b27]/70 px-4 py-2.5 text-sm text-[#f0eee9] transition-colors group-hover:bg-[#eb5b27]">{r.meta.startsWith('Guide') ? 'Get the guide' : 'Register'} <span aria-hidden="true">↗</span></span>
          </a>
        </li>)}
      </ul>
      <p className={`${mono} mt-8 text-xs text-[#f0eee9]/45`}>Titles and sessions are samples for layout.</p>
    </Band>}

    <Newsletter />
    <Closing top="Ready to put it" accent="to work?" sub="Bring one priority workflow and we will map what could change." primary={['Discuss your priority workflow', '#/contact']} secondary={['Read the case studies', '#/cases']} />
  </main>
}

const body: [heading: string, paragraphs: string[], list?: string[]][] = [
  ['', ['Most organisations already have the tools. Licences are bought and pilots launched, yet the numbers that matter barely move.']],
  ['The pilot problem', ['Pilots usually start with the technology. A team picks a tool, finds a use case and bolts it onto the existing process. If the work itself is unclear, the pilot has nothing to land on.']],
  ['Start with the work', ['Before choosing a tool, map how the work happens: who does what, where handoffs occur and which decisions need human judgement.'], ['Map the workflow end to end', 'Find handoffs, duplication and waiting time', 'Decide where judgement must stay human', 'Set a baseline before you build']],
  ['Where to begin', ['Pick one priority workflow. Understand it, improve it with your people and measure the change. Then scale what works.']],
]

function Article({ r }: { r: Resource }) {
  const more = resources.filter((x) => x.kind === 'Article' && x.slug !== r.slug).slice(0, 3)
  const sections = body.filter(([h]) => h)
  return <main>
    <section className="relative isolate overflow-clip bg-carbon">
      <div className="mx-auto w-full max-w-[1440px] px-[clamp(24px,5.56vw,80px)] pt-[clamp(120px,10vw,150px)]">
        <a href="#/resources" className="mb-8 inline-block text-sm text-[#f0eee9]/70 hover:text-[#eb5b27]"><span aria-hidden="true">←</span> All resources</a>
        <div className="max-w-[920px] lg:pl-[264px]">
          <h1 className={`${light} text-[clamp(40px,4.9vw,72px)] leading-[1.04] tracking-[-.025em] text-white motion-safe:animate-[rise_980ms_var(--ease-reveal)_120ms_both]`}>{r.title}</h1>
          <p className={`${mono} mt-6 text-xs text-[#f0eee9]/55`}>Empowrd · {r.meta} · Sample article</p>
        </div>
        <Photo src={r.image} alt="" className="mt-12 aspect-[21/9] rounded-2xl" />
      </div>
    </section>

    <Band id="article-body">
      <div className="grid gap-12 lg:grid-cols-[200px_minmax(0,1fr)_160px] lg:gap-16">
        <nav aria-label="On this page" className="hidden lg:block"><ul className="sticky top-32 grid gap-3 border-l border-white/15 pl-4 text-sm">{sections.map(([h]) => <li key={h}><a href={`#/resources/${r.slug}`} onClick={(e) => { e.preventDefault(); document.getElementById(`article-${h.replace(/\W+/g, '-').toLowerCase()}`)?.scrollIntoView({ behavior: 'smooth' }) }} className="text-[#f0eee9]/60 hover:text-[#eb5b27]">{h}</a></li>)}</ul></nav>
        <article className="grid max-w-[680px] gap-6 text-[clamp(17px,1.3vw,19px)] leading-[1.7] text-[#f0eee9]/80">
          {body.map(([h, ps, list], i) => <div key={i} id={h ? `article-${h.replace(/\W+/g, '-').toLowerCase()}` : undefined} className="grid scroll-mt-32 gap-5">
            {h && <h2 className="mt-4 text-[clamp(24px,2vw,30px)] leading-tight text-white">{h}</h2>}
            {ps.map((p) => <p key={p}>{p}</p>)}
            {list && <ul className="grid gap-2.5">{list.map((l) => <li key={l} className="flex gap-3"><span aria-hidden="true" className="text-[#eb5b27]">↗</span>{l}</li>)}</ul>}
            {i === 1 && <blockquote className="my-4 border-l-2 border-[#eb5b27] pl-6"><p className={`${italic} text-[clamp(26px,2.4vw,34px)] leading-[1.2] text-[#eb5b27]`}>“Technology should give people more room to be human.”</p></blockquote>}
          </div>)}
        </article>
        <aside className="grid content-start gap-3 text-sm text-[#f0eee9]/60"><p className="text-[#f0eee9]">Share</p><a href="https://www.linkedin.com/company/empowrd/" target="_blank" rel="noreferrer" className="hover:text-[#eb5b27]">LinkedIn</a><button type="button" onClick={() => navigator.clipboard?.writeText(window.location.href)} className="w-fit hover:text-[#eb5b27]">Copy link</button></aside>
      </div>
    </Band>

    <Band id="article-more" className="border-t border-white/10">
      <Title title="Keep reading." href="#/resources" label="All resources" />
      <div className="grid auto-rows-fr gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{more.map((x, i) => <ArticleCard key={x.slug} r={x} i={i} />)}</div>
    </Band>
    <Newsletter />
    <Closing top="Ready to put it" accent="to work?" sub="Bring one priority workflow and we will map what could change." primary={['Discuss your priority workflow', '#/contact']} secondary={['Read the case studies', '#/cases']} />
  </main>
}

export default function ResourcesPage({ part }: { part?: string }) {
  const r = resources.find((x) => x.slug === part)
  return r ? <Article key={r.slug} r={r} /> : <Hub key={part ?? 'all'} part={part} />
}
