import {test, expect} from '@playwright/test'

test("login using css", async ({page}) => {
    await page.goto("https://www.facebook.com/")

    await page.locator('[name="email"]').fill("example@gmail.com")
    await page.locator('[name="pass"]').fill("password")
    await page.locator('[name="login"]').click()

})

test("login using xpath", async ({page}) => {
    await page.goto("https://www.facebook.com/")

    await page.locator('//input[@name="email"]').fill("example@gmail.com")
    await page.locator('//input[@type="password"]').fill("password")
    await page.locator('//span[text()="Log in"]').click()

    await page.waitForTimeout(5000)

})

test.only("login using xpath", async ({page}) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await page.locator('//input[@name="username"]').fill("example@gmail.com")
    await page.locator('//input[@placeholder="Password"]').fill("baski@123")
    await page.locator('//button[normalize-space(text())=" Login "]').click()

    await page.waitForTimeout(3000)

})