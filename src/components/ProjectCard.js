'use client'
import { lazy, Suspense, useState } from 'react'

import TiltCard from '@/components/TiltCard'
import Preview from './Preview'

const loadSlider = () => import('./PriceSlider')
const PriceSlider = lazy(loadSlider)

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
    return <img loading="lazy" width="28" height="28" className="project-logo" src="/basedeployer.svg" alt="" />
  }
  return null
}

function ProjectLinks({ links }) {
  if (links.length > 0) {
    return (
      <div className="work-links">
        {links.map(link => (
          <a aria-label={link.accessibleName} key={link.label} href={link.url} target={link.url.startsWith("/") ? "_self" : "_blank"} rel="noopener">{link.label}</a>
        ))}
      </div>
    )
  }
  return <div className="work-links work-links-pending">Write-up coming soon</div>
}

export default function ProjectCard({ p }) {
  const [requested, setRequested] = useState(false)
  return (
    <TiltCard className="feat-card">
      <div className="feat-card-top">
        <span className="feat-index">{p.index}</span>
        <span className={`work-context${p.isLive ? ' work-status live' : ''}`}>
          {p.isLive && <span className="dot"></span>}
          {p.context}
        </span>
      </div>
      <Preview p={p} featured />
      <h3 className="feat-name">
        {p.name}
        <ProjectLogo name={p.name} />
      </h3>
      <p className="work-tagline">{p.tagline}</p>
      <p className="work-desc">{p.desc}</p>
      <details onToggle={event => { if (event.currentTarget.open) setRequested(true) }}><summary onFocus={p.slug === 'breakpoint' ? loadSlider : undefined} onPointerEnter={p.slug === 'breakpoint' ? loadSlider : undefined}>{p.slug === 'breakpoint' ? 'Try the slider' : 'Technical details'}</summary>
        {p.slug === 'breakpoint' && requested && <Suspense fallback={<p>Loading slider…</p>}><PriceSlider/></Suspense>}<p className="work-highlight">{p.highlight}</p></details>
      <div className="work-tags">
        {p.tags.map(tag => <span key={tag}>{tag}</span>)}
      </div>
      <ProjectLinks links={[{label:"Case study →",accessibleName:"Case study → "+p.name,url:"/builds/"+p.slug}, ...p.links]} />
    </TiltCard>
  )
}
