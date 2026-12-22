'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

export default function ScrollAnimator() {
  const path = usePathname()
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue
        target.animate([{ opacity: .55, translate: '0 12px' },{ opacity: 1, translate: '0 0' }],
          { duration: 360, easing: 'ease-out' })
        observer.unobserve(target)
      }
    })
    document.querySelectorAll('.feat-card,.section-label,.about-copy,.contact').forEach(el=>observer.observe(el))
    const buttons = [...document.querySelectorAll('.intro-links a,.theme-btn,.view-all')]
    function move(e) {
      if (e.pointerType !== 'mouse') return
      const b=e.currentTarget, rect=b.getBoundingClientRect()
      b.style.translate=(e.clientX-rect.left-rect.width/2)*.08+'px '+(e.clientY-rect.top-rect.height/2)*.12+'px'
    }
    function reset(e) { e.currentTarget.style.translate='' }
    buttons.forEach(b=>{b.addEventListener('pointermove',move); b.addEventListener('pointerleave',reset)})
    return () => {
      observer.disconnect()
      buttons.forEach(b=>{b.removeEventListener('pointermove',move); b.removeEventListener('pointerleave',reset)})
    }
  },[path])
  return null
}
