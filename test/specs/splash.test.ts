
describe('Splash Screen and Sign Up Screen', () => {

    describe('Splash screen test cases', () => {
        it('should transition from Splash Screen to Welcome Back screen', async () => {
            // Step 1: Launch the app (happens automatically via capabilities)

            // Step 2: Wait for splash screen (2-3 seconds)
            await driver.pause(3000);  // 3 seconds delay

            // Step 3: Check if "Welcome Back" screen is displayed
            const welcomeBackText = await $('android=new UiSelector().text("Welcome Back")');
            const isDisplayed = await welcomeBackText.isDisplayed();

            // Assert it is visible
            expect(isDisplayed).toBe(true);
        });
    });


    describe('Test Cases of Sign Up Screen', () => {
        it('should navigate to the account creation screen when "Sign up" is tapped', async () => {
            // Step 1: Ensure app is on "Welcome Back" screen
            const welcomeBackText = await $('android=new UiSelector().text("Welcome Back")');
            await expect(welcomeBackText).toBeDisplayed();

            // Step 2: Tap the "Sign up" link at the bottom of the screen
            const signUpLink = await $('android=new UiSelector().resourceId("com.budgetly:id/signUpText")');
            await signUpLink.click();

            // Step 3: Verify navigation to "Create Your Account" screen
            const createAccountText = await $('android=new UiSelector().text("Create Your Account")');
            await expect(createAccountText).toBeDisplayed();
        });

        it('should have "Sign in" button disabled when email and password fields are empty', async () => {
            // Ensure app is on "Welcome Back" screen
            const welcomeBackText = await $('android=new UiSelector().text("Create Your Account")');
            await expect(welcomeBackText).toBeDisplayed();

            // Locate the email and password fields (adjust selectors as needed)
            const emailField = await $('android=new UiSelector().resourceId("com.budgetly:id/emailEditText")');
            const passwordField = await $('android=new UiSelector().resourceId("com.budgetly:id/passwordEditText")');

            // Ensure fields are empty
            await expect(await emailField.getText()).toBe('Email');
            await expect(await passwordField.getText()).toBe('Password');

            // Locate the "Sign in" button
            const createAccountButton = await $('android=new UiSelector().resourceId("com.budgetly:id/signUpButton")');

            // Assert the button is disabled (not clickable)
            await createAccountButton.scrollIntoView();
            const isEnabled = await createAccountButton.isEnabled();
            expect(isEnabled).toBe(false);
        });

        it('should have "Create Account" button disabled when all fields are empty', async () => {
            // Ensure app is on "Create Your Account" screen
            const createAccountText = await $('android=new UiSelector().text("Create Your Account")');
            await expect(createAccountText).toBeDisplayed();

            // Locate the "Create Account" button
            const createAccountButton = await $('android=new UiSelector().resourceId("com.budgetly:id/signUpButton")');

            // Scroll into view if needed
            await createAccountButton.scrollIntoView();

            // Assert the button is disabled (not clickable)
            const isEnabled = await createAccountButton.isEnabled();
            expect(isEnabled).toBe(false);
        });

    });


