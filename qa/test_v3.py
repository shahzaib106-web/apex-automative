from playwright.sync_api import sync_playwright
from pathlib import Path
url=(Path(__file__).resolve().parents[1] / 'preview/index.html').as_uri(); routes=['home','about','products','product/suspension-pipes','product/shock-absorber-tubes','product/custom-components','manufacturing','quality','vehicles','contact','quote','privacy','missing']; links=set();total=0
def go(page,route):
 if not page.locator('main').count(): page.set_content((Path(__file__).resolve().parents[1] / 'preview/index.html').read_text())
 page.evaluate('(r)=>{location.hash=r}',route);page.wait_for_timeout(70)
with sync_playwright() as p:
 b=p.chromium.launch(args=['--no-sandbox'])
 for w in [1440,768,390,320]:
  page=b.new_page(viewport={'width':w,'height':900},color_scheme='dark',reduced_motion='reduce'); errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
  for route in routes:
   go(page,route);page.wait_for_timeout(35);assert page.locator('main h1').count()==1,(w,route);assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),(w,route,page.evaluate('document.documentElement.scrollWidth'));assert page.evaluate('getComputedStyle(document.body).backgroundColor')=='rgb(255, 255, 255)';total+=1
   links.update(page.locator('a[href^="#"]').evaluate_all('(els)=>els.map(x=>x.hash).filter(x=>x!=="#main")'))
   if w in [1440,390] and route in ['home','quote']:page.screenshot(path=f'apex-v3-{route}-{w}.png',full_page=True)
  if w<1151:
   go(page,'home');page.locator('#open-menu').click();assert page.locator('dialog').evaluate('(d)=>d.open');page.keyboard.press('Escape');assert not page.locator('dialog').evaluate('(d)=>d.open');page.locator('#open-menu').click();page.locator('dialog a[href="#quality"]').click();page.wait_for_timeout(50);assert page.locator('main h1').inner_text()=='Quality control'
  assert not errs,errs;print(w,'routes passed',flush=True);page.close()
 page=b.new_page(viewport={'width':1440,'height':900},reduced_motion='reduce')
 for href in sorted(links):
  go(page,href);page.wait_for_timeout(30);assert page.locator('main h1').inner_text()!='Page not found',href
 go(page,'home');page.locator('.nav a[href="#products"]').click();page.wait_for_timeout(50);page.locator('main a[href="#product/suspension-pipes"]').click();page.wait_for_timeout(50);page.locator('main a[href="#contact/suspension-pipes"]').click();page.wait_for_timeout(50);assert page.locator('#contact-subject').input_value()=='Enquiry about Suspension pipes'
 go(page,'product/shock-absorber-tubes');page.locator('main a[href="#quote/shock-absorber-tubes"]').first.click();page.wait_for_timeout(50);assert page.locator('#quote-product').input_value()=='shock-absorber-tubes';page.locator('#quote-product').select_option('custom-components')
 for kind,route,vals in [('contact','contact',{'name':'Example','email':'test@example.com','subject':'Parts','message':'Details please'}),('quote','quote',{'name':'Example','company':'Example Ltd','email':'test@example.com','phone':'+123456789','product':'custom-components','quantity':'10','specifications':'Drawing 123'}),('fitment','vehicles',{'make':'Toyota','model':'Corolla','year':'2024','email':'test@example.com'})]:
  go(page,route);f=page.locator('form');f.locator('button').click();assert 'correct' in f.locator('.status').inner_text()
  for k,v in vals.items():
   loc=f.locator('[name='+k+']');loc.select_option(v) if k=='product' else loc.fill(v)
  if kind=='quote':f.locator('[name=quantity]').fill('0');f.locator('button').click();assert f.locator('[name=quantity]').get_attribute('aria-invalid')=='true';f.locator('[name=quantity]').fill('10')
  if kind=='fitment':f.locator('[name=year]').fill('9999');f.locator('button').click();assert f.locator('[name=year]').get_attribute('aria-invalid')=='true';f.locator('[name=year]').fill('2024')
  f.locator('button').click();page.wait_for_function('document.querySelector(".status").textContent.includes("Preview validation passed")');print(kind,'valid and invalid passed',flush=True)
 page.emulate_media(reduced_motion='no-preference');go(page,'home');page.locator('.cta').scroll_into_view_if_needed();page.wait_for_timeout(850);assert page.locator('.cta.reveal').count()==1;page.locator('.top').click();page.wait_for_function('scrollY<5');print('motion, back to top, routes:',total,'unique destinations:',len(links),flush=True);b.close()
