const {test,expect} = require('@playwright/test');

test.skip('Screenshot',async({page})=>{
    await page.goto('https://demoblaze.com/');
    await page.screenshot({path:'tests/screenshots/'+Date.now()+'Homepage.png'});
})

//full page screenshot

test.skip('Full Screenshot',async({page})=>{
    await page.goto('https://demoblaze.com/');
    await page.screenshot({path:'tests/screenshots/'+Date.now()+'Homepage.png',fullPage:true});
})
 
//screen shot particular element

test('Specific screenshot',async({page})=>{
    await page.goto('https://demoblaze.com/');
    await page.locator('//*[@id="login2"]').screenshot({path:'tests/screenshots/'+Date.now()+'Specific.png'});
})