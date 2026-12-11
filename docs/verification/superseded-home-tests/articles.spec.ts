import {test,expect} from "@playwright/test";
test("article section matches responsive composition and interactive states",async({page},info)=>{
 await page.setViewportSize({width:info.project.name==="desktop"?1440:440,height:1100});await page.goto("/");
 const section=page.getByRole("region",{name:"مقالات"});await section.scrollIntoViewIfNeeded();await page.evaluate(()=>document.fonts.ready);
 await expect(section.locator("article:visible")).toHaveCount(info.project.name==="desktop"?3:1);
 const first=section.getByRole("link",{name:"خواندن مقاله: چرا استراتژی محتوا قلب بازاریابی مدرن است؟"});
 const title=section.locator('article').first().locator('h3');
 const initialLine=await title.evaluate(el=>parseFloat(getComputedStyle(el,"::after").width));
 if(info.project.name==="mobile"){await first.click();await expect(page).toHaveURL(/\/$/);}
 else {await first.hover();}
 await expect(first.locator("span").first()).toHaveCSS("opacity","1");
 await expect(first.getByText('بیشتر بدانید')).toBeVisible();
 if(info.project.name==="desktop") await expect.poll(()=>title.evaluate(el=>parseFloat(getComputedStyle(el,"::after").width))).toBeGreaterThan(initialLine);
 await expect(first.locator('span').filter({hasText:'بسیاری از کسب‌وکارها'}).last()).toBeVisible();
 await first.screenshot({path:`docs/verification/screenshots/article-hover-${info.project.name}.png`});
 await page.mouse.move(0,0);await section.screenshot({path:`docs/verification/screenshots/articles-${info.project.name}.png`,scale:"css"});
 await expect.poll(()=>section.locator("article:visible img").evaluateAll(elements=>elements.every(el=>{const im=el as HTMLImageElement;return im.complete&&im.naturalWidth>0;}))).toBe(true);
 if(info.project.name!=="desktop") {await expect(section.getByRole("button",{name:"مقاله بعدی"})).toBeHidden();return;}
 const original=await section.locator("article h3").allTextContents();
 await section.getByRole("button",{name:"مقاله بعدی"}).click();
 expect(await section.locator("article h3").allTextContents()).not.toEqual(original);
 if(info.project.name==="desktop") await expect(section.getByRole("heading",{name:"تبلیغات خلاقانه؛ هنر دیده شدن در دنیا"})).toBeVisible();
 for(let i=0;i<3;i++) await section.getByRole("button",{name:"مقاله بعدی"}).click();
 expect(await section.locator("article h3").allTextContents()).toEqual(original);
 await section.getByRole("button",{name:"مقاله قبلی"}).click();
 await expect(section.getByRole("heading",{name:"تبلیغات خلاقانه؛ هنر دیده شدن در دنیا"})).toBeVisible();
});


test("small article layouts advance automatically without arrows and respect reduced motion",async({page},info)=>{
 test.skip(info.project.name!=="mobile");
 await page.clock.install();await page.goto("/");
 const section=page.getByRole("region",{name:"مقالات"});
 for(const width of [440,768]){
  await page.setViewportSize({width,height:1100});await section.scrollIntoViewIfNeeded();await page.mouse.move(0,0);
  await expect(section.locator("article")).toHaveCount(width===440?1:2);
  await expect(section.getByRole("button",{name:"مقاله بعدی"})).toBeHidden();
  const original=await section.locator("article h3").allTextContents();
  await page.clock.runFor(4700);
  expect(await section.locator("article h3").allTextContents()).not.toEqual(original);
  await page.clock.runFor(13500);
  expect(await section.locator("article h3").allTextContents()).toEqual(original);
  await section.screenshot({path:`docs/verification/screenshots/articles-small-${width}.png`,scale:"css"});
 }
 await page.emulateMedia({reducedMotion:"reduce"});
 await expect.poll(()=>section.locator("article").first().evaluate(el=>getComputedStyle(el.parentElement!).animationDuration)).toBe("0s");
 const original=await section.locator("article h3").allTextContents();await page.clock.runFor(14000);
 expect(await section.locator("article h3").allTextContents()).toEqual(original);
});
