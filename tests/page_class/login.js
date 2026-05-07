import {expect} from '@playwright/test'
export default class Login{
    constructor(page){
        this.page = page

        this.Myaccount="//*[@id='top-links']/ul/li[2]/a"
        this.loginclick="//*[@id='top-links']/ul/li[2]/ul/li[2]/a"
        this.email="//*[@id='input-email']"
        this.password="//*[@id='input-password']"
        this.Login="//*[@id='content']/div/div[2]/div/form/input"
    }    
    async navigate(){
        await this.page.goto("https://tutorialsninja.com/demo/index.php?route=common/home")
    }
    async goToLogin(){
        await this.page.locator(this.Myaccount).click()
        await this.page.locator(this.loginclick).click()
    }
    async enterCredentials(email,password){
        await this.page.locator(this.email,email)
        await this.page.locator(this.password,password)
    }
    async clickLogin(){
        await this.page.locator(this.Login).click()
    }
    async verify(){
        await expect(this.page).toHaveURL('https://tutorialsninja.com/demo/index.php?route=account/account')
    }
}