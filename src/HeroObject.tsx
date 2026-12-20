import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

// The hero's abstract object in 3D, built from the original render so it matches it exactly at rest.
// The render is split into three depth layers (the two slabs at the back, the sphere, the glass bar in front).
// Hovering tilts the stack in perspective, so the layers shift against each other, and the glass
// turns liquid: it ripples slightly and a Cloud Dancer highlight follows the pointer along it.
// Falls back to the flat render without WebGL.

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const layerFragment = /* glsl */ `
  uniform sampler2D map;
  varying vec2 vUv;
  void main() {
    gl_FragColor = texture2D(map, vUv);
  }
`

const glassFragment = /* glsl */ `
  uniform sampler2D map;
  uniform float time;
  uniform float liquid;
  uniform vec2 pointer;
  varying vec2 vUv;
  void main() {
    // Liquid ripple: a slow, soft displacement that grows while hovered.
    float amp = .0007 + liquid * .003;
    vec2 wave = vec2(
      sin(vUv.y * 38.0 + time * 1.9) + sin((vUv.x + vUv.y) * 21.0 - time * 1.3) * .6,
      cos(vUv.x * 34.0 - time * 1.6) + cos((vUv.x - vUv.y) * 26.0 + time * 1.1) * .6
    );
    vec4 c = texture2D(map, vUv + wave * amp);
    // A Cloud Dancer highlight that runs across the bar and follows the pointer.
    vec2 axis = normalize(vec2(.62, .78));
    float along = dot(vUv - vec2(.5), axis) - dot(pointer * .22, axis);
    float band = exp(-pow(along * 9.0, 2.0)) * liquid;
    float sheen = (sin(time * .7 + vUv.y * 6.0) * .5 + .5) * .06 * liquid;
    c.rgb = mix(c.rgb, vec3(.941, .933, .914), (band * .34 + sheen) * c.a);
    gl_FragColor = c;
  }
`

export default function HeroObject({ layers, fallback }: { layers: string; fallback: string }) {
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

    const scene = new THREE.Scene()
    const distance = 2.6
    const camera = new THREE.PerspectiveCamera(THREE.MathUtils.radToDeg(2 * Math.atan(.5 / distance)), 1, .1, 10)
    camera.position.z = distance

    let frameId = 0
    const loader = new THREE.TextureLoader()
    const load = (name: string) => {
      const texture = loader.load(`${layers}/${name}`, () => start())
      texture.colorSpace = THREE.NoColorSpace
      texture.anisotropy = 4
      return texture
    }

    const stack = new THREE.Group()
    scene.add(stack)
    const plane = new THREE.PlaneGeometry(1, 1)
    const glassUniforms = { map: { value: load('glass.png') }, time: { value: 0 }, liquid: { value: 0 }, pointer: { value: new THREE.Vector2() } }
    const materials = [
      new THREE.ShaderMaterial({ uniforms: { map: { value: load('back.png') } }, vertexShader: vertex, fragmentShader: layerFragment, transparent: true, depthWrite: false }),
      new THREE.ShaderMaterial({ uniforms: { map: { value: load('sphere.png') } }, vertexShader: vertex, fragmentShader: layerFragment, transparent: true, depthWrite: false }),
      new THREE.ShaderMaterial({ uniforms: glassUniforms, vertexShader: vertex, fragmentShader: glassFragment, transparent: true, depthWrite: false }),
    ]
    // Depth of each layer. Each plane is scaled so the stack lines up exactly with the render when facing the camera.
    ;[0, .07, .15].forEach((z, i) => {
      const mesh = new THREE.Mesh(plane, materials[i])
      mesh.position.z = z
      mesh.scale.setScalar((distance - z) / distance)
      mesh.renderOrder = i
      stack.add(mesh)
    })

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
      state.rx += ((active ? pointer.y * .16 : 0) - state.rx) * ease
      state.ry += ((active ? pointer.x * .22 : 0) - state.ry) * ease
      state.px += ((active ? pointer.x : 0) - state.px) * ease
      state.py += ((active ? -pointer.y : 0) - state.py) * ease
      state.liquid += ((active ? 1 : 0) - state.liquid) * ease
      const t = now / 1000
      const bob = still ? 0 : Math.sin(t * .63)
      stack.rotation.set(state.rx + bob * .012, state.ry + bob * .02, bob * -.012)
      stack.position.y = bob * .012
      glassUniforms.time.value = still ? 0 : t
      glassUniforms.liquid.value = state.liquid
      glassUniforms.pointer.value.set(state.px, state.py)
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
      materials.forEach((m) => { m.uniforms.map.value.dispose(); m.dispose() })
      plane.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [layers])

  if (failed) return <img alt="" draggable={false} src={fallback} className="w-full" />
  return <div ref={host} className="pointer-events-auto aspect-square w-full" />
}
