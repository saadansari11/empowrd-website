import { Band, PageHero, Primary, Tertiary, light } from './PageKit'
import { mono } from './ui'

// 404 (any unknown #/ route) and Privacy (#/privacy). Privacy text is placeholder until Empowrd's legal advisers supply it.

export function NotFoundPage() {
  return <main>
    <PageHero full top="Page not found." accent="Lost the thread?" sub="This page has moved or does not exist." label="Start with the work"
      actions={<><Primary href="#home">Back to home</Primary><Tertiary href="#/contact">Contact us</Tertiary></>} />
  </main>
}

const sections: [string, string][] = [
  ['Who we are', 'who we are'], ['What we collect', 'what we collect'], ['How we use it', 'how we use it'], ['Legal basis', 'the legal basis'],
  ['Sharing your data', 'how we share data'], ['Retention', 'how long we keep data'], ['Your rights', 'your rights'], ['Cookies', 'cookies'], ['Contact us', 'how to contact us'],
]
const slug = (s: string) => `privacy-${s.replace(/\W+/g, '-').toLowerCase()}`

export function PrivacyPage() {
  return <main>
    <PageHero compact top="Your data," accent="handled with care." sub="How Empowrd collects, uses and protects personal information." />
    <Band id="privacy-body" tone="light">
      <div className="grid gap-12 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-20">
        <nav aria-label="Contents" className="hidden lg:block"><ul className="sticky top-32 grid gap-3 text-sm">{sections.map(([h]) => <li key={h}><button type="button" onClick={() => document.getElementById(slug(h))?.scrollIntoView({ behavior: 'smooth' })} className="text-left text-[#242424]/65 hover:text-[#eb5b27]">{h}</button></li>)}</ul></nav>
        <div className="grid max-w-[720px] gap-10">
          <p className={`${mono} text-xs text-[#eb5b27]`}>Placeholder legal copy. Final wording to come from Empowrd’s legal advisers. Last updated: date to follow.</p>
          {sections.map(([h, topic]) => <section key={h} id={slug(h)} className="grid scroll-mt-32 gap-4">
            <h2 className={`${light} text-[clamp(26px,2.2vw,32px)] leading-tight`}>{h}</h2>
            <p className="text-lg leading-[1.65] text-[#242424]/75">This section will explain {topic} in plain language: what applies, why, and what choices you have.</p>
          </section>)}
        </div>
      </div>
    </Band>
  </main>
}
