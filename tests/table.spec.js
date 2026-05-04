import{test,expect} from '@playwright/test'


test("handling table", async({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/")

    const column= await page.locator(' //table[@id="productTable"]/thead/tr/th')
    const row= await page.locator(' //table[@id="productTable"]/tbody/tr')

    console.log("Column count:",await column.count());
    console.log("Row count:",await row.count());

    // await page.locator(' //table[@id="productTable"]/tbody/tr/td[text()="Tablet "]/following-sibling::td/child::input').check()

    let arr1=["Smartphone","Tablet","Laptop"]
    for(let i of arr1){
    await page.locator(`//table[@id="productTable"]/tbody/tr/td[text()="${i}"]/following-sibling::td/child::input`).check()
    }

    // const a=await row.filter({
    // has:page.locator("td"),
    // hasText: "Tablet "
    // })

    // await a.locator('//input[@type="checkbox"]').check()

    // multiple checkbox
    // const a=await row.filter({
    // has:page.locator("td"),
    // hasText:/Smartphone|Tablet|Headphone/
    })

    // const arr=await a.all()

    // for(let i of arr){
    // await i.locator('//input[@type="checkbox"]').check()
    // let text=await i.locator('//td[3]').textContent()
    // console.log(text);
    //}

// })