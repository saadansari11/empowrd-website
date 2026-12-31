import { asset, delay } from './ui'
import { light } from './PageKit'
import { audiences } from './content'

// "Two tailored pathways" on Solutions, after Saad's banner card reference (2026-12-31): one Obsidian and one pale Blaze
// card, words and button on the left, people cut out on the right, running off the bottom edge in front of a piece of
// the logomark. Photos match Home: the canyon pair is the consultancies, the Empowrd team the enterprise side.
// To redo a cut-out, start from public/assets/who/enterprise.webp and public/assets/pages/outdoor.jpg.

const looks = {
  firms: {
    card: 'bg-[#242424] text-[#f0eee9]', line: 'text-[#f0eee9]/75', button: 'bg-[#f0eee9] text-[#242424] group-hover:bg-white',
    image: 'who/firms-cutout.webp', size: [1094, 645], person: 'sm:-right-[8%] sm:w-[65%] min-[87.5rem]:w-[70%]', shape: '#eb5b27',
    alt: 'Two colleagues in tailored suits, shoulder to shoulder',
  },
  enterprise: {
    card: 'bg-[#efd3c6] text-[#242424]', line: 'text-[#242424]/80', button: 'bg-[#242424] text-[#f0eee9] group-hover:bg-[#242424]/85',
    image: 'who/enterprise-cutout.webp', size: [1074, 636], person: 'sm:-right-[7%] sm:w-[60%] min-[87.5rem]:w-[67%]', shape: '#eb5b27',
    alt: 'Two Empowrd colleagues talking on a break, one drinking from an orange bottle',
  },
} as const

export default function Pathways() {
  return <div className="grid gap-6 xl:grid-cols-2">
    {[...audiences].reverse().map((a, i) => {
      const look = looks[a.id as keyof typeof looks]
      return <a key={a.id} href={`#/who-we-help/${a.id}`} data-reveal style={delay(i * 90)} className={`${look.card} group relative isolate flex flex-col overflow-hidden rounded-[clamp(24px,2.3vw,32px)] sm:min-h-[clamp(340px,28vw,404px)]`}>
        <div className="relative z-10 flex flex-1 flex-col items-start justify-center gap-4 p-[clamp(24px,2.5vw,36px)] sm:max-w-[50%] sm:pr-0">
          <h3 className={`${light} text-[clamp(26px,2.15vw,31px)] leading-[1.1] tracking-[-.02em]`}>{a.title}</h3>
          <p className={`text-base sm:max-w-[246px] leading-[1.45] ${look.line}`}>{a.line}</p>
          <span className={`${look.button} mt-2 inline-flex min-h-11 items-center rounded-xl px-[18px] text-sm whitespace-nowrap transition-colors`}>{a.short}</span>
        </div>
        <div className="relative mt-2 aspect-[1.55] sm:static sm:mt-0 sm:aspect-auto">
          <svg viewBox="0 0 15.225 15.2231" aria-hidden="true" className="absolute top-[-6%] right-[6%] -z-10 h-[118%] w-auto motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-[cubic-bezier(.2,.8,.2,1)] motion-safe:group-hover:-translate-y-2 sm:top-[-5%] sm:right-[-5%] sm:h-auto sm:w-[50%]" fill={look.shape}><path d="M15.225 0.0929203V15.1766H14.9777L14.8597 15.0572L10.8987 11.0883V11.1016L9.77645 9.97945V15.2231H9.52909L9.43779 15.1352L5.4502 11.1481L4.32633 10.0259L0 5.6902V0.0929203H4.32633V9.80346L4.84921 10.3264C5.07172 10.5471 5.4502 10.3911 5.4502 10.0774V5.43457L9.77645 9.75704L10.2994 10.2799C10.5202 10.5006 10.8987 10.3446 10.8987 10.0309V0.0929203H15.225Z" /><path d="M7.61332 5.05939C9.01063 5.05939 10.1434 3.9268 10.1434 2.52974C10.1434 1.13259 9.01063 0 7.61332 0C6.21601 0 5.08329 1.13259 5.08329 2.52974C5.08329 3.9268 6.21601 5.05939 7.61332 5.05939Z" /></svg>
          <img src={asset(look.image)} alt={look.alt} width={look.size[0]} height={look.size[1]} loading="lazy" className={`absolute bottom-0 left-1/2 h-auto w-[94%] max-w-none sm:max-w-[520px] origin-bottom -translate-x-1/2 motion-safe:transition-[scale] motion-safe:duration-700 motion-safe:ease-[cubic-bezier(.2,.8,.2,1)] motion-safe:group-hover:scale-[1.025] sm:left-auto sm:translate-x-0 ${look.person}`} />
        </div>
      </a>
    })}
  </div>
}
