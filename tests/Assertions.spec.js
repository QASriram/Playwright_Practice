import {test, expect} from '@playwright/test'

test('Assertions', async ({page})=>{

// Page has UR

await page.goto("https://www.qafeast.com/demo")

await expect(page).toHaveURL("https://www.qafeast.com/demo")

// Page has Title
await expect(page).toHaveTitle("Test Automation Practice Site | Selenium Automation Practice Site | Playwright Automation Practice Site")

//Element or field is enabled or not

const inputField = await page.locator('//label[.="Editable Text box:"]')
await expect(inputField).toBeEnabled()

const disabledTextbox = page.getByRole('textbox', { name: 'Not Editable Text box:' });
await expect(disabledTextbox).toBeDisabled()

//verify this element has a attribute
await expect(disabledTextbox).toHaveAttribute('disabled', 'true')


//verify input field had value
await inputField.fill('Sriram')
await expect(inputField).toHaveValue('Sriram')


//Checkbox verification 

    await page.getByRole('listitem').filter({hasText:'Checkbox'}).click()
   const CheckboxOne =  await page.getByRole('checkbox', {name:"Summary report"})

   await CheckboxOne.check()
   await expect(CheckboxOne).toBeChecked()

   const CheckboxTwo = await page.getByRole('checkbox', {name:"Detailed report"})
   await expect(CheckboxTwo).not.toBeChecked()


   // tohaveCount in a element e.g., dropdown

   await page.getByRole('listitem').filter({hasText:'Dropdown'}).click()
   const CountryDropdown = await page.locator('select[name="countryname"] option')
   await expect(CountryDropdown).toHaveCount(264)



})