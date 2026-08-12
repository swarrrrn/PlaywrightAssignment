# Playwright Automation Assignment

## Overview

This project is an end-to-end UI automation framework built using **Playwright** and **JavaScript**, following the **Page Object Model (POM)** design pattern.

The framework automates the Automation Anywhere Community Control Room and covers the required assignment scenarios:

- Login
- Create Task Bot
- Create Form
- Configure Form Rules

The project is modular, reusable, and easy to maintain.

---

## Tech Stack

- Playwright
- JavaScript (ES6)
- Node.js
- Page Object Model (POM)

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
│   ├── login.spec.js
│   ├── taskBot.spec.js
│   ├── form.spec.js
│   └── rules.spec.js
│
├── playwright.config.js
├── package.json
├── package-lock.json
├── README.md
├── .gitignore
└── .env
```

---

## Test Scenarios

### 1. Login

- Navigate to Automation Anywhere Control Room
- Login using credentials from `.env`
- Verify successful login

---

### 2. Create Task Bot

- Navigate to Automation
- Create a new Task Bot
- Add a Message Box action
- Save the bot
- Verify the bot exists in the repository

---

### 3. Create Form

- Navigate to Automation
- Create a new Form
- Add two Text Box components using drag-and-drop
- Configure properties for both text boxes
    - Label
    - Default Value
    - Min Length
    - Max Length
    - Hint Text
    - Tooltip
- Save the form

---

### 4. Rules Builder

Automates the complete Rules Builder workflow.

- Open Rules tab
- Create Rule1
- Configure conditions
- Add AND condition
- Configure Set Value action
- Create Rule2
- Create Rule3
- Save the form
- Verify rules persist after saving

Assertions include:

- Add Rule button visible
- Rule cards expanded
- Edit button present
- Conditions configured
- AND mode selected
- Actions assigned
- Rule creation successful
- Rules visible after save

---

## Installation

Clone the repository

```bash
git clone <repository-url>
```

Move into the project

```bash
cd PlaywrightAssignment
```

Install dependencies

```bash
npm install
```

---

## Environment Variables

Create a `.env` file in the project root.

```
EMAIL=your_email
PASSWORD=your_password
```

---

## Running Tests

Run all tests

```bash
npx playwright test
```

Run Login test

```bash
npx playwright test tests/login.spec.js
```

Run Task Bot test

```bash
npx playwright test tests/taskBot.spec.js
```

Run Form test

```bash
npx playwright test tests/form.spec.js
```

Run Rules test

```bash
npx playwright test tests/rules.spec.js
```

Run in headed mode

```bash
npx playwright test --headed
```

Debug tests

```bash
npx playwright test --debug
```

Generate HTML report

```bash
npx playwright show-report
```

---

## Framework Design

The framework follows the **Page Object Model (POM)**.

Each page class encapsulates:

- Locators
- Actions
- Assertions

This improves:

- Reusability
- Readability
- Maintainability
- Scalability

---

## Features

- Page Object Model architecture
- Reusable page classes
- Dynamic test data using timestamps
- Environment variables for credentials
- HTML reporting
- Explicit assertions
- Modular and maintainable code

---

## Assumptions

- A valid Automation Anywhere Community account is available.
- Login credentials are stored in the `.env` file.
- The user has access to create Task Bots and Forms.
- Tests are executed sequentially using a single worker to avoid session conflicts.

---

## Author

**Swarn Kumar**

GitHub: https://github.com/swarrrrn
