export default class SignInPage {
    // 🔹 Common Elements
    get welcomeBackText() { return $('android=new UiSelector().resourceId("com.budgetly:id/welcomeTitle")'); }
    get emailField() { return $('android=new UiSelector().resourceId("com.budgetly:id/emailEditText")'); }
    get passwordField() { return $('android=new UiSelector().resourceId("com.budgetly:id/passwordEditText")'); }
    get signInButton() { return $('android=new UiSelector().resourceId("com.budgetly:id/signInButton")'); }
    get errorMessage() { return $('android=new UiSelector().resourceId("com.budgetly:id/textinput_error")'); }
    get loadingIndicator() { return $('android=new UiSelector().resourceId("com.budgetly:id/loadingIndicator")'); }
    get dashboardText() { return $('android=new UiSelector().text("Dashboard")'); }

    // 🔹 Forgot Password Elements
    get forgotPasswordLink() { return $('android=new UiSelector().resourceId("com.budgetly:id/forgotPasswordText")'); }
    get resetPasswordText() { return $('android=new UiSelector().text("Reset Your Password")'); }
    get backToSignInButton() { return $('android=new UiSelector().resourceId("com.budgetly:id/backToSignInButton")'); }

    // 🔹 Google Auth
    get googleSignInButton() { return $('android=new UiSelector().resourceId("com.budgetly:id/googleSignInButton")'); }

    // 🔹 Actions
    async waitForSplashScreen() {
        await driver.pause(5000); // simulate splash wait
    }

    async enterEmail(email: string) {
        await this.emailField.setValue(email);
    }

    async enterPassword(password: string) {
        await this.passwordField.waitForDisplayed({ timeout: 10000 });
        await this.passwordField.setValue(password);
    }

    async clearEmail() {
        await this.emailField.clearValue();
    }

    async tapSignIn() {
        await this.signInButton.click();
    }

    async tapForgotPassword() {
        await this.forgotPasswordLink.click();
    }

    async tapBackToSignIn() {
        await this.backToSignInButton.click();
    }

    async tapGoogleSignIn() {
        await this.googleSignInButton.waitForDisplayed({ timeout: 5000 });
        await this.googleSignInButton.click();
    }
}
