export const origin = 'https://pradeeppilot.xyz'
export const author = {
  '@type': 'Person', '@id': origin+'/#pradeep',
  name: 'Chandrapradeep R', alternateName: 'Pradeep', url: origin+'/',
  jobTitle: 'Full-stack engineer',
  sameAs: ['https://www.linkedin.com/in/chandrapradeep-r-017033291/','https://github.com/Pradeeppilotdev','https://x.com/pradeeppilot2k5']
}

export function metadataFor(path, title, description, image = '/opengraph-image') {
  const url = origin + path
  const images = [{url: origin + image, width:1200, height:630, alt:title}]
  return {
    title, description, alternates:{canonical:url},
    openGraph: {title, description, url, siteName:'Chandrapradeep R', type:'website', images},
    twitter: {card:'summary_large_image', creator:'@pradeeppilot2k5', title, description, images}
  }
}

export function JsonLd({nodes}) {
  const data = JSON.stringify({'@context':'https://schema.org','@graph':nodes}).replace(/</g,'\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:data}}/>
}
