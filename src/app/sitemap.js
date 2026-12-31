import { articles } from '@/data/articles'
import { projects } from '@/data/projects'
import { origin } from '@/lib/seo'

export const dynamic = 'force-static'

// Dates of significant content changes. New entries can set updated or published.
// Leave unknown dates out instead of reporting every build as a content change.
const editions = {
  '2026-12-29': ['shipping-a-cli','what-an-escrow-proof-proves'],
  '2026-12-31': ['finding-n-plus-one','interactive-ai-calculations','retrying-agent-payments',
    'breakpoint','base-deployer','ghostnet','groundtruth','countersign','arczk',
    'onchain-roamers','chainguard','monadxp','johnwrizzkid','scale-audit']
}

function entry(prefix, item) {
  const date = item.updated || item.published ||
    Object.keys(editions).find(day => editions[day].includes(item.slug))
  return { url: origin + prefix + item.slug, lastModified: date }
}

export default function sitemap() {
  const builds = projects.map(p => entry('/builds/', p))
  const writing = articles.map(a => entry('/writing/', a))
  const index = (path, pages) => ({
    url: origin + path,
    lastModified: pages.map(page => page.lastModified).filter(Boolean).sort().at(-1)
  })
  return [index('/', [...builds, ...writing]), index('/builds', builds),
    index('/writing', writing), ...writing, ...builds]
}
