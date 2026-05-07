// const {test,expect} = require('@playwright/test');
// test('Static table',async({page})=>{
//     await page.goto('https://testautomationpractice.blogspot.com/');
//     const table=await page.locator('//*[@name="BookTable"]');
//     const col=page.locator("tbody tr th");
//     const col_count=await col.count();
//     console.log("Count of columns:",col_count);
//     expect(col_count).toBe(4);

//     const row=table.locator("tbody tr");
//     const row_count=await row.count();
//     console.log("Count of rows:",row_count);
//     expect(row_count).toBe(7);

//     for(let i=0;i<await row.count();i++)
//     {
//         const r=row.nth(i);
//         const tds=r.locator('td');
//         for(let j=0;j<await tds.count();j++)
//         {
//             const text=await tds.nth(j).textContent();
//             if(text==="Animesh")
//             {
//                 const price=await tds.nth(3).textContent();
//                 const bookname=await tds.nth(0).textContent();
//                 console.log(price);
//                 console.log(bookname);
//             }
//         }
//     }
//     var total_price=0;
//     for(let i=1;i<await row.count();i++)
//     {
//         const row=rows.nth(i);
//         const tds=rows.locator("td");
//         const priceText=await tds.nth(3).textContent();
//         const price=parseInt(priceText);
//         console.log(price);
//         total_price=total_price+price;
//     }

// })
const {test,expect} = require('@playwright/test');
test('TABLE',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');
    const table=await page.locator('//*[@name="BookTable"]');
    //No of colums
    const columns=table.locator("tbody tr th");
    const columns_count=await columns.count();
    console.log("Number of columns in a table:",columns_count);
    await expect(columns_count).toBe(4);

    //No of rows
    const rows=table.locator("tbody tr");
    const row_count=await rows.count();
    console.log("Number of rows in a table",row_count);
    await expect (row_count).toBe(7);
    for(let i=0;i<await row.count();i++)
     {
         const r=row.nth(i);
         const tds=r.locator('td');
        for(let j=0;j<await tds.count();j++)
        {
            const text=await tds.nth(j).textContent();
           if(text==="Animesh")
            {
                 const price=await tds.nth(3).textContent();
                const bookname=await tds.nth(0).textContent();
                 console.log(price);
                console.log(bookname);
            }
        }
    }


})