'use client'

import ShinyText from '@/components/ShinyText'
import ProjectCard from '@/components/ProjectCard'
import BuildList from '@/components/BuildList'
import { projects, featuredProjects, moreProjects } from '@/data/projects'

export default function WorkSection() {


  return (
    <div className="wrap" id="work">
      <div className="section-label"><ShinyText text="Featured projects" speed={2.5} color="var(--muted)" shineColor="var(--ink)" /></div>

      <div className="feat-grid">
        {featuredProjects.map(p => <ProjectCard key={p.index} p={p} />)}
      </div>

      <div className="section-label secondary"><ShinyText text="More builds" speed={2.5} color="var(--muted)" shineColor="var(--ink)" /></div>
      <BuildList items={moreProjects} />
      <a href="/builds" className="pill view-all">View all {projects.length} builds →</a>
    </div>
  )
}