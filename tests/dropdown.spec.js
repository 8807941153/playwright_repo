import{test,expect} from '@playwright/test'




test("multi-select dropdown", async({page}) => {
    await page.goto("https://letcode.in/dropdowns")

    await page.locator('//select[@id="lang"]').selectOption({index:4})
    await page.pause()
})