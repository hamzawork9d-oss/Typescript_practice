import SignInPage from '../pageobjects/Sign_in.page.ts';

describe('Sign In & Splash screen test cases', () => {
    const signInPage = new SignInPage();

    it('should transition from Splash Screen to Welcome Back screen', async () => {
        await signInPage.waitForSplashScreen();
        await expect(signInPage.welcomeBackText).toBeDisplayed();
    });

    it('should show error and keep "Sign In" button disabled for invalid email format', async () => {
        await expect(signInPage.welcomeBackText).toBeDisplayed();

        await signInPage.enterEmail("1234@");
        await signInPage.passwordField.click(); // Tap outside
        await expect(signInPage.errorMessage).toBeDisplayed();

        await expect(signInPage.signInButton).not.toBeEnabled();
        await signInPage.clearEmail();
    });

    it('should enable "Sign In" button when valid email and password are entered', async () => {
        await expect(signInPage.welcomeBackText).toBeDisplayed();

        await signInPage.enterEmail('pakistan123@gmail.com');
        await signInPage.enterPassword('hamza1436');

        await expect(signInPage.signInButton).toBeEnabled();
    });

    it('should navigate to the password reset screen when "Forgot Password?" link is tapped', async () => {
        await expect(signInPage.welcomeBackText).toBeDisplayed();
        await signInPage.tapForgotPassword();

        await expect(signInPage.resetPasswordText).toBeDisplayed();
    });

    it('should navigate back to the sign-in screen when "Back to Sign In" button is tapped', async () => {
        await expect(signInPage.resetPasswordText).toBeDisplayed();
        await signInPage.tapBackToSignIn();

        await expect(signInPage.welcomeBackText).toBeDisplayed();
    });

    /*it('should initiate Google authentication flow when user taps Continue with Google', async () => {
        await signInPage.tapGoogleSignIn();
        await driver.pause(3000);

        const currentActivity = await driver.getCurrentActivity();
        console.log("Current Activity:", currentActivity);

        // Example: pick the first Google account (if shown)
        const account = await $('android=new UiSelector().className("android.widget.TextView").index(0)');
        if (await account.isDisplayed()) {
            await account.click();
        }
    });*/

    it('should sign in successfully with valid credentials', async () => {
        await expect(signInPage.welcomeBackText).toBeDisplayed();

        await signInPage.enterEmail('test@budgetly.com');
        await signInPage.enterPassword('Test1234');
        await signInPage.tapSignIn();

        await signInPage.loadingIndicator.waitForDisplayed({ timeout: 5000 });
        await signInPage.loadingIndicator.waitForDisplayed({ reverse: true, timeout: 10000 });

        await expect(signInPage.dashboardText).toBeDisplayed();
    });
});
