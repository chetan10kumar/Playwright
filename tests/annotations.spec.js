 const {test,expect} = require('@playwright/test');
// test.skip('Test 1',({page})=>{
//     console.log("This is test 1");
// })
// test('Test 2',({page})=>{
//     console.log("This is test 2");
// })

// test('Test 3',async({page,browserName})=>{
//     console.log("THis is test 3");
//     if(browserName==="webkit")
//     {
//         test.skip();
//     }
// })

//fixme
// test('test6',async({page})=>{
//     test.fixme();
//     console.log("Test 6");
// })

//fail 
// test('Test 7',async({page})=>{
//     test.fail();   //expected
//     console.log("This is test 7...");
//     expect(1).toBe(2);
// })

//fail for browser
// test('test 7',async({page,browserName})=>{
//     console.log("Test 7");
//     if(browserName==="firefox")
//     {
//         test.fail();
//     }
// })
/*1.).only 2.) .describe 3.) .skip 4.) slow 5.) .fail*/
