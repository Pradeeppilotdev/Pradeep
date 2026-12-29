'use client'

import { useEffect, useRef, useState } from 'react'

export default function RotatingText({ texts, rotationInterval, mainClassName }) {
  const label = useRef(null)
  const [index, setIndex] = useState(0)
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: no-preference)')
    let timer, visible = false
    function sync() {
      clearInterval(timer)
      if (visible && motion.matches && !document.hidden) {
        timer = setInterval(() => setIndex(i => i + 1), rotationInterval)
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    observer.observe(label.current)
    motion.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    return () => {
      clearInterval(timer)
      observer.disconnect()
      motion.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [rotationInterval])
  return <span className={'text-rotate '+mainClassName} ref={label}>
    <span className="text-rotate-sr-only">{texts.join(', ')}</span>
    <span key={index} aria-hidden="true" className="rotate-line">
      {index > 0 && <span>{texts[(index - 1) % texts.length]}</span>}
      {texts[index % texts.length]}
    </span>
  </span>
}
