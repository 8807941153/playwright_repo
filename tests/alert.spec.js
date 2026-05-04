import{test,expect} from '@playwright/test'

// test("simple alert", async({page}) => {
   // await page.goto("https://testautomationpractice.blogspot.com/")

    // page.on('dialog',async alert=>{
       // console.log(alert.type());
        // console.log(alert.message());
        // expect(alert.message()).toBe("I am an alert box!")

        // await alert.accept()
        // })

    // await page.locator('//button[@id="alertBtn"]').click()

    // await page.waitForTimeout(3000)
// })

// test("confirmation alert", async({page}) => {
   // await page.goto("https://testautomationpractice.blogspot.com/")

    // page.on('dialog',async confirmalert=>{
       // console.log(confirmalert.type());
        // console.log(confirmalert.message());
        // expect(confirmalert.message()).toBe("Press a button!")

        // await confirmalert.accept()
        // await confirmalert.dismiss()
        // })

    // await page.locator('//button[@id="confirmBtn"]').click()
    // await expect(page.locator('//p[@id="demo"]')).toHaveText("You pressed OK!")
    // await expect(page.locator('//p[@id="demo"]')).toHaveText("You pressed Cancel!")

    // await page.waitForTimeout(3000)
// })

test("prompt alert", async({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/")

    page.on('dialog',async prompt=>{
        console.log(prompt.type);
        console.log(prompt.message);
        // await prompt.accept("playwright")
        await prompt.dismiss()
        
        
    })

await page.click('//button[@id="promptBtn"]')
// await expect (page.locator('//p[@id="demo"]')).toHaveText("Hello playwright! How are you today?")
await expect(page.locator('//p[@id="demo"]')).toHaveText("User cancelled the prompt.")
await page.pause()
})