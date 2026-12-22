'use client'
import images from '@/data/images.json'
import { useEffect, useRef, useState } from 'react'

const day = 86400000
const iso = ms => new Date(ms).toISOString().slice(0, 10)
const snapshot = { count: 3416, through: '2026-12-21' }

async function npmTotal(signal) {
  const yesterday = Math.floor(Date.now() / day) * day - day
  const through = iso(yesterday)
  if (through <= snapshot.through) return snapshot
  let count = 0
  for (let start = Date.parse('2026-10-15'); start <= yesterday; start += 365 * day) {
    const end = iso(Math.min(yesterday, start + 364 * day))
    const range = iso(start) + ':' + end
    const res = await fetch('https://api.npmjs.org/downloads/point/' + range + '/@pradeeppilot%2Fscale-audit', { signal })
    if (!res.ok) return snapshot
    const data = await res.json()
    if (data.start !== iso(start) || data.end !== end || !Number.isSafeInteger(data.downloads)) return snapshot
    count += data.downloads
  }
  return { count, through }
}

export default function Preview({p, featured = false}) {
  const image = images[p.poster || '/breakpoint.jpg'] || {src:p.poster}
  const sizes = featured ? '(max-width: 760px) calc(100vw - 48px), (max-width: 900px) 85vw, (max-width: 1400px) 30vw, 390px' : '(max-width: 840px) 94vw, 744px'
  const modal = useRef(null)
  const player = useRef(null)
  const [step,setStep] = useState(0)
  const [run,setRun] = useState(0)
  const [total, setTotal] = useState(snapshot)
  useEffect(() => {
    if (!p.command) return
    const controller = new AbortController()
    npmTotal(controller.signal).then(setTotal).catch(() => {}) // Keep the dated snapshot offline.
    return () => controller.abort()
  }, [p.command])
  const video = p.walkthrough || p.media?.video
  if (p.command) return <button className="project-preview command-preview" onClick={()=>setRun(run+1)} aria-label={total.count + " npm downloads through " + total.through + ". Replay Scale Audit sample"}>
    <span className="npm-total" title={'Through ' + total.through}><b>{total.count.toLocaleString('en-US')}</b> npm downloads</span>
    <span>SAMPLE RUN ↻</span>
    <code key={run}>$ {p.command}</code>
    <samp key={'result'+run}>users.ts:1 · High severity<br/>N+1 query inside a loop</samp>
  </button>
  if (!video) return p.poster ? <img className="case-image" sizes={sizes} {...image} decoding="async" alt={p.name+' interface'}/> : null
  const stages=['Lock USDC','Verify proof','Release funds']
  return <>
    <button className="project-preview film" aria-label={'Play '+p.name+' demo'} onClick={()=>{
      modal.current.showModal()
      player.current.play().catch(()=>{})
    }}>
      <img {...image} sizes={sizes} decoding="async" alt=""
        loading={featured && !p.walkthrough ? 'lazy' : 'eager'}
        fetchPriority={p.walkthrough ? 'high' : 'auto'}/>
      <span>▶ Play demo</span>
    </button>
    <dialog ref={modal} data-lenis-prevent aria-label={p.name+' demo'} onClose={()=>player.current.pause()} onClick={e=>{if(e.target===modal.current) modal.current.close()}}>
      <button className="pill" onClick={()=>modal.current.close()}>Close ×</button>
      <video controls playsInline ref={player} src={video} preload="none"/>
    </dialog>
    {p.name==='ArcZK' && <button className="proof" onClick={()=>setStep((step+1)%3)} aria-label="Advance escrow simulation">
      <span aria-live="polite">Simulation · {step+1}/3 · {stages[step]} {step===2?'↻':'→'}</span>
      <i style={{width:(step+1)*100/3+'%'}}/>
    </button>}
  </>
}
