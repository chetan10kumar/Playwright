import {test,expect} from '@playwright/test'
test('Login',async({page})=>{
    await page.goto("https://demoblaze.com/");
    await page.click("#login2");
    await page.fill('#loginusername','ruchika');
    await page.fill('#loginpassword','test123');
    await page.click("button[onclick='logIn()']");


// const logoutLink=await page.locator('//a[normalize-space()="Log out"]');
// await expect(logoutLink).toBeVisible();

     const categoryLink=await page.locator('//*[@id="cat"]').textContent();
   
    await expect (page.getByText(categoryLink)).toBeVisible();
    await page.close();

})