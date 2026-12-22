import Archive from './Archive'
import { projects } from '@/data/projects'
import { JsonLd, metadataFor, origin } from '@/lib/seo'

export const metadata = metadataFor('/builds', 'Software projects & case studies | Chandrapradeep R',
  'Explore AI apps, developer tools, IoT and Web3 projects by Chandrapradeep R. Search by technology and browse demos, source code and engineering decisions.')

export default function BuildsPage() {
  const itemListElement = projects.map((p,i)=>({
    '@type':'ListItem', position:i+1, name:p.name, url:origin+'/builds/'+p.slug
  }))
  return <main>
    <JsonLd nodes={[{'@type':'CollectionPage', name:metadata.title, url:origin+'/builds',
      mainEntity:{'@type':'ItemList', itemListElement}}]}/>
    <Archive/>
  </main>
}
