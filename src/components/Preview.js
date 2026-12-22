'use client'
import { useRef, useState } from 'react'

export default function Preview({p}) {
  const modal = useRef(null)
  const player = useRef(null)
  const [step,setStep] = useState(0)
  const [run,setRun] = useState(0)
  const video = p.walkthrough || p.media?.video
  if (p.command) return <button className="project-preview command-preview" onClick={()=>setRun(run+1)} aria-label="Replay Scale Audit sample">
    <span>TERMINAL · SAMPLE RUN ↻</span>
    <code key={run}>$ {p.command}</code>
    <samp key={'result'+run}>users.ts:1 · High severity<br/>N+1 query inside a loop</samp>
  </button>
  if (!video) return p.poster ? <img className="case-image" src={p.poster} alt={p.name+' interface'}/> : null
  const stages=['Lock USDC','Verify proof','Release funds']
  return <>
    <button className="project-preview film" aria-label={'Play '+p.name+' demo'} onClick={()=>{
      modal.current.showModal()
      player.current.play().catch(()=>{})
    }}>
      <img src={p.poster || '/breakpoint.jpg'} alt=""/>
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
