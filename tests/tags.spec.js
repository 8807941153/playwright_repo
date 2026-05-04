import{test,expect} from '@playwright/test'

test("first test @reg", async() => {
    console.log("first test executed successfully");
})

test("second test @reg", async() => {
    console.log("second test executed successfully");
})

test("third test @reg", async() => {
    console.log("third test executed successfully");
})

test("fourth test @reg @smoke", async() => {
    console.log("fourth test executed successfully");
})

test("fifth test @smoke", async() => {
    console.log("fifth test executed successfully");
})