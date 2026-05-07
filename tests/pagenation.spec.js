const {test,expect} = require('@playwright/test');
test("Pagination Table ",async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    const table = await page.locator('#productTable');

    //no of rows and col 
    const col = table.locator('thead tr th');
    const tcol = await col.count();
    console.log("Total Col :- ",tcol);
    expect(tcol).toBe(4);

    const row = table.locator('tbody tr');
    const trow = await row.count();
    console.log("Total Rows :- ",trow);
    expect(trow).toBe(5);


      for (let i=0;i< await row.count();i++){

        const r = row.nth(i);
        const tds = r.locator('td');
        for(let j=0;j<await tds.count();j++){

            const text = await tds.nth(j).textContent();
            console.log(text);
        } 
    }

    let tsum = 0;
    for (let i=0;i<await row.count();i++){
        const r = row.nth(i);
        const tds = r.locator('td');
        const price = await tds.nth(2).textContent();

        const Nprice = parseFloat(price.replace('$', '').trim());

        tsum = tsum + Nprice;
    }
    console.log(tsum);



 
})