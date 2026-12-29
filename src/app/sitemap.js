import { articles } from '@/data/articles'
import { projects } from '@/data/projects'
import { origin } from '@/lib/seo'

export const dynamic = 'force-static'

export default function sitemap() {
  return ['/', '/builds', '/writing', ...articles.map(a => '/writing/'+a.slug), ...projects.map(p => '/builds/'+p.slug)].map(path=>({url:origin+path}))
}
