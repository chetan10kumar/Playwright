//the test must be failed
const {test,expect}= require('@playwright/test');
test('Video',async({page})=>{
    await page.goto('https://demoblaze.com/');
    await page.locator('//*[@id="login2"]').click();
    await page.locator('//*[@id="loginusername"]').fill('chetan10');
    await page.locator('//*[@id="loginpasswor"]').fill("chetan1004");
})