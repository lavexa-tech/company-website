import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export function HeroConstellation() {
  const canvasRef = useRef(null)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (reducedMotion) return undefined

    const canvas = canvasRef.current
    if (!canvas || !canvas.getContext) return undefined

    const ctx = canvas.getContext('2d')
    const parent = canvas.parentElement
    if (!parent || !ctx) return undefined

    let particles = []
    const mouse = { x: -9999, y: -9999 }
    let width = 0
    let height = 0
    let frameId = 0
    let alive = true

    function resizeCanvas() {
      const rect = parent.getBoundingClientRect()
      width = rect.width
      height = rect.height
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    function initParticles() {
      particles = []
      const count = Math.max(22, Math.min(44, Math.floor((width * height) / 22000)))
      for (let i = 0; i < count; i += 1) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.42,
          vy: (Math.random() - 0.5) * 0.42,
          r: 1.5 + Math.random() * 1.4,
        })
      }
    }

    function draw() {
      if (!alive) return
      ctx.clearRect(0, 0, width, height)
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > width) p.vx *= -1
        if (p.y < 0 || p.y > height) p.vy *= -1

        const dxm = mouse.x - p.x
        const dym = mouse.y - p.y
        const distM = Math.sqrt(dxm * dxm + dym * dym)
        if (distM > 0 && distM < 150) {
          p.x += (dxm / distM) * 0.35
          p.y += (dym / distM) * 0.35
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(0, 69, 50, 0.22)'
        ctx.fill()

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j]
          const dx = p.x - q.x
          const dy = p.y - q.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 135) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.strokeStyle = `rgba(0, 69, 50, ${((1 - dist / 135) * 0.14).toFixed(3)})`
            ctx.lineWidth = 1
            ctx.stroke()
          }
        }
      }
      frameId = window.requestAnimationFrame(draw)
    }

    function onResize() {
      resizeCanvas()
      initParticles()
    }

    function onMove(event) {
      const rect = parent.getBoundingClientRect()
      mouse.x = event.clientX - rect.left
      mouse.y = event.clientY - rect.top
    }

    function onLeave() {
      mouse.x = -9999
      mouse.y = -9999
    }

    resizeCanvas()
    initParticles()
    window.addEventListener('resize', onResize)
    parent.addEventListener('mousemove', onMove)
    parent.addEventListener('mouseleave', onLeave)
    frameId = window.requestAnimationFrame(draw)

    return () => {
      alive = false
      window.cancelAnimationFrame(frameId)
      window.removeEventListener('resize', onResize)
      parent.removeEventListener('mousemove', onMove)
      parent.removeEventListener('mouseleave', onLeave)
    }
  }, [reducedMotion])

  if (reducedMotion) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}
