import http.server as h,os,threading,re
from playwright.sync_api import sync_playwright
class Pages(h.SimpleHTTPRequestHandler):
 def translate_path(self,path):
  p=super().translate_path(path)
  return p+'.html' if os.path.isfile(p+'.html') else p
 def log_message(self,*args): pass
os.mkdir('previews')
os.chdir('out')
threading.Thread(target=h.ThreadingHTTPServer(('127.0.0.1',3419),Pages).serve_forever,daemon=True).start()
url='http://127.0.0.1:3419'
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome')
 errors=[]
 for w in [1440,390,320,768,920]:
  t=b.new_page(viewport={'width':w,'height':860},has_touch=w<600,is_mobile=w<600)
  t.set_default_timeout(9000)
  t.on('pageerror',lambda err:errors.append(str(err)[:140]))
  t.add_init_script("""window.shifts=0;window.lcp=0;new PerformanceObserver(l=>l.getEntries().forEach(e=>{if(!e.hadRecentInput)window.shifts+=e.value})).observe({type:'layout-shift',buffered:true});new PerformanceObserver(l=>l.getEntries().forEach(e=>window.lcp=e.startTime)).observe({type:'largest-contentful-paint',buffered:true})""")
  def load(path):
   t.goto(url+path,wait_until='domcontentloaded')
   t.wait_for_timeout(750)
   if t.evaluate('document.documentElement.scrollWidth > innerWidth'):errors.append('overflow '+path+str(w))
  def snap(label):
   t.screenshot(path='../previews/'+str(w)+label+'.jpg',quality=77)
  load('/')
  t.wait_for_timeout(750)
  print('METRIC',w,t.evaluate('''[shifts,lcp,performance.getEntriesByType('resource').filter(x=>x.name.includes('.mp4')).length]'''))
  snap('hero')
  if len(set(t.locator('.hero-actions a').evaluate_all('els=>els.map(e=>Math.round(e.getBoundingClientRect().top))')))>1:errors.append('buttons wrap '+str(w))
  if w<600:
   t.locator('.menu-toggle').click()
   t.locator('#navigation a').last.wait_for()
   t.keyboard.press('Escape')
  t.locator('.hero-actions a').first.click()
  t.wait_for_timeout(1450)
  snap('projects')
  if w==1440:
   t.locator('.film').first.hover()
   t.locator('.film video.playing').wait_for(timeout=4000)
   print('HOVER verified')
   before=t.evaluate('scrollY')
   t.mouse.wheel(0,300)
   t.wait_for_timeout(750)
   assert t.evaluate('scrollY') > before
   t.locator('.film').first.scroll_into_view_if_needed()
   print('SCROLL verified')
  if w==390:
   t.emulate_media(reduced_motion='reduce')
   t.reload(wait_until='domcontentloaded')
   t.wait_for_timeout(750)
   assert 'lenis' not in t.locator('html').get_attribute('class')
   assert t.locator('.metrics strong').first.inner_text()!='0'
   print('REDUCED motion verified')
   t.emulate_media(reduced_motion='no-preference')
  if w in [1440,390]:
   t.locator('.film').first.click()
   t.locator('dialog[open] button').first.click()
   t.locator('.command-preview').click()
   t.locator('.theme-btn').click()
   t.locator('#experience').scroll_into_view_if_needed()
   t.wait_for_timeout(800)
   snap('experience')
   load('/builds')
   t.locator('input[type=search]').fill('Rust')
   assert t.locator('.work-head').count()==1
   t.locator('.work-head').first.click()
   for slug in re.findall(r'<loc>https://pradeeppilot.xyz(/builds/[^<]+)</loc>',open('sitemap.xml').read()):
    load(slug)
    assert t.locator('h1').count()==1
    if slug.endswith('base-deployer'):
     t.get_by_label('Next screenshot').click()
     t.wait_for_timeout(750)
     assert '2 / 7' in t.locator('.screens').inner_text()
     snap('gallery')
  t.close()
 print('CHECKS',errors)
 assert not errors
