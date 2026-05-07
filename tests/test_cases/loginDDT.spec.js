const {test}=require('@playwright/test');
const LoginPage = require('../page_class/page');
import  loginData from  '../testData/loginData.json' assert {type:'json'};

for (const data of loginData) {
    test(`login test - ${data.email}`, async ({ page }) => {

        const login = new Login(page);

        await login.navigate();
        await login.goToLogin();
        await login.enterCredentials(data.email, data.password);
        await login.clickLogin();
        await login.verifyLoginSuccess();

    });
}