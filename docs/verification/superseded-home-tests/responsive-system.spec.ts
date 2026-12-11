import {test,expect} from "@playwright/test";
import {writeFile} from "node:fs/promises";

test("completed pages share content rails and bounded fluid typography",async({page},info)=>{
 test.skip(info.project.name!=="desktop");test.setTimeout(120000);
 const results=[];
 for(const path of ["/","/services"]){
  await page.goto(path);
  for(const width of [320,440,768,1024,1199,1200,1440,1920]){
   await page.setViewportSize({width,height:1100});await page.evaluate(()=>document.fonts.ready);
   const snapshot=await page.evaluate((home)=>{
    const rail=(selector:string,parent=false)=>{const el=document.querySelector(selector)!;const target=parent?el.parentElement!:el;const b=target.getBoundingClientRect();return {left:b.left,right:b.right,width:b.width};};
    const size=(selector:string)=>parseFloat(getComputedStyle(document.querySelector(selector)!).fontSize);
    return {overflow:document.documentElement.scrollWidth>document.documentElement.clientWidth,h1:size("h1"),section:size(home?'#expertise-title':'#service-selection-title'),faq:size(home?'#faq-title':'#services-faq-title'),rails:home?[rail('#expertise-title',true),rail('#articles-title',true),rail('#faq-title',true),rail('section[aria-labelledby="why-title"]>p:nth-of-type(2)'),rail('footer>div')]:[rail('#service-selection-title'),rail('#services-faq-title',true),rail('#cooperation>div'),rail('footer>div')],articles:home?size('#articles-title'):null,why:home?size('#why-title'):null,body:home?size('section[aria-labelledby="why-title"]>p:nth-of-type(2)'):size('#cooperation>div>p')};
   },path==="/");
   expect(snapshot.overflow,`${path} at ${width}`).toBe(false);
   expect(snapshot.h1).toBeLessThanOrEqual(48.1);
   if(width<1024)expect(snapshot.h1).toBeLessThan(36);
   expect(snapshot.section).toBeLessThanOrEqual(40.1);
   expect(snapshot.body).toBeLessThanOrEqual(22.1);
   expect(snapshot.faq).toBeCloseTo(snapshot.section,1);
   if(snapshot.articles!==null)expect(snapshot.articles).toBeCloseTo(snapshot.section,1);
   if(snapshot.why!==null)expect(snapshot.why).toBeCloseTo(snapshot.section,1);
   const first=snapshot.rails[0]!;
   for(const rail of snapshot.rails){expect(rail.left).toBeCloseTo(first.left,0);expect(rail.right).toBeCloseTo(first.right,0);}
   if(path==="/"){
    const cards=await page.getByRole("region",{name:"مقالات"}).locator("article").first().locator("..").boundingBox();
    expect(cards!.x).toBeCloseTo(first.left,0);expect(cards!.x+cards!.width).toBeCloseTo(first.right,0);
   }
   results.push({path,width,...snapshot});
   if(width===440||width===1440||width===1920){
    const section=page.getByRole("region",{name:path==="/"?"مقالات":"حوزه های تخصص ما"});await section.scrollIntoViewIfNeeded();
    await section.screenshot({path:`docs/verification/screenshots/final-${path==="/"?"home-articles":"services-selection"}-${width}.png`,scale:"css"});
   }
  }
 }
 for(const path of ["/","/services"]){const before=results.find(r=>r.path===path&&r.width===1199)!;const after=results.find(r=>r.path===path&&r.width===1200)!;expect(Math.abs(after.section-before.section)).toBeLessThan(.1);expect(Math.abs(after.h1-before.h1)).toBeLessThan(.1);}
 await writeFile("docs/verification/responsive-typography.json",JSON.stringify(results,null,2));
});
