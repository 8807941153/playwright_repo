import{test,expect} from '@playwright/test'

test("screenshot", async({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.screenshot({path:"tests/screenshot/"+"automation.png"})
    await page.screenshot({path:"tests/screenshot/"+"fullpage.png", fullPage:true})
    await page.locator('(//div[@class="foot section"])[1]').screenshot({path:"tests/screenshot/"+"form.png"})
    await page.locator('(//div[@class="widget-content"])[5]]').screenshot({path:"tests/screenshot/"+"main.png"})


})