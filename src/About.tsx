import type { ReactNode } from 'react'
import { Art, SectionHeading, Selection, asset, container, delay, display, ghost, glassCard, italic, padding, primaryArrow, textLink } from './ui'

// About page (Saad, 2026-12-21). Same language as Home: dark sections, one Cloud Dancer section, glass cards,
// Gelasio italic accents in Sunset Blaze. No eyebrows, no numbers on cards, every card in a row the same height.
// A shorter hero with a single soft gradient. The closing section with the moon gradient is shared with Home.

const light = "font-[family-name:'Geist:Light'] font-light"
const cardTitle = `${light} text-[clamp(24px,2.2vw,28px)] leading-[1.15] tracking-[-.01em]`

const principles = [
  ['af35e5ca211036fb.svg', 'Workflow first', 'Design around how the work really happens, not around the tool.'],
  ['about/pixel-person.svg', 'Human judgement', 'Keep people in charge wherever experience and care matter.'],
  ['5745ee2e98e53919.svg', 'Adoption built in', 'Plan for how teams will change from the first conversation.'],
  ['6c1a2708a715fb23.svg', 'Measured outcomes', 'Agree what success looks like, then measure it in the work.'],
]

const founders = [
  {
    name: 'Zoe Walters', role: 'Co-founder, People & Organisations', photo: 'about/founder-zoe.jpg',
    bio: ['Nearly 30 years in HR, from coordinator to Chief People Officer, across sectors and organisations.', 'Understands workforce realities, organisational behaviour and the move from corporate leadership to building an independent business.'],
  },
  {
    name: 'Aman Singh', role: 'Co-founder, Systems & Execution', photo: 'about/founder-aman.jpg',
    bio: ['Brings operations, business-building, AI systems and commercial thinking.', 'Understands the capacity ceiling of a founder-led business and the difference between building a tool and changing how work gets done.'],
  },
]

// Placeholder team: names and roles to be replaced with the real team.
const team = [
  ['team-1.jpg', 'Team member', 'Workflow Designer'],
  ['team-2.jpg', 'Team member', 'Organisational Psychologist'],
  ['team-3.jpg', 'Team member', 'AI Systems Lead'],
  ['team-4.jpg', 'Team member', 'Delivery Manager'],
]

function Hero() {
  // From Saad's Figma hero (About page, node 383:33731): brand mark outline at 14% on the right, no other gradients.
  return <section id="about-top" className="relative isolate overflow-clip bg-carbon [container-type:inline-size]">
    <img src={asset('about/hero-mark.svg')} alt="" aria-hidden="true" draggable={false} className="pointer-events-none absolute top-[-7.08cqw] left-[42.85%] h-auto w-[125.6%] max-w-none opacity-[.14] select-none max-lg:top-[30%] max-lg:left-[30%] max-lg:w-[180%]" />
    <div className={`${container} min-h-[560px] pt-[clamp(140px,11.46cqw,165px)] pb-[clamp(72px,8cqw,120px)] lg:h-[651px]`}>
      <div className="relative max-w-[780px] text-white">
        <h1 className="grid">
          <span className={`${light} text-[clamp(25px,3.62vw,52px)] leading-[1.05] tracking-[-.01em] uppercase motion-safe:animate-[rise_820ms_var(--ease-reveal)_80ms_both]`}>Intelligent progress.</span>
          <span className={`${italic} text-[clamp(51px,6.67vw,96px)] leading-[.96] tracking-[-.02em] motion-safe:animate-[rise_980ms_var(--ease-reveal)_190ms_both]`}>Human by design.</span>
        </h1>
        <p className={`${light} mt-8 max-w-[489px] text-[20px] leading-[30px] text-sand motion-safe:animate-[rise_820ms_var(--ease-reveal)_365ms_both]`}>We help businesses become more capable by bringing together people and organisations, business operations and intelligent technology.</p>
        <a href="#/about/founders" className={`${textLink} tertiary-fill mt-5 text-[#eb5b27] motion-safe:animate-[rise_820ms_var(--ease-reveal)_480ms_both]`}><span data-cta-label>Meet the founders</span></a>
      </div>
      <Selection drag className="absolute top-[484px] left-[472px] hidden text-white lg:block" stagger={1400} cycle={9}>People at the centre</Selection>
    </div>
  </section>
}

function Story() {
  // Layout after Saad's reference: headline top left, a short line top right, a wide photo of happy people under it.
  return <section id="about-story" className="relative isolate overflow-clip bg-[#f0eee9] text-[#242424]">
    <div className={`${container} ${padding} grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-x-[8%]`}>
      <h2 data-reveal className={`${light} text-[clamp(40px,4.45vw,64px)] leading-[1.08] tracking-[-.025em] text-[#eb5b27]`}>More capable,<br />not just busier.</h2>
      <div className="grid gap-10 lg:gap-[clamp(96px,11vw,160px)]">
        <p data-reveal style={delay(100)} className={`${light} max-w-[480px] text-xl leading-[1.5] text-[#242424]/80`}>Too many businesses add technology without becoming more capable. We bring people, operations and AI together so progress shows up in the work.</p>
        <div data-reveal style={delay(180)} className="aspect-[734/450] overflow-hidden rounded-xl">
          <img src={asset('our-work-team.png')} alt="Empowrd colleagues laughing and talking around an outdoor table" loading="lazy" className="size-full object-cover object-[38%_center]" />
        </div>
      </div>
    </div>
  </section>
}

function Philosophy() {
  return <section id="about-philosophy" className="relative isolate overflow-clip">
    <div className={`${container} ${padding}`}>
      <SectionHeading title="What we hold to." href="#/about/founders" label="Meet the founders" />
      <div className="relative grid auto-rows-fr gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {principles.map(([icon, title, body], i) => <article key={title} data-reveal style={delay(i * 90)} className={`${glassCard} flex h-full flex-col gap-3 p-[clamp(22px,2.25vw,32px)] text-[#f0eee9]`}>
          <Art name={icon} className="h-auto w-[44px] [image-rendering:pixelated]" />
          <h3 className={`${cardTitle} mt-[clamp(56px,6vw,96px)]`}>{title}</h3>
          <p className="text-base leading-[1.45] text-[#f0eee9]/70">{body}</p>
        </article>)}
      </div>
    </div>
  </section>
}

function Founders() {
  return <section id="about-founders" className="relative isolate overflow-clip">
    <div className={`${container} ${padding}`}>
      <SectionHeading title="Two founders. One shared belief." />
      <div className="grid auto-rows-fr gap-6 md:grid-cols-2">
        {founders.map(({ name, role, photo, bio }, i) => <article key={name} data-reveal style={delay(i * 110)} className={`${glassCard} grid h-full grid-rows-[auto_1fr] overflow-hidden text-[#f0eee9] lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] lg:grid-rows-1`}>
          <div className="relative aspect-[440/500] overflow-hidden lg:aspect-auto lg:h-full">
            <img src={asset(photo)} alt={`Portrait of ${name}`} loading="lazy" className="absolute inset-0 size-full object-cover object-top" />
          </div>
          <div className="flex flex-col gap-4 p-[clamp(22px,2.6vw,36px)]">
            <div>
              <h3 className={`${light} text-[clamp(30px,2.8vw,40px)] leading-[1.05] tracking-[-.02em]`}>{name}</h3>
              <p className="mt-2 text-sm text-[#eb5b27]">{role}</p>
            </div>
            {bio.map((line) => <p key={line} className="text-base leading-[1.5] text-[#f0eee9]/72">{line}</p>)}
            <a href="https://www.linkedin.com/company/empowrd/" target="_blank" rel="noreferrer" className={`${textLink} tertiary-fill mt-auto w-fit text-[#eb5b27]`}><span data-cta-label>LinkedIn</span></a>
          </div>
        </article>)}
      </div>
    </div>
  </section>
}

function Team() {
  return <section id="about-team" className="relative isolate overflow-clip">
    <div className={`${container} pb-[clamp(76px,8.9vw,128px)]`}>
      <SectionHeading title="The people behind the work." href="#/about/careers" label="Join the team" />
      <div className="grid auto-rows-fr grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {team.map(([photo, name, role], i) => <article key={photo} data-reveal style={delay(i * 80)} className={`${glassCard} group flex h-full flex-col overflow-hidden text-[#f0eee9]`}>
          <div className="aspect-[4/5] overflow-hidden">
            <img src={asset(`about/${photo}`)} alt={`${name}, ${role}`} loading="lazy" className="size-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.04]" />
          </div>
          <div className="flex flex-1 flex-col gap-1 p-[clamp(16px,1.7vw,24px)]">
            <h3 className="text-lg leading-tight">{name}</h3>
            <p className="text-sm leading-snug text-[#f0eee9]/65">{role}</p>
          </div>
        </article>)}
      </div>
    </div>
  </section>
}

function Careers({ onRoles }: { onRoles: () => void }) {
  return <section id="about-careers" className="relative isolate overflow-clip border-y border-white/10">
    <div className={`${container} flex flex-wrap items-end justify-between gap-x-10 gap-y-6 py-[clamp(56px,6vw,88px)]`}>
      <div data-reveal className="grid max-w-[640px] gap-4">
        <h2 className={`${light} ${display} text-[#f0eee9]`}>Want to build this <span className={`${italic} text-[#eb5b27]`}>with us?</span></h2>
        <p className="text-lg leading-[1.5] text-[#f0eee9]/70">We look for people who care about how work feels, not only how it runs.</p>
      </div>
      <button type="button" data-reveal onClick={onRoles} className={ghost}>See open roles <Art name="a5ee6cc14e604adc.svg" className={primaryArrow} /></button>
    </div>
  </section>
}

export default function AboutPage({ closing, onSoon }: { closing: ReactNode; onSoon: (label: string) => void }) {
  return <main>
    <Hero />
    <Story />
    <Philosophy />
    <Founders />
    <Team />
    <Careers onRoles={() => onSoon('Careers')} />
    {closing}
  </main>
}
