import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import LiquidGradient from './LiquidGradient'
import LogomarkLines from './LogomarkLines'
import { asset, italic, medium } from './ui'

// Home hero (Saad's hero1 and hero2 frames), pinned and driven by scroll.
// 1. The laser film fills the screen with the headline over it.
// 2. Scrolling folds the film into a pill on the right, still playing, and uncovers a Cloud Dancer page with a
//    slow liquid gradient. The headline is drawn twice, dark on the page and light inside the film, so it changes
//    colour exactly along the film's edge as that edge passes over it.
// 3. The logomark, description and CTA come in around the headline.
// With reduced motion the section shows the final state without pinning and the film stays on its first frame.

type Box = { x: number; y: number; w: number; h: number; r: number }

const clamp = (v: number) => Math.min(1, Math.max(0, v))
const span = (p: number, from: number, to: number) => clamp((p - from) / (to - from))
const ease = (t: number) => (t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)
const out = (t: number) => 1 - (1 - t) ** 3
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const filmRatio = 16 / 9

const headline = <>Make AI work <span className={`${italic} text-[1.18em] leading-[0] tracking-[-.02em] text-[#eb5b27]`}>better</span><br />for the people doing the&nbsp;work.</>
const headlineClass = 'font-[family-name:var(--regular)] font-normal text-[clamp(30px,25px+1.06vw,50px)] leading-[1.05] tracking-[-.02em]'
const description = 'brings people, operations and intelligent technology together to help businesses turn AI ambition into practical business progress.'.split(' ')

export default function VideoHero({ paused }: { paused: boolean }) {
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const safe = useRef<HTMLDivElement>(null)
  const film = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const melt = useRef<HTMLDivElement>(null)
  const foot = useRef<HTMLDivElement>(null)
  const shade = useRef<HTMLDivElement>(null)
  const block = useRef<HTMLDivElement>(null)
  const mark = useRef<SVGSVGElement>(null)
  const dark = useRef<HTMLHeadingElement>(null)
  const light = useRef<HTMLParagraphElement>(null)
  const copy = useRef<HTMLParagraphElement>(null)
  const action = useRef<HTMLDivElement>(null)
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [source] = useState(() => asset(`hero/lasers-${Math.max(window.innerWidth, window.innerHeight * filmRatio) * Math.min(window.devicePixelRatio, 2) > 1400 && window.innerWidth >= 768 ? 1080 : 720}`))

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduced(query.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  // The film plays only while the hero is on screen, and follows the footer's Pause animations button.
  useEffect(() => {
    const el = video.current
    const host = section.current
    if (!el || !host) return
    el.muted = true
    const watch = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !paused && !reduced) el.play().catch(() => {}) // Blocked autoplay keeps the poster.
      else el.pause()
    })
    watch.observe(host)
    return () => watch.disconnect()
  }, [paused, reduced])

  useEffect(() => {
    const root = document.documentElement
    let frame = 0, last = 0, shown = -1

    const draw = (now: number) => {
      frame = 0
      const host = section.current, view = stage.current, box = film.current, clip = video.current, text = block.current
      const h1 = dark.current, h1Light = light.current
      if (!host || !view || !box || !clip || !text || !h1 || !h1Light) return
      const W = view.clientWidth
      const full = view.clientHeight // tall enough to sit under a collapsing mobile toolbar
      const H = safe.current?.clientHeight ?? full // always visible
      const travel = host.offsetHeight - full
      const target = reduced || travel <= 0 ? 1 : clamp(-host.getBoundingClientRect().top / travel)
      // Ease towards the scroll position so mouse wheels and touch flicks stay fluid.
      const dt = last ? Math.min(.05, (now - last) / 1000) : 0
      shown = shown < 0 || reduced ? target : mix(target, shown, Math.exp(-dt * 11))
      if (Math.abs(target - shown) < .0004) shown = target
      const p = shown
      last = now

      // Measurements from the 1440 x 900 frames.
      const wide = W >= 1024
      const left = wide ? Math.max(W * .082, (W - 1680) / 2 + 118) : Math.max(24, W * .06)
      const bottom = wide ? H * .161 : Math.max(24, H * .06)
      text.style.left = `${left}px`
      text.style.width = wide ? `${Math.min(W * .45, 760)}px` : `${W - left * 2}px`
      const textTop = H - bottom - text.offsetHeight
      text.style.top = `${textTop}px`

      const from: Box = { x: 0, y: 0, w: W, h: full, r: 0 }
      let to: Box
      if (wide) {
        const w = Math.min(W * .3, 620), h = w / 1.763
        to = { x: W - left - w - W * .0465, y: H - bottom - h, w, h, r: h / 2 }
      } else {
        const room = textTop - 96 - 32
        const w = Math.min(W - left * 2, Math.max(96, room) * 1.763), h = w / 1.763
        to = { x: left, y: textTop - 32 - h, w, h, r: h / 2 }
      }

      const fold = ease(span(p, .04, .64))
      const b: Box = { x: mix(from.x, to.x, fold), y: mix(from.y, to.y, fold), w: mix(from.w, to.w, fold), h: mix(from.h, to.h, fold), r: 0 }
      // Corners round off early so it reads as a pill long before it lands.
      b.r = Math.min(b.w, b.h) / 2 * out(span(fold, 0, .55))
      box.style.clipPath = `inset(${b.y}px ${W - b.x - b.w}px ${full - b.y - b.h}px ${b.x}px round ${b.r}px)`
      const cover = Math.max(b.w, b.h * filmRatio)
      const scale = cover / Math.max(W, full * filmRatio)
      const base = Math.max(W, full * filmRatio)
      clip.style.width = `${base}px`
      clip.style.height = `${base / filmRatio}px`
      clip.style.transform = `translate3d(${b.x + (b.w - cover) / 2}px, ${b.y + (b.h - cover / filmRatio) / 2}px, 0) scale(${scale})`
      if (shade.current) shade.current.style.opacity = String(1 - span(fold, .3, .9))

      // The headline starts lower, alone over the film, and rises to make room for the copy below it.
      const lift = ease(span(p, .3, .74))
      const startTop = H - (wide ? H * .15 : Math.max(40, H * .08)) - h1.offsetHeight
      const shift = Math.max(0, startTop - (textTop + h1.offsetTop)) * (1 - lift)
      h1.style.transform = `translate3d(0, ${shift}px, 0)`
      h1Light.style.left = `${left}px`
      h1Light.style.top = `${textTop + h1.offsetTop}px`
      h1Light.style.width = text.style.width
      h1Light.style.transform = h1.style.transform

      if (mark.current) {
        const t = out(span(p, .57, .74))
        mark.current.style.opacity = String(t)
        mark.current.style.transform = `translate3d(0, ${(1 - t) * 26}px, 0) scale(${mix(.7, 1, t)})`
      }
      const words = copy.current?.children
      if (words) for (let i = 0; i < words.length; i++) {
        (words[i] as HTMLElement).style.opacity = String(out(span(p, .62 + i / words.length * .16, .7 + i / words.length * .16)))
      }
      if (action.current) {
        const t = out(span(p, .76, .88))
        action.current.style.opacity = String(t)
        action.current.style.transform = `translate3d(0, ${(1 - t) * 20}px, 0)`
        action.current.style.pointerEvents = t > .5 ? 'auto' : 'none'
      }

      // The bottom edge clears just before the hero lets go, because the client logos follow on plain Cloud Dancer.
      if (foot.current) foot.current.style.opacity = String(span(p, .84, .98))
      // Leaving the hero, the gradient melts into Cloud Dancer so the next section follows without a seam.
      if (melt.current) melt.current.style.opacity = String(clamp((-host.getBoundingClientRect().top - travel) / (full * .22)))

      // The section rail stays out of the film and joins once the page underneath is showing.
      root.style.setProperty('--rail-in', String(span(p, .6, .78)))
      // The nav is clear glass over the film and firms up over the light page so its labels stay readable.
      root.style.setProperty('--nav-solid', String(mix(.45, .86, span(fold, .01, .12))))
      if (shown !== target) queue()
      else last = 0
    }
    const queue = () => { if (!frame) frame = requestAnimationFrame(draw) }
    draw(0)
    document.fonts?.ready.then(queue)
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
      root.style.removeProperty('--rail-in')
      root.style.removeProperty('--nav-solid')
    }
  }, [reduced])

  // A keyboard user reaching the CTA jumps to the end of the sequence so it is visible.
  const revealAction = () => {
    const el = section.current
    if (!el || reduced) return
    const end = el.offsetTop + (el.offsetHeight - (stage.current?.clientHeight ?? 0)) * .97
    if (window.scrollY < end - 4) window.scrollTo({ top: end, behavior: 'instant' })
  }

  const minHeight: CSSProperties = { minHeight: 600 }
  return <section id="home" ref={section} aria-labelledby="hero-title" className="relative bg-[#f0eee9] text-[#242424]" style={{ height: reduced ? '100lvh' : '310lvh', minHeight: 600 }}>
    <div ref={stage} className="sticky top-0 isolate h-lvh overflow-hidden [clip-path:inset(0)]" style={minHeight}>
      <div ref={safe} aria-hidden="true" className="pointer-events-none invisible absolute inset-x-0 top-0 h-svh" style={minHeight} />
      <LiquidGradient className="absolute inset-0" />
      <div ref={melt} aria-hidden="true" className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-[#f0eee9] to-[#f0eee900] opacity-0" />
      <div ref={foot} aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-[#f0eee9] to-[#f0eee900] opacity-0" />
      <LogomarkLines />

      <div ref={block} className="absolute">
        <svg ref={mark} aria-hidden="true" viewBox="41 41 66.5 66.5" className="mb-6 block size-7 origin-bottom-left fill-[#eb5b27]">
          <path d="M107.322 41.5564V107.127H106.246L105.734 106.608L88.5169 89.3545V89.4123L83.639 84.5343V107.329H82.5638L82.1669 106.947L64.8343 89.6143L59.9492 84.7364L41.1445 65.8884V41.5564H59.9492V83.7694L62.2222 86.0424C63.1891 87.0021 64.8343 86.3238 64.8343 84.96V64.7772L83.639 83.5674L85.912 85.8404C86.8717 86.8001 88.5169 86.1218 88.5169 84.758V41.5564H107.322Z" />
          <circle cx="74.2373" cy="52.1493" r="10.997" />
        </svg>
        <h1 ref={dark} id="hero-title" className={headlineClass}>{headline}</h1>
        <p ref={copy} className="mt-2 max-w-[32em] text-[clamp(17px,14px+.42vw,24px)] leading-[1.5] text-pretty">
          <span className="italic">Empowrd </span>
          {description.slice(0, -2).map((word, i) => <span key={i}>{word} </span>)}
          <span>{description.slice(-2).join('\u00a0')}</span>
        </p>
        <div ref={action} className="mt-4">
          <a href="#/contact" onFocus={revealAction} className={`hero-cta ${medium} inline-flex min-h-11 items-center rounded px-[18px] text-[15px] text-white`}>Book a Diagnostic Blueprint</a>
          <p className="mt-3 text-[13px] leading-[1.5] text-[#242424]/70 sm:text-sm"><span className="whitespace-nowrap">$2,500 / £2,000 one-off diagnostic</span><span className="max-sm:hidden"> • </span><br className="sm:hidden" /><span className="whitespace-nowrap">Credited in full toward month one</span></p>
        </div>
      </div>

      <div ref={film} className="pointer-events-none absolute inset-0 bg-[#0c0b0a]">
        <video ref={video} aria-hidden="true" muted loop playsInline autoPlay={!reduced} preload="auto" poster={asset('hero/lasers-poster.webp')} disablePictureInPicture tabIndex={-1} className="absolute top-0 left-0 max-w-none origin-top-left object-cover will-change-transform">
          <source src={`${source}.webm`} type='video/webm; codecs="av01.0.08M.10"' />
          <source src={`${source}.mp4`} type="video/mp4" />
        </video>
        <div ref={shade} className="absolute inset-0 bg-[linear-gradient(to_top,#0c0b0ae0_0%,#0c0b0a99_24%,transparent_52%)]" />
        <p ref={light} aria-hidden="true" className={`absolute text-[#f0eee9] ${headlineClass}`}>{headline}</p>
      </div>
    </div>
  </section>
}
