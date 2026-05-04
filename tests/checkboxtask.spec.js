import{test,expect} from '@playwright/test'


test.only("radio button", async({page}) => {
    await page.goto("https://letcode.in/radio")

    await page.locator('//div[normalize-space(text()=" Yes ")]/following-sibling::div//input[@id="one"]').check()
    await expect(page.locator('//div[normalize-space(text()=" Yes ")]/following-sibling::div//input[@id="one"]').toBeChecked)()

    await page.pause()
})