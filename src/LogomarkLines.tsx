import { useEffect, useRef } from 'react'
import { heroMarkPath } from './About'

// The logomark as one oversized thin Blaze outline behind the hero (Saad's screenshot, 2026-12-30).
// It is fixed to the screen and each section shows it only within its own bounds (the parent needs clip-path: inset(0)).
// Every copy sits in exactly the same place, so the outline runs unbroken from the hero into Human by design.
// Scrolling drifts it up and turns it slightly. With reduced motion it stays still.

export default function LogomarkLines() {
  const svg = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    const draw = () => {
      frame = 0
      const el = svg.current
      const screen = el?.parentElement
      if (!el || !screen) return
      const W = screen.clientWidth, H = screen.clientHeight
      // Placement measured from the 1440 x 900 frame: 90% size, 951px in from the right edge, 160px above the top.
      const k = W >= 1024 ? Math.max(W / 1440, H / 900) : H / 900 * .72
      const hero = document.getElementById('home')
      const settled = hero ? Math.max(0, hero.offsetHeight - H) : 0
      const s = reduce.matches ? 0 : (window.scrollY - settled) / H
      el.style.width = `${1628 * k}px`
      el.style.transform = `translate3d(${W - 951 * k - s * W * .025}px, ${-160 * k - s * H * .2}px, 0) rotate(${s * 2.4}deg)`
    }
    const queue = () => { if (!frame) frame = requestAnimationFrame(draw) }
    draw()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    reduce.addEventListener('change', queue)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
      reduce.removeEventListener('change', queue)
    }
  }, [])

  return <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 h-lvh overflow-hidden">
    <svg ref={svg} viewBox="0 0 1527 1232" className="absolute top-0 left-0 h-auto max-w-none overflow-visible will-change-transform">
      <path d={heroMarkPath} fill="none" stroke="#eb5b27" strokeOpacity=".3" strokeWidth="1" vectorEffect="non-scaling-stroke" />
    </svg>
  </div>
}
