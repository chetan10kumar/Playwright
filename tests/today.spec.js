const {test,expect} = require('@playwright/test');
test('Hover',async({page})=>{
    await page.goto('https://tutorialsninja.com/demo/');
    const laptops=await page.locator('//*[@class="nav navbar-nav"]/li[2]');
    await laptops.hover();
    await page.waitForTimeout(3000);
    const windows=await page.locator('//*[@class="nav navbar-nav"]/li[2]//*[@class="list-unstyled"]/li[2]/a');
   
    await windows.click();
     await page.waitForTimeout(2000);

})