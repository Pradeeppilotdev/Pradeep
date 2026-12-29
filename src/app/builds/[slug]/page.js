import { details } from '@/data/caseDetails'
import { articles } from '@/data/articles'
import renderEngineeringNotes from '@/components/EngineeringNotes'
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
  const next = projects[(projects.indexOf(p)+1)%projects.length]
  const [role,status,date,milestone] = details[p.slug] ?? [null, p.context]
  const reading = articles.filter(a=>a.project===p.slug)
  const sections = ['Challenge','Architecture','Design decision','Implementation']
  const notes = renderEngineeringNotes({slug:p.slug})
  if (notes) sections.push('Engineering notes')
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
    <aside aria-label="On this page" className="study-rail">
      {sections.map((section,i)=><a key={section} href={'#part-'+i}>{section}</a>)}
      <a href="#next">Next project →</a>
    </aside>
    <a className="pill" href="/builds">← All builds</a>
    <h1>{p.name}</h1>
    <p className="lead">{p.tagline}</p>
    <div className="work-tags">{p.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
    <div className="case-info">
      <small>{status} · {p.slug === 'scale-audit' ? '2 min' : '1 min'} read</small>
      {role && <p><strong>My role</strong> · {role}</p>}
      {date && <p><strong>{date}</strong> · {milestone}</p>}
    </div>
    <Preview p={p}/>
    <h2 id="part-0">Challenge</h2><p>{p.challenge}</p>
    <h2 id="part-1">Architecture</h2><p>{p.desc}</p>
    <h2 id="part-2">Design decision</h2><p>{p.decision}</p>
    <h2 id="part-3">Implementation</h2><p>{p.highlight}</p>
    {notes && <section id="part-4">{notes}</section>}
    <div className="work-links">{p.links.map(link=><a key={link.url} href={link.url}>{link.label} ↗</a>)}</div>
    {reading.map(a=><a className="essay-link" key={a.slug} href={'/writing/'+a.slug}>
      <small>Engineering note</small><h2>{a.title} ↗</h2>
    </a>)}
    <a className="essay-link" id="next" href={'/builds/'+next.slug}>
      <small>Next project</small><h2>{next.name} →</h2><p>{next.tagline}</p>
    </a>
  </main>
}
