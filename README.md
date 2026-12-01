# Playwright POM Automation

A browser automation project using **Playwright**, **JavaScript**, and the **Page Object Model (POM)** pattern. Tests cover login and other application workflows on the OrangeHRM demo site.

## Test coverage

The suite includes workflows for:

- Login
- Admin
- Checkboxes
- My Info

Playwright runs the tests in **Chromium, Firefox, and WebKit**.

## Project structure

```text
tests/
├── BaseLibrary/     # Shared test setup and base functionality
├── PageActions/     # Actions performed on application pages
├── PageObjects/     # Page locators and page objects
└── TestScripts/     # Playwright test specifications

.github/
└── workflows/
    └── playwright.yml   # GitHub Actions workflow
