import{test,expect} from '@playwright/test'



test("download file", async({page}) => {
    await page.goto("https://the-internet.herokuapp.com/download")

    const [download]=await Promise.all([
        page.waitForEvent("download"),
        page.click('//a[text()="input.csv"]').click
    ])


    const file="C:/Drivers/Downloads/input.csv"
await download.saveAs(file)
})

