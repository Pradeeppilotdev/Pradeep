import ProfileCard from './ProfileCard'
import { useRouter } from 'next/navigation' // adjust import if not using app router

// avatarUrl: point this at a real photo or a simple monogram/icon graphic —
// something square-ish, it gets object-cover'd into the card. No need for
// the orange blast art from the Lanyard attempt.

export default function AboutProfileCard() {
  const router = useRouter()

  return (
    <ProfileCard
      name="Chandrapradeep R"
      title="Full-Stack & Web3 Engineer"
      handle="pradeeppilot"
      status="Open to Web3 / AI-native roles"
      contactText="Hire me"
      avatarUrl="/avatar.jpg"
      showUserInfo={true}
      enableTilt={true}
      enableMobileTilt={false}
      behindGlowEnabled={true}
      onContactClick={() => router.push('/#contact')}
    />
  )
}
