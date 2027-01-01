import { delay } from './ui'
import { light } from './PageKit'
import { industries } from './content'

// Case studies by industry, after Saad's reference (2027-01-01): one full-width row per industry made of two cards that
// touch. Left: the industry, with its clients underneath. Right: where the row leads, in one line, and an arrow.
// The whole row is one link (to the case, or to that industry's group further down the page when it has several) and turns Sunset Blaze on
// hover. In a row with several clients, each name opens its own case. Names stand in until real logos arrive.

const card = 'rounded-[clamp(22px,2vw,28px)] bg-[#f0eee9] p-[clamp(22px,2vw,28px)] transition-colors duration-500 group-hover:bg-[#eb5b27] group-focus-within:bg-[#eb5b27]'

export default function IndustryCases() {
  return <ul className="grid gap-5 lg:gap-6">
    {industries.map(({ slug, name, line, cases }, i) => {
      const many = cases.length > 1
      return <li key={slug} data-reveal style={delay(i * 80)} className="group relative grid text-[#242424] lg:min-h-[clamp(196px,16vw,232px)] lg:grid-cols-[minmax(0,1fr)_clamp(272px,22vw,312px)]">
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
          <span aria-hidden="true" className="grid size-11 place-items-center self-end rounded-xl border border-[#242424]/70">
            <svg viewBox="0 0 20 20" className="w-5 fill-none stroke-current stroke-[1.5] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:translate-x-0.5"><path d="M2.5 10h15M12 4.5l5.5 5.5-5.5 5.5" /></svg>
          </span>
        </div>
      </li>
    })}
  </ul>
}
