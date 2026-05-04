import{test,expect} from '@playwright/test'

test.describe("group_1 ",async () => {

    test("first test", async({page}) => {
        console.log("first test executed successfully");
        
    })

    test("second test", async({page}) => {
        console.log("second test executed successfully");
        
    })
})

test.describe("group_2 ",async () => {

    test("third test", async({page}) => {
        console.log("third test executed successfully");
        
    })

    test("fourth test", async({page}) => {
        console.log("fourth test executed successfully");
        
    })

    test("fifth test", async({page}) => {
        console.log("fifth test executed successfully");
        
    })
})