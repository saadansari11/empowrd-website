import { useState, type ReactNode } from 'react'
import { Art, SectionHeading, Selection, asset, container, delay, display, ghost, glassCard, italic, padding, primaryArrow, textLink } from './ui'
import BeliefOrbit from './BeliefOrbit'
import FoundersReveal from './FoundersReveal'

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

// Placeholder team: names and roles to be replaced with the real team.
// SAMPLE team: names and roles are placeholders until the real team is confirmed. Photos are brand shoot crops.
const team = [
  ['team-1.jpg', 'Rohan Mehta', 'Workflow Designer'],
  ['team-2.jpg', 'Mina Park', 'Organisational Psychologist'],
  ['team-3.jpg', 'Leo Fernandes', 'AI Systems Lead'],
  ['team-4.jpg', 'Hana Sato', 'Delivery Manager'],
]

// Logomark path from Saad's Figma hero (About page, node 383:33741), 1527 x 1232.
const heroMarkMotion: 'loop' | 'still' = 'still'
const heroMarkPath = 'M1359.6 380.12L1364.14 394.35L1527.36 760.84L1227.23 894.51L928.33 223.37L873.18 200.94C866.62 198.43 859.26 198.12 853.23 200.81C841.16 206.18 832.3 222.76 838.35 236.35L984.09 563.61L493.13 370.2C486.57 367.68 479.21 367.38 473.18 370.07C461.11 375.44 453.74 391.35 459.79 404.94L768.75 1098.69L470.16 1231.67L0 175.96L15.06 169.26L543.08 376.87L378.53 7.38L395.11 0L1359.6 380.12ZM997.99 996.6C901.47 1039.58 785.95 995.23 742.96 898.72C699.3 800.67 743.62 685.16 840.15 642.17C938.19 598.51 1053.72 642.83 1097.38 740.87C1140.37 837.39 1096.03 952.93 997.99 996.6Z'

function Hero() {
  // Saad's Figma "01 · Hero" (383:33731): one statement lower left, the logomark at 14% running off the right edge.
  // Inside the mark, soft brand-colour blobs drift slowly so the gradient flows like liquid; the outline stays still.
  const blobs: [number, number, number, string, string][] = [
    [380, 360, 520, 'hero-blob-a', 'url(#hm-light)'],
    [1100, 820, 600, 'hero-blob-b', 'url(#hm-deep)'],
    [760, 560, 460, 'hero-blob-c', 'url(#hm-light)'],
    [1300, 520, 420, 'hero-blob-d', 'url(#hm-deep)'],
  ]
  return <section id="about-top" className="relative isolate overflow-clip bg-carbon [container-type:inline-size]">
    {/* Position from Saad's updated Figma hero (pattern 383:33737). Saad asked for it to stay still; heroMarkMotion
        'loop' would make it drift top to bottom with a second copy one period apart. */}
    <div aria-hidden="true" className={`pointer-events-none absolute top-[-6.94cqw] left-[42.5%] w-[81.11%] opacity-[.14] select-none max-lg:top-[38%] max-lg:left-[28%] max-lg:w-[150%] ${heroMarkMotion === 'loop' ? 'motion-safe:animate-[hero-mark-fall_60s_linear_infinite]' : ''}`}>
      {(heroMarkMotion === 'loop' ? [0, 1] : [1]).map(n => <svg key={n} viewBox="0 0 1527 1232" className={`block h-auto w-full pb-[18%] ${n ? '' : 'absolute bottom-full left-0'}`}>
      <defs>
        <clipPath id={`hm-clip-${n}`}><path d={heroMarkPath} /></clipPath>
        <linearGradient id={`hm-base-${n}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f0eee9" stopOpacity=".55" /><stop offset=".45" stopColor="#eb5b27" /><stop offset="1" stopColor="#242424" stopOpacity=".6" />
        </linearGradient>
        <radialGradient id={`hm-light-${n}`}><stop offset="0" stopColor="#f0eee9" stopOpacity=".95" /><stop offset="1" stopColor="#f0eee9" stopOpacity="0" /></radialGradient>
        <radialGradient id={`hm-deep-${n}`}><stop offset="0" stopColor="#242424" stopOpacity=".95" /><stop offset="1" stopColor="#242424" stopOpacity="0" /></radialGradient>
      </defs>
      <g clipPath={`url(#hm-clip-${n})`}>
        <rect width="1527" height="1232" fill="#eb5b27" />
        <rect width="1527" height="1232" fill={`url(#hm-base-${n})`} className="hero-liquid-base" />
        {blobs.map(([cx, cy, r, anim, fill]) => <circle key={anim} cx={cx} cy={cy} r={r} fill={fill.replace(")", `-${n})`)} className={`hero-liquid ${anim}`} />)}
      </g>
    </svg>)}
    </div>
    <div className={`${container} flex min-h-[520px] flex-col justify-end pt-[clamp(140px,11.46cqw,165px)] pb-[clamp(64px,7.2cqw,104px)] lg:h-[651px]`}>
      <svg viewBox="0 0 58 58" aria-hidden="true" className="mb-[clamp(48px,7.4cqw,106px)] size-[clamp(44px,4.03cqw,58px)] fill-[#eb5b27] motion-safe:animate-[rise_820ms_var(--ease-reveal)_both]"><path d="M0 58V.18H.95L1.39.64 16.48 15.85V15.8L20.76 20.1V0H21.7L22.05.34 37.24 15.62 41.52 19.93 58 36.54V58H41.52V20.78L39.53 18.77C38.68 17.93 37.24 18.52 37.24 19.72V37.52L20.76 20.95 18.76 18.95C17.92 18.11 16.48 18.7 16.48 19.9V58H0Z" /></svg>
      <h1 className={`${light} max-w-[724px] text-[clamp(32px,3.62vw,52px)] leading-[1.05] tracking-[-1px] lg:[text-wrap:wrap] text-white motion-safe:animate-[rise_900ms_var(--ease-reveal)_80ms_both]`}>
        At empowrd, we believe people do their best work when the small stuff is out of their way.<br className="max-lg:hidden" /> So <span className={`${italic} text-[#eb5b27]`}>that's where we start.</span>
      </h1>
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

function Team() {
  // After Saad's reference: a full-width list with thin rules, one portrait beside it. Hover, focus or tap a
  // row to fill it Sunset Blaze, nudge the name and swap the portrait. On phones the portrait opens in the row.
  const [active, setActive] = useState(0)
  return <section id="about-team" className="relative isolate overflow-clip">
    <div className={`${container} ${padding}`}>
      <SectionHeading title="The people behind the work." href="#/about/careers" label="Join the team" />
      <div className="grid items-start gap-[clamp(24px,3.3vw,48px)] lg:grid-cols-[minmax(0,1fr)_clamp(300px,27vw,388px)]">
        <ul className="border-t border-[#f0eee9]/16">
          {team.map(([photo, name, role], i) => {
            const on = active === i
            return <li key={photo} className="border-b border-[#f0eee9]/16">
              <button type="button" aria-pressed={on} onPointerEnter={e => { if (e.pointerType === 'mouse') setActive(i) }} onFocus={() => setActive(i)} onClick={() => setActive(i)}
                className={`relative grid w-full cursor-pointer grid-cols-1 items-center gap-1 px-[clamp(16px,1.7vw,24px)] py-[clamp(20px,2.3vw,32px)] text-left outline-none motion-safe:transition-colors motion-safe:duration-500 focus-visible:ring-2 focus-visible:ring-[#f0eee9] sm:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] sm:gap-6 ${on ? 'bg-[#eb5b27] text-[#242424]' : 'text-[#f0eee9] hover:bg-[#f0eee9]/[.04]'}`}>
                <span className={`font-[family-name:var(--regular)] text-[clamp(26px,2.8vw,40px)] leading-[1.1] tracking-[-.02em] whitespace-nowrap motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-[cubic-bezier(.2,.8,.2,1)] ${on ? 'translate-x-3' : ''}`}>{name}</span>
                <span className={`text-[15px] leading-snug sm:text-base ${on ? 'text-[#242424]/80' : 'text-[#f0eee9]/60'}`}>({role})</span>
              </button>
              <div className={`grid lg:hidden motion-safe:transition-[grid-template-rows] motion-safe:duration-500 ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                <div className="min-h-0 overflow-hidden">
                  <img src={asset(`about/${photo}`)} alt={`${name}, ${role}`} loading="lazy" className="my-4 aspect-[4/5] w-[min(100%,320px)] rounded-2xl object-cover" />
                </div>
              </div>
            </li>
          })}
        </ul>
        <div className="relative hidden aspect-[4/5] overflow-hidden rounded-2xl bg-[#f0eee9]/[.04] lg:block">
          {team.map(([photo, name, role], i) => <img key={photo} src={asset(`about/${photo}`)} alt={active === i ? `${name}, ${role}` : ''} aria-hidden={active !== i} loading="lazy"
            className={`absolute inset-0 size-full object-cover motion-safe:transition-[opacity,scale] motion-safe:duration-700 motion-safe:ease-[cubic-bezier(.2,.8,.2,1)] ${active === i ? 'scale-100 opacity-100' : 'scale-[1.04] opacity-0'}`} />)}
        </div>
      </div>
    </div>
  </section>
}

function Careers() {
  return <section id="about-careers" className="relative isolate overflow-clip border-y border-white/10">
    <div className={`${container} flex flex-wrap items-end justify-between gap-x-10 gap-y-6 py-[clamp(56px,6vw,88px)]`}>
      <div data-reveal className="grid max-w-[640px] gap-4">
        <h2 className={`${light} ${display} text-[#f0eee9]`}>Want to build this <span className={`${italic} text-[#eb5b27]`}>with us?</span></h2>
        <p className="text-lg leading-[1.5] text-[#f0eee9]/70">We look for people who care about how work feels, not only how it runs.</p>
      </div>
      <a href="#/careers" data-reveal className={ghost}>See open roles <Art name="a5ee6cc14e604adc.svg" className={primaryArrow} /></a>
    </div>
  </section>
}

export default function AboutPage({ closing }: { closing: ReactNode }) {
  return <main>
    <Hero />
    <BeliefOrbit />
    <Story />
    <Philosophy />
    <FoundersReveal />
    <Team />
    <Careers />
    {closing}
  </main>
}
