import { useEffect, useRef, useState, type CSSProperties } from 'react'

// "Our approach": three steps, each with a small animated widget drawn in Sunset Blaze strokes on a dark ground.
// Diagnose = a radar sweep that pings the friction it finds. Blueprint = lines that draw a plan.
// Implement & Evolve = a code card and action chips that come together, then a rising result.

const blaze = '#eb5b27'
const cloud = '#f0eee9'
const mono = 'font-[family-name:var(--mono)] font-normal'
const at = (ms: number) => ({ animationDelay: `${ms}ms` }) as CSSProperties

// Solutions page (Saad, 2026-12-23): the steps and panel carry the animated bento tiles that used to sit on Home.
const tiles: Record<string, { src: string; fit: string }> = {
  'People.': { src: 'people-v7', fit: 'h-full w-auto' },
  'Processes.': { src: 'processes', fit: 'w-full h-auto' },
  'Challenges.': { src: 'challenges', fit: 'w-full h-auto' },
  'Intelligent systems.': { src: 'build-around', fit: 'w-full h-auto' },
}
const bentoSteps = [
  { title: 'People.', body: 'We start with the people doing the work and how their day really runs.', Widget: Radar },
  { title: 'Processes.', body: 'We map each workflow end to end and find where it slows down.', Widget: Radar },
  { title: 'Challenges.', body: 'We bring every challenge into one view, so nothing gets patched twice.', Widget: Radar },
  { title: 'Intelligent systems.', body: 'Then we build systems that fit the way your team already works.', Widget: Radar },
]

const widgetSteps = [
  { title: 'Diagnose.', body: 'We scan how your teams really work and find where time and effort leak away.', Widget: Radar },
  { title: 'Blueprint.', body: 'We draw a clear plan for what changes, in what order and why it pays back.', Widget: Blueprint },
  { title: 'Implement & Evolve.', body: 'We put the systems live, bring your people with us and keep improving.', Widget: Implement },
]

// Saad's layout (Figma 454:2375): the steps stack on the left, one large panel on the right plays the active step's widget.
// Hovering or focusing a step (or tapping it) makes it active; its widget restarts from the beginning.
export default function Approach({ media = 'widgets' }: { media?: 'widgets' | 'bento' }) {
  const steps = media === 'bento' ? bentoSteps : widgetSteps
  const [active, setActive] = useState(0)
  const [play, setPlay] = useState(0)
  const panel = useRef<HTMLDivElement>(null)
  const [run, setRun] = useState(false)
  useEffect(() => {
    const el = panel.current
    if (!el) return
    const watch = new IntersectionObserver(([entry]) => setRun(entry.isIntersecting), { threshold: .3 })
    watch.observe(el)
    return () => watch.disconnect()
  }, [])
  const pick = (i: number) => {
    if (i === active) return
    setActive(i)
    setPlay((n) => n + 1)
  }
  const { Widget } = steps[active]
  return <div data-reveal className="relative grid border-y border-dashed border-white/12 md:grid-cols-[594fr_686fr]">
    <div className="grid content-start md:border-r md:border-white/10">
      {steps.map((step, i) => <button
        key={step.title}
        type="button"
        aria-pressed={active === i}
        aria-controls="approach-panel"
        onPointerEnter={({ pointerType }) => { if (pointerType === 'mouse') pick(i) }}
        onFocus={() => pick(i)}
        onClick={() => pick(i)}
        className={`group grid cursor-default gap-4 py-[clamp(20px,2.2vw,28px)] pr-6 text-left outline-none ${i ? 'border-t border-dashed border-white/12' : ''} md:min-h-[190px] md:content-start`}
      >
        <span className={`grid max-w-[380px] gap-4 transition-opacity duration-500 ease-out ${active === i ? 'opacity-100' : 'opacity-20 group-hover:opacity-40 group-focus-visible:opacity-60'}`}>
          <span className="font-[family-name:'Gelasio:Regular'] text-[clamp(32px,2.8vw,40px)] leading-[1.15] tracking-[-.01em] text-[#f0eee9] group-focus-visible:underline group-focus-visible:decoration-[#eb5b27] group-focus-visible:underline-offset-8">{step.title}</span>
          <span className="font-[family-name:'Geist:Light'] text-[17px] leading-[1.5] font-light text-pretty text-[#f0eee9]/60">{step.body}</span>
        </span>
      </button>)}
    </div>
    <div id="approach-panel" ref={panel} aria-live="polite" className="relative overflow-hidden border-t border-dashed border-white/12 md:min-h-[570px] md:overflow-visible md:border-t-0">
      <span className="sr-only">{steps[active].title} {steps[active].body}</span>
      {media === 'bento' ? <Tile key={play} name={steps[active].title} run={run} /> : <div key={play} data-run={run} aria-hidden="true" className="approach relative aspect-[400/320] w-full animate-[approach-swap_.6s_cubic-bezier(.2,.8,.2,1)_both] md:absolute md:inset-y-0 md:left-0 md:h-full md:w-auto motion-reduce:animate-none">
        <Widget />
      </div>}
    </div>
  </div>
}

// One tile at a time, shown whole and centred in the panel. It plays only while the section is on screen,
// restarts when its step becomes active, and holds its first frame with reduced motion.
function Tile({ name, run }: { name: string; run: boolean }) {
  const video = useRef<HTMLVideoElement>(null)
  const { src, fit } = tiles[name]
  useEffect(() => {
    const v = video.current
    if (!v) return
    if (run && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) v.play().catch(() => {})
    else v.pause()
  }, [run])
  const base = `${import.meta.env.BASE_URL}assets/solutions/${src}`
  return <div aria-hidden="true" className="relative flex aspect-[686/570] w-full animate-[approach-swap_.6s_cubic-bezier(.2,.8,.2,1)_both] items-center justify-center p-[clamp(16px,2.2vw,32px)] md:absolute md:inset-0 md:aspect-auto md:pr-0 motion-reduce:animate-none">
    <div className="flex size-full items-center justify-center overflow-hidden">
      <video ref={video} src={`${base}.mp4`} poster={`${base}.jpg`} muted loop playsInline preload="auto" className={`block max-h-full max-w-full rounded-xl ${fit}`} />
    </div>
  </div>
}

const cx = 200, cy = 196, sweepMs = 4800
const polar = (deg: number, r: number) => [cx + r * Math.sin(deg * Math.PI / 180), cy - r * Math.cos(deg * Math.PI / 180)]
const wedge = Array.from({ length: 14 }, (_, i) => {
  const a1 = -56 + i * 4, a2 = a1 + 4.4
  const [x1, y1] = polar(a1, 190), [x2, y2] = polar(a2, 190)
  return { d: `M${cx} ${cy}L${x1} ${y1}A190 190 0 0 1 ${x2} ${y2}Z`, o: ((i + 1) / 14) ** 2 * .22 }
})
const blips = [
  { deg: 58, r: 118, label: 'Approvals wait 4 days' },
  { deg: 142, r: 66, label: '3 manual handoffs' },
  { deg: 248, r: 132, label: 'Data re-keyed twice' },
  { deg: 318, r: 52 },
]

function Radar() {
  return <svg viewBox="0 0 400 320" className="absolute inset-0 h-full w-full">
    <defs>
      <radialGradient id="radar-fade" cx="50%" cy="61%" r="62%"><stop offset="70%" stopColor="#fff" /><stop offset="100%" stopColor="#fff" stopOpacity="0" /></radialGradient>
      <mask id="radar-mask"><rect width="400" height="320" fill="url(#radar-fade)" /></mask>
    </defs>
    <g mask="url(#radar-mask)">
      <g fill="none" stroke={blaze} strokeOpacity=".28">
        {[44, 88, 132, 176].map((r) => <circle key={r} cx={cx} cy={cy} r={r} />)}
      </g>
      <g stroke={blaze} strokeOpacity=".22" strokeDasharray="3 5">
        <path d={`M0 ${cy}H400M${cx} 0V320`} />
        <path d={`M${cx - 200} ${cy - 200}L${cx + 200} ${cy + 200}M${cx + 200} ${cy - 200}L${cx - 200} ${cy + 200}`} />
      </g>
      <g className="radar-sweep" style={{ transformOrigin: `${cx}px ${cy}px`, animationDuration: `${sweepMs}ms` }}>
        {wedge.map(({ d, o }, i) => <path key={i} d={d} fill={blaze} fillOpacity={o} />)}
        <line x1={cx} y1={cy} x2={cx} y2={cy - 190} stroke={blaze} strokeWidth="1.5" />
      </g>
      <circle cx={cx} cy={cy} r="3" fill={blaze} />
    </g>
    {blips.map(({ deg, r, label }) => {
      const [x, y] = polar(deg, r)
      const ms = { animationDelay: `${(deg / 360) * sweepMs}ms`, animationDuration: `${sweepMs}ms` }
      const left = x > 290
      const w = label ? label.length * 6.3 + 20 : 0
      return <g key={deg}>
        <circle className="radar-ping" style={{ ...ms, transformOrigin: `${x}px ${y}px` }} cx={x} cy={y} r="10" fill="none" stroke={blaze} />
        <circle className="radar-blip" style={ms} cx={x} cy={y} r="3.5" fill={blaze} />
        {label && <g transform={`translate(${left ? x - 10 - w : x + 10} ${y - 11})`}>
          <rect width={w} height="22" rx="5" fill="#242424" stroke={blaze} strokeOpacity=".45" />
          <text className={`radar-blip ${mono}`} style={ms} x="10" y="11.5" dominantBaseline="middle" fill={cloud} fontSize="10.5">{label}</text>
        </g>}
      </g>
    })}
  </svg>
}

// Blueprint: a grid, then the plan's lines draw in one after another, labels settle in, and it all clears and redraws.
const plan = [
  'M40 76H360V292H40Z',
  'M40 60H360M40 55V65M200 55V65M360 55V65',
  'M64 104h104v48H64Z',
  'M232 104h104v48H232Z',
  'M148 220h104v48H148Z',
  'M168 128H226M219 123l7 5-7 5',
  'M284 152V244H258M265 239l-7 5 7 5',
  'M116 152V244H142M135 239l7 5-7 5',
]
const planLabels: [number, number, string][] = [[116, 132, 'Intake'], [284, 132, 'Review'], [200, 248, 'Approve'], [120, 50, 'Phase 1'], [280, 50, 'Phase 2']]

function Blueprint() {
  return <svg viewBox="0 0 400 320" className="absolute inset-0 h-full w-full">
    <g stroke={blaze} strokeOpacity=".09">
      {Array.from({ length: 11 }, (_, i) => <path key={`v${i}`} d={`M${24 + i * 35.2} 36V306`} />)}
      {Array.from({ length: 8 }, (_, i) => <path key={`h${i}`} d={`M24 ${44 + i * 37.4}H376`} />)}
    </g>
    <g className={mono} fontSize="11">
      {[14, 28, 42].map((x) => <circle key={x} cx={x} cy="16" r="4" fill={cloud} fillOpacity=".16" />)}
      <text x="200" y="20" textAnchor="middle" fill={cloud} fillOpacity=".8">roadmap.blueprint</text>
      <g transform="translate(318 5)"><rect width="70" height="22" rx="5" fill="#242424" stroke={blaze} strokeOpacity=".45" />
        <circle className="bp-dot" cx="12" cy="11" r="3" fill={blaze} /><text x="21" y="15" fill={cloud} fontSize="10">Drafting</text></g>
    </g>
    <circle className="bp-line" style={at(300)} pathLength={1} cx="200" cy="184" r="78" fill="none" stroke={blaze} strokeOpacity=".3" strokeDasharray="1" />
    <g fill="none" stroke={blaze} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      {plan.map((d, i) => <path key={d} className="bp-line" style={at(i * 380)} pathLength={1} strokeDasharray="1" d={d} />)}
    </g>
    <g className={mono} fontSize="11" textAnchor="middle" fill={cloud}>
      {planLabels.map(([x, y, t], i) => <text key={t} className="bp-label" style={at(1600 + i * 260)} x={x} y={y}>{t}</text>)}
    </g>
  </svg>
}

// Implement & Evolve: a code card types in, actions fly in and snap into place, connectors draw, then a result climbs.
const code: [string, string][] = [['systems', '.implement({'], ['', '  people: "enabled",'], ['', '  workflows: 3,'], ['', '}).evolve()']]
const actions = [
  { label: 'Sync CRM', y: 40, from: 'translate(70px,-40px) rotate(8deg)' },
  { label: 'Route approvals', y: 80, from: 'translate(90px,10px) rotate(-6deg)' },
  { label: 'Notify team', y: 120, from: 'translate(60px,60px) rotate(5deg)' },
]
const steps2 = 'M28 292H74V280H120V284H166V262H212V248H258V226H304V204H350V186H372'

function Implement() {
  return <svg viewBox="0 0 400 320" className="absolute inset-0 h-full w-full">
    <defs>
      <linearGradient id="impl-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={blaze} stopOpacity=".28" /><stop offset="1" stopColor={blaze} stopOpacity="0" /></linearGradient>
    </defs>
    <g className="impl-in" style={{ ...at(0), '--from': 'translateY(10px)' } as CSSProperties}>
      <rect x="24" y="28" width="206" height="124" rx="10" fill="#242424" stroke={blaze} strokeOpacity=".4" />
      {[38, 50, 62].map((x) => <circle key={x} cx={x} cy="44" r="3.5" fill={cloud} fillOpacity=".16" />)}
      <text x="216" y="48" textAnchor="end" fill={cloud} fillOpacity=".5" fontSize="10" className={mono}>live.ts</text>
    </g>
    <g className={mono} fontSize="11">
      {code.map(([key, rest], i) => <text key={i} className="impl-in" style={{ ...at(300 + i * 320), '--from': 'translateX(-8px)', whiteSpace: 'pre' } as CSSProperties} x="38" y={78 + i * 18}>
        <tspan fill={blaze}>{key}</tspan><tspan fill={cloud}>{rest}</tspan>
      </text>)}
      <rect className="impl-caret" x="38" y="131" width="6" height="2" fill={blaze} />
    </g>
    <g fill="none" stroke={blaze} strokeOpacity=".6" strokeWidth="1.2">
      {actions.map(({ y }, i) => <path key={y} className="bp-line" style={at(2700 + i * 160)} pathLength={1} strokeDasharray="1" d={`M230 90C246 90 240 ${y + 14} 258 ${y + 14}`} />)}
    </g>
    {actions.map(({ label, y, from }, i) => <g key={label} className="impl-in" style={{ ...at(1500 + i * 280), '--from': from, transformOrigin: `320px ${y + 14}px` } as CSSProperties}>
      <rect x="258" y={y} width="122" height="28" rx="8" fill="#242424" stroke={blaze} strokeOpacity=".55" />
      <circle cx="272" cy={y + 14} r="3.5" fill={blaze} />
      <text x="282" y={y + 18} fill={cloud} fontSize="10.5" className={mono}>{label}</text>
    </g>)}
    <g className="impl-in" style={{ ...at(3300), '--from': 'translateY(6px)' } as CSSProperties}>
      <rect x="250" y="164" width="126" height="24" rx="6" fill="#242424" stroke={blaze} strokeOpacity=".45" />
      <text x="262" y="180" fill={cloud} fontSize="10.5" className={mono}><tspan fill={blaze}>+18%</tspan> this quarter</text>
    </g>
    <path className="impl-in" style={{ ...at(3600), '--from': 'translateY(8px)' } as CSSProperties} d={`${steps2}V300H28Z`} fill="url(#impl-fill)" />
    <path className="bp-line" style={at(3400)} pathLength={1} strokeDasharray="1" d={steps2} fill="none" stroke={blaze} strokeWidth="1.5" />
    <path d="M28 300H372" stroke={cloud} strokeOpacity=".12" />
  </svg>
}
