'use client'

import './Portfolio.css'
import { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext()

export function useTheme() {
  return useContext(ThemeContext)
}

export default function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    function restore() {
      const root = document.documentElement
      try { root.classList.toggle('dark', localStorage.getItem('theme') !== 'light') } catch {}
      setTheme(root.classList.contains('dark') ? 'dark' : 'light')
    }
    function sync(event) {
      if (!event.key || event.key === 'theme') restore()
    }
    restore()
    window.addEventListener('pageshow', restore)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener('pageshow', restore)
      window.removeEventListener('storage', sync)
    }
  }, [])

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.classList.toggle('dark', next === 'dark')
    try { localStorage.setItem('theme', next) } catch {}
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
