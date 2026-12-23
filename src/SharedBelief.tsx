import { useEffect, useRef } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { Art, ghost, primaryArrow } from './ui'

// "Smart systems, shared belief." The About Empowrd section.
// On desktop the section pins full screen: photos of people at work and three small widgets
// (people, operations, AI systems) fly in from the edges and settle around the headline as you scroll,
// then the line about what Empowrd does comes through. Brand colours only. Mobile shows a simple stack.

const asset = (name: string) => `/assets/${name}`
const mono = 'font-[family-name:var(--mono)] font-normal'
const italic = 'font-[family-name:var(--serif)] font-normal italic'

// Board units: a 1440 x 900 board that scales to fit the screen.
const u = (px: number) => `calc(var(--u) * ${px})`

type Piece = { id: string; x: number; y: number; w: number; h: number; tilt: number; from: [number, number] }

const pieces: Piece[] = [
  { id: 'photo-desk', x: 150, y: 105, w: 220, h: 226, tilt: -3, from: [-520, -420] },
  { id: 'people', x: 40, y: 365, w: 254, h: 230, tilt: 2, from: [-700, 40] },
  { id: 'operations', x: 290, y: 650, w: 280, h: 200, tilt: -2, from: [-360, 520] },
  { id: 'ai', x: 1075, y: 105, w: 260, h: 236, tilt: 3, from: [560, -440] },
  { id: 'photo-team', x: 1110, y: 380, w: 270, h: 270, tilt: -2.5, from: [700, 60] },
  { id: 'photo-lead', x: 830, y: 660, w: 200, h: 200, tilt: 2.5, from: [380, 560] },
]

function Photo({ name, alt, children }: { name: string; alt: string; children?: ReactNode }) {
  return <div className="relative size-full overflow-hidden rounded-[inherit] bg-[#242424]">
    <img src={asset(name)} alt={alt} draggable={false} className="size-full object-cover" />
    {children}
  </div>
}

function PeopleWidget() {
  return <div className="flex size-full flex-col rounded-[inherit] bg-[#f0eee9] text-[#242424]" style={{ padding: u(22), gap: u(14) }}>
    <p className={mono} style={{ fontSize: u(13) }}>people.enable()</p>
    <div className="flex">
      {['PR', 'MF', 'AK', 'TI'].map((initials, i) => <span key={initials} className={`grid place-items-center rounded-full border-2 border-[#f0eee9] font-medium ${i === 0 ? 'bg-[#eb5b27] text-[#f0eee9]' : 'bg-[#242424] text-[#f0eee9]'}`}
        style={{ width: u(44), height: u(44), fontSize: u(13), marginLeft: i ? u(-6) : 0 }}>{initials}</span>)}
    </div>
    <div className="mt-auto flex items-baseline justify-between">
      <span style={{ fontSize: u(15) }}>Roles mapped</span><span className="font-medium" style={{ fontSize: u(24) }}>12/12</span>
    </div>
    <div>
      <div className="flex justify-between text-[#242424]/65" style={{ fontSize: u(13), marginBottom: u(6) }}><span>Adoption</span><span>86%</span></div>
      <div className="overflow-hidden rounded-full bg-[#242424]/12" style={{ height: u(6) }}><div className="h-full w-[86%] rounded-full bg-[#eb5b27]" /></div>
    </div>
  </div>
}

function OperationsWidget() {
  return <div className="flex size-full flex-col rounded-[inherit] border border-[#f0eee9]/14 bg-[#242424] text-[#f0eee9]" style={{ padding: u(22), gap: u(12) }}>
    <p className={`${mono} text-[#eb5b27]`} style={{ fontSize: u(13) }}>workflow.diagnose()</p>
    {[['Manual handoffs', '14', '3'], ['Month-end close', '9d', '3d']].map(([label, before, after]) => <div key={label} className="flex items-center justify-between border-t border-[#f0eee9]/12" style={{ paddingTop: u(10), fontSize: u(15) }}>
      <span className="text-[#f0eee9]/75">{label}</span>
      <span className="font-medium"><span className="text-[#f0eee9]/45 line-through">{before}</span> <span aria-hidden="true">→</span> {after}</span>
    </div>)}
    <span className="mt-auto w-fit rounded-full bg-[#eb5b27] text-[#f0eee9]" style={{ fontSize: u(13), padding: `${u(5)} ${u(12)}` }}>Streamlined</span>
  </div>
}

function AiWidget() {
  return <div className="flex size-full flex-col rounded-[inherit] bg-[#eb5b27] text-[#f0eee9]" style={{ padding: u(22), gap: u(6) }}>
    <p className={mono} style={{ fontSize: u(13) }}>agent.triage( "claims" )</p>
    <p className="mt-auto font-light leading-none tracking-[-.03em]" style={{ fontSize: u(64) }}>4h</p>
    <p style={{ fontSize: u(15) }}>Average turnaround, down from 4 days</p>
    <span className="mt-2 flex w-fit items-center rounded-full bg-[#242424] text-[#f0eee9]" style={{ fontSize: u(13), padding: `${u(5)} ${u(12)}`, gap: u(6) }}>
      <span className="rounded-full bg-[#f0eee9]" style={{ width: u(6), height: u(6) }} />Live, with human sign-off
    </span>
  </div>
}

function content(id: string) {
  switch (id) {
    case 'photo-desk': return <Photo name="6feb840a3ee506bc.png" alt="A colleague working at a laptop in a shared office" />
    case 'people': return <PeopleWidget />
    case 'operations': return <OperationsWidget />
    case 'ai': return <AiWidget />
    case 'photo-team': return <Photo name="our-work-team.png" alt="A team working together at an outdoor table">
      <span className="absolute rounded-xl bg-[#f0eee9] text-[#242424] shadow-[0_8px_20px_#24242440]" style={{ left: u(14), top: u(14), fontSize: u(14), padding: `${u(8)} ${u(12)}` }}>Workshop, day one</span>
    </Photo>
    case 'photo-lead': return <Photo name="06ad23c1c5c0312a.png" alt="A business leader thinking at a desk" />
  }
}

// The Empowrd logomark (from Saad's Figma, node 422:34250), drawn in currentColor.
function Mark({ className = '', style, tracked = false }: { className?: string; style?: CSSProperties; tracked?: boolean }) {
  return <svg data-mark={tracked ? '' : undefined} aria-hidden="true" viewBox="41 41 66.5 66.5" fill="currentColor" className={className} style={style}>
    <path d="M107.322 41.5564V107.127H106.246L105.734 106.608L88.5169 89.3545V89.4123L83.639 84.5343V107.329H82.5638L82.1669 106.947L64.8343 89.6143L59.9492 84.7364L41.1445 65.8884V41.5564H59.9492V83.7694L62.2222 86.0424C63.1891 87.0021 64.8343 86.3238 64.8343 84.96V64.7772L83.639 83.5674L85.912 85.8404C86.8717 86.8001 88.5169 86.1218 88.5169 84.758V41.5564H107.322Z" />
    <circle cx="74.2373" cy="52.1493" r="10.997" />
  </svg>
}

const heading = <>Smart systems,<br /><span className={`${italic} text-[#eb5b27]`}>shared belief.</span></>
const body = 'We bring people and organisations, business operations and AI systems together to make businesses more capable.'
const cta = <a href="#/about" className={`${ghost} w-fit`}>Learn more <Art name="a5ee6cc14e604adc.svg" className={primaryArrow} /></a>

export default function SharedBelief() {
  const wrap = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const items = [...el.querySelectorAll<HTMLElement>('[data-piece]')]
    const copy = el.querySelector<HTMLElement>('[data-copy]')
    const title = el.querySelector<HTMLElement>('[data-title]')
    const intro = el.querySelector<HTMLElement>('[data-intro]')
    const mark = el.querySelector<SVGElement>('[data-mark]')
    let frame = 0
    const ease = (t: number) => 1 - Math.pow(1 - t, 3)
    const clamp = (t: number) => Math.min(1, Math.max(0, t))
    const update = () => {
      frame = 0
      const box = el.getBoundingClientRect()
      const travel = box.height - window.innerHeight
      const p = reduce.matches ? 1 : clamp(travel > 0 ? -box.top / travel : 1)
      // Opening (Saad, client review 2026-12-22): a dark screen with "About empowrd". As you scroll the heading
      // rolls down and shrinks, then fades as the board below comes in.
      // The words and the logomark slide right together as one group while the words fade.
      // Only then does the mark travel on to the centre above the headline, shrink and turn Cloud Dancer.
      const t = clamp(p / .12)
      const slide = 420 * ease(t)
      if (intro) {
        intro.style.translate = `${u(slide)} 0`
        intro.style.opacity = String(1 - t)
      }
      if (mark) {
        const m = ease(clamp((p - .12) / .2))
        const mix = (from: number, to: number) => Math.round(from + (to - from) * m)
        mark.style.translate = `${u(slide + (315 - 420) * m)} ${u(87 * m)}`
        mark.style.scale = String(1 - .41 * m)
        mark.style.color = `rgb(${mix(235, 240)} ${mix(91, 238)} ${mix(39, 233)})`
      }
      const q = clamp((p - .12) / .88)
      items.forEach((item, i) => {
        const piece = pieces[i]
        const t = ease(clamp((q - i * .05) / .55))
        const unit = item.offsetWidth / piece.w
        item.style.translate = `${(piece.from[0] * (1 - t) * unit).toFixed(1)}px ${(piece.from[1] * (1 - t) * unit).toFixed(1)}px`
        item.style.rotate = `${(piece.tilt + (i % 2 ? 14 : -14) * (1 - t)).toFixed(2)}deg`
        item.style.scale = String(.82 + .18 * t)
        item.style.opacity = String(clamp(t * 1.6))
      })
      if (title) {
        title.style.scale = String(.9 + .1 * ease(clamp(q / .5)))
        title.style.opacity = String(clamp((p - .12) / .2))
      }
      if (copy) {
        const c = ease(clamp((q - .62) / .25))
        copy.style.opacity = String(c)
        copy.style.translate = `0 ${((1 - c) * 24).toFixed(1)}px`
      }
    }
    const queue = () => { if (!frame) frame = requestAnimationFrame(update) }
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    reduce.addEventListener('change', queue)
    update()
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
      reduce.removeEventListener('change', queue)
    }
  }, [])

  return <section id="about" aria-labelledby="about-heading" className="relative isolate overflow-clip bg-[#171615] text-[#f0eee9]">
    {/* Desktop: pinned board */}
    <div ref={wrap} className="hidden h-[340svh] [container-type:inline-size] motion-reduce:h-auto lg:block">
      <div className="sticky top-0 flex h-svh items-center [--u:min(calc(100cqw/1440),calc(100svh/900))] motion-reduce:static">
        <div className="relative mx-auto" style={{ width: u(1440), height: u(900) } as CSSProperties}>
          <p data-intro aria-hidden="true" className="absolute font-light tracking-[-.02em] text-[#f0eee9] motion-reduce:hidden" style={{ left: u(95), top: u(81), fontSize: u(96), lineHeight: 1.08 }}>About<br />empowrd</p>
          <Mark tracked className="absolute origin-top-left text-[#eb5b27]" style={{ left: u(385), top: u(107), width: u(66), height: u(66) }} />
          <div className="absolute inset-0 grid place-content-center justify-items-center text-center">
            <h2 id="about-heading" data-title className="leading-[.95] font-light tracking-[-.035em]" style={{ fontSize: u(104) }}>{heading}</h2>
            <div data-copy className="grid justify-items-center" style={{ marginTop: u(28), gap: 28 }}>
              <p className="text-[#f0eee9]/75 whitespace-nowrap" style={{ fontSize: u(20), lineHeight: 1.45 }}>We bring people and organisations, business operations and<br />AI systems together to make businesses more capable.</p>
              {cta}
            </div>
          </div>
          {pieces.map((piece) => <div key={piece.id} data-piece className="absolute overflow-hidden rounded-[22px] shadow-[0_24px_60px_#0000008c]"
            style={{ left: u(piece.x), top: u(piece.y), width: u(piece.w), height: u(piece.h), rotate: `${piece.tilt}deg` }}>{content(piece.id)}</div>)}
        </div>
      </div>
    </div>
    {/* Mobile and tablet: the opening heading, then a simple stack */}
    <div className="mx-auto w-full max-w-[1440px] px-[clamp(24px,5.56vw,80px)] pt-[clamp(76px,8.9vw,128px)] lg:hidden"><p data-reveal className="relative w-fit text-[clamp(56px,14vw,96px)] leading-[1.08] font-light tracking-[-.02em]">About<br />empowrd<Mark className="absolute top-[.18em] left-[3.2em] w-[.68em] text-[#eb5b27]" /></p></div>
    <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-[clamp(24px,5.56vw,80px)] py-[clamp(76px,8.9vw,128px)] [--u:1px] lg:hidden">
      <div data-reveal className="grid gap-5">
        <h2 className="text-[clamp(52px,12vw,96px)] leading-[.95] font-light tracking-[-.035em]">{heading}</h2>
        <p className="max-w-[520px] text-lg leading-relaxed text-[#f0eee9]/75">{body}</p>
        <div className="mt-2">{cta}</div>
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {['photo-desk', 'photo-team', 'people', 'operations', 'ai', 'photo-lead'].map((id, i) => {
          const photo = id.startsWith('photo')
          const wide = !photo || id === 'photo-lead'
          return <div key={id} data-reveal className={`overflow-hidden rounded-[20px] ${wide ? 'col-span-2 md:col-span-1' : ''} ${i % 2 ? 'rotate-[1.2deg]' : 'rotate-[-1.2deg]'}`}
            style={{ aspectRatio: photo ? (id === 'photo-lead' ? '2 / 1' : '1') : undefined, minHeight: photo ? undefined : 200 }}>{content(id)}</div>
        })}
      </div>
    </div>
  </section>
}
