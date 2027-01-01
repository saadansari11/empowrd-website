import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { light } from './PageKit'
import { mono } from './ui'
import type { CaseStudy } from './content'

// What sits inside a case study card, on Home and on Our Work (Saad, 2027-01-01). Reading order: client, title, the story
// (challenge, then outcome), figures. Only the title is large. No photos (client): a small looping drawing of the result,
// about a tenth of the card, takes their place. Each one shows a figure from that case's V2 copy and nothing else.

const cloud = '#f0eee9', blaze = '#eb5b27'
const wait = (s: number, more?: Record<string, string>) => ({ animationDelay: `${s.toFixed(2)}s`, ...more }) as CSSProperties
const ring = (i: number, n: number, r: number) => {
  const a = (i / n) * Math.PI * 2 - Math.PI / 2
  return [60 + Math.cos(a) * r, 60 + Math.sin(a) * r] as const
}

// 30 hours a handbook, one block each. The level drops to 9.
const Hours = () => <>{Array.from({ length: 30 }, (_, i) => {
  const left = 30 - i <= 9
  return <rect key={i} x={6 + (i % 6) * 18.6} y={15 + Math.floor(i / 6) * 18.6} width="15" height="15" rx="3.5" fill={left ? blaze : cloud} className={left ? undefined : 'case-off'} style={left ? undefined : wait(i * .06)} />
})}</>

// 10 systems feeding one automated flow.
const Systems = () => <>
  {Array.from({ length: 10 }, (_, i) => {
    const [x, y] = ring(i, 10, 50), [a, b] = ring(i, 10, 19)
    return <g key={i}>
      <path d={`M${x} ${y}L${a} ${b}`} stroke={cloud} strokeOpacity=".2" />
      <path d={`M${x} ${y}L${a} ${b}`} pathLength="100" stroke={blaze} strokeWidth="1.8" strokeLinecap="round" strokeDasharray="18 200" strokeDashoffset="18" className="case-feed" style={wait((i * 7 % 10) * .28)} />
      <circle cx={x} cy={y} r="5" fill="#242424" stroke={cloud} strokeWidth="1.3" />
    </g>
  })}
  <circle cx="60" cy="60" r="14" fill={blaze} />
</>

// Training spreading from a few people to everyone.
const People = () => <>
  <circle cx="60" cy="60" r="5" fill={blaze} />
  {[1, 2, 3].flatMap((k) => Array.from({ length: k * 6 }, (_, i) => {
    const [x, y] = ring(i, k * 6, k * 16.5)
    return <g key={`${k}-${i}`}><circle cx={x} cy={y} r="5" fill={cloud} fillOpacity=".16" /><circle cx={x} cy={y} r="5" fill={blaze} className="case-on" style={wait(k * .55 + i * .035)} /></g>
  }))}
</>

// Up to 60 hours of drafting, one tick each. One is left.
const Dial = () => <>{Array.from({ length: 60 }, (_, i) => {
  const [x, y] = ring(i, 60, 54), [a, b] = ring(i, 60, i ? 41 : 30)
  return <path key={i} d={`M${x} ${y}L${a} ${b}`} stroke={i ? cloud : blaze} strokeWidth={i ? 1.7 : 3} strokeLinecap="round" className={i ? 'case-off' : undefined} style={i ? wait((60 - i) * .03) : undefined} />
})}</>

// Scattered notes settling into one tracker.
const scatter = [[-16, 12, -24], [20, -2, 17], [-10, 26, 32], [18, -30, -14], [-20, -14, 21]]
const Tracker = () => <>
  <rect x="8" y="8" width="104" height="104" rx="12" fill="none" stroke={cloud} strokeOpacity=".28" />
  {scatter.map(([x, y, r], i) => <g key={i} className="case-settle" style={wait(i * .09, { '--from': `translate(${x}px, ${y}px) rotate(${r}deg)` })}>
    <rect x="18" y={20 + i * 17} width="84" height="12" rx="4" fill={cloud} fillOpacity={i ? .22 : 1} />
    <circle cx="25" cy={26 + i * 17} r="2.6" fill={blaze} />
  </g>)}
</>

const drawings: Record<string, () => ReactNode> = { ahr: Hours, tghr: Systems, 'enterprise-enablement': People, 'forge-point-hr': Dial, nsa: Tracker }

function Widget({ slug, className }: { slug: string; className: string }) {
  const el = useRef<SVGSVGElement>(null)
  const [run, setRun] = useState(false)
  useEffect(() => {
    if (!el.current) return
    const watch = new IntersectionObserver(([entry]) => setRun(entry.isIntersecting), { threshold: .3 })
    watch.observe(el.current)
    return () => watch.disconnect()
  }, [])
  const Drawing = drawings[slug]
  return Drawing ? <svg ref={el} viewBox="0 0 120 120" aria-hidden="true" data-run={run} className={`case-widget fill-none ${className}`}><Drawing /></svg> : null
}

export default function CaseCard({ item, action, compact = false }: { item: CaseStudy; action: ReactNode; compact?: boolean }) {
  return <div className="flex h-full flex-col gap-6 p-[clamp(22px,3.9vw,56px)] text-[#f0eee9]">
    <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-10 gap-y-5 lg:grid-rows-[auto_1fr]">
      <p className={`${mono} text-sm text-[#eb5b27]`}>{item.client}</p>
      <Widget slug={item.slug} className="size-[88px] lg:row-span-2 lg:size-[clamp(170px,18vw,256px)]" />
      <h3 className={`${light} col-span-2 max-w-[13em] leading-[1.03] tracking-[-.035em] lg:col-span-1 ${compact ? 'text-[clamp(32px,4.45vw,64px)]' : 'text-[clamp(32px,5vw,72px)]'}`}>{item.title}</h3>
    </div>
    <div className="mt-auto grid gap-x-16 gap-y-3 text-base leading-[1.5] lg:grid-cols-2 lg:text-lg">
      <p className="max-w-[500px] text-[#f0eee9]/65">{item.challenge}</p>
      <p className="max-w-[500px]">{item.outcome}</p>
    </div>
    <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-3 border-t border-white/15 pt-5">
      <dl className="flex gap-x-[clamp(22px,4vw,56px)]">
        {item.metrics.map(([value, label]) => <div className="flex flex-col-reverse justify-end gap-1.5" key={label}><dt className="text-[13px] text-[#f0eee9]/65 lg:text-sm">{label}</dt><dd className={`${light} text-[clamp(24px,2.3vw,32px)] leading-none tracking-[-.03em]`}>{value}</dd></div>)}
      </dl>
      {action}
    </div>
  </div>
}
