import {test, expect} from "@playwright/test";

test("FAQ toggles with keyboard and only one answer stays open",async({page},info)=>{
 await page.setViewportSize({width:info.project.name==="desktop"?1440:440,height:1100});
 await page.goto("/");
 const section=page.getByRole("region",{name:"سوالات متداول"});
 const rows=section.locator("details");
 await expect(rows).toHaveCount(3);
 await expect(rows.nth(0)).toHaveAttribute("open","");
 const angle=async(index:number)=>rows.nth(index).locator('summary>span').evaluate(el=>getComputedStyle(el).transform);
 expect(await angle(0)).toBe('matrix(-0.707107, -0.707107, 0.707107, -0.707107, 0, 0)');
 expect(await angle(1)).toBe('matrix(0.707107, 0.707107, -0.707107, 0.707107, 0, 0)');
 await rows.nth(1).locator("summary").focus();await page.keyboard.press("Enter");
 await expect(rows.nth(1)).toHaveAttribute("open","");
 await expect(rows.nth(0)).not.toHaveAttribute("open","");
 await expect(rows.nth(1).locator("p")).toBeVisible();
 const motion=await rows.nth(1).evaluate(async el=>{
  const from=el.getBoundingClientRect().height;
  el.querySelector('summary')!.click();
  const timings=el.getAnimations().map(animation=>animation.effect!.getTiming().duration);
  await new Promise(resolve=>requestAnimationFrame(resolve));
  return {from,timings};
 });
 expect(motion.timings).toContain(320);
 await expect(rows.nth(1)).not.toHaveAttribute("open","");
 await rows.nth(0).locator("summary").click();
 await section.screenshot({path:`docs/verification/screenshots/faq-${info.project.name}.png`,scale:"css"});
 const cta=page.getByRole("region",{name:"با هویدا وارد جهان تبلیغات شوید"});
 await expect(cta.getByRole("link",{name:"مشاوره ی رایگان"})).toHaveAttribute("href","/contact");
 await cta.scrollIntoViewIfNeeded();
 await expect.poll(()=>cta.locator("img").first().evaluate((el:HTMLImageElement)=>el.complete&&el.naturalWidth>0)).toBe(true);
 await cta.screenshot({path:`docs/verification/screenshots/bottom-cta-${info.project.name}.png`,scale:"css"});
 const link=cta.getByRole("link",{name:"مشاوره ی رایگان"});
 await link.hover();await expect(link).toHaveCSS('color','rgb(92, 201, 191)');
 await expect(link.locator('img').last()).toHaveCSS('opacity','1');
 await cta.screenshot({path:`docs/verification/screenshots/bottom-cta-hover-${info.project.name}.png`,scale:"css"});
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBe(true);
});
