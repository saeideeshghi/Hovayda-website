import {test,expect} from "@playwright/test";
test("theme follows system, toggles, persists and survives reload",async({page},info)=>{
 await page.emulateMedia({colorScheme:"dark"});await page.goto("/");
 await expect(page.locator("html")).toHaveAttribute("data-theme","dark");
 if(info.project.name==="mobile") await page.getByRole("button",{name:"باز کردن منو"}).click();
 const toggle=page.getByRole("button",{name:"تغییر پوسته"});await expect(toggle).toHaveAttribute("aria-pressed","true");
 if(info.project.name==="mobile") { const geometry=await toggle.evaluate(el=>{const b=el.firstElementChild!.getBoundingClientRect();const p=el.parentElement!.getBoundingClientRect();return {right:Math.abs(b.right-p.right),left:b.left-p.left};});expect(geometry.right).toBeLessThan(2);expect(geometry.left).toBeGreaterThan(30); }
 await toggle.click();await expect(page.locator("html")).toHaveAttribute("data-theme","light");await page.reload();await expect(page.locator("html")).toHaveAttribute("data-theme","light");
 if(info.project.name==="mobile") await page.getByRole("button",{name:"باز کردن منو"}).click();await page.getByRole("button",{name:"تغییر پوسته"}).click();await expect(page.locator("html")).toHaveAttribute("data-theme","dark");
 if(info.project.name==="mobile") {await page.screenshot({path:"docs/verification/screenshots/menu-dark.png",scale:"css"});await page.keyboard.press("Escape");}await page.getByRole("region",{name:"حوزه های تخصص هویدا"}).screenshot({path:`docs/verification/screenshots/services-dark-${info.project.name}.png`,scale:"css"});
});
test("expertise cards support keyboard and touch selection",async({page},info)=>{
 await page.goto("/");const section=page.getByRole("region",{name:"حوزه های تخصص هویدا"});await expect(section).toBeVisible();
 if(info.project.name==="desktop"){await section.getByRole("button",{name:"خدمت بعدی"}).click();await expect(section.getByRole("button",{name:"تولید محتوای اثر گذار",exact:true})).toHaveAttribute("aria-pressed","true");}
 else {const content=section.getByRole("button",{name:"تولید محتوای اثر گذار",exact:true});await content.click();await expect(content).toHaveAttribute("aria-pressed","true");await page.screenshot({path:"docs/verification/screenshots/services-mobile-tap.png",fullPage:true,scale:"css"});}
});

test("theme toggle still works when storage is denied",async({page},info)=>{test.skip(info.project.name!=="desktop");await page.addInitScript(()=>{Object.defineProperty(window,"localStorage",{get(){throw new DOMException("Denied","SecurityError");}});});await page.goto("/");const before=await page.locator("html").getAttribute("data-theme");await page.getByRole("button",{name:"تغییر پوسته"}).click();await expect(page.locator("html")).toHaveAttribute("data-theme",before==="dark"?"light":"dark");});
