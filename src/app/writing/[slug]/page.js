import CopyButton from '@/components/CopyButton'
import PriceSlider from '@/components/PriceSlider'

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

// Publication dates only for the original collection. Later notes supply their own.
const firstEdition = new Set(['finding-n-plus-one','shipping-a-cli','interactive-ai-calculations','retrying-agent-payments','what-an-escrow-proof-proves'])
const flows = {
  'finding-n-plus-one': ['100 customers','1 grouped lookup','2 queries total'],
  'retrying-agent-payments': ['Retry invoice','Check receipt','Reuse result or submit'],
  'interactive-ai-calculations': ['Evidence','Adjust weights','Local ranking']
}
function formatDate(date) {
  return new Date(date+'T12:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'})
}
const batch = `const latest = await db.order.groupBy({
  by: ['customerId'],
  where: {
    customerId: { in: customers.map(c => c.id) }
  },
  _max: { createdAt: true }
})
const dates = new Map(latest.map(row =>
  [row.customerId, row._max.createdAt]
))
const lastOrders = customers.map(c =>
  dates.get(c.id) ?? null
)`
function Snippet({text}) {
  return <div className="snippet"><CopyButton text={text}/><pre><code>{text}</code></pre></div>
}

export default async function Article({params}) {
  const a = await lookup(params)
  const published = a.published || (firstEdition.has(a.slug) ? '2026-12-29' : undefined)
  const updated = a.updated || (flows[a.slug] ? '2026-12-31' : undefined)
  const index = articles.indexOf(a)
  const project = projects.find(p=>p.slug===a.project)
  const url = origin+'/writing/'+a.slug
  return <main className="wrap study writing">
    <JsonLd nodes={[author,{'@type':'TechArticle',headline:a.title,datePublished:published,dateModified:updated || published,description:a.summary,
      mainEntityOfPage:url,url,author:{'@id':author['@id']},image:origin+(project ? '/social/'+project.slug : '/opengraph-image'),
      about:project && {'@type':'SoftwareSourceCode',name:project.name,url:origin+'/builds/'+a.project}}]}/>
    <a className="pill" href="/writing">← All notes</a>
    <article>
      <h1>{a.title}</h1>
      <small>{a.topic} · {minutes(a)} min read · Chandrapradeep R</small>
      {published && <small className="byline">Published <time dateTime={published}>{formatDate(published)}</time>
        {updated && <> · Updated <time dateTime={updated}>{formatDate(updated)}</time></>}</small>}
      <p className="lead">{a.summary}</p>
       {flows[a.slug] && <ol className="pipeline" aria-label="How it works">{flows[a.slug].map(step=><li key={step}>{step}</li>)}</ol>}
      {a.sections.map(([heading,...blocks],section)=><section key={heading}>
        <h2>{heading}</h2>
        {blocks.map((block,i)=>block.code?<Snippet key={i} text={block.code}/>:<p key={i}>{block}</p>)}
        {a.slug==='finding-n-plus-one' && section===2 && <Snippet text={batch}/>}
        {a.slug==='interactive-ai-calculations' && section===1 && <PriceSlider/>}
      </section>)}
    </article>
    {project && <a className="essay-link" href={'/builds/'+a.project}>
      <small>Related case study</small><h2>{project.name} →</h2><p>{project.tagline}</p>
    </a>}
    <div className="note-links" role="navigation" aria-label="More engineering notes">
      {[articles[index-1],articles[index+1]].map((note,i)=>note && <a key={note.slug} href={'/writing/'+note.slug} rel={i?'next':'prev'}>
        <small>{i?'Next →':'← Previous'}</small>{note.title}
      </a>)}
    </div>
  </main>
}
