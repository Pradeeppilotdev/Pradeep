import { articles, minutes } from '@/data/articles'
import { JsonLd, origin, metadataFor, author } from '@/lib/seo'

export const metadata = metadataFor('/writing', 'Engineering notes on AI and developer tools | Pradeep',
  'Practical notes on static analysis, AI agents, interactive calculations and escrow from projects by Chandrapradeep R.')

export default function Writing() {
  return <main className="wrap study writing">
    <JsonLd nodes={[author,{'@type':'CollectionPage',url:origin+'/writing',name:metadata.title,
      mainEntity:{'@type':'ItemList',itemListElement:articles.map((a,i)=>({
        '@type':'ListItem',position:i+1,name:a.title,url:origin+'/writing/'+a.slug
      }))}}]}/>
    <a className="pill" href="/">← Home</a>
    <h1>Engineering notes</h1>
    {articles.map(a=><a href={'/writing/'+a.slug} className="essay-link" key={a.slug}>
      <small>{a.topic} · {minutes(a)} min read</small>
      <h2>{a.title} ↗</h2><p>{a.summary}</p>
    </a>)}
  </main>
}
