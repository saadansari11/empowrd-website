import { useEffect, useRef } from 'react'

// The soft liquid gradient on the right of the hero (Saad's hero2 frame): a warm sand blob top right and a
// Sunset Blaze tint bottom right on Cloud Dancer. One small shader bends the space the blobs sit in, so their edges
// flow and merge like liquid instead of sliding around. Without WebGL a still CSS gradient shows instead.

const vertex = 'attribute vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }'

const fragment = `
precision highp float;
uniform vec2 size;
uniform float time;
uniform float tall;

float blob(vec2 p, vec2 c, vec2 r) { vec2 d = (p - c) / r; return exp(-dot(d, d) * 1.5); }
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main() {
  vec2 uv = gl_FragCoord.xy / size;
  uv.y = 1. - uv.y;
  // Work in the 1440 x 900 frame so the blobs keep their place at any screen size.
  // Portrait screens show its right-hand side, so the blobs stay round there too.
  vec2 p = vec2(1.6 - (1. - uv.x) * mix(1.6, .72, tall), uv.y);
  float t = time * .16;

  // Two rounds of domain warping: the second reads the first, which is what makes the edges curl like liquid.
  vec2 q = p + .13 * vec2(sin(p.y * 3.1 + t * 1.3), cos(p.x * 2.7 - t * 1.1));
  q += .085 * vec2(sin(q.y * 5.3 - t * 1.7 + 1.3), cos(q.x * 4.7 + t * 1.5));
  q += .04 * vec2(sin(q.y * 9.1 + t * 2.1), cos(q.x * 8.3 - t * 1.9 + .7));

  vec2 blazeAt = mix(vec2(1.45, .78), vec2(1.56, .56), tall) + vec2(.07 * sin(t * .9), .06 * cos(t * .7));
  vec2 sandAt = mix(vec2(1.55, .19), vec2(1.52, .12), tall) + vec2(.06 * cos(t * .8 + 1.), .08 * sin(t * .6));
  vec2 linkAt = mix(vec2(1.42, .47), vec2(1.55, .34), tall) + vec2(.08 * sin(t * 1.1 + 2.), .07 * cos(t * .9 + 4.));

  float blaze = blob(q, blazeAt, mix(vec2(.5, .42), vec2(.34, .2), tall));
  float sand = blob(q, sandAt, mix(vec2(.46, .5), vec2(.44, .2), tall));
  float link = blob(q, linkAt, mix(vec2(.32, .28), vec2(.24, .16), tall));

  vec3 color = vec3(.941, .933, .914);
  color = mix(color, vec3(.937, .847, .714), clamp(sand * .8 + link * .3, 0., 1.));
  color = mix(color, vec3(.925, .640, .560), clamp(blaze * .72 + link * .12, 0., 1.));
  // A grain below one colour step hides banding in the long soft fades.
  color += (hash(gl_FragCoord.xy) - .5) / 200.;
  gl_FragColor = vec4(color, 1.);
}
`

const still = 'radial-gradient(38% 52% at 89% 77%, #eca48f 0%, #eca48f00 100%), radial-gradient(36% 60% at 97% 20%, #efd8b6 0%, #efd8b600 100%)'

export default function LiquidGradient({ className = '' }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const el = canvas.current
    const gl = el?.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'low-power' })
    if (!el || !gl) return
    const program = gl.createProgram()
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type)
      if (!shader) return
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      gl.attachShader(program, shader)
    }
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return
    gl.useProgram(program)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0)
    gl.vertexAttribPointer(gl.getAttribLocation(program, 'a'), 2, gl.FLOAT, false, 0, 0)
    const at = (name: string) => gl.getUniformLocation(program, name)
    const [size, time, tall] = [at('size'), at('time'), at('tall')]

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0, clock = 0, last = 0, visible = true
    const paused = () => reduce.matches || Boolean(el.closest('[data-background-paused="true"]'))
    const paint = () => {
      gl.viewport(0, 0, el.width, el.height)
      gl.uniform2f(size, el.width, el.height)
      gl.uniform1f(tall, el.width < el.height ? 1 : 0)
      gl.uniform1f(time, clock)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      el.style.opacity = '1'
    }
    const step = (now: number) => {
      // Half the display rate is plenty for something this slow.
      if (now - last > 30) {
        if (last && !paused()) clock += Math.min(.1, (now - last) / 1000)
        last = now
        paint()
      }
      frame = visible && !reduce.matches ? requestAnimationFrame(step) : 0
    }
    const start = () => { if (!frame) { last = 0; frame = requestAnimationFrame(step) } }
    const resize = () => {
      // The gradient has no fine detail, so half resolution looks the same and costs a quarter.
      el.width = Math.max(1, Math.round(el.clientWidth / 2))
      el.height = Math.max(1, Math.round(el.clientHeight / 2))
      paint()
    }
    const sizeWatch = new ResizeObserver(resize)
    sizeWatch.observe(el)
    const viewWatch = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) start() })
    viewWatch.observe(el)
    reduce.addEventListener('change', start)
    return () => {
      cancelAnimationFrame(frame)
      sizeWatch.disconnect()
      viewWatch.disconnect()
      reduce.removeEventListener('change', start)
    }
  }, [])

  return <div aria-hidden="true" className={`bg-[#f0eee9] ${className}`} style={{ backgroundImage: still }}>
    <canvas ref={canvas} className="size-full opacity-0" />
  </div>
}
