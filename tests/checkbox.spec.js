import {test, expect}from '@playwright/test'

test("radio button", async({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.locator('//input[@id="male"]').check()
    await expect(page.locator('//input[@id="male"]')).toBeChecked()

    await page.pause()

})

test("checkbox", async({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.locator('//input[id="monday"]').check()
    await expect(page.locator('//input[id="monday"]')).toBeChecked()

    await page.waitForTimeout(3000)

})

test("multiple checkbox", async({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/")

    const locat=['//input[@id="sunday"]','//input[@id="tuesday"]','//input[@id="thursday"]','//input[@id="saturday"]']

    for(let i of locat){
        await page.locator(i).check()

    }

    await page.pause()

})

test.only("radio button", async({page}) => {
    await page.goto("https://letcode.in/radio")

    await page.locator('//input[@id="yes"]').check()
    await expect(page.locator('//input[@id="yes"]')).toBeChecked()

    await page.pause()

})