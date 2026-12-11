const fs=require('node:fs');
const path=require('node:path');
const {chromium}=require('@playwright/test');
const root=process.cwd();
const dest=path.join(root,'docs/verification/approved-home');fs.mkdirSync(dest,{recursive:true});
(async()=>{
 const browser=await chromium.launch();
 for(const width of [390,768,1440,1920]){
  const results={};
  for(const kind of ['reference','local']){
   const page=await browser.newPage({viewport:{width,height:900},colorScheme:'light'});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   if(kind==='reference')await page.route('https://saeideeshghi.github.io/**',async route=>{
    const url=new URL(route.request().url());let relative=decodeURIComponent(url.pathname.replace('/Hoveida-landing/',''));
    if(!relative)relative='index.html';
    let file=relative.startsWith('assets/')||relative.startsWith('fonts/') ? path.join(root,'../../Assets/ApprovedHome',relative):path.join(__dirname,relative);
    if(fs.existsSync(file))await route.fulfill({path:file});else await route.abort();
   });
   await page.goto(kind==='reference'?'https://saeideeshghi.github.io/Hoveida-landing/':(process.env.HOVAYDA_COMPARE_URL||'http://127.0.0.1:3100'),{waitUntil:'networkidle'});
   await page.locator('#articles-swiper').waitFor();
   await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(img=>{img.loading='eager';return img.decode().catch(()=>{});}));const el=document.querySelector('#articles-swiper');if(el?.swiper){el.swiper.autoplay.stop();el.swiper.slideToLoop(0,0);} });
   await page.waitForTimeout(1200);
   results[kind]=await page.evaluate(()=>({height:document.documentElement.scrollHeight,width:document.documentElement.scrollWidth,items:[...document.querySelectorAll('header,main>section,body>section,footer,h1,h2')].map(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return{tag:e.tagName,id:e.id,text:e.matches('h1,h2')?e.textContent.trim().slice(0,50):'',x:r.x,y:r.y,w:r.width,h:r.height,font:s.fontFamily,size:s.fontSize,line:s.lineHeight}})}));
   results[kind].errors=errors;
   await page.screenshot({path:path.join(dest,`${kind}-${width}.png`),fullPage:true,animations:'disabled'});
   if(width===1440){
    for(const [name,selector] of [['expertise','main>section:nth-child(2) article'],['article','#articles article'],['why','main>section:nth-child(3) a'],['social','footer img[alt="Instagram"]']]){
     const target=name==='social'?page.locator(selector).first().locator('..'):page.locator(selector).first();
     // The original reference puts sections directly under body.
     const actual=await target.count()?target:page.locator(name==='expertise'?'body>section:nth-of-type(2) article':'body>section:nth-of-type(3) a').first();
     await actual.hover();await page.waitForTimeout(400);
     const box=actual;
     await box.screenshot({path:path.join(dest,`${kind}-hover-${name}.png`)});
    }
    await page.locator('[data-faq-trigger]').nth(1).click();await page.waitForTimeout(400);
    await page.locator('#faq').screenshot({path:path.join(dest,`${kind}-faq-open.png`)});
   }
   if(width===390){await page.locator('#menu-toggle').click();await page.waitForTimeout(350);await page.screenshot({path:path.join(dest,`${kind}-menu.png`)});}
   await page.close();
  }
  fs.writeFileSync(path.join(dest,`metrics-${width}.json`),JSON.stringify(results,null,2));
  console.log(width, JSON.stringify(results));
 }
 await browser.close();
})();
