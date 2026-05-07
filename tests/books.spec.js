const {test,expect}=require('@playwright/test');
test("Book page test",async({page})=>{
    await page.goto("https://books.toscrape.com/");
    const Title=await page.title();
    console.log("The title of page is"+title);
    await expect(page).toHaveTitle("All products | Books to scrape - Sandbox");

});