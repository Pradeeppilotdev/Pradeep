'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { flushSync } from 'react-dom'
import { useTheme } from './ThemeProvider'

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const path = usePathname()
  const [open,setOpen] = useState(false)
  const [active,setActive] = useState('')
  const menu = useRef(null)
  const touch = useRef(null)
  useEffect(() => {
    if (!open) return
    const desktop = matchMedia('(min-width:901px)')
    const close = () => setOpen(false)
    desktop.addEventListener('change', close)
    window.addEventListener('pagehide', close)
    document.documentElement.classList.add('menu-open')
    return () => {
      desktop.removeEventListener('change', close)
      window.removeEventListener('pagehide', close)
      document.documentElement.classList.remove('menu-open')
    }
  },[open])
  function swipe(e) {
    if (!touch.current) return
    const end = e.changedTouches[0]
    const dy = touch.current.clientY - end.clientY
    if (dy > 55 && dy > Math.abs(touch.current.clientX-end.clientX)*1.5 && e.currentTarget.scrollHeight<=e.currentTarget.clientHeight+1) {
      setOpen(false)
      menu.current.focus()
    }
    touch.current=null
  }
  useEffect(() => {
    function track() {
      const sections = ['work','experience','about','contact'].filter(id =>
        document.getElementById(id)?.getBoundingClientRect().top <= innerHeight * .4)
      const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 4
      setActive(path.startsWith('/writing') ? 'writing' : path !== '/' ? 'builds' : bottom ? 'contact' : sections.at(-1))
    }
    function dismiss(e) {
      if (e.key === 'Escape' && menu.current?.getAttribute('aria-expanded') === 'true') { setOpen(false); menu.current?.focus() }
      if (e.type === 'pointerdown' && !e.target.closest('nav')) setOpen(false)
    }
    track()
    window.addEventListener('scroll',track)
    document.addEventListener('pointerdown',dismiss)
    document.addEventListener('keydown',dismiss)
    return () => {
      window.removeEventListener('scroll',track)
      document.removeEventListener('pointerdown',dismiss)
      document.removeEventListener('keydown',dismiss)
    }
  },[path])
  function switchTheme(e) {
    function applyTheme() {
      const y = window.scrollY
      flushSync(toggleTheme)
      if (window.scrollY !== y) window.scrollTo({ top:y, behavior:'instant' })
    }
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return applyTheme()
    const rect = e.currentTarget.getBoundingClientRect()
    document.documentElement.style.setProperty('--origin', (rect.x+rect.width/2)+'px '+(rect.y+rect.height/2)+'px')
    const transition = document.startViewTransition(applyTheme)
    transition.ready.catch(()=>{})
    transition.finished.finally(()=>document.documentElement.style.removeProperty('--origin'))
  }
  return <nav aria-label="Main" onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget)) setOpen(false)}}>
    <div className="wrap inner">
      <a href="/" className="logo">Pradeep</a>
      <div className="nav-right">
        <button ref={menu} className="menu-toggle" aria-expanded={open} aria-controls="navigation" onClick={()=>setOpen(!open)}>{open?'Close':'Menu'}<i aria-hidden="true"/></button>
        <div id="navigation" className="nav-links" data-open={open} data-lenis-prevent onTouchStart={e=>{touch.current=e.touches[0]}} onTouchEnd={swipe} onTouchCancel={()=>{touch.current=null}}>
          {['Work','Builds','Experience','Writing','About','Contact'].map((label,i)=>{
            const id=label.toLowerCase()
            return <a key={id} aria-current={active===id?'location':undefined} href={['builds','writing'].includes(id)?'/'+id:'/#'+id} onClick={()=>flushSync(()=>setOpen(false))}><span aria-hidden="true" className="menu-number">0{i+1}</span>{label}<span aria-hidden="true" className="menu-arrow">↗</span></a>
          })}
          <div className="menu-socials">
            <a href="https://github.com/Pradeeppilotdev">GitHub</a>
            <a href="https://www.linkedin.com/in/chandrapradeep-r-017033291/">LinkedIn</a>
            <a href="https://x.com/pradeeppilot2k5">X</a>
          </div>
        </div>
        <button className="theme-btn" onClick={switchTheme}><span>{theme==='dark'?'Light':'Dark'}</span><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">{theme==='dark'?<><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></>:<path d="M21 13A9 9 0 1 1 11 3a8 8 0 0 0 10 10Z"/>}</svg></button>
      </div>
    </div>
  </nav>
}
