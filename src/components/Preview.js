'use client'
import CopyButton from './CopyButton'
import images from '@/data/images.json'
import { useEffect, useRef, useState } from 'react'

import useDownloads from './useDownloads'

export default function Preview({p, featured = false}) {
  const image = images[p.poster || '/breakpoint.jpg'] || {src:p.poster}
  const sizes = featured ? '(max-width: 760px) calc(100vw - 48px), (max-width: 900px) 85vw, (max-width: 1400px) 30vw, 390px' : '(max-width: 840px) 94vw, 744px'
  const modal = useRef(null)
  const player = useRef(null)
  const [zoom,setZoom] = useState(null)
  const [step,setStep] = useState(0)
  const [run,setRun] = useState(0)
  const total = useDownloads(Boolean(p.command))
  const teaser = useRef(null)
  const gallery = useRef(null)
  useEffect(() => {
    const clip = teaser.current
    if (!clip) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) clip.pause()
    })
    observer.observe(clip)
    return () => observer.disconnect()
  }, [])
  function playPreview(e) {
    const clip = teaser.current
    if (!clip || e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return
    clip.currentTime = 0
    clip.play().catch(() => {})
  }
  const video = p.walkthrough || p.media?.video
  if (p.command) return <div className="project-preview command-preview">
    <span className="npm-total" title={'Through ' + total.through}><b>{total.count.toLocaleString('en-US')}</b> npm downloads</span>
    {!featured && <small>Since Oct 15, 2026 · through {total.through} UTC</small>}
    <code key={run}>$ {p.command}</code>
    <samp key={'result'+run}><span>− await findUnique(id) in loop</span><br/>+ findMany(ids) · batch read</samp>
    <div className="terminal-actions">
      <button onClick={()=>setRun(run+1)}>Replay ↻</button>
      <CopyButton text={p.command} label="Copy command"/>
    </div>
  </div>
  if (featured && p.slug === 'base-deployer') return (
    <a className="project-preview devices" href="/builds/base-deployer" aria-label="View screens ↗ · Base Deployer · 50+ users">
      {[1, 4].map(i => <img key={i} src={`/base-card-${i}.webp`} alt="" loading="lazy"/>)}
      <span>View screens ↗</span>
    </a>
  )
  if (!featured && p.media?.images?.length > 1) {
    const slides = p.media.images
    function move(direction) {
      const el = gallery.current
      const next = (Math.round(el.scrollLeft / el.clientWidth) + direction + slides.length) % slides.length
      el.scrollTo({ left: next * el.clientWidth })
    }
    return <div className="screens" id="screens">
      <div ref={gallery} tabIndex={0} role="region" aria-label={p.name + ' screenshots'} onScroll={e => setStep(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
        {slides.map((src,i) => <img key={src} {...(images[src] || {src})} sizes={sizes} loading={i ? 'lazy' : 'eager'} alt={p.name+' screenshot '+(i+1)}/>)}
      </div>
      <button onClick={()=>{setZoom(Math.min(slides.length-1,Math.max(0,step)));modal.current.showModal()}}>Enlarge ⤢</button>
      <dialog ref={modal} className="photo-dialog" onClose={()=>setZoom(null)} data-lenis-prevent aria-label={p.name+' screenshots'} onClick={e=>{if(e.target===modal.current) modal.current.close()}}>
        <button onClick={()=>modal.current.close()}>Close ×</button>
        <button onClick={()=>setZoom((zoom+slides.length-1)%slides.length)} aria-label="Previous enlarged screenshot">←</button>
        <span>{zoom+1} / {slides.length}</span>
        <button onClick={()=>setZoom((zoom+1)%slides.length)} aria-label="Next enlarged screenshot">→</button>
        {zoom !== null && <img src={slides[zoom]} alt={p.name+' enlarged screenshot '+(zoom+1)}/>}
      </dialog>
      <button onClick={()=>move(-1)} aria-label="Previous screenshot">←</button>
      <span>{step+1} / {slides.length}</span>
      <button onClick={()=>move(1)} aria-label="Next screenshot">→</button>
    </div>
  }
  if (!video) return p.poster ? <img className="case-image" sizes={sizes} {...image} decoding="async" alt={p.name+' interface'}/> : null
  const stages=['Lock USDC','Verify proof','Release funds']
  return <>
    <button className="project-preview film" onPointerEnter={playPreview} onPointerLeave={()=>teaser.current?.pause()} aria-label={(p.slug==='breakpoint' ? 'Watch the slider demo' : 'Play demo')+' · '+p.name} onClick={()=>{
      teaser.current?.pause()
      modal.current.showModal()
      player.current.play().catch(()=>{})
    }}>
      <img {...image} sizes={sizes} decoding="async" alt=""
        loading={featured ? 'lazy' : 'eager'}
        fetchPriority={featured ? 'low' : 'auto'}/>
      {featured && p.walkthrough && <video ref={teaser} aria-hidden="true" muted playsInline preload="none" src="/breakpoint-hover.mp4" onPlaying={e=>e.target.classList.add('playing')} onPause={e=>e.target.classList.remove('playing')}/>}
      <span>▶ {p.slug==='breakpoint' ? 'Watch the slider demo' : 'Play demo'}</span>
    </button>
    <dialog ref={modal} data-lenis-prevent aria-label={p.name+' demo'} onClose={()=>player.current.pause()} onClick={e=>{if(e.target===modal.current) modal.current.close()}}>
      <button className="pill" onClick={()=>modal.current.close()}>Close ×</button>
      <video controls playsInline ref={player} src={video} preload="none"/>
    </dialog>
    {p.name==='ArcZK' && <button className="proof" onClick={()=>setStep((step+1)%3)} title="Advance escrow simulation">
      <span aria-live="polite">Simulation · {step+1}/3 · {stages[step]} {step===2?'↻':'→'}</span>
      <i style={{width:(step+1)*100/3+'%'}}/>
    </button>}
  </>
}
