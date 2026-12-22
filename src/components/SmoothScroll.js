'use client'

import { useEffect } from 'react'

export default function SmoothScroll() {
  useEffect(() => {
    const media = matchMedia('(any-pointer: fine) and (prefers-reduced-motion: no-preference)')
    let scroll, disposed = false
    async function sync() {
      if (!media.matches) {
        scroll?.destroy()
        scroll = null
        return
      }
      const { default: Lenis } = await import('lenis')
      if (!disposed && media.matches && !scroll) {
        scroll = new Lenis({ autoRaf: true, lerp: 0.11, anchors: true, syncTouch: false })
      }
    }
    sync()
    media.addEventListener('change', sync)
    return () => {
      disposed = true
      media.removeEventListener('change', sync)
      scroll?.destroy()
    }
  }, [])
  return null
}
