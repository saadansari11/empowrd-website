import { useEffect, useRef, useState } from 'react'
import LogomarkLines from './LogomarkLines'

// "Human by design": a pinned, full-viewport sequence driven by scroll (Saad's three frames, 2026-12-30).
// 1. The headline sits top left with the photo as a small pill inside the sentence.
// 2. The pill grows out of the sentence until it fills the screen; the words stay where they are.
// 3. The same photo draws in below the headline and parts into the four value cards, each showing its own slice of one
//    unbroken picture, while the headline gets a little smaller and closes the gap the pill left.
// The photo is one layer cut by a single clip path, so it never jumps or reloads between the steps. The headline is drawn
// twice, dark on the page and light inside the photo, so it changes colour exactly along the photo's edge.
// With reduced motion the section shows the final state without pinning.

const asset = (name: string) => `/assets/${name}`
const italic = 'font-[family-name:var(--serif)] font-normal italic'

const values = [
  { title: 'Judgement', detail: 'AI brings the insight, so your people can make sharper, faster calls.' },
  { title: 'Creativity', detail: 'Less time on tasks means more time for the conversations that build trust.' },
  { title: 'Relationships', detail: 'Time back to listen, collaborate and build trust with colleagues and clients.' },
  { title: 'Meaningful contribution', detail: 'AI that lifts every role, so people see the difference their work makes.' },
]

type Box = { x: number; y: number; w: number; h: number }

const clamp = (v: number) => Math.min(1, Math.max(0, v))
const span = (p: number, from: number, to: number) => clamp((p - from) / (to - from))
const ease = (t: number) => (t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const mixBox = (a: Box, b: Box, t: number): Box => ({ x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), w: mix(a.w, b.w, t), h: mix(a.h, b.h, t) })
const photoRatio = 16 / 9
const lineHeight = 1.3
const pill = { w: 2.4, h: 1.47, gap: .27 } // the photo inside the sentence, in em of the headline
const buttonHeight = 44
const openWeight = 2.25 // the open card is this many times as wide as a closed one

// Key frames in pixels, from the 1440-wide Figma frames scaled to the viewport.
function layout(W: number, H: number) {
  const inner = Math.min(W, 1440)
  const pad = Math.min(80, Math.max(24, W * .0556))
  const width = inner - pad * 2
  const wide = W >= 1024
  const top = wide ? Math.max(H * .106, 94) : 96
  const bottom = wide ? Math.max(H * .075, 32) : 24
  // The longer headline line is 10.95em wide, so this keeps it on one line at any width.
  const font = Math.min(96, width / 10.95, H * .1067)
  const small = wide ? .73 : .86 // headline size at the end, relative to the start
  const full: Box = { x: 0, y: 0, w: W, h: H }
  const headEnd = top + font * lineHeight * 2 * small
  // The button sits on the right, level with the second line, just above the cards; small screens have no room there, so it goes under the headline.
  const action = wide ? { x: (W + width) / 2, y: top + font * lineHeight * small * 1.5 - buttonHeight / 2 } : { x: (W - width) / 2, y: headEnd + 14 }
  const deckY = wide ? headEnd + 28 : action.y + buttonHeight + 18
  const deck: Box = { x: (W - width) / 2, y: deckY, w: width, h: H - deckY - bottom }
  return { full, deck, action, wide, top, font, small, gap: wide ? 24 : 12 }
}

// Cuts a box into the four card windows: a row on wide screens, two by two on small ones.
function cut(box: Box, weights: number[], gap: number, wide: boolean): Box[] {
  if (!wide) {
    // The top row is a little taller so both faces stay whole above the gap.
    const w = (box.w - gap) / 2, top = (box.h - gap) * .585
    return weights.map((_, i) => ({ x: box.x + (i % 2) * (w + gap), y: box.y + (i > 1 ? top + gap : 0), w, h: i > 1 ? box.h - gap - top : top }))
  }
  const unit = (box.w - gap * 3) / weights.reduce((a, b) => a + b, 0)
  let x = box.x
  return weights.map((weight) => {
    const cell = { x, y: box.y, w: unit * weight, h: box.h }
    x += cell.w + gap
    return cell
  })
}

const outline = ({ x, y, w, h }: Box, radius: number) => {
  const r = Math.min(radius, w / 2, h / 2), n = (v: number) => v.toFixed(2), arc = `A${n(r)} ${n(r)} 0 0 1 `
  return `M${n(x + r)} ${n(y)}H${n(x + w - r)}${arc}${n(x + w)} ${n(y + r)}V${n(y + h - r)}${arc}${n(x + w - r)} ${n(y + h)}H${n(x + r)}${arc}${n(x)} ${n(y + h - r)}V${n(y + r)}${arc}${n(x + r)} ${n(y)}Z`
}

// Both copies of the headline share this markup, so they always line up. The empty slot is where the pill sits.
function Words() {
  return <>
    <span className="block">Technology should make</span>
    <span data-line className="block">room<span data-slot className="inline-block h-px" /> for <span className={`${italic} text-[#eb5b27]`}>humanity.</span></span>
  </>
}
const headlineClass = 'absolute top-0 left-0 origin-top-left tracking-[-.02em] whitespace-nowrap'

export default function HumanByDesign() {
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const photo = useRef<HTMLDivElement>(null)
  const picture = useRef<HTMLImageElement>(null)
  const shade = useRef<HTMLDivElement>(null)
  const dim = useRef<HTMLDivElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const light = useRef<HTMLParagraphElement>(null)
  const deck = useRef<HTMLDivElement>(null)
  const action = useRef<HTMLAnchorElement>(null)
  const cards = useRef<(HTMLDivElement | null)[]>([])
  const weights = useRef<number[]>(values.map((_, i) => (i ? 1 : openWeight)))
  const [active, setActive] = useState(0)
  const activeNow = useRef(0)
  const redraw = useRef(() => {})
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [wide, setWide] = useState(() => window.innerWidth >= 1024)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduced(query.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    let frame = 0, last = 0
    const draw = (now: number) => {
      frame = 0
      const el = section.current, view = stage.current, ph = photo.current, img = picture.current
      if (!el || !view || !ph || !img) return
      const W = view.clientWidth
      const H = view.clientHeight
      const L = layout(W, H)
      setWide(L.wide)
      const scrollable = el.offsetHeight - H
      const p = reduced || scrollable <= 0 ? 1 : clamp(-el.getBoundingClientRect().top / scrollable)

      // Card widths ease towards the open card, so hovering slides the windows across the picture.
      const dt = last ? Math.min(.05, (now - last) / 1000) : 0
      let moving = false
      weights.current = weights.current.map((weight, i) => {
        const goal = i === activeNow.current ? openWeight : 1
        const next = reduced ? goal : mix(goal, weight, Math.exp(-dt * 8))
        if (Math.abs(goal - next) < .002) return goal
        moving = true
        return next
      })

      const grow = ease(span(p, .03, .34))
      const settle = ease(span(p, .42, .76))
      const part = ease(span(p, .48, .78))

      // Set the headline, then read where its slot is: the pill starts exactly there.
      const size = mix(1, L.small, settle)
      for (const copy of [heading.current, light.current]) {
        if (!copy) continue
        copy.style.fontSize = `${L.font}px`
        copy.style.transform = `translate3d(${L.deck.x}px, ${L.top}px, 0) scale(${size})`
        const slot = copy.querySelector<HTMLElement>('[data-slot]')
        if (slot) slot.style.width = `${(pill.w + pill.gap) * L.font * (1 - settle)}px`
      }
      const slot = heading.current?.querySelector<HTMLElement>('[data-slot]')
      const start: Box = {
        x: L.deck.x + (slot?.offsetLeft ?? 0) + pill.gap * L.font,
        y: L.top + L.font * (lineHeight * 1.5 - pill.h / 2),
        w: pill.w * L.font,
        h: pill.h * L.font,
      }
      const box = p < .42 ? mixBox(start, L.full, grow) : mixBox(L.full, L.deck, settle)
      const cells = cut(box, weights.current, L.gap * part, L.wide)
      ph.style.clipPath = `path("${part > 0 ? cells.map((cell) => outline(cell, 12 * part)).join('') : outline(box, p < .42 ? start.h / 2 * (1 - grow) : 12 * settle)}")`

      // The picture always covers the box it is drawn into; in the deck it sits a little lower to keep the faces in view.
      const base = Math.max(W, H * photoRatio)
      const cover = Math.max(box.w, box.h * photoRatio)
      img.style.width = `${base}px`
      img.style.height = `${base / photoRatio}px`
      img.style.transform = `translate3d(${box.x + (box.w - cover) / 2}px, ${box.y + (box.h - cover / photoRatio) * mix(.5, .62, settle)}px, 0) scale(${cover / base})`
      if (shade.current) shade.current.style.opacity = String(grow * (1 - settle))
      if (dim.current) dim.current.style.opacity = String(part)

      if (deck.current) {
        deck.current.style.pointerEvents = p > .74 ? 'auto' : 'none'
        // The description keeps the open card's width, so its lines never reflow while a card widens.
        const open = L.wide ? (L.deck.w - L.gap * 3) / (openWeight + 3) * openWeight : (L.deck.w - L.gap) / 2
        deck.current.style.setProperty('--open', `${open}px`)
      }
      if (action.current) {
        const t = ease(span(p, .68, .84))
        action.current.style.opacity = String(t)
        action.current.style.transform = `translate3d(${L.action.x}px, ${L.action.y + (1 - t) * 12}px, 0)${L.wide ? ' translateX(-100%)' : ''}`
      }
      cards.current.forEach((card, i) => {
        if (!card) return
        const cell = cells[i]
        const t = ease(span(p, .64 + i * .035, .8 + i * .035))
        card.style.transform = `translate3d(${cell.x}px, ${cell.y}px, 0)`
        card.style.width = `${cell.w}px`
        card.style.height = `${cell.h}px`
        card.style.opacity = String(t)
      })
      last = moving ? now : 0
      if (moving) queue()
    }
    const queue = () => { if (!frame) frame = requestAnimationFrame(draw) }
    redraw.current = queue
    draw(0)
    document.fonts?.ready.then(queue)
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
  }, [reduced])

  const open = (i: number) => {
    activeNow.current = i
    setActive(i)
    redraw.current()
  }

  // A keyboard user tabbing into the cards jumps to the end of the sequence so the cards are visible.
  const revealCards = () => {
    const el = section.current
    if (!el || reduced) return
    const end = el.getBoundingClientRect().top + window.scrollY + (el.offsetHeight - window.innerHeight) * .95
    if (window.scrollY < end - 4) window.scrollTo({ top: end, behavior: 'instant' })
  }

  return <section id="human" ref={section} aria-labelledby="human-title" className="relative bg-[#f0eee9]" style={{ height: reduced ? '100svh' : '360svh', minHeight: 640 }}>
    <div ref={stage} className="sticky top-0 h-svh min-h-[640px] overflow-hidden [clip-path:inset(0)]">
      <LogomarkLines />
      <h2 ref={heading} id="human-title" className={`${headlineClass} text-[#242424]`} style={{ lineHeight }}><Words /></h2>
      <div ref={photo} className="absolute inset-0 bg-[#242424]">
        <img ref={picture} src={asset('4c456a6477133f8d.png')} alt="Two people looking up between canyon walls" className="absolute top-0 left-0 max-w-none origin-top-left will-change-transform" />
        <div ref={shade} aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-black/60 via-black/15 to-transparent" />
        <div ref={dim} aria-hidden="true" className="absolute inset-0 bg-[#0c0b0a]/62 opacity-0" />
        <p ref={light} aria-hidden="true" className={`${headlineClass} text-[#f0eee9]`} style={{ lineHeight }}><Words /></p>
      </div>

      <div ref={deck} onFocus={revealCards} className="absolute inset-0">
        <a ref={action} href="#/about" className="ghost-stroke absolute top-0 left-0 inline-flex items-center rounded-xl px-[18px] font-[family-name:var(--medium)] text-sm font-medium whitespace-nowrap text-[#242424] transition-colors duration-300 [--stroke-ends:#eb5b27] [--stroke-glint:#242424] bg-[#f0eee9] hover:bg-[color-mix(in_srgb,#eb5b27_10%,#f0eee9)]" style={{ height: buttonHeight }}>Discover Human by Design</a>
        {values.map(({ title, detail }, i) => {
          const shown = active === i
          return <div key={title} ref={(node) => { cards.current[i] = node }}
            className="absolute top-0 left-0 overflow-hidden rounded-xl text-[#f0eee9]"
            onPointerEnter={(event) => { if (event.pointerType === 'mouse') open(i) }}
          >
            <button type="button" aria-expanded={shown} aria-controls={`human-value-${i}`} onClick={() => open(i)} className="absolute inset-0 text-left outline-offset-[-4px]">
              <span className={`absolute inset-x-0 top-0 p-[clamp(14px,1.8vw,26px)] leading-[1.15] tracking-[-.01em] motion-safe:transition-[font-size] motion-safe:duration-500 ${wide && shown ? 'text-[clamp(26px,2.8vw,40px)]' : 'text-[clamp(17px,1.95vw,28px)]'}`}>{title}</span>
              <span id={`human-value-${i}`} aria-hidden={!shown} className={`absolute bottom-0 left-0 w-[min(var(--open),380px)] p-[clamp(14px,1.8vw,26px)] text-[clamp(13px,1.1vw,16px)] leading-snug motion-safe:transition-opacity motion-safe:duration-300 ${shown ? 'opacity-100 motion-safe:delay-200' : 'opacity-0'}`}>{detail}</span>
            </button>
          </div>
        })}
      </div>
    </div>
  </section>
}
