const{test:base,expect} = require('@playwright/test');
const{LoginPage} = require('./Pages/Login');


const test = base.extend({
    loginPage:async({page},use)=>{
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await use(loginPage);

    },
    loggedPage:async ({loginPage},use)=>{
         await loginPage.login(process.env.APP_USER,process.env.APP_PASS);
          await loginPage.expectLoggedIn(process.env.APP_USER);
          await use(loginPage);

    }

})