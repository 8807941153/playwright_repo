import {test, expect}from '@playwright/test'

test("login using css", async ({page}) => {
    await page.goto("https://amazon.com/")

    await page.locator('[id="twotabsearchtextbox"]').fill("iphone")
    await page.locator('[id="nav-search-submit-button"]').click
})

test("login using xpath", async ({page}) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await page.locator('//input[@name="username"]').fill("example@gmail.com")
    await page.locator('//input[@placeholder="Password"]').fill("baski@123")
    await page.locator('//button[normalize-space(text())=" Login "]').click()

    await page.waitForTimeout(3000)

})

test.only("login using built in locators", async ({page}) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await expect(page.getByAltText("company-branding")).toBeVisible()

    await page.getByPlaceholder("Username").fill("Admin")
    await page.getByPlaceholder("Password").fill("admin123")
    await page.getByRole("button", { name: "Login" }).click()

    await page.pause()
})