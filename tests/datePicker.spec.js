// const {test,expect} = require('@playwright/test');
// test('Date Picker',async({page})=>{
//     await page.goto('https://jqueryui.com/datepicker/');
//     const frame=await page.frame({url:'https://jqueryui.com/resources/demos/datepicker/default.html'});
//     await frame.locator('//*[@id="datepicker"]').fill("4/16/2025");
//     await page.waitForTimeout(5000);
// })

//  const {test,expect} = require('@playwright/test');
// test('Future Date',async({page})=>{
//     await page.goto('https://jqueryui.com/datepicker/');
    
//     const month="december";
//     const year="2026";
//     const f1=await page.frame('https://jqueryui.com/resources/demos/datepicker/default.html')
//     await f1.locator('//*[@id="datepicker"]').click();
//     while(true)
//     {
        
//         const month1=await month1.locator('//*[@class="ui-datepicker-month"]')

//         const year1=await year1.locator('//*[@class="ui-datepicker-year"]');
//         if((month1===month) && (year1==year))
//         {
//             break;
//         }

//         await page.locate('//*[@class="ui-icon ui-icon-circle-triangle-e"]').click();
//         await page.waitForTimeout(5000);
        
//     }

// })
const { test, expect } = require('@playwright/test');

test('Future Date', async ({ page }) => {

    await page.goto('https://jqueryui.com/datepicker/');

    
    const frame = page.frameLocator('.demo-frame');

    const date = "10";

    const dates = await frame.locator("//a[@class='ui-state-default']").all();

    for (const d of dates) {
        if (await d.textContent() === date) {
            await d.click();
            break;
        }
    }
    await page.waitForTimeout(5000);
});