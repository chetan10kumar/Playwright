/*Locators of all the elements*/
export default class RegisterPage
{
        constructor(page)
        {
            this.page=page;
            const login="//*[@id='login2']"
            const loginUsername="//*[@id='loginusername']";
            const loginPassword="//*[@id='loginpassword']";
            const loginButton="//*[@onclick='logIn()']";
         }
         async registeration()
         {
            await this.page.goto('https://demoblaze.com/');

         }
         async fillRegistertionForm()
         {
            await this.page.locator(this.login).click();
            await this.page.locator(this.loginUsername).fill("Chetan10");
            await this.page.locator(this.loginPassword).fill("chetan1004");
            await this.page.locator(this.loginButton).click();


         }
}

