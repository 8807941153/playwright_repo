# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: table.spec.js >> handling table
- Location: tests\table.spec.js:4:5

# Error details

```
Error: locator.check: Target page, context or browser has been closed
Call log:
  - waiting for locator('//table[@id="productTable"]/tbody/tr/td[text()="Tablet"]/following-sibling::td/child::input')

```

# Test source

```ts
  1  | import{test,expect} from '@playwright/test'
  2  | 
  3  | 
  4  | test("handling table", async({page}) => {
  5  |     await page.goto("https://testautomationpractice.blogspot.com/")
  6  | 
  7  |     const column= await page.locator(' //table[@id="productTable"]/thead/tr/th')
  8  |     const row= await page.locator(' //table[@id="productTable"]/tbody/tr')
  9  | 
  10 |     console.log("Column count:",await column.count());
  11 |     console.log("Row count:",await row.count());
  12 | 
  13 |     // await page.locator(' //table[@id="productTable"]/tbody/tr/td[text()="Tablet "]/following-sibling::td/child::input').check()
  14 | 
  15 |     let arr1=["Smartphone","Tablet","Headphone"]
  16 |     for(let i of arr1){
> 17 |     await page.locator(`//table[@id="productTable"]/tbody/tr/td[text()="${i}"]/following-sibling::td/child::input`).check()
     |                                                                                                                     ^ Error: locator.check: Target page, context or browser has been closed
  18 |     }
  19 | 
  20 |     // const a=await row.filter({
  21 |     // has:page.locator("td"),
  22 |     // hasText: "Tablet "
  23 |     // })
  24 | 
  25 |     // await a.locator('//input[@type="checkbox"]').check()
  26 | 
  27 |     // multiple checkbox
  28 |     // const a=await row.filter({
  29 |     // has:page.locator("td"),
  30 |     // hasText:/Smartphone|Tablet|Headphone/
  31 |     })
  32 | 
  33 |     // const arr=await a.all()
  34 | 
  35 |     // for(let i of arr){
  36 |     // await i.locator('//input[@type="checkbox"]').check()
  37 |     // let text=await i.locator('//td[3]').textContent()
  38 |     // console.log(text);
  39 |     //}
  40 | 
  41 | // })
```