import { ImageResponse } from 'next/og'
import { projects } from '@/data/projects'

export const dynamic = 'force-static'
export const generateStaticParams = () => projects.map(({slug})=>({slug}))

export async function GET(request, {params}) {
  const {slug} = await params
  const p = projects.find(item => item.slug === slug)
  if (!p) return new Response(null,{status:404})
  return new ImageResponse(
    <div style={{display:'flex', flexDirection:'column', width:'100%', height:'100%',
      justifyContent:'space-between', background:'#101010', color:'#f2f2f0', padding:76}}>
      <div style={{display:'flex',fontSize:28,color:'#78d394'}}>PRADEEP   /   {p.categories.join(' + ')}</div>
      <div style={{display:'flex',flexDirection:'column'}}>
        <div style={{fontSize:94,letterSpacing:-4}}>{p.name}</div>
        <div style={{fontSize:45,color:'#78d394'}}>{p.subject}</div>
      </div>
      <div style={{display:'flex',fontSize:26,color:'#bdc5be'}}>pradeeppilot.xyz/builds/{slug}</div>
    </div>, {width:1200,height:630})
}
