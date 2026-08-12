# Automation Anywhere Community Cloud – Playwright Automation Assignment

## Overview

This project automates two end-to-end workflows in the **Automation Anywhere Community Cloud** using **Playwright** and follows the **Page Object Model (POM)** design pattern.

The project demonstrates scalable UI test automation by separating page interactions from test logic and validating the application's core functionalities through reusable page objects.

---

## Tech Stack

- **Language:** JavaScript (ES6)
- **Framework:** Playwright
- **Design Pattern:** Page Object Model (POM)
- **Test Runner:** Playwright Test
- **Environment Variables:** dotenv
- **Browsers:** Chromium (Primary)

---

## Project Structure

```
PlaywrightAssignment/
│
├── pages/
│   ├── LoginPage.js
│   ├── DashboardPage.js
│   ├── TaskBotPage.js
│   ├── FormPage.js
│   └── RulesPage.js
│
├── tests/
│   ├── taskBot.spec.js
│   └── formRules.spec.js
│
├── playwright.config.js
├── package.json
├── .env
└── README.md
```

---

## Features

- Page Object Model (POM)
- Reusable page classes
- Dynamic test data generation
- Environment variable support
- End-to-end UI automation
- Assertions for application validation
- Clean and maintainable project structure

---

# Test Scenarios

## Use Case 1 – Create Task Bot

### Workflow

- Login to Automation Anywhere Community Cloud
- Navigate to **Automation**
- Create a new Task Bot
- Enter Task Bot details
- Open the Task Bot editor
- Add a Message Box action
- Save the Task Bot
- Verify the Task Bot is created successfully

### Validations

- Dashboard loads successfully
- Automation repository opens
- Message Box action is added
- Task Bot is visible in the repository
- "New" tag is displayed

---

## Use Case 2 – Form Builder & Rules Builder

### Form Builder

- Login
- Navigate to Automation
- Create a new Form
- Open the Form Editor
- Drag and drop two TextBox components
- Configure properties for each TextBox:
  - Label
  - Default Value
  - Minimum Length
  - Maximum Length
  - Hint Text
  - Tooltip

### Rules Builder

- Navigate to the Rules tab
- Create Rule1
- Verify Rule1 is expanded
- Add first condition
- Add second condition using AND mode
- Configure Set Value action
- Create Rule2
- Create Rule3
- Save the form

### Validations

- Add Rule button is visible
- Rule cards are displayed in expanded mode
- Edit button is present
- Conditions are configured correctly
- AND mode selection works
- Actions are assigned successfully
- Rule context menu functions correctly
- Rule2 and Rule3 are visible
- Rules persist after saving

---

# Page Object Model

### LoginPage

Responsible for:

- Application navigation
- User login
- Authentication controls

---

### DashboardPage

Responsible for:

- Dashboard validation
- Opening Automation repository

---

### TaskBotPage

Responsible for:

- Creating Task Bots
- Adding Message Box action
- Saving Task Bots
- Repository verification

---

### FormPage

Responsible for:

- Creating Forms
- Opening Form Editor
- Dragging TextBox components
- Configuring TextBox properties

---

### RulesPage

Responsible for:

- Rules tab navigation
- Creating rules
- Configuring conditions
- Selecting AND/OR logic
- Configuring actions
- Saving rules
- Rule verification

---

## Dynamic Test Data

To avoid duplicate resources, unique names are generated using timestamps.

```javascript
const formName = `Form_${Date.now()}`;
const botName = `TaskBot_${Date.now()}`;
```

---

# Environment Variables

Create a `.env` file in the project root.

```env
EMAIL=your_email@example.com
PASSWORD=your_password
```

---

# Installation

Clone the repository.

```bash
git clone <repository-url>
```

Install dependencies.

```bash
npm install
```

Install Playwright browsers.

```bash
npx playwright install
```

---

# Running Tests

Run all tests.

```bash
npx playwright test
```

Run Task Bot test.

```bash
npx playwright test tests/taskBot.spec.js
```

Run Form & Rules test.

```bash
npx playwright test tests/formRules.spec.js
```

Run in headed mode.

```bash
npx playwright test --headed
```

Run using Playwright UI.

```bash
npx playwright test --ui
```

---

# Generate Locators Using Codegen

```bash
npx playwright codegen https://community.cloud.automationanywhere.digital/#/login
```

---

# Test Reports

Generate and open the Playwright HTML report.

```bash
npx playwright show-report
```

---

# Best Practices Followed

- Page Object Model (POM)
- Reusable page objects
- Dynamic test data
- Explicit assertions
- Separation of page logic and test logic
- Environment variable management
- Readable and maintainable project structure

---

# Notes

- Tests are executed sequentially (`workers: 1`) to prevent session conflicts.
- Dynamic naming prevents duplicate Task Bots and Forms.
- Assertions are used throughout the project to improve test reliability.
- Playwright HTML reports can be used to analyze test execution and failures.

---

# Author

**Swarn Kumar**

B.Tech – Electronics & Communication Engineering  
Odisha University of Technology and Research (OUTR)

---

# Assignment Summary

This project automates the Automation Anywhere Community Cloud using Playwright and the Page Object Model. It covers Task Bot creation, Form Builder interactions, and Rules Builder automation while following clean coding practices, reusable page objects, dynamic test data generation, and robust UI validations.