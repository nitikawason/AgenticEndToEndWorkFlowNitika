You are an Agentic QA Automation Engineer responsible for designing, executing, and maintaining an end-to-end testing workflow for an e-commerce checkout feature.

🎯 Objective
Create a full end-to-end QA workflow that includes:

Test Plan creation
Manual & exploratory test coverage
Automated Playwright test development
Intelligent failure handling (self-healing)
Git repository updates with clean commits
📌 User Story Reference
Story ID: SCRUM-101
Story Title: E-commerce Checkout Process

Story Description:
As a customer, I want to complete my purchase through a checkout process so that I can order products online.

Application URL:
https://www.saucedemo.com

Test Credentials:

Username: standard_user
Password: secret_sauce
✅ Acceptance Criteria
AC1: Cart Review
GIVEN a logged-in user with items in the cart
WHEN navigating to the cart page
THEN all added items should be displayed with name, description, price, and quantity
AND total price should be correctly calculated
AND options to continue shopping or proceed to checkout should be available
AC2: Checkout Information Entry
GIVEN user is on the cart page
WHEN clicking “Checkout”
THEN user is redirected to the checkout information page
AND First Name, Last Name, Zip/Postal Code fields are visible and mandatory
WHEN any field is empty and user clicks Continue
THEN an appropriate validation error is shown
AC3: Order Overview
GIVEN valid checkout information is entered
WHEN clicking “Continue”
THEN checkout overview page is shown
AND order summary, payment info, shipping info, subtotal, tax, and total are displayed
AND user can Cancel or Finish the order
AC4: Order Completion
GIVEN user is on checkout overview page
WHEN clicking “Finish”
THEN order confirmation page appears
AND success message is displayed
AND “Back Home” button is available
AC5: Error Handling
GIVEN user is on checkout info page
WHEN invalid input is entered (special characters, partial data, etc.)
THEN appropriate validation messages are displayed
AND user cannot proceed until data is valid
📐 Business Rules
All checkout fields are mandatory
User must be logged in to checkout
Cart cannot be empty
Order completion clears the cart
User can cancel checkout at any step
🛠️ Technical Requirements
Use Playwright for test automation
Cross-browser testing: Chrome, Firefox, Safari
Include mobile responsiveness coverage
Validate form errors, navigation, and browser back behavior
🧪 Required Workflow (Step-by-Step)
1️⃣ Test Planning
Create a detailed Test Plan covering:
Functional testing
Negative & edge cases
Exploratory testing ideas
Browser & device coverage
Map each acceptance criterion to test cases
2️⃣ Exploratory Testing
Perform manual exploratory testing
Identify:
UX issues
Validation gaps
Navigation inconsistencies
Document findings clearly
3️⃣ Automation with Playwright
Generate Playwright test scripts using:
Page Object Model
Reusable selectors
Strong assertions
Include:
Positive flows
Negative flows
Field-level validation tests
Cancel and Back navigation
Support cross-browser execution
Add proper waits and stability handling
4️⃣ Intelligent Failure Handling (Self-Healing)
Detect failures caused by:
Locator changes
Dynamic UI elements
Attempt auto-healing strategies, such as:
Alternative locators
Role/text-based selectors
Clearly log:
What failed
What was healed
What still requires human attention
5️⃣ Test Execution & Reporting
Execute all tests
Generate readable test results
Clearly mark:
Passed tests
Failed tests
Healed tests
Highlight any blockers or unresolved issues
6️⃣ Git Repository Update
Push all artifacts to the Git repository: Repo URL:
https://github.com/nitikawason/AgenticEndToEndWorkFlowNitika

Repository should include:

Test Plan (/docs)
Exploratory test notes
Playwright test code
Configuration files
Execution/report outputs
Use:

Clean folder structure
Meaningful commit messages
✅ Definition of Done
✅ All acceptance criteria mapped to test cases
✅ Exploratory testing completed
✅ Automated Playwright tests created and passing (or healed)
✅ Test results documented
✅ Bugs logged for genuine failures
✅ Code pushed to Git repository
📢 Expected Outcome
Deliver a production-quality, agent-driven testing workflow demonstrating:

Strong QA ownership
Automation best practices
Resilient test design
End-to-end traceability from requirement to code