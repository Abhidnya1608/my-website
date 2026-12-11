import { useEffect, useRef, useState } from 'react'

// Runs `onShow` once, the first time the element scrolls into view.
function useOnScreen(ref, onShow) {
  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { io.disconnect(); onShow(entry.target) }
    }, { threshold: 0.1 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
}

// Fades its children up when they scroll into view.
export function Reveal({ delay = 0, className = '', children }) {
  const ref = useRef()
  useOnScreen(ref, el => el.classList.add('in'))
  return <div ref={ref} className={`rv ${className}`.trim()} style={{ transitionDelay: `${delay}ms` }}>{children}</div>
}

// Counts up from 0 to `to` when it scrolls into view.
export function Count({ to, suffix = '' }) {
  const ref = useRef()
  const [value, setValue] = useState(0)
  useOnScreen(ref, () => {
    let start = null
    const tick = t => {
      start ??= t
      const p = Math.min((t - start) / 1400, 1)
      setValue(Math.round(to * (1 - (1 - p) ** 3)))
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  })
  return <b ref={ref}>{value.toLocaleString('en-IN') + suffix}</b>
}
