from playwright.sync_api import sync_playwright
from pathlib import Path
html=(Path(__file__).resolve().parents[1] / 'preview/index.html').read_text(); routes=['home','about','products','product/suspension-pipes','product/shock-absorber-tubes','product/custom-components','manufacturing','quality','vehicles','contact','quote','privacy']; count=0
with sync_playwright() as p:
 b=p.chromium.launch(args=['--no-sandbox']);page=b.new_page(viewport={'width':1440,'height':900},reduced_motion='reduce');page.set_content(html)
 def go(r):page.evaluate('(r)=>{location.hash=r}',r);page.wait_for_function('(r)=>location.hash==="#"+r',arg=r);page.wait_for_timeout(15)
 for r in routes:
  go(r); links=page.locator('header a:visible, .utility a:visible, main a:visible, footer a:visible'); hrefs=links.evaluate_all('(xs)=>xs.map(x=>x.getAttribute("href"))')
  for i,h in enumerate(hrefs):
   go(r);links.nth(i).evaluate('(a)=>a.click()');page.wait_for_function('(h)=>location.hash===h',arg=h);page.wait_for_timeout(15);assert page.locator('main h1').inner_text()!='Page not found',(r,h);count+=1
 # verify each mobile menu link and quote button
 page.set_viewport_size({'width':390,'height':844})
 for h in ['#home','#about','#products','#manufacturing','#quality','#vehicles','#contact','#quote']:
  go('home');page.locator('#open-menu').click();page.locator(f'dialog a[href="{h}"]').click();page.wait_for_timeout(30);assert page.evaluate('location.hash')==h;assert not page.locator('dialog').evaluate('(d)=>d.open');count+=1
 print('All rendered link instances clicked:',count);b.close()
