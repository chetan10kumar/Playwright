const {test,expect} = require('@playwright/test');
test('Frame',async({page})=>{
    await page.goto('https://ui.vision/demo/webtest/frames/');
    const frames=page.frames();
    console.log("Frames",frames.length);
    const frame1=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'});
    await frame1.fill('//*[@name="mytext1"]',"Hii");
    const frame2=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_2.html'});
    await frame2.fill('//*[@name="mytext2"]',"Chetan");
    const frame4=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_4.html'});
    await frame4.fill('//*[@name="mytext4"]',"Good morning");
    const frame5=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_5.html'});
    await frame5.fill('//*[@name="mytext5"]',"Lavi");
    const frame3=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3.html'});
    const childFrame=frame3.childFrames();
    console.log(childFrame.length);
    await childFrame[0].locator('//*[@id="i9"]').check();
    await childFrame[0].locator('//*[@id="i21"]').check();


})