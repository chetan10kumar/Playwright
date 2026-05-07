import {test,expect} from '@playwright/test';
import RegisterPage from '../page_class/page' ;
import {register} from 'node:module';
test('User registeration',async({page})=>{
        const register=new RegisterPage(page);
        await register.registeration();
        await register.fillRegisterationForm();
})