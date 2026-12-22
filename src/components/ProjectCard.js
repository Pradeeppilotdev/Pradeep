'use client'

import TiltCard from '@/components/TiltCard'
import ArcZKDemo from '@/components/ArcZKDemo'
import MediaGallery from '@/components/MediaGallery'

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
          <a key={link.label} href={link.url} target="_blank" rel="noopener">{link.label}</a>
        ))}
      </div>
    )
  }
  return <div className="work-links work-links-pending">Write-up coming soon</div>
}

export default function ProjectCard({ p }) {
  return (
    <TiltCard className="feat-card">
      <div className="feat-card-top">
        <span className="feat-index">{p.index}</span>
        <span className={`work-context${p.isLive ? ' work-status live' : ''}`}>
          {p.isLive && <span className="dot"></span>}
          {p.context}
        </span>
      </div>
      {p.walkthrough && <video className="project-preview" src={p.walkthrough} controls playsInline preload="metadata" aria-label="Breakpoint walkthrough" />}
      {p.command && <div className="project-preview command-preview">
        <span>TERMINAL</span>
        <code>$ {p.command}</code>
      </div>}
      {p.media?.video && <ArcZKDemo />}
      {p.media?.images && <MediaGallery images={p.media.images} />}
      <h3 className="feat-name">
        {p.name}
        <ProjectLogo name={p.name} />
      </h3>
      <p className="work-tagline">{p.tagline}</p>
      <p className="work-desc">{p.desc}</p>
      {p.highlight && <div className="work-highlight">{p.highlight}</div>}
      <div className="work-tags">
        {p.tags.map(tag => <span key={tag}>{tag}</span>)}
      </div>
      <ProjectLinks links={p.links} />
    </TiltCard>
  )
}
