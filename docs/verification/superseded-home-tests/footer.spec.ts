import {test,expect} from "@playwright/test";

test("footer uses local assets, responsive columns and accurate hover states",async({page},info)=>{
 const width=info.project.name==="desktop"?1440:440;
 await page.setViewportSize({width,height:1100});await page.goto("/");
 const footer=page.getByRole("contentinfo",{name:"پاورقی هویدا"});
 await footer.scrollIntoViewIfNeeded();await page.evaluate(()=>document.fonts.ready);
 await expect(footer.getByRole("navigation")).toHaveCount(1);
 await expect(footer.getByRole("navigation").getByRole("link")).toHaveCount(8);
 await expect(footer.getByRole("link",{name:"051-97767101"})).toHaveAttribute("href","tel:+985197767101");
 await expect(footer.locator('a[href="#"]')).toHaveCount(0);
 await expect(footer.locator('a[target="_blank"]')).toHaveCount(0);
 await expect(footer.getByRole("img",{name:"اینستاگرام",exact:true})).toBeVisible();
 await expect.poll(()=>footer.locator("img").evaluateAll(els=>els.every(el=>(el as HTMLImageElement).complete&&(el as HTMLImageElement).naturalWidth>0)),{timeout:15000}).toBe(true);
 await footer.screenshot({path:`docs/verification/screenshots/footer-${info.project.name}.png`,scale:"css"});
 const services=footer.getByRole("link",{name:"خدمات",exact:true});await services.hover();
 await expect(services).toHaveCSS("color","rgb(255, 224, 76)");
 await expect.poll(()=>services.evaluate(el=>getComputedStyle(el,"::before").borderRadius)).toBe("50%");
 const instagram=footer.getByRole("img",{name:"اینستاگرام",exact:true});await instagram.hover();
 const bounds=await instagram.locator("img").first().boundingBox();
 expect(bounds!.width).toBeLessThanOrEqual(32);
 expect(bounds!.height).toBeLessThanOrEqual(33);
 await expect(instagram.locator("img").last()).toHaveCSS("opacity","1");
 const hoveredBounds=await instagram.locator("img").last().boundingBox();
 expect(hoveredBounds).toEqual(bounds);
 const bottomGap=await footer.evaluate(el=>el.getBoundingClientRect().bottom-el.querySelector('div>div:last-child p')!.getBoundingClientRect().bottom);
 expect(bottomGap).toBeLessThanOrEqual(25);
 await footer.screenshot({path:`docs/verification/screenshots/footer-hover-${info.project.name}.png`,scale:"css"});
 if(info.project.name==="desktop"){
  for(const size of [320,360,640,768,1024,1200,1440,1920]){
   await page.setViewportSize({width:size,height:1100});
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBe(true);
   if(size===768)await footer.screenshot({path:"docs/verification/screenshots/footer-tablet.png",scale:"css"});
  }
 }
});
