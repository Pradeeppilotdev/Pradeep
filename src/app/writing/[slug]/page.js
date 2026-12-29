import { articles, minutes } from '@/data/articles'
import { projects } from '@/data/projects'
import { JsonLd, origin, metadataFor, author } from '@/lib/seo'
import { notFound } from 'next/navigation'

export const generateStaticParams = () => articles.map(({slug})=>({slug}))
async function lookup(params) {
  const {slug} = await params
  return articles.find(a=>a.slug===slug) || notFound()
}

export async function generateMetadata({params}) {
  const a = await lookup(params)
  return metadataFor('/writing/'+a.slug,a.title+' | Pradeep',a.summary,a.project ? '/social/'+a.project : undefined)
}

export default async function Article({params}) {
  const a = await lookup(params)
  const project = projects.find(p=>p.slug===a.project)
  const url = origin+'/writing/'+a.slug
  return <main className="wrap study writing">
    <JsonLd nodes={[author,{'@type':'TechArticle',headline:a.title,description:a.summary,
      mainEntityOfPage:url,url,author:{'@id':author['@id']},image:origin+(project ? '/social/'+project.slug : '/opengraph-image'),
      about:project && {'@type':'SoftwareSourceCode',name:project.name,url:origin+'/builds/'+a.project}}]}/>
    <a className="pill" href="/writing">← All notes</a>
    <article>
      <h1>{a.title}</h1>
      <small>{a.topic} · {minutes(a)} min read · Chandrapradeep R</small>
      <p className="lead">{a.summary}</p>
      {a.sections.map(([heading,...blocks])=><section key={heading}>
        <h2>{heading}</h2>
        {blocks.map((block,i)=>block.code?<pre key={i}><code>{block.code}</code></pre>:<p key={i}>{block}</p>)}
      </section>)}
    </article>
    {project && <a className="essay-link" href={'/builds/'+a.project}>
      <small>Related case study</small><h2>{project.name} →</h2><p>{project.tagline}</p>
    </a>}
  </main>
}
