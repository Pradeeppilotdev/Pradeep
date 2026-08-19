'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

export default function MediaGallery({ images }) {
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [coarse, setCoarse] = useState(false)
  const dragRef = useRef(null)
  const swipedRef = useRef(false)

  useEffect(() => {
    setCoarse(window.matchMedia?.('(pointer: coarse)').matches ?? false)
  }, [])
  useEffect(() => {
    window.dispatchEvent(new Event('tilt:reset'))
  }, [open])

  useEffect(() => {
    if (open || hovering) return undefined
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduce) return undefined
    const id = window.setInterval(() => setIndex(i => (i + 1) % images.length), 3000)
    return () => window.clearInterval(id)
  }, [open, hovering, images.length])

  useEffect(() => {
    if (!open) return undefined
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = e => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  function openModal() {
    setOpen(true)
  }

  function prev() {
    setIndex(i => (i - 1 + images.length) % images.length)
  }
  function next() {
    setIndex(i => (i + 1) % images.length)
  }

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
      swipedRef.current = true
      if (d.dx < 0) next()
      else prev()
      window.setTimeout(() => {
        swipedRef.current = false
      }, 0)
    }
  }

  function handleFrameClick() {
    if (swipedRef.current) return
    openModal()
  }

  return (
    <>
      <div
        className="carousel"
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
      >
        <div
          className="carousel-frame"
          onClick={handleFrameClick}
          role="button"
          tabIndex={0}
          onKeyDown={e => {
            if (e.key === 'Enter' || e.key === ' ') openModal()
          }}
          onPointerDown={startSwipe}
          onPointerMove={moveSwipe}
          onPointerUp={endSwipe}
          onPointerCancel={endSwipe}
          aria-label="Open screenshots"
        >
          <img key={index} src={images[index]} alt={`Screenshot ${index + 1}`} loading="lazy" />
          <span className="carousel-hint">{coarse ? 'click to enlarge' : 'hover or click to enlarge'}</span>
        </div>
        <div className="carousel-dots">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              className={`carousel-dot${i === index ? ' active' : ''}`}
              onClick={() => setIndex(i)}
              aria-label={`Go to screenshot ${i + 1}`}
            />
          ))}
        </div>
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
              <button className="arc-nav prev" onClick={prev} aria-label="Previous">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
              </button>
              <img className="arc-gallery-img" src={images[index]} alt={`Screenshot ${index + 1}`} />
              <button className="arc-nav next" onClick={next} aria-label="Next">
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