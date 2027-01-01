import { delay } from './ui'
import { light } from './PageKit'
import { industries } from './content'

// Case studies by industry, after Saad's reference (2027-01-01): one full-width row per industry made of two cards side
// by side, closer to each other than to the next row. Left: the industry, with its clients underneath. Right: where the row leads, in one line, and an arrow.
// The whole row is one link (to the case, or to that industry's group further down the page when it has several) and turns Sunset Blaze on
// hover. In a row with several clients, each name opens its own case. Names stand in until real logos arrive.

const shape = 'rounded-[clamp(22px,2vw,28px)] p-[clamp(22px,2vw,28px)] transition-colors duration-500 group-hover:bg-[#eb5b27] group-focus-within:bg-[#eb5b27]'
const card = `${shape} bg-[#f0eee9]`
// The last row is the visitor's own: same two cards, shorter and Obsidian, leading to Contact.
const next = `${shape} flex items-center bg-[#242424]`

const Arrow = ({ className }: { className: string }) => <span aria-hidden="true" className={`grid size-11 shrink-0 place-items-center rounded-xl border transition-colors duration-500 ${className}`}>
  <svg viewBox="0 0 20 20" className="w-5 fill-none stroke-current stroke-[1.5] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:translate-x-0.5"><path d="M2.5 10h15M12 4.5l5.5 5.5-5.5 5.5" /></svg>
</span>

export default function IndustryCases() {
  return <ul className="grid gap-8 lg:gap-9">
    {industries.map(({ slug, name, line, cases }, i) => {
      const many = cases.length > 1
      return <li key={slug} data-reveal style={delay(i * 80)} className="group relative grid gap-2.5 lg:gap-4 text-[#242424] lg:min-h-[clamp(196px,16vw,232px)] lg:grid-cols-[minmax(0,1fr)_clamp(272px,22vw,312px)]">
        <div className={`${card} flex flex-col justify-between gap-12`}>
          <h3 className={`${light} text-[clamp(30px,3.1vw,44px)] leading-[1.06] tracking-[-.025em]`}>{name}</h3>
          <ul aria-label="Clients" className="flex flex-wrap items-center gap-x-8 text-[clamp(17px,1.4vw,20px)] font-[family-name:var(--medium)] font-medium tracking-[-.02em] text-[#242424]/65 transition-colors duration-500 group-focus-within:text-[#242424] group-hover:text-[#242424]">
            {cases.map((c) => <li key={c.slug}>{many
              ? <a href={`#/cases/${c.slug}`} className="relative z-10 inline-flex min-h-11 items-center decoration-1 underline-offset-4 hover:underline focus-visible:underline">{c.client}</a>
              : <span className="inline-flex min-h-11 items-center">{c.client}</span>}</li>)}
          </ul>
        </div>
        <div className={`${card} flex flex-col justify-between gap-6`}>
          <div className="grid gap-1.5">
            <a href={`#/cases/${many ? slug : cases[0].slug}`} className="text-xl leading-tight after:absolute after:inset-0 after:rounded-[clamp(22px,2vw,28px)]">{many ? `View the ${cases.length} case studies` : 'View the case study'}</a>
            <p className="text-base leading-[1.35] text-[#242424]/75 transition-colors duration-500 group-focus-within:text-[#242424] group-hover:text-[#242424]">{line}</p>
          </div>
          <Arrow className="self-end border-[#242424]/70" />
        </div>
      </li>
    })}
    <li data-reveal style={delay(industries.length * 80)} className="group relative grid gap-2.5 lg:gap-4 text-[#f0eee9] transition-colors duration-500 focus-within:text-[#242424] hover:text-[#242424] lg:grid-cols-[minmax(0,1fr)_clamp(272px,22vw,312px)]">
      <div className={`${next} gap-4`}>
        <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#eb5b27] transition-colors duration-500 group-focus-within:bg-[#242424] group-hover:bg-[#242424]"><svg viewBox="0 0 15.225 15.2231" className="w-6 fill-[#f0eee9]"><path d="M15.225 0.0929203V15.1766H14.9777L14.8597 15.0572L10.8987 11.0883V11.1016L9.77645 9.97945V15.2231H9.52909L9.43779 15.1352L5.4502 11.1481L4.32633 10.0259L0 5.6902V0.0929203H4.32633V9.80346L4.84921 10.3264C5.07172 10.5471 5.4502 10.3911 5.4502 10.0774V5.43457L9.77645 9.75704L10.2994 10.2799C10.5202 10.5006 10.8987 10.3446 10.8987 10.0309V0.0929203H15.225Z" /><path d="M7.61332 5.05939C9.01063 5.05939 10.1434 3.9268 10.1434 2.52974C10.1434 1.13259 9.01063 0 7.61332 0C6.21601 0 5.08329 1.13259 5.08329 2.52974C5.08329 3.9268 6.21601 5.05939 7.61332 5.05939Z" /></svg></span>
        <h3 className={`${light} text-[clamp(30px,3.1vw,44px)] leading-[1.06] tracking-[-.025em]`}>Your company</h3>
      </div>
      <div className={`${next} justify-between gap-6`}>
        <a href="#/contact" className="text-xl leading-tight after:absolute after:inset-0 after:rounded-[clamp(22px,2vw,28px)]">Book a call</a>
        <Arrow className="border-[#f0eee9]/45 group-focus-within:border-[#242424]/70 group-hover:border-[#242424]/70" />
      </div>
    </li>
  </ul>
}
