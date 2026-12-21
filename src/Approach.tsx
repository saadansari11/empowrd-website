import { useEffect, useRef, useState, type CSSProperties } from 'react'

// "Our approach": three steps, each with a small animated widget drawn in Sunset Blaze strokes on a dark ground.
// Diagnose = a radar sweep that pings the friction it finds. Blueprint = lines that draw a plan.
// Implement & Evolve = a code card and action chips that come together, then a rising result.

const blaze = '#eb5b27'
const cloud = '#f0eee9'
const mono = 'font-[family-name:var(--mono)] font-normal'
const at = (ms: number) => ({ animationDelay: `${ms}ms` }) as CSSProperties

const steps = [
  { title: 'Diagnose.', body: 'We scan how your teams really work and find where time and effort leak away.', Widget: Radar },
  { title: 'Blueprint.', body: 'We draw a clear plan for what changes, in what order and why it pays back.', Widget: Blueprint },
  { title: 'Implement & Evolve.', body: 'We put the systems live, bring your people with us and keep improving.', Widget: Implement },
]

export default function Approach() {
  return <div className="relative">
    <h2 data-reveal className="mx-auto mb-[clamp(48px,6vw,88px)] max-w-[900px] text-center font-[family-name:'Geist:Light'] text-[clamp(36px,4.4vw,64px)] leading-[1.05] font-light tracking-[-.025em] text-balance text-[#f0eee9]">Three steps to real progress.</h2>
    <div className="grid border-t border-white/10 md:grid-cols-3">
      {steps.map((step, i) => <Step key={step.title} i={i} {...step} />)}
    </div>
  </div>
}

// Each widget loops only while it is on screen, so stacked mobile widgets start when they are reached.
function Step({ title, body, Widget, i }: (typeof steps)[number] & { i: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [run, setRun] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const watch = new IntersectionObserver(([entry]) => setRun(entry.isIntersecting), { threshold: .35 })
    watch.observe(el)
    return () => watch.disconnect()
  }, [])
  return <article data-reveal style={{ '--delay': `${i * 120}ms` } as CSSProperties} className={`relative grid content-start ${i ? 'border-t border-dashed border-white/12 md:border-t-0 md:border-l' : ''}`}>
    <div ref={ref} data-run={run} aria-hidden="true" className="approach relative aspect-[400/320] w-full overflow-hidden">
      <Widget />
    </div>
    <p className="px-[clamp(20px,3.3vw,48px)] pt-6 pb-10 font-[family-name:'Geist:Light'] text-[17px] leading-[1.5] font-light text-pretty text-[#f0eee9]/60 md:pb-4">
      <span className="text-[#f0eee9]">{title}</span> {body}
    </p>
  </article>
}

// Diagnose: rings, dashed crosshairs, a sweep that turns every 4.8s, and blips that light up as it passes.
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
      const left = x > 240
      const w = label ? label.length * 6.3 + 20 : 0
      return <g key={deg}>
        <circle className="radar-ping" style={{ ...ms, transformOrigin: `${x}px ${y}px` }} cx={x} cy={y} r="10" fill="none" stroke={blaze} />
        <circle className="radar-blip" style={ms} cx={x} cy={y} r="3.5" fill={blaze} />
        {label && <g transform={`translate(${left ? x - 10 - w : x + 10} ${y - 11})`}>
          <rect width={w} height="22" rx="5" fill="#242424" stroke={blaze} strokeOpacity=".45" />
          <text className={`radar-blip ${mono}`} style={ms} x="10" y="14.5" fill={cloud} fontSize="10.5">{label}</text>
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
