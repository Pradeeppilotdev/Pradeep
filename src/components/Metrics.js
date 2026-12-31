'use client'

import { useEffect, useRef, useState } from 'react'
import { projects } from '@/data/projects'
import useDownloads from './useDownloads'

export default function Metrics() {
  const { count, through } = useDownloads()
  const row = useRef(null)
  const [fraction, setFraction] = useState(1)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      function update(now) {
        const t = Math.min(1, Math.max(0, now - start) / 750)
        setFraction(1 - (1 - t) ** 3)
        if (t < 1) frame = requestAnimationFrame(update)
      }
      frame = requestAnimationFrame(update)
    })
    observer.observe(row.current)
    return () => { observer.disconnect(); cancelAnimationFrame(frame) }
  }, [])
  return <div className="wrap" ref={row}>
    <div className="metrics">
      {[[count,'npm downloads','/builds/scale-audit'],[50,'Base Deployer users','/builds/base-deployer'],[projects.length,'Projects shipped','/builds'],[2,'Hackathon placements','#awards']].map(([n,label,href],i) =>
        <a key={label} href={href} title={i === 0 ? 'Through '+through : undefined}>
          <strong>{Math.round(n * fraction).toLocaleString('en-US')}{i===1 && '+'}</strong>{' '}<span className="long-label">{label}</span>
          <span className="short-label">{['npm downloads','Deployer users','Projects','Placements'][i]}</span>
        </a>)}
    </div>
  </div>
}
