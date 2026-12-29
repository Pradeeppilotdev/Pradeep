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
    document.startViewTransition(applyTheme).finished.finally(()=>document.documentElement.style.removeProperty('--origin'))
  }
  return <nav aria-label="Main" onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget)) setOpen(false)}}>
    <div className="wrap inner">
      <a href="/" className="logo">Pradeep</a>
      <div className="nav-right">
        <button ref={menu} className="menu-toggle" aria-expanded={open} aria-controls="navigation" onClick={()=>setOpen(!open)}>{open?'Close':'Menu'}</button>
        <div id="navigation" className="nav-links" data-open={open}>
          {['Work','Builds','Experience','Writing','About','Contact'].map((label,i)=>{
            const id=label.toLowerCase()
            return <a key={id} aria-current={active===id?'location':undefined} href={['builds','writing'].includes(id)?'/'+id:'/#'+id} onClick={()=>setOpen(false)}><span aria-hidden="true" className="menu-number">0{i+1}</span>{label}<span aria-hidden="true" className="menu-arrow">↗</span></a>
          })}
        </div>
        <button className="theme-btn" onClick={switchTheme}>{theme==='dark'?'Light':'Dark'}</button>
      </div>
    </div>
  </nav>
}
