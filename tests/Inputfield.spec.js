
// const {test, expect} = require("@playwright/test")
import {test, expect} from '@playwright/test'

test('Input fields', async ({page})=>{
await page.goto("https://www.qafeast.com/demo")

//verify the visibility of the element

//Create a variable for the element what we want to verify
const TesxtPage = await page.locator("//h2[.='Textbox']")

//verify the visibility - using expect function
await expect(TesxtPage).toBeVisible()

await page.locator('//label[.="Editable Text box:"]/following-sibling::input').fill('Sample text message') 
await page.pause()
await page.locator('//label[.="Editable Text box:"]/following-sibling::input').clear()
})