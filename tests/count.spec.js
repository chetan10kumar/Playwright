const {test,expect} = require('@playwright/test');
test('Count',async({page})=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList');
    await page.locator()
})      