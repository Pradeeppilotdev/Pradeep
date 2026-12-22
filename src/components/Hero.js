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
          <span>CS Grad</span>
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
            <p className="subhead">I work across the stack, from web interfaces and APIs to connected devices and smart contracts.</p>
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
        <div className="intro-links">
          <div className="intro-links-row">
            <a className="primary" href="#work">View my work ↓</a>
            <a className="secondary-action" href="mailto:chandrapradeepr@gmail.com?subject=Hiring%20inquiry">Hire me ↗</a>
            <a href="/Chandrapradeep-R.pdf" download>Résumé ↓</a>
          </div>
        </div>
      </div>
    </div>
  )
}
