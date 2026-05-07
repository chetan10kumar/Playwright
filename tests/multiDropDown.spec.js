import {test,expect} from '@playwright/test';
test('test',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/');
const options=await page.locator('#colors option')
const count=await options.count();
console.log(count);
for(let i=0;i<count;i++)
{
    const text=await options.nth(i).textContent();
    console.log(text);
}
const texts=await page.locator('#colors option');
const hasBlue=text.includes('Blue');
expect(hasblue).toBeTruthy();

});






