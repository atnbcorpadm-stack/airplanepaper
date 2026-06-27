import { useEffect, useRef } from 'react'

/**
 * Lightweight animated backdrop: paper airplanes gliding across the screen
 * plus drifting glow particles. Canvas-based (no three.js) so it stays cheap
 * on a static GitHub Pages build. Sits fixed behind all content.
 */
type Plane = { x: number; y: number; vx: number; vy: number; size: number; rot: number; hue: string; alpha: number }
type Dot = { x: number; y: number; vx: number; vy: number; r: number; hue: string; a: number }

const CYAN = 'oklch(0.76 0.19 196)'
const VIOLET = 'oklch(0.60 0.245 288)'

export default function FlyingBackground() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const planes: Plane[] = []
    const dots: Dot[] = []

    function resize() {
      w = window.innerWidth
      h = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas!.width = w * dpr
      canvas!.height = h * dpr
      canvas!.style.width = w + 'px'
      canvas!.style.height = h + 'px'
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    function rand(a: number, b: number) {
      return a + Math.random() * (b - a)
    }

    function spawnPlane(offscreen: boolean): Plane {
      const dir = Math.random() > 0.5 ? 1 : -1
      const speed = rand(0.25, 0.7)
      return {
        x: offscreen ? (dir > 0 ? -60 : w + 60) : rand(0, w),
        y: rand(h * 0.08, h * 0.9),
        vx: speed * dir,
        vy: rand(-0.08, 0.08),
        size: rand(14, 30),
        rot: 0,
        hue: Math.random() > 0.5 ? CYAN : VIOLET,
        alpha: rand(0.12, 0.4),
      }
    }

    function init() {
      planes.length = 0
      dots.length = 0
      const planeCount = w < 640 ? 5 : 9
      for (let i = 0; i < planeCount; i++) planes.push(spawnPlane(false))
      const dotCount = w < 640 ? 28 : 60
      for (let i = 0; i < dotCount; i++) {
        dots.push({
          x: rand(0, w),
          y: rand(0, h),
          vx: rand(-0.12, 0.12),
          vy: rand(-0.12, 0.12),
          r: rand(0.6, 2),
          hue: Math.random() > 0.5 ? CYAN : VIOLET,
          a: rand(0.15, 0.6),
        })
      }
    }

    function drawPlane(p: Plane) {
      const s = p.size
      p.rot = Math.atan2(p.vy, p.vx)
      ctx!.save()
      ctx!.translate(p.x, p.y)
      ctx!.rotate(p.rot)
      ctx!.globalAlpha = p.alpha
      ctx!.shadowColor = p.hue
      ctx!.shadowBlur = 12
      // paper plane silhouette pointing +x
      ctx!.beginPath()
      ctx!.moveTo(s, 0)
      ctx!.lineTo(-s * 0.7, -s * 0.55)
      ctx!.lineTo(-s * 0.4, 0)
      ctx!.lineTo(-s * 0.7, s * 0.55)
      ctx!.closePath()
      ctx!.strokeStyle = p.hue
      ctx!.lineWidth = 1.2
      ctx!.stroke()
      // center crease
      ctx!.beginPath()
      ctx!.moveTo(s, 0)
      ctx!.lineTo(-s * 0.4, 0)
      ctx!.stroke()
      ctx!.restore()
    }

    let raf = 0
    function frame() {
      ctx!.clearRect(0, 0, w, h)

      for (const d of dots) {
        d.x += d.vx
        d.y += d.vy
        if (d.x < 0) d.x = w
        if (d.x > w) d.x = 0
        if (d.y < 0) d.y = h
        if (d.y > h) d.y = 0
        ctx!.globalAlpha = d.a
        ctx!.fillStyle = d.hue
        ctx!.shadowColor = d.hue
        ctx!.shadowBlur = 6
        ctx!.beginPath()
        ctx!.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx!.fill()
      }

      for (let i = 0; i < planes.length; i++) {
        const p = planes[i]
        p.x += p.vx
        p.y += p.vy
        if (p.x < -80 || p.x > w + 80) planes[i] = spawnPlane(true)
        drawPlane(p)
      }

      ctx!.globalAlpha = 1
      ctx!.shadowBlur = 0
      raf = requestAnimationFrame(frame)
    }

    resize()
    init()
    if (reduce) {
      // draw a single static frame
      frame()
      cancelAnimationFrame(raf)
    } else {
      frame()
    }

    const onResize = () => {
      resize()
      init()
    }
    window.addEventListener('resize', onResize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  )
}
