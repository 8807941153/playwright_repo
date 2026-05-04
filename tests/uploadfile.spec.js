import{test,expect} from '@playwright/test'



test("upload single file", async({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.locator('//input[@id="singleFileInput"]').setInputFiles("C:/Users/SRILATHA/Pictures/Screenshots")

    await page.locator('//button[@type="submit"]').click()

    await expect(page.locator('//p[@id="singleFileStatus"]')).toContainText("Single file selected: Screenshot")

    await page.pause()

})

test.only("upload single file", async({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.locator('//input[id="multipleFilesInput"]').setInputFiles(["D:\Downloads\Screenshot_20230228_103419.png","D:\Downloads\Screenshot_20230228_103227.png")]

    await page.click('//input[@id="multipleFilesInput"]/folowing-sibing::button[@type="submit"]')

    await page.pause()
})

