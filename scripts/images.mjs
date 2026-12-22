// Run with node scripts/images.mjs after replacing portfolio images.
import sharp from 'sharp'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'

const data = await readFile('src/data/projects.js','utf8')
const paths = new Set([...data.matchAll(/'(\/[^']+\.(?:png|jpe?g))'/gi)].map(m=>m[1]))
paths.add('/breakpoint.jpg')
paths.add('/rope-logo-round.png')
await mkdir('public/media',{recursive:true})
const images = {}
for (const path of paths) {
  const original = await readFile('public'+path)
  const {width,height} = await sharp(original).metadata()
  const variants = []
  const sizes = path === '/breakpoint.jpg' ? [480,720,800,width] : [480,800,1200,width]
  for (const w of [...new Set(sizes.filter(w=>w<=width))].sort((a,b)=>a-b)) {
    const out = await sharp(original).resize(w).webp({quality:w===720 ? 85 : 91,smartSubsample:true}).toBuffer()
    if (out.length>=original.length) continue
    const hash = createHash('sha256').update(out).digest('hex').slice(0,12)
    const url = '/media/'+hash+'.webp'
    await writeFile('public'+url,out)
    variants.push([url,w])
  }
  if (!variants.some(([,w])=>w===width)) variants.push([path,width])
  images[path]={width,height,src:variants.at(-1)[0],srcSet:variants.map(([file,w])=>file+' '+w+'w').join(', ')}
}
await writeFile('src/data/images.json',JSON.stringify(images,null,2)+'\n')
