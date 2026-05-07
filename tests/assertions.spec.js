const {test,expect}=require('@playwright/test');
test('Assertion Title',async({page})=>{
    await page.goto('https://demo.nopcommerce.com/register');
    const title=await page.title();
    await expect(page).toHaveTitle('nopCommerce demo store. Register');
    console.log("Title of the page",title);
})