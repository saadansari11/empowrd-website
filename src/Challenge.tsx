import { useEffect, useRef } from 'react'
import { container, display, italic } from './ui'

// "More tech. Same complexity." The headline stays centred at the top while a column of lines scrolls through one
// focus point. The line in focus is sharp; the rest fade and blur the further they are from it.
// In the last two lines "Tools" and "count." turn from plain Geist into Gelasio italic in Sunset Blaze.
type Line = { before?: string; word?: string; after?: string }
const lines: Line[] = [
  { before: 'New tools arrive.' },
  { before: 'Processes don’t change.' },
  { before: 'People stay stretched.' },
  { before: 'Impact stalls.' },
  { word: 'Tools', after: ' alone don’t change the work.' },
  { before: 'It’s making it ', word: 'count.' },
]

const clamp = (v: number) => Math.min(1, Math.max(0, v))
const ease = (t: number) => t * t * (3 - 2 * t)

function Morph({ word }: { word: string }) {
  return (
    <span data-morph className="relative inline-grid align-baseline whitespace-nowrap">
      <span data-sans className="col-start-1 row-start-1 origin-bottom-left">{word}</span>
      <span data-serif aria-hidden="true" className={`col-start-1 row-start-1 pr-[.08em] text-[#eb5b27] ${italic}`}>{word}</span>
    </span>
  )
}

export default function Challenge() {
  const wrap = useRef<HTMLElement>(null)
  const column = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = wrap.current
    const col = column.current
    if (!section || !col) return
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    const rows = [...col.querySelectorAll<HTMLElement>('[data-line]')]
    const morphs = rows.map((row) => row.querySelector<HTMLElement>('[data-morph]'))
    let widths: [number, number][] = []
    let frame = 0

    const measure = () => {
      widths = morphs.map((m) => {
        if (!m) return [0, 0]
        m.style.width = ''
        const sans = m.querySelector<HTMLElement>('[data-sans]')!
        const serif = m.querySelector<HTMLElement>('[data-serif]')!
        return [sans.getBoundingClientRect().width, serif.getBoundingClientRect().width]
      })
    }

    const paint = () => {
      frame = 0
      const still = reduce.matches
      const { top, height } = section.getBoundingClientRect()
      const travel = Math.max(1, height - innerHeight)
      // Each line rests in focus for a moment, then the column glides to the next one.
      const x = clamp(-top / travel) * (lines.length - 1)
      const k = Math.min(Math.floor(x), lines.length - 2)
      const f = still ? lines.length - 1 : k + ease(clamp((x - k - .25) / .5))
      const step = rows[0].offsetHeight
      col.style.translate = still ? '' : `0 ${-(f + .5) * step}px`
      rows.forEach((row, i) => {
        const d = Math.abs(i - f)
        // Lines that have passed clear away before they reach the centred headline above them.
        const clear = i < f ? clamp(3.5 - d) : 1
        row.style.opacity = still ? '' : String((Math.max(.14, 1 - d * .72) - Math.min(d, 4) * .02) * clear)
        row.style.filter = still || d < .02 ? '' : `blur(${Math.min(d * 2.4, 7).toFixed(2)}px)`
        const m = morphs[i]
        if (!m) return
        // The word turns as its line arrives in focus.
        const t = still ? 1 : ease(clamp((f - (i - .45)) / .4))
        const [ws, wi] = widths[i] ?? [0, 0]
        if (ws && wi) m.style.width = `${ws + (wi - ws) * t}px`
        const sans = m.firstElementChild as HTMLElement
        const serif = m.lastElementChild as HTMLElement
        sans.style.opacity = String(1 - t)
        sans.style.filter = t > 0 && t < 1 ? `blur(${(t * 3).toFixed(2)}px)` : ''
        sans.style.transform = `skewX(${-12 * t}deg)`
        serif.style.opacity = String(t)
        serif.style.filter = t > 0 && t < 1 ? `blur(${((1 - t) * 3).toFixed(2)}px)` : ''
        serif.style.transform = `translateY(${(1 - t) * .08}em) scale(${.94 + .06 * t})`
      })
    }

    const queue = () => { if (!frame) frame = requestAnimationFrame(paint) }
    const resize = () => { measure(); queue() }
    measure()
    paint()
    document.fonts?.ready.then(resize)
    addEventListener('scroll', queue, { passive: true })
    addEventListener('resize', resize)
    reduce.addEventListener('change', resize)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', queue)
      removeEventListener('resize', resize)
      reduce.removeEventListener('change', resize)
    }
  }, [])

  return (
    <section id="challenge" ref={wrap} className="relative bg-[#f0eee9] text-[#242424] motion-safe:h-[420svh]">
      <div className="relative h-svh overflow-hidden motion-safe:sticky motion-safe:top-0 motion-reduce:h-auto motion-reduce:py-[clamp(76px,8.9vw,128px)]">
        <div className={`${container} pt-[clamp(96px,11svh,120px)] motion-reduce:pt-0`}>
          <h2 className={`${display} text-center font-light`}>More tech.<br />Same complexity.</h2>
        </div>
        <div className="motion-safe:absolute motion-safe:inset-x-0 motion-safe:top-[56%] motion-reduce:mt-12">
          <div ref={column} className="grid justify-items-center text-center will-change-[translate]" style={{ fontSize: 'clamp(18px, min(5.1vw, 4.2svh), 34px)' }}>
            {lines.map((line, i) => (
              <p key={i} data-line className="font-light leading-[1.45] tracking-[-.01em] whitespace-nowrap">
                {line.before}{line.word && <Morph word={line.word} />}{line.after}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
