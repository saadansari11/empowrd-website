import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

// The hero's abstract object in 3D, drawn from the original render so it always matches it exactly.
// The render sits on one plane: hovering tilts it in perspective, and inside the glass bar only
// (a soft mask) light shimmers through it like liquid glass and a Cloud Dancer highlight follows
// the pointer along it. The image itself is never warped, so the bar's edges stay crisp. Falls back to the flat render without WebGL.

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const fragment = /* glsl */ `
  uniform sampler2D map;
  uniform sampler2D mask;
  uniform float time;
  uniform float liquid;
  uniform vec2 pointer;
  varying vec2 vUv;
  void main() {
    float glass = texture2D(mask, vUv).r;
    // The image is never displaced, so every edge stays exactly where the render has it.
    vec4 c = texture2D(map, vUv);
    // Liquid feel as light only: slow caustic shimmer moving through the inside of the glass.
    float flow = sin(vUv.y * 30.0 + vUv.x * 12.0 + time * 1.4) * sin(vUv.x * 24.0 - vUv.y * 9.0 - time * 1.1);
    float caustic = smoothstep(.25, 1.0, flow) * (.05 + liquid * .1);
    // A Cloud Dancer highlight that runs across the bar and follows the pointer.
    vec2 axis = normalize(vec2(.62, .78));
    float along = dot(vUv - vec2(.5), axis) - dot(pointer * .22, axis);
    float band = exp(-pow(along * 9.0, 2.0)) * liquid;
    float sheen = (sin(time * .7 + vUv.y * 6.0) * .5 + .5) * .05 * liquid;
    c.rgb = mix(c.rgb, vec3(.941, .933, .914), (band * .3 + sheen + caustic) * glass);
    gl_FragColor = c;
  }
`

export default function HeroObject({ src, mask }: { src: string; mask: string }) {
  const host = useRef<HTMLDivElement>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const el = host.current
    if (!el) return
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, premultipliedAlpha: false, powerPreference: 'low-power' })
    } catch {
      setFailed(true)
      return
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.setAttribute('aria-hidden', 'true')
    el.appendChild(renderer.domElement)

    let frameId = 0
    const scene = new THREE.Scene()
    const distance = 2.6
    const camera = new THREE.PerspectiveCamera(THREE.MathUtils.radToDeg(2 * Math.atan(.5 / distance)), 1, .1, 10)
    camera.position.z = distance

    const loader = new THREE.TextureLoader()
    let pending = 2
    const load = (url: string) => {
      const texture = loader.load(url, () => { if (--pending === 0) start() }, undefined, () => setFailed(true))
      texture.colorSpace = THREE.NoColorSpace
      texture.anisotropy = 4
      return texture
    }

    const uniforms = { map: { value: load(src) }, mask: { value: load(mask) }, time: { value: 0 }, liquid: { value: 0 }, pointer: { value: new THREE.Vector2() } }
    const plane = new THREE.PlaneGeometry(1, 1)
    const material = new THREE.ShaderMaterial({ uniforms, vertexShader: vertex, fragmentShader: fragment, transparent: true, depthWrite: false })
    const object = new THREE.Mesh(plane, material)
    scene.add(object)

    const pointer = { x: 0, y: 0, inside: false }
    const state = { rx: 0, ry: 0, px: 0, py: 0, liquid: 0 }
    let visible = true
    let last = performance.now()

    const resize = () => {
      const { width, height } = el.getBoundingClientRect()
      if (!width || !height) return
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
    }

    const draw = (now: number) => {
      const dt = Math.min(.05, (now - last) / 1000)
      last = now
      const still = reduce.matches
      const active = pointer.inside && !still
      const ease = 1 - Math.exp(-dt * 4.5)
      state.rx += ((active ? pointer.y * .14 : 0) - state.rx) * ease
      state.ry += ((active ? pointer.x * .2 : 0) - state.ry) * ease
      state.px += ((active ? pointer.x : 0) - state.px) * ease
      state.py += ((active ? -pointer.y : 0) - state.py) * ease
      state.liquid += ((active ? 1 : 0) - state.liquid) * ease
      const t = now / 1000
      const bob = still ? 0 : Math.sin(t * .63)
      object.rotation.set(state.rx + bob * .012, state.ry + bob * .02, bob * -.012)
      object.position.y = bob * .012
      uniforms.time.value = still ? 0 : t
      uniforms.liquid.value = state.liquid
      uniforms.pointer.value.set(state.px, state.py)
      renderer.render(scene, camera)
      frameId = visible && !still ? requestAnimationFrame(draw) : 0
    }
    function start() { if (!frameId) { last = performance.now(); frameId = requestAnimationFrame(draw) } }

    const onMove = (event: PointerEvent) => {
      const r = el.getBoundingClientRect()
      pointer.x = ((event.clientX - r.left) / r.width) * 2 - 1
      pointer.y = ((event.clientY - r.top) / r.height) * 2 - 1
      pointer.inside = true
      start()
    }
    const onLeave = () => { pointer.inside = false; start() }

    const sizeWatch = new ResizeObserver(() => { resize(); start() })
    sizeWatch.observe(el)
    const viewWatch = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) start() })
    viewWatch.observe(el)
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    reduce.addEventListener('change', start)
    resize()
    start()

    return () => {
      cancelAnimationFrame(frameId)
      sizeWatch.disconnect()
      viewWatch.disconnect()
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
      reduce.removeEventListener('change', start)
      uniforms.map.value.dispose()
      uniforms.mask.value.dispose()
      material.dispose()
      plane.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [src, mask])

  if (failed) return <img alt="" draggable={false} src={src} className="w-full" />
  return <div ref={host} className="pointer-events-auto aspect-square w-full" />
}
