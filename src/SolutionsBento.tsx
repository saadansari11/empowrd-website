import { useEffect, useRef, useState } from 'react'

// Solutions (Saad, 2026-12-23): the animated tiles that used to sit on Home, as a bento grid in the old Home layout.
// Each tile rests on its first frame. Hovering (or tapping) a tile plays its animation and brings in its line.
const tiles = [
  { src: 'processes', title: 'Processes', body: 'We map each workflow end to end and find where it slows down.', layout: 'aspect-[463/247]' },
  { src: 'challenges', title: 'Challenges', body: 'We bring every challenge into one view, so nothing gets patched twice.', layout: 'aspect-[463/247]' },
  { src: 'people-v7', title: 'People', body: 'We start with the people doing the work and how their day really runs.', layout: 'aspect-[4/3] sm:aspect-[331/480] lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:aspect-auto', media: 'object-[center_35%]' },
  { src: 'build-around', title: 'Build around how your people work', body: 'Then we build systems that fit the way your team already works.', layout: 'min-h-56 sm:col-span-2 lg:min-h-0 lg:aspect-[938/305]', media: 'object-right', wide: true },
]

function Tile({ tile }: { tile: typeof tiles[number] }) {
  const [on, setOn] = useState(false)
  const video = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = video.current
    if (!v) return
    if (on && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) v.play().catch(() => {})
    else v.pause()
  }, [on])
  const base = `${import.meta.env.BASE_URL}assets/solutions/${tile.src}`
  return <article data-reveal onPointerEnter={e => { if (e.pointerType === 'mouse') setOn(true) }} onPointerLeave={e => { if (e.pointerType === 'mouse') setOn(false) }}
    onClick={e => { if ((e.nativeEvent as PointerEvent).pointerType !== 'mouse') setOn(o => !o) }}
    className={`group relative isolate flex min-w-0 cursor-default items-end overflow-hidden rounded-xl bg-[#242424] ${tile.layout}`}>
    <video ref={video} src={`${base}.mp4`} poster={`${base}.jpg`} muted loop playsInline preload="metadata" aria-hidden="true"
      className={`absolute inset-0 -z-20 size-full object-cover motion-safe:transition-transform motion-safe:duration-[1.2s] motion-safe:ease-[cubic-bezier(.2,.8,.2,1)] ${on ? 'scale-[1.03]' : ''} ${tile.media ?? ''}`} />
    <div aria-hidden="true" className={`absolute inset-0 -z-10 bg-gradient-to-t from-[#242424]/85 via-[#242424]/25 to-transparent motion-safe:transition-opacity motion-safe:duration-700 ${on ? 'opacity-100' : 'opacity-60'}`} />
    <div className={`grid gap-2 px-[clamp(16px,1.5vw,22px)] pb-[clamp(14px,1.4vw,20px)] ${tile.wide ? 'max-w-[min(100%,420px)]' : ''}`}>
      <h3 className="font-[family-name:'Geist:Light'] text-[clamp(25px,2.5vw,36px)] leading-[1.2] font-light tracking-[-.02em] text-pretty text-[#f0eee9]">{tile.title}</h3>
      <div className={`grid motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-500 motion-safe:ease-[cubic-bezier(.2,.8,.2,1)] ${on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
        <p className="min-h-0 max-w-[340px] overflow-hidden text-base leading-[1.45] text-[#f0eee9]/80">{tile.body}</p>
      </div>
    </div>
  </article>
}

export default function SolutionsBento() {
  return <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[463fr_463fr_331fr]">
    {tiles.map(tile => <Tile key={tile.src} tile={tile} />)}
  </div>
}
