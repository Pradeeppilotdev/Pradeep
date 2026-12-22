'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import BuildList from '@/components/BuildList'
import SpecularButton from '@/components/SpecularButton'
import { useTheme } from '@/components/ThemeProvider'
import { projects } from '@/data/projects'

export default function BuildsPage() {
  const { theme } = useTheme()
  const router = useRouter()

  const [query, setQuery] = useState('')
  const term = query.trim().toLowerCase()
  const results = projects.filter(p =>
    [p.name, p.context, p.tagline, p.desc, p.highlight, ...p.tags]
      .join(' ').toLowerCase().includes(term)
  )

  useEffect(() => {
    router.prefetch('/')
  }, [router])

  return (
    <div className="wrap builds-content">
      <SpecularButton
        className="builds-back"
        size="sm"
        radius={20}
        tint={theme === 'dark' ? '#ffffff' : '#111111'}
        tintOpacity={theme === 'dark' ? 0.06 : 0.04}
        textColor={theme === 'dark' ? '#f5f5f5' : '#111111'}
        lineColor={theme === 'dark' ? '#ffffff' : '#111111'}
        baseColor={theme === 'dark' ? '#ffffff' : '#111111'}
        intensity={1.1}
        shineSize={12}
        shineFade={55}
        thickness={1}
        proximity={180}
        onClick={() => router.push('/')}
      >
        <span aria-hidden="true">&larr;</span> Back home
      </SpecularButton>

      <h1 className="builds-heading">All builds</h1>
      <p className="builds-sub">
        {projects.length} projects across AI, developer tools, hardware and Web3.
      </p>

      <input type="search" className="build-search" value={query}
        onChange={event => setQuery(event.target.value)}
        aria-label="Search builds" placeholder="Search projects or technologies" />
      <div className="builds-label" role="status">
        {results.length ? `${results.length} of ${projects.length} builds` : 'No matches. Try Rust or Solidity.'}
      </div>
      <BuildList key={term} items={results} />
    </div>
  )
}
