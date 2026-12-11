import {test, expect} from "@playwright/test";
test("header utility icons share the same visual center",async({page},info)=>{
 test.skip(info.project.name!=="desktop");
 await page.goto("/");
 const header=page.locator("header");
 const theme=header.getByRole("button",{name:"تغییر پوسته"}).first();
 await expect(theme.locator("svg,img")).toHaveCount(1);
 const icons=header.locator('[data-header-actions] button:visible svg:visible,[data-header-actions] button:visible img:visible');
 const centers=await icons.evaluateAll(els=>els.map(el=>{const b=el.getBoundingClientRect();return b.y+b.height/2;}));
 expect(centers.length).toBeGreaterThanOrEqual(2);
 expect(Math.max(...centers)-Math.min(...centers)).toBeLessThan(1);
});
