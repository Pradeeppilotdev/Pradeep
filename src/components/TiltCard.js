'use client'

import { useEffect, useRef } from 'react'

export default function TiltCard({ children, className }) {
  const card = useRef(null)
  useEffect(() => {
    const el = card.current
    const motion = matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)')
    let frame
    function move({clientX,clientY,pointerType}) {
      if (!motion.matches || pointerType !== 'mouse' || frame) return
      frame = requestAnimationFrame(() => {
        frame = null
        const rect = el.getBoundingClientRect()
        const x = clientX - rect.left, y = clientY - rect.top
        el.style.setProperty('--mx', x+'px')
        el.style.setProperty('--my', y+'px')
        el.style.transform = 'perspective(800px) rotateX('+((.5-y/rect.height)*3.4)+'deg) rotateY('+((x/rect.width-.5)*3.4)+'deg) scale(1.006)'
      })
    }
    function reset() {
      cancelAnimationFrame(frame)
      frame = null
      el.style.transform = ''
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', reset)
    window.addEventListener('tilt:reset', reset)
    motion.addEventListener('change', reset)
    return () => {
      reset()
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', reset)
      window.removeEventListener('tilt:reset', reset)
      motion.removeEventListener('change', reset)
    }
  }, [])
  return <div ref={card} className={className}>{children}</div>
}
