const {test,expect} =require('@playwright/test');
test('Alert',async({page})=>{
    await page.goto('https://swisnl.github.io/jQuery-contextMenu/demo.html');
    const pageClick= page.getByText("right click me",{exact:true});
    await pageClick.click({button:"right"});
    const copy=await page.locator('//*[@class="context-menu-list context-menu-root"]/li[3]');
    await copy.click();


})