    import {test,expect} from '@playwright/test';
    test('test',async({page})=>{
       await page.goto('https://demoqa.com/automation-practice-form');
        const single=page.locator('//*[@id="hobbies-checkbox-1"]');
        await single.check();
        await expect (single) .toBeChecked();
        const heck=await (single).isChecked();
        expect (heck).toBeTruthy();
        
        

    });