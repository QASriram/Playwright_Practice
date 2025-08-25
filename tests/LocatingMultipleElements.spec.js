import {test, expect} from '@playwright/test'
import { link } from 'fs'

test('Locate Multiple Elements', async({page})=>{

    await page.goto("https://www.qafeast.com/demo")

    await page.getByRole('listitem').filter({hasText:'Hyperlink'}).click()

   page.waitForSelector(".hyperlink-wrap > a") //wait for visiblity of element, so it will not fail if it takes long time to load

    const hyperlinks = await page.$$(".hyperlink-wrap > a")

    for (const link of hyperlinks){
       const linktext =  await link.textContent()
       console.log(linktext)
    }
})