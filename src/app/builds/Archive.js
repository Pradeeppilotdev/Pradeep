'use client'

import { useState } from 'react'
import BuildList from '@/components/BuildList'
import { projects } from '@/data/projects'

export default function BuildsPage() {

  const [query, setQuery] = useState('')
  const term = query.trim().toLowerCase()
  const [category, setCategory] = useState('All')
  const results = projects.filter(p => {
    if (category !== 'All' && !p.categories.includes(category)) return false
    if (!term) return true
    const tech = [...p.tags, ...p.categories].flatMap(tag =>
      [tag.toLowerCase(), ...tag.toLowerCase().split(/[^a-z0-9.]+/)])
    if (['rust','solidity','typescript','python','react','node.js','ai','iot','web3'].includes(term)) {
      return tech.includes(term)
    }
    const fields = [p.name, ...p.tags, ...p.categories, p.context, p.tagline, p.desc, p.highlight]
    return fields.some(field => field?.toLowerCase().split(/[^a-z0-9.+#-]+/).includes(term)) ||
      [p.name,...p.tags,...p.categories].some(label=>label.toLowerCase().includes(term)) ||
      (term.includes(' ') && fields.some(field=>field?.toLowerCase().includes(term)))
  })


  return (
    <div className="wrap builds-content">
      <a href="/" className="pill builds-back">← Back home</a>

      <h1 className="builds-heading">All builds</h1>
      <p className="builds-sub">
        {projects.length} projects across AI, developer tools, hardware and Web3.
      </p>

      <input type="search" className="build-search" value={query}
        onChange={event => setQuery(event.target.value)}
        aria-label="Search builds" placeholder="Search builds or tools" />
      <div className="filters" role="group" aria-label="Project category">
        {['All','AI','DevTools','Web3','IoT','Games'].map(label=>
          <button key={label} className="pill" aria-pressed={category===label} onClick={()=>setCategory(label)}>{label}</button>)}
      </div>
      <div className="builds-label" role="status">
        {results.length ? `${results.length} of ${projects.length} builds` : 'No matches. Try Rust or Solidity.'}
      </div>
      <BuildList key={category+":"+term} items={results} />
    </div>
  )
}
