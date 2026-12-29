const {chromium}=require('playwright-core')
;(async()=>{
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
 for(const path of ['/','/builds','/builds/scale-audit','/builds/base-deployer','/builds/breakpoint']){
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
  await t.mouse.click(btn.x+15,btn.y+18);await snap('light')
  await t.locator('.theme-btn').click();await snap('dark')
 }
 if(path==='/builds'){await t.locator('input[type=search]').fill('Rust');logs.push(['search',await t.locator('.work-head').allTextContents()])}
 if(path.endsWith('deployer')){await t.getByLabel('Next screenshot').click();await snap('next')}
 if(path.endsWith('audit')){await t.locator('pre').first().scrollIntoViewIfNeeded();await snap('code')}
 }catch(e){logs.push(String(e).slice(0,200))}
 }
 require('fs').writeFileSync('results/view.txt',JSON.stringify(logs))
 await b.close()
})()
