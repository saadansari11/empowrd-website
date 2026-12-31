import { useEffect, useRef } from 'react'
import { flushSync } from 'react-dom'

// Page change (Saad, 2026-12-31, three frames): a Sunset Blaze sheet comes down over the page, the page swaps while it
// covers the screen, and the sheet carries on down to show the new page from the top. The white logomark travels with
// it, a little ahead of the sheet, and makes one full clockwise turn, upright and largest in the centre.
// Only a change of page plays it. Links within a page, the first load and reduced motion go straight there.

const enter = 620
const leave = 680
const easing = 'cubic-bezier(.62,0,.24,1)'

// d is where the sheet is: -1 above the screen, 0 covering it, 1 below it. Angles, size and lead are read off his frames.
const markAt = (d: number) => {
  const far = Math.abs(d)
  return `translate3d(0, ${d * 34}vh, 0) rotate(${d * (d < 0 ? 160 : 200)}deg) scale(${.45 + .55 * (1 - far) ** 3})`
}
const markFrames = (from: number, to: number) => Array.from({ length: 13 }, (_, i) => ({ transform: markAt(from + (to - from) * i / 12) }))

export default function PageTransition({ viewOf, onSwap }: { viewOf: (hash: string) => string; onSwap: (hash: string) => void }) {
  const sheet = useRef<HTMLDivElement>(null)
  const mark = useRef<SVGSVGElement>(null)
  const props = useRef({ viewOf, onSwap })
  useEffect(() => { props.current = { viewOf, onSwap } })

  useEffect(() => {
    const el = sheet.current, logo = mark.current
    if (!el || !logo) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let phase: 'idle' | 'enter' | 'leave' = 'idle'
    let shown = window.location.hash
    let gone = false
    let native = false // the browser already animated this step (a back swipe)

    const swap = () => { shown = window.location.hash; flushSync(() => props.current.onSwap(shown)) }
    const changed = () => props.current.viewOf(window.location.hash) !== props.current.viewOf(shown)
    const frame = () => new Promise((done) => requestAnimationFrame(done))
    const move = (from: number, to: number, duration: number) => {
      const options = { duration, easing, fill: 'both' } as const
      const both = [
        el.animate([{ transform: `translate3d(0, ${from * 100}%, 0)` }, { transform: `translate3d(0, ${to * 100}%, 0)` }], options),
        logo.animate(markFrames(from, to), options),
      ]
      return Promise.all(both.map((item) => item.finished))
    }
    const clear = () => { [el, logo].forEach((node) => node.getAnimations().forEach((item) => item.cancel())); el.style.visibility = 'hidden' }

    const run = async () => {
      try {
        // Another page picked while the sheet leaves gets its own pass right after.
        while (!gone && changed()) {
          phase = 'enter'
          el.style.visibility = 'visible'
          await move(-1, 0, enter)
          if (gone) return
          swap() // reads the address now, so the last of several quick clicks wins
          await frame(); await frame()
          if (gone) return
          phase = 'leave'
          await move(0, 1, leave)
        }
      } catch { /* cancelled on unmount */ }
      if (!gone) { clear(); phase = 'idle' }
    }

    const onPop = (event: PopStateEvent) => { native = !!(event as PopStateEvent & { hasUAVisualTransition?: boolean }).hasUAVisualTransition }
    const onHash = () => {
      const skip = native || reduce.matches || document.hidden
      native = false
      if (phase === 'enter') return
      if (!changed()) swap()
      else if (phase === 'idle') { if (skip) swap(); else void run() }
    }
    // The page underneath holds still until it is covered.
    const hold = (event: Event) => { if (phase === 'enter') { event.preventDefault(); event.stopImmediatePropagation() } }

    // The browser would otherwise move the old page to the new page's saved position before the sheet covers it.
    const manual = () => { window.history.scrollRestoration = 'manual' }
    const auto = () => { window.history.scrollRestoration = 'auto' } // so a reload keeps its place
    manual()
    window.addEventListener('pageshow', manual)
    window.addEventListener('pagehide', auto)
    window.addEventListener('popstate', onPop)
    window.addEventListener('hashchange', onHash)
    window.addEventListener('wheel', hold, { passive: false, capture: true })
    window.addEventListener('touchmove', hold, { passive: false, capture: true })
    return () => {
      gone = true
      clear()
      auto()
      window.removeEventListener('pageshow', manual)
      window.removeEventListener('pagehide', auto)
      window.removeEventListener('popstate', onPop)
      window.removeEventListener('hashchange', onHash)
      window.removeEventListener('wheel', hold, { capture: true })
      window.removeEventListener('touchmove', hold, { capture: true })
    }
  }, [])

  return <div ref={sheet} aria-hidden="true" data-page-sheet style={{ visibility: 'hidden' }} className="fixed inset-x-0 top-0 z-[90] grid h-lvh place-items-center bg-[#eb5b27] will-change-transform">
    <svg ref={mark} viewBox="0 0 15.225 15.2231" className="w-[clamp(60px,5.6vw,88px)] overflow-visible fill-white will-change-transform"><path d="M15.225 0.0929203V15.1766H14.9777L14.8597 15.0572L10.8987 11.0883V11.1016L9.77645 9.97945V15.2231H9.52909L9.43779 15.1352L5.4502 11.1481L4.32633 10.0259L0 5.6902V0.0929203H4.32633V9.80346L4.84921 10.3264C5.07172 10.5471 5.4502 10.3911 5.4502 10.0774V5.43457L9.77645 9.75704L10.2994 10.2799C10.5202 10.5006 10.8987 10.3446 10.8987 10.0309V0.0929203H15.225Z" /><path d="M7.61332 5.05939C9.01063 5.05939 10.1434 3.9268 10.1434 2.52974C10.1434 1.13259 9.01063 0 7.61332 0C6.21601 0 5.08329 1.13259 5.08329 2.52974C5.08329 3.9268 6.21601 5.05939 7.61332 5.05939Z" /></svg>
  </div>
}
