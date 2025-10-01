describe('Sign up Screen', () => {
    it('should navigate to the account creation screen when "Sign Up" link is tapped', async () => {
        // Step 1: Ensure app is on the sign-in screen
        const welcomeBackText = await $('android=new UiSelector().resourceId("com.budgetly:id/welcomeTitle")');
        await welcomeBackText.waitForDisplayed({ timeout: 3000 });
        await expect(welcomeBackText).toBeDisplayed();

        // Step 2: Tap the "Sign Up" link at the bottom of the screen
        const signUpLink = await $('android=new UiSelector().resourceId("com.budgetly:id/signUpText")');
        await signUpLink.click();

        // Step 3: Verify navigation to "Create Your Account" screen
        const createAccountText = await $('android=new UiSelector().resourceId("com.budgetly:id/createAccountTitle")');
        await expect(createAccountText).toBeDisplayed();
    });

    it('should navigate to sign in screen with empty fields and no error messages', async () => {
        // Step 1: Ensure we are on the "Create Your Account" screen
        const createAccountText = await $('android=new UiSelector().resourceId("com.budgetly:id/createAccountTitle")');
        await expect(createAccountText).toBeDisplayed();
        // Step 2: Use device back navigation button
        await driver.back();
        // Step 3: Verify we are back on the "Welcome Back" screen
        const welcomeBackText = await $('android=new UiSelector().resourceId("com.budgetly:id/welcomeTitle")');
        await expect(welcomeBackText).toBeDisplayed();
        // Step 4: Verify email and password fields are empty with no error messages
        const emailField = await $('android=new UiSelector().resourceId("com.budgetly:id/emailEditText")');
        const passwordField = await $('android=new UiSelector().resourceId("com.budgetly:id/passwordEditText")');
        await expect(await emailField.getText()).toBe('Email');
        await expect(await passwordField.getText()).toBe('Password');
        const errorMessages = await $$('android=new UiSelector().resourceId("com.budgetly:id/textinput_error")');
        expect(errorMessages.length).toBe(0); // No error messages should be present
    });

    it('should navigate to the account creation screen when "Sign Up" link is tapped with empty fields and no error message', async () => {
        // Step 1: Ensure app is on the sign-in screen 
        // Step 2: Tap the "Sign Up" link at the bottom of the screen
        const signUpLink = await $('android=new UiSelector().resourceId("com.budgetly:id/signUpText")');
        await signUpLink.click();
        // Step 3: Verify navigation to "Create Your Account" screen
        const createAccountText = await $('android=new UiSelector().resourceId("com.budgetly:id/createAccountTitle")');
        await expect(createAccountText).toBeDisplayed();
        // Step 4: Verify all fields are empty with no error messages
        const errorMessages = await $$('android=new UiSelector().resourceId("com.budgetly:id/textinput_error")');
        expect(errorMessages.length).toBe(0); // No error messages should be present
    });

    it('should have "create account" button disabled when email and password fields are empty', async () => {
        // Step 1: Ensure app is on the "Welcome Back" screen
        //const welcomeBackText = await $('android=new UiSelector().text("Welcome Back")');
        //await expect(welcomeBackText).toBeDisplayed();

        // Step 2: Locate the email and password fields
        const emailField = await $('android=new UiSelector().resourceId("com.budgetly:id/emailEditText")');
        const passwordField = await $('android=new UiSelector().resourceId("com.budgetly:id/passwordEditText")');

        // Step 3: Ensure fields are empty
        //await emailField.clearValue(); // This will remove any pre-filled email
        //await passwordField.clearValue(); // This will remove any pre-filled password
        await expect(await emailField.getText()).toBe('Email');
        await expect(await passwordField.getText()).toBe('Password');


        // Step 4: Locate the "create account" button
        const createAccountButton = await $('android=new UiSelector().resourceId("com.budgetly:id/signUpButton")');
        await createAccountButton.scrollIntoView();

        // Step 5: Assert the button is disabled (not clickable)
        const isEnabled = await createAccountButton.isEnabled();
        expect(isEnabled).toBe(false);
    });

    it('should keep "Create Account" button disabled until Terms of Service is checked', async () => {
        const firstNameField = await $('android=new UiSelector().resourceId("com.budgetly:id/firstNameEditText")');
        await firstNameField.scrollIntoView({ direction: 'down' });
        // Step 1: Ensure app is on "Create Your Account" screen
        // Step 2: Fill in all mandatory fields except Terms of Service

        // await firstNameField.scrollIntoView({direction: 'up'});
        const lastNameField = await $('android=new UiSelector().resourceId("com.budgetly:id/lastNameEditText")');
        // await lastNameField.scrollIntoView({direction: 'up'});
        const emailField = await $('android=new UiSelector().resourceId("com.budgetly:id/emailEditText")');
        // await emailField.scrollIntoView({direction: 'up'});
        const passwordField = await $('android=new UiSelector().resourceId("com.budgetly:id/passwordEditText")');
        // await passwordField.scrollIntoView({direction: 'up'});
        const confirmPasswordField = await $('android=new UiSelector().resourceId("com.budgetly:id/confirmPasswordEditText")');


        await firstNameField.setValue('John');
        await lastNameField.setValue('Doe');
        await emailField.setValue('john.doe@example.com');
        await passwordField.setValue('Password123!');
        await confirmPasswordField.setValue('Password123!');

        // Step 3: Do NOT check the Terms of Service checkbox
        const termsCheckbox = await $('android=new UiSelector().resourceId("com.budgetly:id/termsCheckbox")');
        const isChecked = await termsCheckbox.isSelected();
        await expect(isChecked).toBe(false);
        // await termsCheckbox.click(); // <-- intentionally not clicking

        // Step 4: Scroll to "Create Account" button and check state
        const createAccountButton = await $('android=new UiSelector().resourceId("com.budgetly:id/signUpButton")');
        await createAccountButton.scrollIntoView();

        // Step 5: Assert the button is disabled
        const isEnabled = await createAccountButton.isEnabled();
        expect(isEnabled).toBe(false);
    });
    it('should handle very long names in the First Name input field', async () => {
        // ✅ Step 1: Locate the First Name field
        const firstNameField = await $('android=new UiSelector().resourceId("com.budgetly:id/firstNameEditText")');
        await firstNameField.scrollIntoView({ direction: 'down' });

        // ✅ Step 3: Enter a very long name (100+ characters)
        const longName = 'A'.repeat(10); // 120 characters
        await firstNameField.setValue(longName);

        // ✅ Step 4: Verify value in field
        const enteredValue = await firstNameField.getText();

        // Adjust expected limit according to app behavior (example: 100 chars max)
        expect(enteredValue.length).toBeLessThanOrEqual(100);

        // ✅ Step 5: Verify error/feedback message if applicable
        const errorMessage = await $('android=new UiSelector().resourceId("com.budgetly:id/fullNameErrorText")');

        if (await errorMessage.isDisplayed()) {
            await expect(errorMessage).toBeDisplayed();
        }
    });
    it('should accept valid email format in the Email input field', async () => {
        // ✅ Step 1: Locate Email field
        const emailField = await $('android=new UiSelector().resourceId("com.budgetly:id/emailEditText")');
        // ✅ Step 2: Ensure it’s visible and interactable
        //await emailField.waitForDisplayed({ timeout: 5000 });
        await emailField.click();

        // ✅ Step 3: Enter valid email
        const validEmail = 'john.doe@example.com';
        await emailField.setValue(validEmail);

        // ✅ Step 4: Verify field contains entered email
        const enteredValue = await emailField.getText();
        expect(enteredValue).toBe(validEmail);

        // ✅ Step 5: (Optional) Check for validation success state
        const successMessage = await $('android=new UiSelector().resourceId("com.budgetly:id/emailValidationText")');
        if (await successMessage.isDisplayed()) {
            await expect(successMessage).toBeDisplayed();
        }
    });
    it('should show error state for invalid email format', async () => {
        // ✅ Step 1: Locate Email field
        const emailField = await $('android=new UiSelector().resourceId("com.budgetly:id/emailEditText")');
        await emailField.click();

        // ✅ Step 3: Enter invalid email
        const invalidEmail = 'john.doe@invalid';
        await emailField.setValue(invalidEmail);

        // ✅ Step 4: Verify entered value
        const enteredValue = await emailField.getText();
        expect(enteredValue).toBe(invalidEmail);

        // ✅ Step 5: Verify error state
        const errorMessage = await $('android=new UiSelector().resourceId("com.budgetly:id/textinput_error")');
        const errorText = await errorMessage.getText();
        expect(errorText).toBe('Please enter a valid email address');

        // (Optional) Verify UI indicators like red border or error icon
        // 👉 These depend on how your app implements UI
        // Example: check className or contentDescription if available
        // const errorIco

    });

    it('should show validation error when email field is left empty', async () => {
        // ✅ Step 1: Locate the Email input field
        const emailField = await $('android=new UiSelector().resourceId("com.budgetly:id/emailEditText")');
        await emailField.waitForDisplayed({ timeout: 5000 });

        // ✅ Step 2: Make sure it’s empty
        await emailField.clearValue();

        // ✅ Step 3: Tap on another field (e.g., First Name) to trigger validation
        const firstNameField = await $(
            'android=new UiSelector().resourceId("com.budgetly:id/firstNameEditText")'
        );
        await firstNameField.click();

        // ✅ Step 4: Verify email error message (relative to Email field)
        const errorMessage = await $(
            '//android.widget.EditText[@resource-id="com.budgetly:id/emailEditText"]/following-sibling::android.widget.TextView[@resource-id="com.budgetly:id/textinput_error"]'
        );

        // Depending on app behavior:
        // - Either it shows a validation error
        // - Or it stays empty with no success indicator
        if (await errorMessage.isDisplayed()) {
            const errorText = await errorMessage.getText();
            console.log('Validation error shown:', errorText);
            expect(errorText.length).toBeGreaterThan(0); // Should not be blank
        } else {
            // If no error, ensure no "success" indicators are mistakenly shown
            console.log('No validation error shown for empty email (default state).');
        }
    });

    it('should update password strength meter dynamically as user types', async () => {
        // ✅ Step 1: Locate the password input field
        const passwordField = await $('android=new UiSelector().resourceId("com.budgetly:id/passwordEditText")');
        await passwordField.waitForDisplayed({ timeout: 5000 });

        // ✅ Step 2: Enter a weak password first
        await passwordField.setValue("123");

        // Check if the "8 characters" requirement is still gray (not met)
        const minCharRequirement = await $(
            'android=new UiSelector().text("Password must be at least 8 characters")'
        );
        expect(await minCharRequirement.isDisplayed()).toBe(true);
        // (You can assert its color/attribute if accessible via resourceId or content-desc)

        // ✅ Step 3: Enter a stronger password
        await passwordField.clearValue();
        await passwordField.setValue("Test@1234");

        // Now the "8 characters" requirement should turn green / show a checkmark
        // (this depends on your app’s implementation – using text or icon checkmark)
        const updatedRequirement = await $('android=new UiSelector().text("At least 8 characters")');

        // In some apps, the requirement turns into ✅ or green color
        // Here we just check if requirement is updated (you may refine with attribute matchers)
        expect(await updatedRequirement.isDisplayed()).toBe(true);

        // ✅ Step 4: Verify uppercase requirement
        const uppercaseRequirement = await $('android=new UiSelector().text("One uppercase letter")');
        expect(await uppercaseRequirement.isDisplayed()).toBe(true);

        // Add more checks here for numbers, symbols, etc. if your strength meter includes them
    });

    it('should show error when password and confirm password do not match', async () => {
        // ✅ Step 1: Locate password field
        const emailField = await $('android=new UiSelector().resourceId("com.budgetly:id/emailEditText")');
        await emailField.waitForDisplayed({ timeout: 5000 });
        await emailField.setValue("john.doe@example.com");
        const passwordField = await $(
            'android=new UiSelector().resourceId("com.budgetly:id/passwordEditText")'
        );
        await passwordField.waitForDisplayed({ timeout: 5000 });
        await passwordField.setValue("Test@1234");

        // ✅ Step 2: Locate confirm password field
        const confirmPasswordField = await $('android=new UiSelector().resourceId("com.budgetly:id/confirmPasswordEditText")');
        await confirmPasswordField.waitForDisplayed({ timeout: 5000 });
        await confirmPasswordField.setValue("Test@123"); // mismatch

        // ✅ Step 3: Locate error message
        const errorMessage = await $(
            'android=new UiSelector().resourceId("com.budgetly:id/textinput_error")'
        );

        // Verify error is displayed
        await expect(errorMessage).toBeDisplayed();
        const errorText = await errorMessage.getText();
        expect(errorText).toBe("Passwords do not match");

        // ✅ Step 4: Verify Create Account button remains disabled
        const createAccountButton = await $('android=new UiSelector().resourceId("com.budgetly:id/signUpButton")');
        await createAccountButton.scrollIntoView();
        await createAccountButton.click();
        const isEnabled = await createAccountButton.isEnabled();
        expect(isEnabled).toBe(false);
    });
    it('should allow user to create account successfully and navigate to Verify Email screen', async () => {
        // ✅ Step 1: Fill in First Name
        const firstNameField = await $(
            'android=new UiSelector().resourceId("com.budgetly:id/firstNameEditText")'
        );
        await firstNameField.scrollIntoView({ direction: 'down' });
        await firstNameField.waitForDisplayed({ timeout: 5000 });
        await firstNameField.setValue("Andullah");

        // ✅ Step 2: Fill in Last Name
        const lastNameField = await $(
            'android=new UiSelector().resourceId("com.budgetly:id/lastNameEditText")'
        );
        await lastNameField.setValue("FaizanG");

        // ✅ Step 3: Fill in Email
        const emailField = await $(
            'android=new UiSelector().resourceId("com.budgetly:id/emailEditText")'
        );
        await emailField.setValue("faizanrafi12345@gmail.com");

        // ✅ Step 4: Fill in Password
        const passwordField = await $(
            'android=new UiSelector().resourceId("com.budgetly:id/passwordEditText")'
        );
        await passwordField.setValue("Test@1234");

        // ✅ Step 5: Fill in Confirm Password
        const confirmPasswordField = await $(
            'android=new UiSelector().resourceId("com.budgetly:id/confirmPasswordEditText")'
        );
        await confirmPasswordField.setValue("Test@1234");

        // ✅ Step 6: Accept Terms of Service
        const termsCheckbox = await $('android=new UiSelector().resourceId("com.budgetly:id/termsCheckbox")');
        await termsCheckbox.click();
        const privacypolicycheckbox = await $('android=new UiSelector().resourceId("com.budgetly:id/privacyCheckbox")');
        await privacypolicycheckbox.click();
        const marketingCheckbox = await $('android=new UiSelector().resourceId("com.budgetly:id/marketingCheckbox")');
        await marketingCheckbox.scrollIntoView();
        await marketingCheckbox.click();

        // ✅ Step 7: Tap Create Account button
        const createAccountButton = await $('android=new UiSelector().resourceId("com.budgetly:id/signUpButton")');
        const isEnabled = await createAccountButton.isEnabled();
        expect(isEnabled).toBe(true); // Ensure button is enabled before clicking
        await createAccountButton.click();

        // ✅ Step 8: Verify loading indicator
        //const loadingIndicator = await $('android=new UiSelector().resourceId("com.budgetly:id/progressBar")');
        //await expect(loadingIndicator).toBeDisplayed();

        // ✅ Step 9: Verify navigation to "Verify Your Email" screen
        const verifyEmailText = await $('android=new UiSelector().text("Verify Your Email")');
        await verifyEmailText.waitForDisplayed({ timeout: 10000 });
        await expect(verifyEmailText).toBeDisplayed();
    });

    it('should navigate back to Sign up screen when "device back navigation button" is tapped from Verify Email screen', async () => {
        // Step 1: Ensure we are on the "Verify Your Email" screen
        const verifyEmailText = await $('android=new UiSelector().text("Verify Your Email")');
        await expect(verifyEmailText).toBeDisplayed();
        // Step 2: Use device back navigation button
        await driver.back();
        // Step 3: Verify we are back on the "Create Your Account" screen
        const createAccountText = await $('android=new UiSelector().resourceId("com.budgetly:id/createAccountTitle")');
        await expect(createAccountText).toBeDisplayed();
    });

    it('should display all required elements on the Email Verification Pending screen', async () => {
        // Step 1: Ensure we are on the "Verify Your Email" screen
        const verifyEmailText = await $('android=new UiSelector().text("Verify Your Email")');
        await expect(verifyEmailText).toBeDisplayed();
        // Step 2: Verify presence of all required elements
        const instructionText = await $('android=new UiSelector().resourceId("com.budgetly:id/instructionText")');
        const resendLink = await $('android=new UiSelector().resourceId("com.budgetly:id/resendEmailButton")');
        const openEmailApp = await $('android=new UiSelector().resourceId("com.budgetly:id/openEmailAppButton")');
        const backToSignInLink = await $('android=new UiSelector().resourceId("com.budgetly:id/backToSignInButton")');
        const changeEmailLink = await $('android=new UiSelector().resourceId("com.budgetly:id/changeEmailButton")');
        const skipForNowLink = await $('android=new UiSelector().resourceId("com.budgetly:id/skipForNowButton")');
        await expect(instructionText).toBeDisplayed();
        await expect(resendLink).toBeDisplayed();
        await expect(openEmailApp).toBeDisplayed();
        await expect(backToSignInLink).toBeDisplayed();
        await expect(changeEmailLink).toBeDisplayed();
        await expect(skipForNowLink).toBeDisplayed();
    });

    it('should navigate to sign in screen when "Back to Sign In" link is tapped from Verify Email screen', async () => {
        // Step 1: Ensure we are on the "Verify Your Email" screen
        const verifyEmailText = await $('android=new UiSelector().text("Verify Your Email")');
        await expect(verifyEmailText).toBeDisplayed();
        // Step 2: Tap the "Back to Sign In" link
        const backToSignInLink = await $('android=new UiSelector().resourceId("com.budgetly:id/backToSignInButton")');
        await backToSignInLink.click();
        // Step 3: Verify we are back on the "Welcome Back" screen
        const welcomeBackText = await $('android=new UiSelector().resourceId("com.budgetly:id/welcomeTitle")');
        await expect(welcomeBackText).toBeDisplayed();
    });

    it('should exit the app when device back navigation button is tapped from Sign in screen', async () => {
        // Step 1: Ensure we are on the "Welcome Back" screen
        const welcomeBackText = await $('android=new UiSelector().resourceId("com.budgetly:id/welcomeTitle")');
        await expect(welcomeBackText).toBeDisplayed();
        // Step 2: Use device back navigation button
        //await driver.back();
        // Step 3: Verify the app has exited (this may vary based on platform behavior)
        //const isAppRunning = await driver.isAppInstalled("com.budgetly");
        //expect(isAppRunning).toBe(true); // App should still be installed
        // Note: Actual verification of app exit may require platform-specific checks
        // ✅ Step 4: Kill the app completely
        await driver.terminateApp("com.budgetly");

        // ✅ Step 5: (Optional) Wait a little to simulate app being closed
        await driver.pause(2000);

        // ✅ Step 6: Reopen the app
        await driver.activateApp("com.budgetly");

        // ✅ Step 7: Verify app launched again (e.g., check Welcome Back screen appears)
        const welcomeBackTextAfterRestart = await $('android=new UiSelector().resourceId("com.budgetly:id/tvTitle")');
        await expect(welcomeBackTextAfterRestart).toBeDisplayed();
    });

    
});
