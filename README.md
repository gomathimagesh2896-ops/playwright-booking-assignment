# playwright-booking-assignment
theleadershipthread.com assignment


This repository contains the automation solution for the QA assignment using Playwright with TypeScript.

The goal of this exercise was to identify a key user journey in the application and automate it with a clean and scalable structure.

Application under test:
https://automationintesting.online/

✅ What is covered
1️⃣ End-to-End User Journey

✔ User navigates to the booking page
✔ Selects a room
✔ Proceeds to reservation
✔ Enters guest details
✔ Completes the booking flow

2️⃣ Validation / Negative Scenario

✔ Attempt to reserve without entering mandatory guest details
✔ Proper validation message is asserted

🏗 Framework Design

The framework follows a Page Object Model (POM) to keep the code reusable and maintainable.

Structure:

tests/
 ├── pages/        → Page classes (locators + actions)
 ├── utils/        → Test data 
 ├── booking.e2e.spec.ts
 ├── booking.validation.spec.ts
Key design decisions

Reusable page methods

Dynamic test data (unique email using timestamp)

Clear separation of test logic and page actions

Role-based and stable locators wherever possible

How to run the tests
Install dependencies
npm install
Run all tests
npx playwright test
Run in a specific browser (Chromium)
npx playwright test --project=chromium
Open the HTML report
npx playwright show-report
📊 Test Report

Playwright generates an HTML report after the test execution.

To view the report:

npx playwright show-report

Screenshots and trace files are automatically captured for failed tests, which helps in debugging.

Unexpected “size” validation messages

The reservation form shows errors like:

size must be between 3 and 30

size must be between 11 and 21

However, there are no visible input fields related to these validations in the UI.

This indicates:

Either hidden fields are being validated, or

Backend validation is not aligned with the frontend form.

Because of this, the negative scenario assertion can sometimes fail or show inconsistent behavior.

Checkout date can be earlier than check-in date

## 🤖 AI Assistance

AI tools were used in a limited way during this assignment for:

- Improving code structure and readability
- Helping with Playwright locator strategies
- Generating reusable function patterns
- Formatting the README documentation

All test scenarios, workflow decisions, bug identification, and framework implementation were designed and executed by me.

The system allows selecting a checkout date before the check-in date.

This is a functional defect and should be prevented with proper date validation.

These issues were identified manually while automating the E2E flow.
Time used: 2hr Approximately 
