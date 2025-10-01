export default class OnboardingWelcomePage {
    // 🔹 Common Elements
    // 1st Screen
    get welcomeText() { return $('android=new UiSelector().resourceId("com.budgetly:id/tvTitle")'); }
    get subtitleText() { return $('android=new UiSelector().resourceId("com.budgetly:id/tvSubtitle")'); }
    get appLogo() { return $('android=new UiSelector().resourceId("com.budgetly:id/ivLogo")'); }
    get getStartedButton() { return $('android=new UiSelector().resourceId("com.budgetly:id/btnGetStarted")'); }
    get skipButton() { return $('android=new UiSelector().resourceId("com.budgetly:id/tvSkip")'); }
    get dialogTitle() { return $('android=new UiSelector().resourceId("com.budgetly:id/alertTitle")'); }
    get dialogMessage() { return $('android=new UiSelector().resourceId("android:id/message")'); }  
    get dialogPositiveButton() { return $('android=new UiSelector().resourceId("android:id/button1")'); } // usually "OK" or "Yes"
    get dialogNegativeButton() { return $('android=new UiSelector().resourceId("android:id/button2")'); } // usually "Cancel"
    
    // 2nd Screen
    get valuePropText() { return $('android=new UiSelector().resourceId("com.budgetly:id/tvHeader")'); }
    get aiinsightcard () { return $('android=new UiSelector().resourceId("com.budgetly:id/tvAiTitle")'); }
    get aiinsighticon () { return $('android=new UiSelector().resourceId("com.budgetly:id/ivAiIcon")'); }
    get aiinsightdesc () { return $('android=new UiSelector().resourceId("com.budgetly:id/tvAiDescription")'); }
    get budgetcard () { return $('android=new UiSelector().resourceId("com.budgetly:id/tvAutomatedTitle")'); }
    get budgeticon () { return $('android=new UiSelector().resourceId("com.budgetly:id/ivAutomatedIcon")'); }
    get budgetdesc () { return $('android=new UiSelector().resourceId("com.budgetly:id/tvAutomatedDescription")'); }
    get goalcard () { return $('android=new UiSelector().resourceId("com.budgetly:id/tvGoalsTitle")'); }
    get goalicon () { return $('android=new UiSelector().resourceId("com.budgetly:id/ivGoalsIcon")'); }
    get goaldesc () { return $('android=new UiSelector().resourceId("com.budgetly:id/tvGoalsDescription")'); }
    get continuebutton () { return $('android=new UiSelector().resourceId("com.budgetly:id/btnContinue")'); }
    get backbutton () { return $('android=new UiSelector().resourceId("com.budgetly:id/btnBack")'); }

    // 3rd Screen
    get AItransparencyTitle() { return $('android=new UiSelector().resourceId("com.budgetly:id/tvHeader")'); }
    get learnmorelink() { return $('android=new UiSelector().resourceId("com.budgetly:id/tvLearnMore")'); }
    get understandbutton() { return $('android=new UiSelector().resourceId("com.budgetly:id/btnUnderstand")'); }
    get AIbackbutton () { return $('android=new UiSelector().resourceId("com.budgetly:id/btnBack")'); }
    get alertTitle() { return $('android=new UiSelector().resourceId("com.budgetly:id/alertTitle")'); }
    get alertMessage() { return $('android=new UiSelector().resourceId("android:id/message")'); }
    get alertgotitbutton() { return $('android=new UiSelector().resourceId("android:id/button1")'); }

    // 4th Screen
    get financialgoalTitle() { return $('android=new UiSelector().resourceId("com.budgetly:id/tvHeader")'); }
    get financialgoaldesc() { return $('android=new UiSelector().text("Choose a goal to help us personalize your experience")'); }
    get emergencyfundcard() { return $('android=new UiSelector().text("Build Emergency Fund")'); }
    get emergencyfundicon() { return $('android=new UiSelector().description("Build Emergency Fund icon")'); }
    get vacationcard() { return $('android=new UiSelector().resourceId("com.budgetly:id/tvVacation")'); }
    get vacationicon() { return $('android=new UiSelector().description("Save for Vacation icon")'); }
    get debtpayoffcard() { return $('android=new UiSelector().text("Pay Off Debt")'); }
    get debtpayofficon() { return $('android=new UiSelector().description("Pay Off Debt icon")'); }
    get dailyspendingcard() { return $('android=new UiSelector().text("Track Daily Spending")'); }
    get dailyspendingicon() { return $('android=new UiSelector().description("Track Daily Spending icon")'); }
    get savehomecard() { return $('android=new UiSelector().text("Save for Home")'); }
    get savehomeicon() { return $('android=new UiSelector().description("Save for Home icon")'); }
    get retirementcard() { return $('android=new UiSelector().text("Retirement Planning")'); }
    get retirementicon() { return $('android=new UiSelector().description("Retirement Planning icon")'); }
    get setgoalbutton() { return $('android=new UiSelector().resourceId("com.budgetly:id/btnSetGoal")'); }
    get goalbackbutton () { return $('android=new UiSelector().resourceId("com.budgetly:id/btnBack")'); }
    get skipgoalbutton () { return $('android=new UiSelector().resourceId("com.budgetly:id/btnSkip")'); }
    get creatcustomgoalbutton () { return $('android=new UiSelector().text("Or create a custom goal:")'); }
    get customgoalinputfield () { return $('android=new UiSelector().resourceId("com.budgetly:id/etCustomGoal")');  }
    get goalamountbutton () { return $('android=new UiSelector().text("Goal Amount")');  }
    get customgoalamountfield () { return $('android=new UiSelector().resourceId("com.budgetly:id/etGoalAmount")');  }
    get goaldatebutton () { return $('android=new UiSelector().text("Target Date")');  }
    get customgoaldatefield () { return $('android=new UiSelector().resourceId("com.budgetly:id/etTargetDate")');  }
    get datepickerokbutton () { return $('android=new UiSelector().resourceId("com.budgetly:id/text_input_end_icon")');  }
    






}
