'use client'

import ShinyText from '@/components/ShinyText'
import ProfileCard from '@/components/ProfileCard'
import { useRouter } from 'next/navigation'

export default function AboutSection() {
  const router = useRouter()

  return (
    <div className="wrap" id="about">
      <div className="section-label"><ShinyText text="About" speed={2.5} color="var(--muted)" shineColor="var(--ink)" /></div>
      <div className="about about-with-card">
        <div className="about-copy">
          <p>
            I&apos;m Chandrapradeep, a dev who loves to know how things work and explore them in detail. I literally learned everything only from exploring out of my curiosity... from knowing what web3 is and dwelling deeper, learning how things work on-chain. That was just an example, but I learn things pretty much faster and that needs to be adapted to what I build, because only then I&apos;ll know everything about it.
          </p>
          <p>
            I love connecting with other devs... I participate in many hackathons just to connect with others, know what they build and how they learn stuff. And yeah, I&apos;m a good guy :) hehe
          </p>
        </div>
        <div className="about-card">
          <ProfileCard
            name="Pradeeppilot"
            title="Full-Stack & Web3 Engineer"
            handle="pradeeppilot"
            status="Open to Web3 / AI-native roles"
            contactText="Hire me"
            avatarUrl="/rope-logo-round.png"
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