'use client'

import { useEffect, useRef, useState } from 'react'
import { useTheme } from './ThemeProvider'

const USER = 'Pradeeppilotdev'
const API = `https://github-contributions-api.jogruber.de/v4/${USER}`
const ACCENT = { light: '#3E7A4F', dark: '#5FCB7C' }
const LEVELS = [0.18, 0.4, 0.62, 0.8, 0.96]
const WEEKS = 53
const DAYS = 7

function hexToRgb(hex) {
  const h = hex.replace('#', '')
  const v = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16)
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255]
}

let activity
function loadActivity() {
  if (!activity) activity = fetch(API).then(response => {
    if (!response.ok) throw new Error('GitHub activity unavailable')
    return response.json()
  }).catch(error => { activity = null; throw error })
  return activity
}

export default function ContributionGraph() {
  const { theme } = useTheme()
  const ref = useRef(null)
  const [weeks, setWeeks] = useState(null)
  const [stats, setStats] = useState(null)
  const [tip, setTip] = useState(null)
  const accent = ACCENT[theme] || ACCENT.dark
  const [r, g, b] = hexToRgb(accent)

  useEffect(() => {
    const el = ref.current

    const render = countMap => {
      const cells = []
      const today = new Date()
      const start = new Date(today)
      start.setDate(start.getDate() - (WEEKS - 1) * DAYS)
      start.setDate(start.getDate() - start.getDay())

      let sum = 0, recent = 0, streak = 0
      const cutoff = new Date(today)
      cutoff.setDate(today.getDate() - 29)
      const months = new Map()
      for (let w = 0; w < WEEKS; w++) {
        const col = []
        for (let d = 0; d < DAYS; d++) {
          const date = new Date(start)
          date.setDate(start.getDate() + w * DAYS + d)
          const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
            date.getDate()
          ).padStart(2, '0')}`
          const val = date <= today ? countMap.get(key) || 0 : 0
          if (date <= today) {
            sum += val
            if (date >= cutoff) recent += val
            if (val) streak++
            else if (date.toDateString() !== today.toDateString()) streak = 0
            const month = key.slice(0, 7)
            months.set(month, (months.get(month) || 0) + val)
          }
          const alpha = val === 0 ? 0 : LEVELS[Math.min(val, 4) - 1]
          col.push({
            bg: val === 0 ? 'var(--line)' : `rgba(${r},${g},${b},${alpha})`,
            date: date.toDateString(),
            count: val,
          })
        }
        cells.push(col)
      }
      const [month, peak] = [...months].sort((a,b) => b[1] - a[1])[0]
      const monthLabel = new Date(month + '-01T12:00:00').toLocaleString('en-US', {month:'short',year:'numeric'})
      setStats({sum, recent, streak, peak, monthLabel})
      setWeeks(cells)
    }

    let cancelled = false
    ;(async () => {
      const countMap = new Map()
      try {
        const data = await loadActivity()
        if (Array.isArray(data.contributions)) {
          data.contributions.forEach(c => {
            countMap.set(c.date, typeof c.count === 'number' ? c.count : 0)
          })
        }
      } catch {
        // Keep the profile link available offline.
      }
      if (cancelled) return
      if (countMap.size) render(countMap)
    })()

    let io
    if (el) {
      const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      if (reduceMotion) {
        el.classList.add('is-in')
      } else {
        io = new IntersectionObserver(
          entries => {
            entries.forEach(en => {
              if (en.isIntersecting) {
                el.classList.add('is-in')
                io.disconnect()
              }
            })
          },
          { threshold: 0.2 }
        )
        io.observe(el)
      }
    }

    return () => {
      io?.disconnect()
      cancelled = true
    }
  }, [r, g, b])

  useEffect(() => {
    const dismiss = () => setTip(null)
    // Capture scroll events from the horizontal grid as well as the page.
    // A wheel gesture may be consumed or delayed by smooth scrolling.
    window.addEventListener('wheel', dismiss, { capture: true, passive: true })
    window.addEventListener('scroll', dismiss, true)
    window.addEventListener('blur', dismiss)
    window.addEventListener('resize', dismiss)
    return () => {
      window.removeEventListener('wheel', dismiss, true)
      window.removeEventListener('scroll', dismiss, true)
      window.removeEventListener('blur', dismiss)
      window.removeEventListener('resize', dismiss)
    }
  }, [])

  if (!weeks || !stats) return <div className="cg" ref={ref} ><a href="https://github.com/Pradeeppilotdev">View activity on GitHub ↗</a></div>

  function showTip(cell, e) {
    setTip({ x: e.clientX, y: e.clientY, date: cell.date, count: cell.count })
  }
  function hideTip() {
    setTip(null)
  }

  return (
    <div className="cg" ref={ref}>
      <div className="activity-main">
      <div className="cg-head">
        <span className="cg-total">{stats.sum.toLocaleString('en-US')} contributions<span className="cg-src">over 53 weeks</span></span>
      </div>
      <a href="https://github.com/Pradeeppilotdev">GitHub ↗</a>
      <div className="cg-grid" ref={node=>{if(node && !node.dataset.ready){node.scrollLeft=node.scrollWidth;node.dataset.ready='1'}}}>
        {weeks.map((col, wi) => (
          <div className="cg-col" key={wi} style={{ transitionDelay: `${Math.min(wi * 0.018, 0.9)}s` }}>
            {col.map((cell, di) => (
              <div
                className="cg-cell"
                key={di}
                style={{ background: cell.bg, '--delay': (wi*8+di*24)+'ms' }}
                onPointerDown={e => showTip(cell, e)}
                onPointerMove={e => {
                  if (e.pointerType === 'mouse' && !e.buttons) showTip(cell, e)
                }}
                onPointerUp={hideTip}
                onPointerCancel={hideTip}
                onPointerLeave={hideTip}
                onLostPointerCapture={hideTip}
              />
            ))}
          </div>
        ))}
      </div>

      <div className="intensity">Less
        <i style={{background:'var(--line)'}}/>
        {LEVELS.map(alpha => <i key={alpha} style={{background:`rgba(${r},${g},${b},${alpha})`}}/>)}
        More
      </div>
      </div>
      <dl className="activity-stats">
        <div><dt>Last 30 days</dt><dd>{stats.recent} contributions</dd></div>
        <div><dt>Current streak</dt><dd>{stats.streak} {stats.streak === 1 ? 'day' : 'days'}</dd></div>
        {stats.peak > 0 && <div><dt>Most active month</dt><dd>{stats.monthLabel} · {stats.peak}</dd></div>}
      </dl>
      {tip &&
        (() => {
          const label = tip.count === 0 ? 'No contributions' : `${tip.count} contribution${tip.count === 1 ? '' : 's'}`
          return (
            <div
              className="cg-tip"
              style={{
                left: `${Math.max(8, Math.min(tip.x + 14, window.innerWidth - 170))}px`,
                top: `${tip.y < 120 ? tip.y + 78 : tip.y - 16}px`,
              }}
            >
              <span className="cg-tip-date">{tip.date}</span>
              <span className="cg-tip-count">{label}</span>
            </div>
          )
        })()}
    </div>
  )
}