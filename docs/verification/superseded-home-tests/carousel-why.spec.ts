import {test,expect} from "@playwright/test";

test("only active style rotates automatically while service cards stay fixed",async({page},info)=>{
 await page.clock.install();await page.goto("/");
 const section=page.getByRole("region",{name:"حوزه های تخصص هویدا"});await section.scrollIntoViewIfNeeded();await page.mouse.move(0,0);
 const cards=section.locator("article:visible");await expect(cards).toHaveCount(info.project.name==="desktop"?4:2);
 const original=await cards.evaluateAll(elements=>elements.map(el=>{const b=el.getBoundingClientRect();return [b.x,b.y,b.width,b.height];}));
 const brand=section.getByRole("button",{name:"مسیر رشد برند شما",exact:true});await expect(brand).toHaveAttribute("aria-pressed","true");
 await page.clock.runFor(4700);await expect(section.getByRole("button",{name:"تولید محتوای اثر گذار",exact:true})).toHaveAttribute("aria-pressed","true");
 expect(await cards.evaluateAll(elements=>elements.map(el=>{const b=el.getBoundingClientRect();return [b.x,b.y,b.width,b.height];}))).toEqual(original);
 await page.clock.runFor(info.project.name==="desktop"?14000:5000);await expect(brand).toHaveAttribute("aria-pressed","true");
 await expect(section.getByRole("button",{name:/حرکت خودکار/})).toHaveCount(0);
});
test("requested hover colors and reduced motion are respected",async({page},info)=>{
 test.skip(info.project.name!=="desktop");await page.emulateMedia({reducedMotion:"reduce"});await page.clock.install();await page.goto("/");
 const section=page.getByRole("region",{name:"حوزه های تخصص هویدا"});const link=section.getByRole("link",{name:"بیشتر ببینید"});await link.hover();await expect(link).toHaveCSS("color","rgb(255, 224, 76)");
 await page.mouse.move(0,0);await page.clock.runFor(14000);await expect(section.getByRole("button",{name:"مسیر رشد برند شما",exact:true})).toHaveAttribute("aria-pressed","true");
 const cta=page.getByRole("link",{name:"وقتشه هویدا بشی"});await cta.hover();expect(await cta.evaluate(el=>getComputedStyle(el,"::before").backgroundColor)).toBe("rgb(252, 163, 17)");expect(await cta.evaluate(el=>getComputedStyle(el,"::before").opacity)).toBe("1");
});
test("why section shows local mascot, real text and responsive composition",async({page},info)=>{
 await page.setViewportSize({width:info.project.name==="desktop"?1440:440,height:1100});await page.goto("/");const section=page.getByRole("region",{name:"چرا هویدا"});await section.scrollIntoViewIfNeeded();await page.evaluate(()=>document.fonts.ready);
 const mascot=section.locator('img[data-mascot]');await expect(mascot).toBeVisible();expect(await mascot.evaluate((el:HTMLImageElement)=>el.complete&&el.naturalWidth>0)).toBe(true);
 await section.screenshot({path:`docs/verification/screenshots/why-${info.project.name}.png`,scale:"css"});
});
test("mobile utility icons occupy a common aligned column",async({page},info)=>{
 test.skip(info.project.name!=="mobile");await page.goto("/");await page.getByRole("button",{name:"باز کردن منو"}).click();
 const buttons=page.getByRole("dialog").locator("[data-menu-utilities] button");
 const centers=await buttons.evaluateAll(elements=>elements.map(el=>{const icon=el.firstElementChild!;const b=icon.getBoundingClientRect();return b.x+b.width/2;}));expect(Math.max(...centers)-Math.min(...centers)).toBeLessThan(1);
});
