import{test,expect} from '@playwright/test'

// test("handling frames", async({page}) => {
// await page.goto("https://rahulshettyacademy.com/AutomationPractice/")

// const framess=page.frames()

// console.log("count of frame:",await framess.length);

// for(let i of framess){
   //     console.log("frame url :",i.url())
// }

// await expect(page.locator('class="logoClass"')).toBeVisible()

// frame =src,name
// framelocator=attributes

// const frame1=await page.frame({name:"iframe-name"})
// const frame1=await page.frame({url:"https://legacy.rahulshettyacademy.com/"})

// await expect(frame1.locator('(//a[text()="Home"][1])')).toBeVisible()
// await frame1.locator('(//a[text()="Practice"][1])').click()

// })

// test("nested Frame", async({page}) => {
// await page.goto("https://ui.vision/demo/webtest/frames/")

// const child=page.frame({url:"https://ui.vision/demo/webtest/frames/frame_3.html"})
// await child.locator('//input[@name="mytext3"]').fill("playwright")

// const gchild=await child.childFrames()[0]
// await gchild.locator('((//div[@class="AB7Lab Id5V1"])[2]').check()

// await page.pause()

// })

test("nested Frame", async({page}) => {
await page.goto("https://demo.automationtesting.in/Frames.html")

// const parent=await parent.childFrames()
// await parent.locator('//a[@href="#Single"]').check()

const child=page.frame({url:"https://demo.automationtesting.in/SingleFrame.html"})
await child.locator('(//input[@type="text"])[2]').fill("playwright")



})