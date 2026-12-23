import { useState } from 'react'
import { Art, delay, mono } from './ui'
import { Band, Closing, IconCards, PageHero, Primary, Tertiary, Title, light, muted } from './PageKit'
import { icon, jobs } from './content'

// Careers (#/careers). Roles and benefits are samples until Empowrd confirms them.

const values: [string, string, string][] = [
  [icon('target'), 'Start with the work', 'Understand the problem before reaching for a tool.'],
  [icon('heart'), 'People at the centre', 'Design for the people doing the work, ourselves included.'],
  [icon('check'), 'Craft over hype', 'Details, evidence and outcomes over buzzwords.'],
  [icon('chat'), 'Learn in the open', 'Share what we learn with clients and with each other.'],
]

const benefits: [string, string, string][] = [
  [icon('clock'), 'Flexible, remote first', 'Time together when it counts.'],
  [icon('bulb'), 'Learning budget', 'Courses, conferences and books.'],
  [icon('target'), 'Meaningful clients', 'Real transformation work.'],
  [icon('bolt'), 'Time to think', 'Protected focus time every week.'],
  [icon('heart'), 'Wellbeing', 'Support for the whole person.'],
  [icon('star'), 'Share in progress', 'Grow with the business as it grows.'],
]

const hiring: [string, string, string][] = [
  [icon('chat'), 'Intro call', 'A short call to get to know each other.'],
  [icon('code'), 'Work sample', 'A short, paid task based on real work.'],
  ['9789085f7dd70204.svg', 'Meet the team', 'Meet the people you would work with.'],
  [icon('check'), 'Offer', 'A clear decision within days.'],
]

export default function CareersPage() {
  const teams = ['All teams', ...new Set(jobs.map(([, team]) => team))]
  const [team, setTeam] = useState('All teams')
  const list = jobs.filter(([, t]) => team === 'All teams' || t === team)
  return <main>
    <PageHero icon="about" top="Do the most" accent="human work." sub="Join a small team helping organisations use AI to free people for the work that needs them." label="Built together"
      actions={<><Primary href="#careers-roles">See open roles</Primary><Tertiary href="#/about">About Empowrd</Tertiary></>} />

    <Band id="careers-values" tone="light">
      <Title tone="light" title="How we work." line="Small team. High trust. Real problems." />
      <IconCards tone="light" items={values} columns="sm:grid-cols-2 xl:grid-cols-4" />
    </Band>

    <Band id="careers-benefits">
      <Title title="What you get." />
      <ul className="grid gap-x-10 border-t border-white/12 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map(([ic, title, body], i) => <li key={title} data-reveal style={delay((i % 3) * 70)} className="grid content-start gap-2 border-b border-white/12 py-7">
          <Art name={ic} className="mb-2 w-7 [image-rendering:pixelated]" />
          <h3 className="text-xl">{title}</h3>
          <p className={`text-base ${muted}`}>{body}</p>
        </li>)}
      </ul>
    </Band>

    <Band id="careers-roles">
      <header data-reveal className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <h2 className={`${light} text-[clamp(36px,3.47vw,50px)] leading-[1.08] tracking-[-.02em]`}>Open roles.</h2>
        <div role="group" aria-label="Filter roles by team" className="flex flex-wrap gap-2">
          {teams.map((t) => <button key={t} type="button" aria-pressed={team === t} onClick={() => setTeam(t)} className={`min-h-10 rounded-full border px-4 text-sm transition-colors ${team === t ? 'border-[#eb5b27] bg-[#eb5b27] text-white' : 'border-white/20 text-[#f0eee9]/80 hover:border-white/40'}`}>{t}</button>)}
        </div>
      </header>
      <ul className="border-t border-white/12">
        {list.map(([title, t, place, type]) => <li key={title} className="border-b border-white/12">
          <a href="#/contact" className="group grid items-center gap-2 py-7 md:grid-cols-[1.6fr_1fr_1fr_1fr_auto] md:gap-6">
            <h3 className="text-[clamp(20px,1.8vw,24px)] transition-colors group-hover:text-[#eb5b27]">{title}</h3>
            {[t, place, type].map((x) => <span key={x} className={`${mono} text-xs text-[#f0eee9]/55 uppercase`}>{x}</span>)}
            <span className="text-[#eb5b27]">Apply <span aria-hidden="true">→</span></span>
          </a>
        </li>)}
      </ul>
      <p className={`mt-8 text-base ${muted}`}>Do not see your role? <a href="#/contact" className="text-[#eb5b27] underline decoration-dotted underline-offset-4">Tell us about the work you want to do.</a></p>
      <p className={`${mono} mt-3 text-xs text-[#f0eee9]/45`}>Roles and benefits are samples for layout.</p>
    </Band>

    <Band id="careers-hiring" className="border-t border-white/10">
      <Title title="How we hire." line="Four steps, clear at every stage." />
      <IconCards items={hiring} columns="sm:grid-cols-2 xl:grid-cols-4" />
    </Band>

    <Closing top="Ready to do your" accent="best work?" sub="Tell us what work excites you." primary={['See open roles', '#careers-roles']} secondary={['Send a note', '#/contact']} labels={['Human by design', 'People at the centre']} />
  </main>
}
