import { JsonLd, origin, author } from '@/lib/seo'
import Hero from '@/components/Hero'
import AboutSection from '@/components/AboutSection'
import CommitSection from '@/components/CommitSection'
import WorkSection from '@/components/WorkSection'
import ContactSection from '@/components/ContactSection'

export default function Home() {
  return (
    <main>
      <JsonLd nodes={[author,
        {'@type':'WebSite','@id':origin+'/#website',url:origin+'/',name:'Chandrapradeep R',author:{'@id':author['@id']}},
        {'@type':'ProfilePage',url:origin+'/',mainEntity:{'@id':author['@id']},isPartOf:{'@id':origin+'/#website'}}
      ]}/>
      <Hero />
      <WorkSection />
      <AboutSection />
      <CommitSection />
      <ContactSection />
    </main>
  )
}