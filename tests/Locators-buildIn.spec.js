import {expect, test} from '@playwright/test'

test('BuildInLocators', async({page}) =>{

    await page.goto("https://www.qafeast.com/demo")

    //getByAltText - Inside the image element

    const Image  = await page.getByAltText('logo')

    //Assertion - Verify it's or not

    await expect(Image).toBeVisible();

    //getByRole - e.g., checkbox

    await page.getByRole('listitem').filter({hasText:'Checkbox'}).click() //user hasText if only knnow partial text 

    await page.getByRole('checkbox', {name:"Summary report"}).click() // user name object if we enter accurate text

    //getByText 

    const settings = await page.getByText('Tools')

    await expect(settings).toBeVisible()



})