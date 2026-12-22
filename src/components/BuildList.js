'use client'

import { useEffect, useRef, useCallback, useState } from 'react'
import { createPortal } from 'react-dom'
import gsap from 'gsap'
import MorphSlider from '@/components/MorphSlider'

function buildImages(p) {
  const sources = p.media?.images?.length ? p.media.images : [p.poster].filter(Boolean)
  return sources.map(src => ({ image: src }))
}

function ProjectLogo({ name }) {
  if (name === 'ArcZK') {
    return (
      <svg className="project-logo" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
        <path d="M3 20C3 9 7 4 12 4S21 9 21 20" />
        <path d="M8 20C8 13 10 9.5 12 9.5S16 13 16 20" />
      </svg>
    )
  }
  if (name === 'Base Deployer') {
    return <img className="project-logo" src="/basedeployer.svg" alt="" />
  }
  return null
}

function ProjectLinks({ links }) {
  if (links.length > 0) {
    return (
      <div className="work-links">
        {links.map(link => (
          <a key={link.label} href={link.url} target={link.url.startsWith("/") ? "_self" : "_blank"} rel="noopener">{link.label}</a>
        ))}
      </div>
    )
  }
  return <div className="work-links work-links-pending">Write-up coming soon</div>
}

function BuildMedia({ images }) {
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const [coarse, setCoarse] = useState(false)
  const dragRef = useRef(null)

  useEffect(() => {
    setCoarse(window.matchMedia?.('(pointer: coarse)').matches ?? false)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = e => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key === 'ArrowRight') setIndex(i => (i + 1) % images.length)
      if (e.key === 'ArrowLeft') setIndex(i => (i - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open, images.length])

  function startSwipe(e) {
    dragRef.current = { x: e.clientX, y: e.clientY, dx: 0, dy: 0 }
  }

  function moveSwipe(e) {
    const d = dragRef.current
    if (!d) return
    d.dx = e.clientX - d.x
    d.dy = e.clientY - d.y
  }

  function endSwipe() {
    const d = dragRef.current
    dragRef.current = null
    if (!d) return
    if (Math.abs(d.dx) > 40 && Math.abs(d.dx) > Math.abs(d.dy)) {
      if (d.dx < 0) setIndex(i => (i + 1) % images.length)
      else setIndex(i => (i - 1 + images.length) % images.length)
    }
  }

  return (
    <>
      <div className="work-ag-morph">
        <MorphSlider
          items={images}
          transition="melt"
          duration={0.9}
          radius={10}
          dprCap={2}
          showCaptions={false}
          showControls={images.length > 1}
          showIndicators={images.length > 1}
          onIndexChange={setIndex}
          onOpen={() => setOpen(true)}
        />
        <span className="carousel-hint">{coarse ? 'click to enlarge' : 'hover or click to enlarge'}</span>
      </div>
      {open &&
        createPortal(
          <div className="arc-modal" onClick={() => setOpen(false)}>
            <div
              className="arc-modal-gallery"
              onClick={e => e.stopPropagation()}
              onPointerDown={startSwipe}
              onPointerMove={moveSwipe}
              onPointerUp={endSwipe}
              onPointerCancel={endSwipe}
            >
              <button className="arc-modal-close" onClick={() => setOpen(false)} aria-label="Close">
                Close &times;
              </button>
              <button className="arc-nav prev" onClick={() => setIndex(i => (i - 1 + images.length) % images.length)} aria-label="Previous">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
              </button>
              <img className="arc-gallery-img" src={images[index].image} alt="" />
              <button className="arc-nav next" onClick={() => setIndex(i => (i + 1) % images.length)} aria-label="Next">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg>
              </button>
              <span className="arc-count">{index + 1} / {images.length}</span>
            </div>
          </div>,
          document.body
        )}
    </>
  )
}

export default function BuildList({ items }) {
  const itemsRef = useRef([])
  const [expandedIndex, setExpandedIndex] = useState(null)

  const toggleAccordion = useCallback(index => {
    setExpandedIndex(prev => (prev === index ? null : index))
  }, [])

  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    itemsRef.current.forEach((otherItem, i) => {
      if (i !== expandedIndex && otherItem?.classList.contains('expanded')) {
        otherItem.classList.remove('expanded')
        otherItem.querySelector('.work-head').setAttribute('aria-expanded', 'false')
        const b = otherItem.querySelector('.work-body')
        gsap.to(b, { height: 0, overwrite: true, duration: reduced ? 0 : 0.24, ease: 'power3.inOut' })
      }
    })

    if (expandedIndex == null) return
    const item = itemsRef.current[expandedIndex]
    if (!item) return
    item.classList.add('expanded')
    item.querySelector('.work-head').setAttribute('aria-expanded', 'true')
    const body = item.querySelector('.work-body')
    const inner = item.querySelector('.work-body-inner')
    gsap.set(body, { height: 'auto' })
    const h = body.offsetHeight
    gsap.fromTo(body, { height: 0 }, { height: h, onComplete: () => gsap.set(body, { height: 'auto' }), overwrite: true, duration: reduced ? 0 : 0.32, ease: 'power3.inOut' })
    if (reduced) return
    gsap.fromTo(
      inner.querySelectorAll('.work-ag-morph, .work-tagline, .work-desc, .work-highlight, .work-tags, .work-links'),
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.35, stagger: 0.06, ease: 'power2.out', delay: 0.05 }
    )
  }, [expandedIndex])

  return (
    <div className="work-list">
      {items.map((p, i) => (
        <div className="work-item" key={p.index} ref={el => itemsRef.current[i] = el}>
          <button
            className="work-head"
            aria-expanded={expandedIndex === i}
            onClick={() => toggleAccordion(i)}
          >
            <span className="work-index">{p.index}</span>
            <span className="work-main">
              <span className="work-name">
                {p.name}
                <ProjectLogo name={p.name} />
              </span>
              <span className={`work-context${p.isLive ? ' work-status live' : ''}`}>
                {p.isLive && <span className="dot"></span>}
                {p.context}
              </span>
            </span>
            <span className="work-arrow">→</span>
          </button>
          <div className="work-body" inert={expandedIndex !== i}>
            <div className="work-body-inner">
              <div className="work-copy">
                <p className="work-tagline">{p.tagline}</p>
                <p className="work-desc">{p.desc}</p>
                {p.highlight && (
                  <div className="work-highlight">{p.highlight}</div>
                )}
                {p.tags.length > 0 && (
                  <div className="work-tags">
                    {p.tags.map(tag => <span key={tag}>{tag}</span>)}
                  </div>
                )}
                <ProjectLinks links={[{label:"Case study →",url:"/builds/"+p.slug}, ...p.links]} />
              </div>
              {expandedIndex === i && buildImages(p).length > 0 && (
                <BuildMedia images={buildImages(p)} />
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}