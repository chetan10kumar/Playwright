/*Tags are used to filter the test among various tests and execute them based on tag name*/
const {test,expect} = require('@playwright/test');
test('Test 1',async({page})=>{
    console.log("This it test one...");
})
test('Test1@sanity',async({page})=>{
    console.log("This is test two...");
})      
test('Test2@sanity',async({page})=>{
    console.log("This is third test...");
})
test('Test3@sanity',async({page})=>{
    console.log("This is fourth test...");
})
test('Test4@reg',({page})=>{
    console.log("This is fifth test...");
})
test('Test5@sanity@reg',async({page})=>{
    console.log("This is sixth test...")
})