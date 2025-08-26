# Playwright Testing Project

## Overview
This project contains **end-to-end (E2E) tests** for a web application using **Playwright** with **TypeScript**.  
The tests cover functionalities such as logging in, ordering meals, checking out, and deleting items from the cart.

The project follows the **Page Object Model (POM)** design pattern for better maintainability and readability.

---

## Installation

1. Clone the repository:

```bash
git clone https://github.com/Deiwuzas/evaluation
```

2. Install dependencies:

```bash
npm install
```

3. Install Playwright browsers:

```bash
npx playwright install
```

---

## Running Tests

### Run all tests:
```bash
npx playwright test
```

### Run a single test file:
```bash
npx playwright test tests/orderMeal.spec.ts
```

### Run tests with headed mode (for visual debugging):
```bash
npx playwright test --headed
```

### Generate HTML report:
```bash
npx playwright show-report
```