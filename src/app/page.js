import Hero from '@/components/Hero'
import AboutSection from '@/components/AboutSection'
import CommitSection from '@/components/CommitSection'
import WorkSection from '@/components/WorkSection'
import ContactSection from '@/components/ContactSection'

export default function Home() {
  return (
    <>
      <Hero />
      <WorkSection />
      <AboutSection />
      <CommitSection />
      <ContactSection />
    </>
  )
}