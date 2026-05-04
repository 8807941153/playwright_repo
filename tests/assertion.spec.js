import{test,expect} from '@playwright/test'

test("assertion", async({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/")

    await expect(page).toHaveURL("https://testautomationpractice.blogspot.com/")
    await expect(page).toHaveTitle("Automation Testing Practice")

    await expect(page.locator('//span[contains(text(),"Playwright")]')).toBeVisible()
    await expect(page.locator('//span[contains(text(),"Playwright")]')).toHaveText("For Selenium, Cypress & Playwright")
    await expect(page.locator('//span[contains(text(),"Playwright")]')).toContainText("Selenium")

    await expect(page.locator('//input[@id="name"]')).toBeEmpty()
    await page.locator('//input[@id="name"]').fill("selenium")
    await expect(page.locator('//input[@id="name"]')).toHaveValue('selenium')

    
})

test.only("assertion", async({page}) => {
    await page.goto("https://practicetestautomation.com/practice-test-login/")

    await expect(page).toHaveURL("https://practicetestautomation.com/practice-test-login/")
    await expect(page).toHaveTitle("Test Login | Practice Test Automation")

    await expect(page.locator('//input[@id="username"]')).toBeEnabled("student")
    await expect(page.locator('//input[@id="password"]')).toBeEnabled("Password123")
    await expect(page.locator('//button[@id="submit"]')).toBeEnabled()
    await page.locator('//button[@id="submit"]').click()

    await expect(page.locator('//input[@id="username"]')).toBeEmpty()
    await page.locator('//input[@id="username"]').fill(student)
    

})

