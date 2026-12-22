'use client'

import ParticleText from '@/components/ParticleText'
import RotatingText from '@/components/RotatingText'
import { useTheme } from '@/components/ThemeProvider'

const PARTICLE_COLORS = {
  light: { color: '#111111', highlightColor: '#3E7A4F' },
  dark: { color: '#F2F2F0', highlightColor: '#5FCB7C' },
}

export default function Hero() {
  const { theme } = useTheme()
  const particleColors = PARTICLE_COLORS[theme] || PARTICLE_COLORS.light

  return (
    <div className="wrap">
      <div className="intro">
        <div className="meta-row">
          <span>Final-year CSE · Class of 2027</span>
          <span className="sep">·</span>
          <RotatingText
            texts={['Full-stack engineering', 'Applied AI', 'Developer tools', 'Web3']}
            splitBy="words"
            rotationInterval={2400}
            initial={{ y: '100%', opacity: 1 }}
            exit={{ y: '-120%', opacity: 1 }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            mainClassName="meta-rotate"
          />
        </div>
        <div className="statement-row">
          <div>
            <h1 className="statement">I build AI apps and <span className="accent-word">developer tools.</span></h1>
            <p className="subhead">As an AI Engineer Intern at Global Knowledge Technologies, I built APIs that brought language models into internal tools.</p>
          </div>
          <ParticleText
            className="hero-name"
            text="PRADEEP"
            particleSize={2}
            density={5}
            color={particleColors.color}
            highlightColor={particleColors.highlightColor}
            fontSize="clamp(72px, 16vw, 230px)"
            fontWeight={800}
            fontFamily="inherit"
            align="center"
            scatter={82} gatherDuration={520}
            stagger={90}
            idleDrift={0.4}
            style={{ height: 'clamp(84px, 20vw, 300px)' }}
          />
        </div>
        <div className="hero-actions">
          <a href="#work">View projects <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16m-7-7 7 7 7-7"/></svg></a>
          <a href="mailto:chandrapradeepr@gmail.com"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="m3 7 9 6 9-6"/></svg>Email me</a>
          <a href="/Chandrapradeep-R.pdf" download><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>Résumé</a>
        </div>
        <div className="honors">
          <span><strong>Winner</strong> Monad Web3 Hackathon</span>
          <a href="/builds/ghostnet"><strong>2nd place</strong> Nansen AI CLI Challenge ↗</a>
        </div>
      </div>
    </div>
  )
}
