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
          <p>
            I&apos;m Chandrapradeep. I learn by building things that answer questions I&apos;m curious about. How much would you have to change an assumption before a conclusion flips? That question became Breakpoint, an AI app that lets you change the assumptions and watch the numbers update.
          </p>
          <p>
            I also build tools for developers, experiment with connected hardware and write smart contracts. I keep going to hackathons because I love meeting other developers and seeing how they approach the same problem.
          </p>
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