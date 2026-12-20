import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

// The hero's abstract object as a real 3D scene: two Sunset Blaze slabs, a sphere and a frosted glass bar.
// Hovering tilts the object toward the pointer and turns the glass clearer and slightly liquid.
// Falls back to the original render (PNG) when WebGL is not available.

const BLAZE = '#eb5b27'
const CLOUD = '#f0eee9'

export default function HeroObject({ fallback }: { fallback: string }) {
  const host = useRef<HTMLDivElement>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const el = host.current
    if (!el) return
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
    } catch {
      setFailed(true)
      return
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.NeutralToneMapping
    renderer.toneMappingExposure = 1
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.setAttribute('aria-hidden', 'true')
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const pmrem = new THREE.PMREMGenerator(renderer)
    const room = new RoomEnvironment()
    scene.environment = pmrem.fromScene(room, .04).texture
    scene.environmentIntensity = .35
    room.dispose()

    const camera = new THREE.PerspectiveCamera(28, 1, .1, 50)
    camera.position.set(0, 0, 14.5)

    const key = new THREE.DirectionalLight('#fff3ea', 1.7)
    key.position.set(-2, 4, 7)
    const rim = new THREE.DirectionalLight(BLAZE, 1.2)
    rim.position.set(4, -2, -3)
    scene.add(key, rim, new THREE.AmbientLight('#ffffff', .12))

    const clay = new THREE.MeshStandardMaterial({ color: BLAZE, roughness: .72 })

    // Frosted glass that turns clearer and ripples like liquid as `liquid` goes from 0 to 1.
    const glass = new THREE.MeshPhysicalMaterial({ color: CLOUD, transmission: .92, thickness: 1.1, roughness: .55, ior: 1.42, clearcoat: 1, clearcoatRoughness: .2, attenuationColor: new THREE.Color(CLOUD), attenuationDistance: 4, envMapIntensity: 2.2, emissive: new THREE.Color(CLOUD), emissiveIntensity: .06 })
    const ripple = { time: { value: 0 }, liquid: { value: 0 } }
    glass.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = ripple.time
      shader.uniforms.uLiquid = ripple.liquid
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nuniform float uTime;\nuniform float uLiquid;')
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          float wave = sin(position.x * 3.2 + uTime * 2.4) * cos(position.y * 5.0 - uTime * 1.7) + sin(position.x * 7.0 - uTime * 3.1) * .35;
          transformed += normal * wave * .014 * uLiquid;`)
    }

    const object = new THREE.Group()
    const frame = new THREE.Group()
    frame.rotation.z = THREE.MathUtils.degToRad(52)
    object.add(frame)

    const slab = new RoundedBoxGeometry(3.9, 1.5, .55, 4, .08)
    const upper = new THREE.Mesh(slab, clay)
    upper.position.set(.62, 1.14, -.2)
    const lower = new THREE.Mesh(slab, clay)
    lower.position.set(-.86, -1.58, -.2)
    const bar = new THREE.Mesh(new THREE.BoxGeometry(3.8, .78, .7, 96, 16, 16), glass)
    bar.position.set(.12, 0, .3)
    const ball = new THREE.Mesh(new THREE.SphereGeometry(.62, 64, 48), clay)
    ball.position.set(.7, -1.1, .55)
    frame.add(upper, lower, bar, ball)

    object.rotation.set(-.42, .32, 0)
    frame.position.set(.25, .55, 0)
    scene.add(object)

    const base = { x: -.42, y: .32 }
    const pointer = { x: 0, y: 0, inside: false }
    const state = { tx: 0, ty: 0, liquid: 0 }
    let frameId = 0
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
      const ease = 1 - Math.exp(-dt * 5)
      state.tx += ((pointer.inside && !still ? pointer.y * -.22 : 0) - state.tx) * ease
      state.ty += ((pointer.inside && !still ? pointer.x * .32 : 0) - state.ty) * ease
      state.liquid += ((pointer.inside && !still ? 1 : 0) - state.liquid) * ease
      const t = now / 1000
      const bob = still ? 0 : Math.sin(t * .63)
      object.rotation.x = base.x + state.tx + bob * .02
      object.rotation.y = base.y + state.ty
      object.position.y = bob * .1
      ripple.time.value = t
      ripple.liquid.value = state.liquid
      glass.roughness = .55 - state.liquid * .32
      glass.thickness = 1.1 + state.liquid * .5
      renderer.render(scene, camera)
      if (visible && !still) frameId = requestAnimationFrame(draw)
      else frameId = 0
    }
    const start = () => { if (!frameId) { last = performance.now(); frameId = requestAnimationFrame(draw) } }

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
      scene.traverse((node) => { if (node instanceof THREE.Mesh) node.geometry.dispose() })
      clay.dispose()
      glass.dispose()
      pmrem.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  if (failed) return <img alt="" draggable={false} src={fallback} className="w-full" />
  return <div ref={host} className="pointer-events-auto aspect-square w-full" />
}
