import { expect,test } from "@playwright/test";
import { serve } from "./demo.ts";
for(const file of ["index.html","builder.html"]){
 test(`Docs follows initial and live language on ${file}`,async({page})=>{
  await serve(page);await page.goto(`/${file}?lang=ja`);
  const docs=page.locator('[data-say="pageDocs"]');
  await expect(docs).toHaveText("ドキュメント");await expect(docs).toHaveAttribute("href","docs/ja/index.html");
  await page.locator("kazoku-language-picker .opener").click();
  await page.locator('kazoku-language-picker [data-v="en"]').click();await expect(docs).toHaveAttribute("href","docs/index.html");
  await page.locator("kazoku-language-picker .opener").click();
  await page.locator('kazoku-language-picker [data-v="ja"]').click();await docs.click();
  await expect(page).toHaveURL("/docs/ja/index.html");
  await expect(page.locator("html")).toHaveAttribute("lang","ja");
 });
}
