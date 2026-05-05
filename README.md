#Hotel Recommendation QA Automation Assignment

This repository contains Playwright automation tests for a QA assignment focused on handling timing challenges, dynamic selectors, conditional rendering, lazy-loaded content, and nested modal flows.

## Tech Stack

- Playwright
- JavaScript
- Node.js
- Local static server

## Test Coverage

| Test File | Scenario Covered |
|---|---|
| `delayed-button.spec.js` | Waits for delayed button enablement and verifies success message |
| `lazy-list.spec.js` | Loads list items 3 times and validates 15 items with active/pending statuses |
| `dynamic-ids.spec.js` | Handles regenerated dynamic IDs without using the id attribute |
| `modal-flow.spec.js` | Handles parent and nested modal confirmation flow |

## Project Structure

```text
tests/
  delayed-button.spec.js
  lazy-list.spec.js
  dynamic-ids.spec.js
  modal-flow.spec.js

index.html
playwright.config.ts
package.json
README.md

How to Run
Install dependencies:
npm install

Start local server:
npm run serve

Run tests in another terminal:
npm test

Run tests in headed mode:
npm run test:headed

Open HTML report:
npm run test:report

Notes
The original public artifact URL may be protected by bot/security verification. To ensure stable automation execution, the test application is served locally through a static server.
Automation Approach
Used stable locators such as data-testid, data-name, and accessible roles.
Avoided hardcoded waits like page.waitForTimeout.
Used Playwright auto-waiting assertions such as toBeVisible, toBeEnabled, toHaveCount, and toHaveText.
Validated dynamic UI states after each user action.
Ensured modal interactions target the correct modal layer.
