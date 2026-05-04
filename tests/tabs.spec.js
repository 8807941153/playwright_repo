import{test,expect, chromium} from '@playwright/test'

// test("multipe tabs", async({}) => {

   // const browser=await chromium.launch()
    // const context=await browser.newContext()
    // const page1=await context.newPage()
    // const page2=await context.newPage()

    // await page1.goto("https://www.facebook.com/")

    // console.log(await page1.title());
    // await page1.waitForTimeout(2000)

    // await page2.goto("https://www.rahulshettyacademy.com/")     
    // console.log(await page2.title());
    // await page2.waitForTimeout(2000)
    
// })

// test("multipe tabs", async({}) => {

   // const browser=await chromium.launch()
    // const context=await browser.newContext()
    // const page=await context.newPage()

    //await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    // console.log(await page.title());

    // const [newpage]=await Promise.all([
       // context.waitForEvent("page"),
        // await page.locator('//a[text()="OrangeHRM, Inc"]').click()

    // ])

   // await newpage.waitForLoadState()
    // console.log(await newpage.title());

    // await page.waitForTimeout(2000)
    
// })

// test("page navigation", async({}) => {

   // await page.goto("https://www.facebook.com/")

    // await page.waitForTimeout(2000)

    // await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    //await page.waitForTimeout(2000)

    // await page.goBack()
    // await page.waitForTimeout(2000)

    // await page.goForward()
    // await page.waitForTimeout(2000)
// })

test("multipe tabs", async({}) => {

    const browser=await chromium.launch()
    const context=await browser.newContext()
    const page=await context.newPage()

    await page.goto("https://letcode.in/window")
    console.log(await page.title());

    const [newpage]=await Promise.all([
        context.waitForEvent("page"),
        await page.locator('//button[@id="home"]').click()
    ])

    await newpage.waitForLoadState()
    console.log(await newpage.title());

    await page.waitForTimeout(2000)
    
})
