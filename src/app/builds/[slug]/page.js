import EngineeringNotes from '@/components/EngineeringNotes'
import { JsonLd, origin, metadataFor, author } from '@/lib/seo'
import { projects } from '@/data/projects'
import Preview from '@/components/Preview'
import { notFound } from 'next/navigation'

export const generateStaticParams = () => projects.map(({slug})=>({slug}))
async function lookup(params) {
  const {slug}=await params
  return projects.find(p=>p.slug===slug) || notFound()
}
export async function generateMetadata({params}) {
  const p=await lookup(params)
  return metadataFor('/builds/'+p.slug, p.name+' — '+p.subject+' | Pradeep',
    p.tagline, '/social/'+p.slug)
}
export default async function Case({params}) {
  const p=await lookup(params)
  const url = origin+'/builds/'+p.slug
  const source = p.links.find(link=>link.label.startsWith('Source'))?.url
  const crumbs = [['Home',origin+'/'],['Builds',origin+'/builds'],[p.name,url]]
  return <main className="wrap study">
    <JsonLd nodes={[author,
      {'@type':source?'SoftwareSourceCode':'CreativeWork', name:p.name, url,
       description:p.desc, author:{'@id':author['@id']}, codeRepository:source,
       image:origin+'/social/'+p.slug, keywords:p.tags.join(', ')},
      {'@type':'BreadcrumbList', itemListElement:crumbs.map(([name,item],i)=>({
        '@type':'ListItem', position:i+1, name, item
      }))}
    ]}/>
    <a className="pill" href="/builds">← All builds</a>
    <h1>{p.name}</h1>
    <p className="lead">{p.tagline}</p>
    <div className="work-tags">{p.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
    <Preview p={p}/>
    <h2>Challenge</h2><p>{p.challenge}</p>
    <h2>Architecture</h2><p>{p.desc}</p>
    <h2>Design decision</h2><p>{p.decision}</p>
    <h2>Implementation</h2><p>{p.highlight}</p>
    <EngineeringNotes slug={p.slug}/>
    <div className="work-links">{p.links.map(link=><a key={link.url} href={link.url}>{link.label} ↗</a>)}</div>
  </main>
}
