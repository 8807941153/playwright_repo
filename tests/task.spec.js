import{test,expect} from '@playwright/test'

test("assertion", async({page}) => {
    await page.goto("https://practicetestautomation.com/practice-test-login/")

    await expect(page).toHaveURL("https://practicetestautomation.com/practice-test-login/")
    

    await page.locator('//input[@id="username"]').fill(student)
    await page.expect('//input[@id="username"]').toHaveURL
    await page.locator('//input[@id="password"]').fill(Password123)
    await page.expect('//input[@id="password"]').toHaveURL

    await page.locator('//button[@id="submit"]').click()
    await page.expect('//button[@id="submit"]').toHaveURL

    await page.pause()

})

test("assertion", async({page}) => {
    await page.goto("https://practicetestautomation.com/practice-test-login/")

})


