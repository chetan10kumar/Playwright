// import {test,expect}  from  '@playwright/test';

// test('test',async({page})=>{
//     await page.goto('https://testautomationpractice.blogspot.com/');
//     await page.goto('#country').selectOption({label:'India'});
    
// })
//Multiple dropdown
//Bootstrap dropdown
//Dynamic dropdown
//Hidden dropdown
import {test,expect} from '@playwright/test';
test('test',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/');
const options=await page.locator('#color options')
const count=await options.count();
console.log(count);
for(let i=0;i<count;i++)
{
    const text=await options.nth(i).textContent();
    console.log(text);
}



await page.locator('#colors').selectOption({value:["Red","Blue","Green","Yellow","Red"]});
});