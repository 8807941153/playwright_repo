import{test,expect} from '@playwright/test'
import logindata from './data/login.json'

// test("get data in json", async({page}) => {

   // await page.setViewportSize({width: 375, height: 665})
    // await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    // await page.locator('//input[@placeholder="Username"]').fill(logindata.username)
    // await page.locator('//input[@placeholder="Password"]').fill(logindata.password)
    // await page.locator('//button[@type="submit"]').click()

    //await page.waitForTimeout(3000)

// })

// test("get data in json", async({page}) => {

   // for(let pageIndex=0; pageIndex<logindata.length; pageIndex++){
        // const page=logindata[pageIndex]

    // await page.setViewportSize({width: 375, height: 665})
    // await page.goto("https://www.saucedemo.com/")

    // test("login one", async({page}) => {

    // await page.locator('//input[@placeholder="Username"]').fill("standard_user")
    // await page.locator('//input[@placeholder="Password"]').fill("secret_sauce")

    // await page.locator('//input[@id="login-button"]').click()

//      })

// test("login two", async({page}) => {

// await page.locator('//input[@placeholder="Username"]').fill("problem_user")
   // await page.locator('//input[@placeholder="Password"]').fill("secret_sauce")
    
    // await page.locator('//input[@id="login-button"]').click()

// })

// test("login three", async({page}) => {

   // await page.locator('//input[@placeholder="Username"]').fill("performance_glitch_user")
    // await page.locator('//input[@placeholder="Password"]').fill("secret_sauce")
    
    // await page.locator('//input[@id="login-button"]').click()

// })

// test("login four", async({page}) => {

   // await page.locator('//input[@placeholder="Username"]').fill("error_user")
    // await page.locator('//input[@placeholder="Password"]').fill("secret_sauce")
    
    // await page.locator('//input[@id="login-button"]').click()

// })

// test("login five", async({page}) => {

    // await page.locator('//input[@placeholder="Username"]').fill("visual_user")
    // await page.locator('//input[@placeholder="Password"]').fill("secret_sauce")
    
    // await page.locator('//input[@id="login-button"]').click()

// })
//}


import {test, expect}from '@playwright/test'
import Orange from './data/hrm'

test("login orangehrm", async({page}) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    

})
