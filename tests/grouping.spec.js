/*  Describe is used to group the test*/
const {test,expect} = require('@playwright/test');
test.afterAll("af",async()=>{
    console.log("This is after all");
})
test.beforeAll("bf",async()=>{
    console.log("This is before all");
})
test.beforeEach("be",async()=>{
    console.log("This is before each");
 })
 test.afterEach("ae",()=>{
    console.log("This is after each");
 })
test.describe("Group1",async()=>{
    test('test 1',({page})=>{
    console.log("Test 1");
})

test('test 2',({page})=>{
    console.log("Test 2");
})

})




test.describe("Group 2",async()=>{

test('test 3',({page})=>{
    console.log("Test 3");
})

test('test 4',({page})=>{
    console.log("Test 4");
})


});