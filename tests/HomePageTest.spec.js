const {test,expect}=require('@playwright/test');
test("Home page Test",async ({page})=>{
    await page.goto("https://demoblaze.com/")
    const Title=await page.title();
    console.log("The title of page is"+Title);
    await expect(page).toHaveTitle("STORE")

    
});

