const {test}=require('@playwright/test');
//const LoginPage = require('../page_class/page');
import {readCSV} from '../utils/readCSV';
import Login from '../page_class/login';
//import {Login_excel_data.xls} from 'tests/utils/readExcel.js';
//import  loginData from  '../testData/loginData.json' assert {type:'json'};
const users=readCSV("tests/testData/data.csv");
for (const data of users) {
    test(`login test - ${data.email}`, async ({ page }) => {

        const login = new Login(page);

        await login.navigate();
        await login.goToLogin();
        await login.enterCredentials(data.email, data.password);
        await login.clickLogin();
        await login.verify();

    });
}