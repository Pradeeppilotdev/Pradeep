const {chromium}=require('playwright-core')
async function checkInteractions(){
 const b=await chromium.launch({channel:'chrome'})
 try{
 const mobile=process.argv[2]==='mobile'
 const p=await b.newPage({isMobile:mobile,hasTouch:mobile,viewport:{width:mobile?390:1440,height:mobile?844:900}})
 p.setDefaultTimeout(12000)
 await p.goto(process.env.TARGET+'/#about',{waitUntil:'domcontentloaded'})
 const card=p.locator('.portrait'),tip=p.locator('.cg-tip')
 await card.waitFor()
 await p.waitForTimeout(1500)
 const assert=require('node:assert/strict')
 if(mobile){
  await card.tap()
  assert.equal(await card.getAttribute('data-tracking'),null)
 }else{
  await card.hover({position:{x:210,y:90}})
  await p.waitForTimeout(850)
  assert.equal(await card.locator('img').evaluate(e=>getComputedStyle(e).filter),'grayscale(0)')
  await p.mouse.move(5,5)
  await p.waitForTimeout(650)
  assert.equal(await card.locator('figure').evaluate(e=>getComputedStyle(e).transform),'none')
 }
 console.log('PASS portrait',mobile?'touch':'mouse')
 const cell=p.locator('.cg-cell').nth(310)
 await cell.scrollIntoViewIfNeeded()
 await p.waitForTimeout(1600)
 const hidden=async()=>{await p.waitForTimeout(350);assert.equal(await tip.count(),0)}
 if(mobile){
  const c=await p.context().newCDPSession(p)
  const pos=await cell.boundingBox()
  const touch=(type,dx=0,dy=0)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x:pos.x+3+dx,y:pos.y+3+dy}]})
  for(const [x,y] of [[0,0],[80,0],[0,-90]]){
   const before=await p.evaluate(()=>[scrollY,document.querySelector('.cg-grid').scrollLeft])
   await touch('touchStart')
   await tip.waitFor()
   if(x||y)for(let i=1;i<=5;i++)await touch('touchMove',x*i/5,y*i/5)
   await touch('touchEnd')
   await hidden()
   const after=await p.evaluate(()=>[scrollY,document.querySelector('.cg-grid').scrollLeft])
   if(x)assert.notEqual(before[1],after[1])
   if(y)assert.notEqual(before[0],after[0])
   console.log('PASS touch release',x,y,before,after)
  }
 }else{
  await cell.hover();await tip.waitFor();await cell.click();await hidden()
  await p.mouse.move(1,1);await cell.hover();await tip.waitFor()
  await p.mouse.wheel(0,300);await hidden()
  console.log('PASS desktop release and scroll')
 }
 }finally{await b.close()}
}
checkInteractions().catch(e=>{console.error(e);process.exitCode=1}).then(async()=>{
await (async()=>{
 const b=await chromium.launch({channel:'chrome'})
 const mobile=process.argv[2]=='mobile'
 const t=await b.newPage({isMobile:mobile,hasTouch:mobile,viewport:{width:mobile?390:1440,height:mobile?844:900}})
 t.setDefaultTimeout(11000)
 const logs=[]
 t.on('pageerror',e=>logs.push(e.message.slice(0,150)))
 t.on('response',r=>{if(r.status()>=400) logs.push([r.status(),r.url().split('?')[0]])})
 async function snap(id){
  await t.waitForTimeout(1200)
  await t.screenshot({path:'results/'+id+'.jpg',quality:84})
  logs.push([id,await t.evaluate(()=>[scrollY,document.documentElement.scrollWidth,innerWidth,document.body.scrollHeight,Array.from(document.images).filter(i=>i.complete&&!i.naturalWidth).map(i=>i.src)])])
 }
 for(const path of ['/','/builds','/builds/scale-audit','/builds/base-deployer','/builds/breakpoint','/writing','/writing/finding-n-plus-one']){
 try{
 await t.goto(process.env.TARGET+path,{waitUntil:'domcontentloaded'})
 await snap(path==='/'?'hero':path.split('/').pop())
 if(path==='/'){
  if(mobile){await t.locator('.menu-toggle').click();await snap('menu');await t.keyboard.press('Escape')}
  await t.locator('.hero-actions a').first().click();await snap('work')
  for(const [id,sel] of Object.entries({scale:'.command-preview',experience:'#experience',about:'#about',contact:'#contact'})){
   await t.locator(sel).first().evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}));await snap(id)
  }
  const btn=await t.locator('.theme-btn').boundingBox()
  if(mobile) await t.touchscreen.tap(btn.x+15,btn.y+18)
  else await t.mouse.click(btn.x+15,btn.y+18)
  await snap('light')
  await t.locator('.theme-btn').click();await snap('dark')
 }
 if(path==='/builds'){await t.locator('input[type=search]').fill('Rust');logs.push(['search',await t.locator('.work-head').allTextContents()])}
 if(path.endsWith('deployer')){await t.getByLabel('Next screenshot').click();await snap('next')}
 if(path.endsWith('audit')){await t.locator('pre').first().scrollIntoViewIfNeeded();await snap('code');await t.locator('.history-chart').scrollIntoViewIfNeeded(); await snap('chart')}
 }catch(e){logs.push(String(e).slice(0,200))}
 }
 const paths=(await (await t.request.get(process.env.TARGET+'/sitemap.xml')).text()).match(/<loc>[^<]+/g).map(x=>new URL(x.slice(5)).pathname)
 for (const width of mobile?[320,390]:[920,1440]) {
  await t.setViewportSize({width,height:850})
  await t.emulateMedia({reducedMotion:'reduce'})
  for(const path of paths){
   try{
    await t.goto(process.env.TARGET+path,{waitUntil:'domcontentloaded'})
    await t.waitForTimeout(180)
    const result=await t.evaluate(()=>({overflow:document.documentElement.scrollWidth-innerWidth,h1:document.querySelectorAll('h1').length,canonical:document.querySelector('link[rel=canonical]')?.href,broken:Array.from(document.querySelectorAll('a[href^="#"]')).filter(a=>!document.getElementById(a.hash.slice(1))).length}))
    if(result.overflow>0||result.h1!==1||result.broken||result.canonical!=='https://pradeeppilot.xyz'+path) logs.push(['problem',width,path,result])
   }catch(e){logs.push('failed '+path)}
  }
  logs.push(['checked',width,paths.length])
 }
 require('fs').writeFileSync('results/view.txt',JSON.stringify(logs))
 await b.close()
})()
})
