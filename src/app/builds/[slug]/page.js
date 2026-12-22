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
  return {title:p.name+' · Pradeep',description:p.tagline,alternates:{canonical:'/builds/'+p.slug},
    openGraph:{title:p.name,description:p.tagline,url:'/builds/'+p.slug}}
}
export default async function Case({params}) {
  const p=await lookup(params)
  return <main className="wrap study">
    <a className="pill" href="/builds">← All builds</a>
    <h1>{p.name}</h1>
    <p className="lead">{p.tagline}</p>
    <div className="work-tags">{p.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
    <Preview p={p}/>
    <h2>Challenge</h2><p>{p.challenge}</p>
    <h2>Architecture</h2><p>{p.desc}</p>
    <h2>Design decision</h2><p>{p.decision}</p>
    <h2>Implementation</h2><p>{p.highlight}</p>
    <div className="work-links">{p.links.map(link=><a key={link.url} href={link.url}>{link.label} ↗</a>)}</div>
  </main>
}
