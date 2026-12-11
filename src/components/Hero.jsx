import { useEffect, useRef } from 'react'
import { Count } from '../hooks.jsx'

const STATS = [[3, '', 'Days'], [5000, '+', 'Visitors'], [100, '+', 'Projects']]

// Floating particle network drawn on the hero canvas.
function startParticles(canvas) {
  const ctx = canvas.getContext('2d')
  let w = 0, h = 0, dots = [], raf

  const resize = () => {
    w = canvas.width = canvas.offsetWidth
    h = canvas.height = canvas.offsetHeight
    dots = Array.from({ length: Math.min(70, w / 12 | 0) }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.5,
    }))
  }

  const draw = () => {
    ctx.clearRect(0, 0, w, h)
    dots.forEach((p, i) => {
      p.x = (p.x + p.vx + w) % w
      p.y = (p.y + p.vy + h) % h
      ctx.fillStyle = '#00A3E0'
      ctx.fillRect(p.x, p.y, 2, 2)
      for (const q of dots.slice(i + 1)) {
        const d = Math.hypot(p.x - q.x, p.y - q.y)
        if (d < 110) {
          ctx.strokeStyle = `rgba(0,163,224,${(1 - d / 110) * 0.5})`
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke()
        }
      }
    })
    raf = requestAnimationFrame(draw)
  }

  resize(); draw()
  addEventListener('resize', resize)
  return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize) }
}

export default function Hero() {
  const canvas = useRef()
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    return startParticles(canvas.current)
  }, [])

  return (
    <div className="hero" id="top">
      <video className="hero-video" src="media/hero.mp4" poster="media/hero-poster.jpg"
        autoPlay muted loop playsInline aria-hidden="true" />
      <canvas className="hero-canvas" ref={canvas} aria-hidden="true" />

      <div className="hero-inner">
        <img className="logo-img" src="media/atharva-logo.png" alt="Atharva University, Mumbai" />
        <img className="logo-img" src="media/techithon-logo.png" alt="TECHITHON 2027 logo" />

        <div className="hero-copy">
          <p className="uni-name">Atharva University</p>
          <p className="presents">presents</p>
          <h1>
            <span className="t1" data-t="TECHITHON">TECHITHON</span>
            <span className="t2" data-t="’27">’27</span>
          </h1>
          <p className="tagline">One Vision. One Student Power. One Biggest Techithon</p>
          <div className="hero-stats">
            {STATS.map(([to, suffix, label]) => (
              <div key={label}><Count to={to} suffix={suffix} /><small>{label}</small></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
