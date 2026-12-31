# بيفتح البرنامج زي الموبايل ويمشي على كل شاشة لكل مكنة. python3 tests/ui.py
import asyncio,base64,io,os,re,sys,zipfile
from playwright.async_api import async_playwright
S="window.Native={versionCode:()=>99,ready(){},share(t){window.sh=t},print(n){window.pn=n},saveFile(n,m,b){window.sf=[n,m,b]},shareFile(){},applyUpdate(){},rollback(){},openUrl(){},fetchText(i){setTimeout(()=>__native(i,false,'HTTP 404'),20)}}"
U='file://'+os.path.abspath('dist/index.html');SHOT=os.environ.get('SHOT')
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(channel=os.environ.get('CHANNEL') or None,args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);er=[]
    async def page():
      c=await b.new_context(viewport={'width':390,'height':800},device_scale_factor=1,is_mobile=True,has_touch=True);g=await c.new_page();g.on('pageerror',lambda e:er.append(str(e)));g.on('console',lambda m:er.append(m.text) if m.type=='error' else None);await g.add_init_script(S);await g.goto(U);await g.click('#wel');return g
    g=await page();secs=await g.evaluate("[...document.querySelectorAll('[data-a=sec]')].map(x=>x.dataset.m)");ids=[]
    for sc in secs:
      await g.click(f'[data-a=sec][data-m={sc}]');ids+=[(sc,m) for m in await g.evaluate("[...document.querySelectorAll('.mc[data-a=open]')].map(x=>x.dataset.m)")]
      if SHOT: await g.screenshot(path=f'{SHOT}/sec_{sc}.png')
      await g.click('[data-a=home]')
    await g.context.close();print('machines',ids)
    for sc,m in ids:
      g=await page();n=0
      async def ok(w):
        nonlocal n;n+=1;t=await g.inner_text('#main');bad=[l for l in t.split('\n') if re.search(r'NaN|undefined|Infinity|=>|\[object',l)]
        if bad: er.append(f'{m} {w}: {bad[:2]}')
        ov=await g.evaluate("(()=>{const m=document.querySelector('#main');return m.scrollWidth-m.clientWidth})()")
        if ov>1 and w!='3d': er.append(f'{m} {w}: overflow {ov}')
        if SHOT and w in('ready','3d','parts','flow','cost'): await g.screenshot(path=f'{SHOT}/{m}_{w}.png')
      await g.click(f'[data-a=sec][data-m={sc}]')
      if await g.query_selector(f'[data-a=ready][data-m={m}]'):
        await g.click(f'[data-a=ready][data-m={m}]');await g.wait_for_selector('.nd');await ok('ready')
        if 'الفحوصات عدّت' not in await g.inner_text('#sum'): er.append(m+' ready design: '+await g.inner_text('#sum'))
        await g.click('[data-a=home]');await g.click(f'[data-a=sec][data-m={sc}]')
      await g.click(f'.mc[data-a=open][data-m={m}]')
      for q in await g.query_selector_all('input[data-b]'):
        await q.fill(re.sub(r'[^\d.]','',await q.get_attribute('placeholder')))
      await g.click('[data-a=create]');await g.wait_for_selector('.nd');st=await g.evaluate("document.querySelectorAll('[data-nd]').length");await ok('step 1')
      for k in range(st-1):
        await g.evaluate("[...document.querySelectorAll('[data-go]')].pop().click()");await ok(f'step {k+2}')
        for d in await g.evaluate("[...new Set([...document.querySelectorAll('#main [data-dim]')].map(x=>x.dataset.dim))]"):
          await g.evaluate("d=>document.querySelector(`#main [data-dim=\"${d}\"]`).click()",d)
      await g.click('[data-tab=view]');await g.wait_for_timeout(700);await ok('3d')
      await g.click('[data-tab=gdt]')
      for s in('fits','sym','clr'): await g.click(f'[data-sub="gdt:{s}"]');await ok(s)
      await g.click('[data-tab=mfg]')
      for s in('flow','ops','calc','chk','parts'):
        await g.click(f'[data-sub="mfg:{s}"]');await ok(s)
        if s=='flow':
          await g.click('[data-fv=map]');await ok('map');bx=await g.evaluate("(()=>{const r=document.querySelector('.fb.on').getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]})()")
          if SHOT: await g.screenshot(path=f'{SHOT}/{m}_map.png');await g.click('[data-a=mfit]');await g.screenshot(path=f'{SHOT}/{m}_mapfit.png')
          await g.click('[data-fv=list]')
        for j in range(await g.evaluate("document.querySelectorAll('[data-op]').length") if s=='ops' else 0):
          await g.evaluate(f"document.querySelector('[data-op=\"{j}\"]').click()");await ok(f'op {j}')
      ps=await g.evaluate("[...new Set([...document.querySelectorAll('#main [data-part]')].map(x=>x.dataset.part))]")
      for q in ps:
        await g.evaluate("q=>document.querySelector(`#main [data-part=\"${q}\"]`).click()",q);t=await g.inner_text('.sheet')
        if re.search('NaN|undefined',t): er.append(f'{m} part {q}')
        await g.evaluate("__back()")
      await g.click('[data-a=zip]');await g.click('#fs');z=zipfile.ZipFile(io.BytesIO(base64.b64decode((await g.evaluate('sf'))[2])));d=[x for x in z.namelist() if x.endswith('.dxf')]
      if not d or 'parts_list.csv' not in z.namelist(): er.append(m+' zip')
      await g.click('[data-a=dpdf]');await g.wait_for_timeout(500)
      if not await g.evaluate('window.pn'): er.append(m+' pdf')
      out=os.environ.get('OUT')
      await g.click('[data-a=step]');await g.click('[data-stx="1"]');await g.wait_for_selector('#fs',timeout=20000);await g.click('#fs');sf=await g.evaluate('sf');st2=base64.b64decode(sf[2]).decode()
      if not st2.startswith('ISO-10303-21') or st2.count('MANIFOLD_SOLID_BREP')<10: er.append(m+' step')
      if out: open(f'{out}/{m}.step','w').write(st2)
      await g.click('[data-a=xls]');await g.click('#fs');sf=await g.evaluate('sf');x=base64.b64decode(sf[2]);zx=zipfile.ZipFile(io.BytesIO(x))
      if len([n2 for n2 in zx.namelist() if 'worksheets' in n2])<3: er.append(m+' xlsx')
      if out: open(f'{out}/{m}.xlsx','wb').write(x)
      await g.click('[data-a=quote]')
      for k,v in {'o.name':'شركة الاختبار <للتصنيع>','o.email':'me@test.com','o.phones':'01000000000\n01111111111','c.name':'شركة العميل','c.email':'client@test.com','q.price':'125,000','q.vat':'14','q.ship':'5000'}.items(): await g.fill(f'[data-q="{k}"]',v)
      await g.evaluate('window.pn=""');await g.click('[data-a=qpdf]');await g.wait_for_function("(window.pn||'').startsWith('عرض سعر')",timeout=60000);h=await g.evaluate("document.querySelector('#prt').innerText") if await g.evaluate("(window.pn||'').startsWith('عرض سعر')") else ''
      if '148,200' not in h or re.search('NaN|undefined',h): er.append(m+' quote '+h[-300:])
      if await g.evaluate("document.querySelectorAll('#prt .qt img,#prt .qt image').length")<4: er.append(m+' quote images')
      if out: await g.pdf(path=f'{out}/{m}_quote.pdf',prefer_css_page_size=True)
      await g.evaluate("document.querySelector('.sheet')&&document.querySelector('.sheet').remove()")
      await g.click('[data-tab=cst]');await ok('cost');print(f'{m}: {st} خطوة، {len(ps)} قطعة، {len(d)} DXF، {n} شاشة');await g.context.close()
    await b.close()
  for e in er[:20]: print('✗',e)
  if er: sys.exit(1)
  print('✓ الواجهة تمام')
asyncio.run(main())
