const {test,expect} = require('@playwright/test');
test('Match',async({page})=>{
    await page.goto('https://www.w3schools.com/TAgs/tryit.asp?filename=tryhtml5_ev_ondblclick3');
    await page.locator('//*[@id="field1"]').fill("Chetan");
    await page.locator('//*[@ondblclick="myFunction()"]')

    const field1=await page.locator('//*[@value="Hello World!"]');
    const field2=await page.locator('//*[@id="field2"]');
    await expect(field1).toBe(field2);


})