import OnboardingWelcomePage from '../pageobjects/Onboarding_welcome.page';

describe("Onboarding - Welcome Screen", () => {
    // Initialize the OnboardingWelcomePage object 
    const onboardingWelcomePage = new OnboardingWelcomePage();
    it("should display all elements correctly on Welcome screen", async () => {
        // Step 0: Relaunch the app
        await driver.activateApp("com.budgetly");
        await driver.pause(3000); // wait for app to load

        // Step 1: Ensure we are on the "Welcome Back" screen
        const welcomeBackText = await $('android=new UiSelector().resourceId("com.budgetly:id/welcomeTitle")');
        await expect(welcomeBackText).toBeDisplayed();

        // Step 2: Enter valid email
        const emailField = await $('android=new UiSelector().resourceId("com.budgetly:id/emailEditText")');
        await emailField.click();
        await emailField.setValue("test@budgetly.com"); // 🔑 replace with test email

        // Step 3: Enter valid password
        const passwordField = await $('android=new UiSelector().resourceId("com.budgetly:id/passwordEditText")');
        await passwordField.click();
        await passwordField.setValue("Test1234"); // 🔑 replace with test password

        // Step 4: Tap "Sign In" button
        const signInButton = await $('android=new UiSelector().resourceId("com.budgetly:id/signInButton")');
        await expect(signInButton).toBeEnabled();
        await signInButton.click();

        // Step 5: Verify loading indicator
        const loadingIndicator = await $('android=new UiSelector().resourceId("com.budgetly:id/progressBar")');
        await expect(loadingIndicator).toBeDisplayed();

        // Step 6: Verify navigation to onboarding screen

        await expect(onboardingWelcomePage.welcomeText).toBeDisplayed();
        // Verify app logo
        await expect(onboardingWelcomePage.appLogo).toBeDisplayed();

        // Verify welcome title
        await expect(onboardingWelcomePage.welcomeText).toBeDisplayed();

        // Verify subtitle
        await expect(onboardingWelcomePage.subtitleText).toBeDisplayed();

        // Verify Get Started button
        await expect(onboardingWelcomePage.getStartedButton).toBeDisplayed();

        // Verify Skip link
        await expect(onboardingWelcomePage.skipButton).toBeDisplayed();
    });

    it('should display app logo correctly on Welcome screen', async () => {
        await expect(onboardingWelcomePage.appLogo).toBeDisplayed();
        await driver.pause(1000);
    });

    it('should display correct title and subtitle text on Welcome screen', async () => {
        await expect(onboardingWelcomePage.welcomeText).toHaveText('Welcome to Budgetly');
        await expect(onboardingWelcomePage.subtitleText).toHaveText('Your AI-powered personal finance companion');
        await driver.pause(2000);
    });

    it('should navigate away when Skip button is tapped', async () => {
        await expect(onboardingWelcomePage.skipButton).toBeDisplayed();
        await onboardingWelcomePage.skipButton.click();
        await driver.pause(2000); // wait for navigation
        await expect(onboardingWelcomePage.dialogTitle).toBeDisplayed();
        await expect(onboardingWelcomePage.dialogMessage).toBeDisplayed();
        await expect(onboardingWelcomePage.dialogPositiveButton).toBeDisplayed();
        await expect(onboardingWelcomePage.dialogNegativeButton).toBeDisplayed();
        // Dismiss the dialog for next tests
        await onboardingWelcomePage.dialogNegativeButton.click();
        await driver.pause(1000); // wait for dialog to close

    });

    it('should navigate to Value Proposition screen when "Get Started" is tapped', async () => {
        // Step 1: Tap on "Get Started" button
        await expect(onboardingWelcomePage.getStartedButton).toBeDisplayed();
        await onboardingWelcomePage.getStartedButton.click();
        //await driver.pause(2000); // wait for navigation
        // Step 2: Verify navigation to Value Proposition screen
        await expect(onboardingWelcomePage.valuePropText).toBeDisplayed();
    });

    it("should display all elements correctly on the Value Proposition screen", async () => {
        await expect(onboardingWelcomePage.valuePropText).toBeDisplayed();
        await expect(onboardingWelcomePage.aiinsightcard).toBeDisplayed();
        await expect(onboardingWelcomePage.aiinsighticon).toBeDisplayed();
        await expect(onboardingWelcomePage.aiinsightdesc).toBeDisplayed();
        await expect(onboardingWelcomePage.budgetcard).toBeDisplayed();
        await expect(onboardingWelcomePage.budgeticon).toBeDisplayed();
        await expect(onboardingWelcomePage.budgetdesc).toBeDisplayed();
        await expect(onboardingWelcomePage.goalcard).toBeDisplayed();
        await expect(onboardingWelcomePage.goalicon).toBeDisplayed();
        await expect(onboardingWelcomePage.goaldesc).toBeDisplayed();
        await expect(onboardingWelcomePage.continuebutton).toBeDisplayed();
        await expect(onboardingWelcomePage.backbutton).toBeDisplayed();
        await driver.pause(2000);
    });
    it ('should navigate correctly using Back and Continue buttons on Value Proposition screen', async () => {
        // Tap Back button and verify navigation to Welcome screen
        await onboardingWelcomePage.backbutton.click();
        await driver.pause(2000); // wait for navigation
        await expect(onboardingWelcomePage.welcomeText).toBeDisplayed();
        await onboardingWelcomePage.getStartedButton.click();
        await driver.pause(2000); // wait for navigation
        await expect(onboardingWelcomePage.valuePropText).toBeDisplayed();

    });

    it ('should navigate to next onboarding screen when Continue button is tapped', async () => {
        await onboardingWelcomePage.continuebutton.click();
        await driver.pause(2000); // wait for navigation
        await expect(onboardingWelcomePage.AItransparencyTitle).toBeDisplayed();
    });

    it("should display all elements correctly on the AI Transparency screen", async () => {
        await expect(onboardingWelcomePage.AItransparencyTitle).toHaveText("How Budgetly's AI Works for You");
        await expect(onboardingWelcomePage.learnmorelink).toBeDisplayed();
        await onboardingWelcomePage.learnmorelink.click();
        await expect(onboardingWelcomePage.alertTitle).toBeDisplayed();
        await expect(onboardingWelcomePage.alertMessage).toBeDisplayed();
        await expect(onboardingWelcomePage.alertgotitbutton).toBeDisplayed();
        await onboardingWelcomePage.alertgotitbutton.click();
        await driver.pause(1000);
        await expect(onboardingWelcomePage.understandbutton).toBeDisplayed();
        await expect(onboardingWelcomePage.AIbackbutton).toBeDisplayed();
        await driver.pause(1000);
    });

    it ('should navigate correctly using Back and Understand buttons on AI Transparency screen', async () => {
        // Tap Back button and verify navigation to Value Proposition screen
        await onboardingWelcomePage.AIbackbutton.click();
        await driver.pause(2000); // wait for navigation
        await expect(onboardingWelcomePage.valuePropText).toBeDisplayed();
        await onboardingWelcomePage.continuebutton.click();
        await driver.pause(2000); // wait for navigation
        await expect(onboardingWelcomePage.AItransparencyTitle).toBeDisplayed();
    });

    it ('should navigate to financial goal screen when Understand button is tapped', async () => {
        await onboardingWelcomePage.understandbutton.click();
        await driver.pause(1000); // wait for navigation
        await expect (onboardingWelcomePage.financialgoalTitle).toBeDisplayed();
    });

    it ('should display all elements correctly on financial goal setting screen', async () => {
        await expect(onboardingWelcomePage.financialgoalTitle).toHaveText("What's Your Primary Financial Goal?");
        await expect(onboardingWelcomePage.financialgoaldesc).toBeDisplayed();
        await expect(onboardingWelcomePage.emergencyfundcard).toBeDisplayed();
        await expect(onboardingWelcomePage.emergencyfundicon).toBeDisplayed();
        await expect(onboardingWelcomePage.vacationcard).toBeDisplayed();
        await expect(onboardingWelcomePage.vacationicon).toBeDisplayed();
        await expect(onboardingWelcomePage.debtpayoffcard).toBeDisplayed();
        await expect(onboardingWelcomePage.debtpayofficon).toBeDisplayed();
        await expect(onboardingWelcomePage.dailyspendingcard).toBeDisplayed();
        await expect(onboardingWelcomePage.dailyspendingicon).toBeDisplayed();
        //await onboardingWelcomePage.savehomecard.click(); // scroll to bottom

        await expect(onboardingWelcomePage.savehomecard).toBeDisplayed();
        await expect(onboardingWelcomePage.savehomeicon).toBeDisplayed();
        //await onboardingWelcomePage.savehomecard.click(); // scroll to bottom
        //await onboardingWelcomePage.savehomecard.scrollIntoView({ direction: 'up' });
        await expect(onboardingWelcomePage.retirementcard).toBeDisplayed();
        await expect(onboardingWelcomePage.retirementicon).toBeDisplayed();
        await expect(onboardingWelcomePage.setgoalbutton).toBeDisplayed();
        await expect(onboardingWelcomePage.goalbackbutton).toBeDisplayed();
        await expect(onboardingWelcomePage.skipgoalbutton).toBeDisplayed();
        await expect(onboardingWelcomePage.creatcustomgoalbutton).toBeDisplayed();
        await onboardingWelcomePage.creatcustomgoalbutton.click();
        await onboardingWelcomePage.customgoalinputfield.scrollIntoView({ direction: 'up' });
        await expect(onboardingWelcomePage.customgoalinputfield).toBeDisplayed();
        await expect(onboardingWelcomePage.goalamountbutton).toBeDisplayed();
        await expect(onboardingWelcomePage.customgoalamountfield).toBeDisplayed();
        await expect(onboardingWelcomePage.goaldatebutton).toBeDisplayed();
        await expect(onboardingWelcomePage.customgoaldatefield).toBeDisplayed();
        await expect(onboardingWelcomePage.datepickerokbutton).toBeDisplayed();
        await driver.pause(2000);
    });

    it ('should navigate correctly using Back and Skip buttons on financial goal screen', async () => {
        // Tap Back button and verify navigation to AI Transparency screen
        await onboardingWelcomePage.goalbackbutton.click();
        await driver.pause(2000); // wait for navigation
        await expect(onboardingWelcomePage.AItransparencyTitle).toBeDisplayed();
        await onboardingWelcomePage.understandbutton.click();
        await driver.pause(2000); // wait for navigation
        await expect (onboardingWelcomePage.financialgoalTitle).toBeDisplayed();

    });
    it ('should allow selecting only one goal chip at a time', async () => {
        // Select Emergency Fund goal
        await onboardingWelcomePage.emergencyfundcard.click();
        await driver.pause(1000);
        await expect(onboardingWelcomePage.emergencyfundcard).toHaveAttribute('selected', 'true');
        await expect(onboardingWelcomePage.vacationcard).toHaveAttribute('selected', 'false');
        await expect(onboardingWelcomePage.debtpayoffcard).toHaveAttribute('selected', 'false');
        await expect(onboardingWelcomePage.dailyspendingcard).toHaveAttribute('selected', 'false');
        await expect(onboardingWelcomePage.savehomecard).toHaveAttribute('selected', 'false');
        await expect(onboardingWelcomePage.retirementcard).toHaveAttribute('selected', 'false');

    });









});
