'use client'

import ShinyText from '@/components/ShinyText'
import Nearby from './Nearby'
import images from '@/data/images.json'
import { useRouter } from 'next/navigation'

export default function AboutSection() {
  const router = useRouter()

  return (
    <div className="wrap" id="about">
      <h2 className="section-label"><ShinyText text="About" speed={2.5} color="var(--muted)" shineColor="var(--ink)" /></h2>
      <div className="about about-with-card">
        <div className="about-copy">
          <p>I’m Pradeep, a software engineer based in India. Most days I’m working on AI apps or developer tools. Some days I’m wiring an ESP32 to a ledger to see if a physical checkpoint can trigger a payment.</p>
          <p>I like hackathons because I get to try unfamiliar tools with people I’ve just met. Lately I’ve been thinking about AI agents, the infrastructure behind them and what breaks when more people start using a system.</p>
        </div>
        <div className="about-card">
          <Nearby profile
            name="Pradeeppilot"
            title="Full-Stack Engineer"
            handle="pradeeppilot"
            status="Open to engineering roles"
            contactText="Hire me"
            avatarUrl={images['/rope-logo-round.png'].src}
            showUserInfo={false}
            enableTilt={true}
            enableMobileTilt={false}
            behindGlowEnabled={true}
            onContactClick={() => router.push('/#contact')}
          />
        </div>
      </div>
    </div>
  )
}