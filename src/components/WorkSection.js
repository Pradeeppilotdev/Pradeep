'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import ShinyText from '@/components/ShinyText'
import ProjectCard from '@/components/ProjectCard'
import BuildList from '@/components/BuildList'
import SpecularButton from '@/components/SpecularButton'
import { useTheme } from '@/components/ThemeProvider'
import { projects, featuredProjects, moreProjects } from '@/data/projects'

export default function WorkSection() {
  const { theme } = useTheme()
  const router = useRouter()

  useEffect(() => {
    router.prefetch('/builds')
  }, [router])

  return (
    <div className="wrap" id="work">
      <div className="section-label"><ShinyText text="Work" speed={2.5} color="var(--muted)" shineColor="var(--ink)" /></div>

      <div className="feat-grid">
        {featuredProjects.map(p => <ProjectCard key={p.index} p={p} />)}
      </div>

      <div className="section-label secondary"><ShinyText text="Recent builds" speed={2.5} color="var(--muted)" shineColor="var(--ink)" /></div>
      <BuildList items={moreProjects} />
      <SpecularButton
        className="view-all"
        size="md"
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
        onClick={() => router.push('/builds')}
      >
        View all {projects.length} builds
      </SpecularButton>
    </div>
  )
}