import { delay, glassCard } from './ui'
import { Band, Closing, Faq, IconCards, PageHero, Primary, Tertiary, Title, cardTitle, muted } from './PageKit'
import { icon } from './content'
import Approach from './Approach'

// Process (#/process): the three steps with their live widgets, what each step delivers, what we need from you.

const delivers: [title: string, line: string, items: string[]][] = [
  ['Diagnose', 'A shared picture of how the work really runs.', ['Workflow map, step by step', 'Where time and effort leak', 'A measured baseline']],
  ['Blueprint', 'A plan leaders can sign off with confidence.', ['What changes, in what order', 'Owners, measures and governance', 'The business case']],
  ['Implement & Evolve', 'Systems live, people on board, results tracked.', ['Build, integrate and launch', 'Training and adoption support', 'Reporting against the baseline']],
]

const asks: [string, string, string][] = [
  [icon('target'), 'One priority workflow', 'The process that costs the most time or risk today.'],
  ['about/pixel-person.svg', 'A sponsor who owns it', 'A leader who can make decisions and clear blockers.'],
  [icon('clock'), 'Time with the team', 'Access to the people who do the work every day.'],
]

const faq: [string, string][] = [
  ['How long does each step take?', 'It depends on the workflow. You get a clear timeline at the end of the diagnostic, before you commit to more.'],
  ['Can we stop after the diagnostic?', 'Yes. The diagnostic stands on its own, with a map, a baseline and recommendations you keep.'],
  ['Who does the work, you or our team?', 'Both. We lead and build, your people shape the change and run it after we step back.'],
  ['What happens after launch?', 'We keep measuring against the baseline and improve the system with the people who use it.'],
]

export default function ProcessPage() {
  return <main>
    <PageHero top="Three steps to" accent="real progress." sub="Diagnose, blueprint, implement. A simple path from the first conversation to change you can measure." label="Start with the work"
      actions={<><Primary href="#/contact">Discuss your priority workflow</Primary><Tertiary href="#/cases">See the results</Tertiary></>} />

    <Band id="process-steps" className="bg-carbon">
      <Title title="One method, every engagement." href="#/solutions" label="Explore solutions" />
      <Approach />
    </Band>

    <Band id="process-delivers">
      <Title title="What each step delivers." />
      <div className="grid auto-rows-fr gap-6 md:grid-cols-3">
        {delivers.map(([title, line, items], i) => <article key={title} data-reveal style={delay(i * 90)} className={`${glassCard} flex h-full flex-col gap-3 p-[clamp(22px,2.25vw,32px)]`}>
          <span aria-hidden="true" className="h-px w-full bg-linear-to-r from-[#eb5b27] to-transparent" />
          <h3 className={`${cardTitle} mt-4`}>{title}</h3>
          <p className={`text-base leading-[1.45] ${muted}`}>{line}</p>
          <ul className="mt-auto grid gap-2.5 border-t border-white/12 pt-5 text-base">
            {items.map((item) => <li key={item} className="flex gap-3"><span aria-hidden="true" className="text-[#eb5b27]">↗</span>{item}</li>)}
          </ul>
        </article>)}
      </div>
    </Band>

    <Band id="process-asks" tone="light">
      <Title tone="light" title="What we need from you." line="Three things make every engagement work." />
      <IconCards tone="light" items={asks} />
    </Band>

    <Band id="process-faq">
      <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <Title title="Questions about the process." />
        <div data-reveal><Faq items={faq} /></div>
      </div>
    </Band>

    <Closing top="Not sure where" accent="to start?" sub="Bring one workflow. We will show you what could change." primary={['Discuss your priority workflow', '#/contact']} secondary={['Explore solutions', '#/solutions']} labels={['Start small', 'One workflow']} />
  </main>
}
