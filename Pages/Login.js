
class LoginPage {
    constructor(page){
        this.page = page;
        this.loginLink = page.locator('');
        this.modal = page.locator('');
        this.username = page.locator('');
        this.password = page.locator('');
        this.loginButton = page.locator('');
        this.welcomeText = page.locator('');
        this.logoutLink = page.locator('');
        
        
    }

    async goto(){
        await this.page.goto('/')
    }

    async OpenLoginModel(){
        await this.loginLink();
        await expect(this.modal).toBeVisible();
    }

    async login(username,password){
        await this.OpenLoginModel();
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();

    }

    //Login that is expected to fail :returns the alert message 
    async loginExpectingAlert(username,passwword){
        await this.OpenLoginModel();
        await this.username.fill(username);
        await this.password.fill('password');

        const dialogPromise = this.pagewaitForEvent('dialog');
        await this.loginButton.click();
        const dialog = await dialogPromise;
        const message = dialog.message();
        await dialog.accept();
        return message;
    }
    async expectLogedIn(username){
        await expect(this.welcomeText).toHaveText('Welcome ${username}');
        await expect(this.logoutLink).toBeVisible();
    }

    async logOut(){
        await this.logoutLink.click();
        await expect(this.loginLink).toBeVisible();
    }
    }

    module.exports ={LoginPage}
