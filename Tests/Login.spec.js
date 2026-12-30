const{test,expect,chromium} = require('@playwright/test');
const browser = await chromium.launch();
const context = await browser.newContext();
const page = await context.newPage();

test.describe('Demoblaze login', () =>{
    test('valid user can log in', async ({ loginPage }) => {
    await loginPage.login(USER, PASS);
    await loginPage.expectLoggedIn(USER);
  });


   test('wrong password shows alert', async ({ loginPage }) => {
    const message = await loginPage.loginExpectingAlert(USER, 'wrong_password_123');
    expect(message).toBe('Wrong password.');
  });
})


