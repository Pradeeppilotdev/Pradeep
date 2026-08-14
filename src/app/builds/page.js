'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import BuildList from '@/components/BuildList'
import SpecularButton from '@/components/SpecularButton'
import { useTheme } from '@/components/ThemeProvider'
import { projects } from '@/data/projects'

export default function BuildsPage() {
  const { theme } = useTheme()
  const router = useRouter()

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
        Every project I&apos;ve shipped — {projects.length} builds across ZK settlement, IoT ledgers, fraud scoring, and on-chain tooling.
      </p>

      <div className="builds-label">Every build</div>
      <BuildList items={projects} />
    </div>
  )
}