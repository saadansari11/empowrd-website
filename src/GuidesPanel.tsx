import { useEffect, useRef, useState } from 'react'
import { asset } from './ui'
import { light } from './PageKit'
import { resources } from './content'

// Practical Guides & Masterclasses on Insights, after Saad's reference (2026-12-31): one gradient panel, the offer on
// the left, pills and a row of equal cards on the right. The gradient is Cloud Dancer with a soft Blaze tint.
// Heading and line are V2 copy. The items, and who each is for, are samples until the real programme is confirmed.

const readers = [['all', 'All'], ['leaders', 'Enterprise leaders'], ['firms', 'Founder-led firms']] as const
type Reader = (typeof readers)[number][0]

const picks: { slug: string; for: Reader[]; position?: string }[] = [
  { slug: 'map-your-priority-workflow', for: ['leaders', 'firms'] },
  { slug: 'ai-operating-model', for: ['leaders'], position: '40% 30%' },
  { slug: 'founder-led-to-firm-led', for: ['firms'], position: '50% 26%' },
  { slug: 'workflow-diagnostic-playbook', for: ['leaders', 'firms'], position: '50% 55%' },
]
const cards = picks.flatMap((pick) => {
  const item = resources.find((r) => r.slug === pick.slug)
  if (!item) return []
  const [format, detail] = item.meta.split(' · ')
  return [{ ...pick, ...item, format, detail }]
})

export default function GuidesPanel({ only, onShow }: { only: boolean; onShow: (filter: 'all' | 'guides') => void }) {
  const [reader, setReader] = useState<Reader>('all')
  const row = useRef<HTMLUListElement>(null)
  useEffect(() => { row.current?.scrollTo({ left: 0, behavior: 'instant' }) }, [reader])
  const shown = cards.filter((c) => reader === 'all' || c.for.includes(reader))

  // The address drives the page. Only when it already matches (the filter pills above don't change it) switch here.
  const target = only ? '#/resources' : '#/resources/guides'
  const explore = (event: React.MouseEvent) => {
    if (window.location.hash !== target) return
    event.preventDefault()
    onShow(only ? 'all' : 'guides')
  }

  return <div data-reveal className="guides-panel grid overflow-hidden rounded-[clamp(24px,2.5vw,36px)] py-[clamp(24px,2.2vw,32px)] text-[#242424] xl:grid-cols-[clamp(272px,21.5vw,300px)_minmax(0,1fr)]">
    <div className="grid content-center justify-items-start gap-4 px-[clamp(20px,2.2vw,32px)] pb-8 xl:pr-6 xl:pb-0">
      <h2 className={`${light} text-[clamp(28px,2.3vw,33px)] leading-[1.12] tracking-[-.02em]`}>Practical Guides & Masterclasses</h2>
      <p className="max-w-[440px] text-base leading-[1.5] text-[#242424]/80">Step-by-step guides for standardizing delivery and building prompt libraries.</p>
      <a href={target} onClick={explore} className="mt-2 inline-flex min-h-11 items-center rounded-xl bg-[#242424] px-[18px] text-sm text-[#f0eee9] transition-colors hover:bg-[#242424]/85">{only ? 'See all insights' : 'Explore the guides'}</a>
    </div>

    <div className="grid min-w-0 gap-4">
      <div role="group" aria-label="Who the guides are for" className="guides-swipe flex gap-2 overflow-x-auto px-[clamp(20px,2.2vw,32px)] py-1 xl:pl-1">
        {readers.map(([id, label]) => <button key={id} type="button" aria-pressed={reader === id} onClick={() => setReader(id)} className={`min-h-11 shrink-0 rounded-full px-[18px] text-[15px] whitespace-nowrap transition-colors ${reader === id ? 'bg-[#242424] text-[#f0eee9]' : 'bg-white text-[#242424] hover:bg-white/60'}`}>{label}</button>)}
      </div>
      <ul ref={row} key={reader} className="guides-swipe flex snap-x snap-mandatory scroll-px-[clamp(20px,2.2vw,32px)] gap-3.5 overflow-x-auto px-[clamp(20px,2.2vw,32px)] pt-1 pb-6 -mb-5 xl:scroll-px-1 xl:pl-1">
        {shown.map((c, i) => <li key={c.slug} style={{ animationDelay: `${i * 60}ms` }} className="flex min-w-[196px] flex-1 snap-start max-sm:w-[74vw] max-sm:max-w-[290px] max-sm:flex-none motion-safe:animate-[rise_520ms_var(--ease-reveal)_both]">
          <a href={`#/resources/${c.slug}`} className="group flex w-full flex-col rounded-[20px] bg-white p-2 text-[#242424] shadow-[0_1px_2px_#2424240a,0_10px_28px_-14px_#24242426] transition-shadow duration-300 hover:shadow-[0_1px_2px_#2424240a,0_16px_34px_-14px_#24242440]">
            <span className="block h-[clamp(132px,10.4vw,150px)] overflow-hidden rounded-[13px] bg-[#242424]"><img src={asset(c.image)} alt="" loading="lazy" style={{ objectPosition: c.position }} className="size-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.04]" /></span>
            <span className="flex flex-1 flex-col px-2 pt-3.5 pb-2">
              <span className="flex items-center gap-2 text-[15px]"><span aria-hidden="true" className="grid size-6 place-items-center rounded-md border border-[#242424]/15"><svg viewBox="0 0 15.225 15.2231" className="w-3 fill-[#eb5b27]"><path d="M15.225 0.0929203V15.1766H14.9777L14.8597 15.0572L10.8987 11.0883V11.1016L9.77645 9.97945V15.2231H9.52909L9.43779 15.1352L5.4502 11.1481L4.32633 10.0259L0 5.6902V0.0929203H4.32633V9.80346L4.84921 10.3264C5.07172 10.5471 5.4502 10.3911 5.4502 10.0774V5.43457L9.77645 9.75704L10.2994 10.2799C10.5202 10.5006 10.8987 10.3446 10.8987 10.0309V0.0929203H15.225Z" /><path d="M7.61332 5.05939C9.01063 5.05939 10.1434 3.9268 10.1434 2.52974C10.1434 1.13259 9.01063 0 7.61332 0C6.21601 0 5.08329 1.13259 5.08329 2.52974C5.08329 3.9268 6.21601 5.05939 7.61332 5.05939Z" /></svg></span>Empowrd</span>
              <h3 className="mt-2.5 mb-4 min-h-[3.6em] font-[family-name:var(--medium)] text-[17px] leading-[1.2] font-medium tracking-[-.01em]">{c.title.split(/(\S+-\S+)/).map((bit, n) => bit.includes('-') ? <span key={n} className="whitespace-nowrap">{bit}</span> : bit)}</h3>
              <span className="mt-auto text-sm text-[#242424]/75">{c.detail}</span>
              <span className="mt-3 w-fit rounded-full bg-[#eb5b27]/12 px-3 py-1 text-[13px]">{c.format}</span>
            </span>
          </a>
        </li>)}
      </ul>
    </div>
  </div>
}
