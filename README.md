
# Playwright BDD Framework for Activity Ranking API

This repository contains a BDD test automation framework for the Activity Ranking API using Playwright and Cucumber.js.

## Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

## Project Structure

```
├── README.md
├── package.json
├── cucumber.js
├── playwright.config.js
├── bdd/
│   ├── features/
│   │   └── activity-ranking.feature
│   ├── steps/
│   │   └── activitySteps.js
│   └── support/
│       ├── world.js
│       └── hooks.js
├── mocks/
│   ├── weatherResponse.json
│   └── autocompleteResponse.json
└── utils/
    └── selectors.js
```

## Installation

1. Install Node.js and npm from [https://nodejs.org/](https://nodejs.org/)
2. Clone this repository
3. Install dependencies:
   ```powershell
   npm install
   ```

## Running Tests

Run all tests:
```powershell
npm test
```

Run only smoke tests:
```powershell
npm test -- --tags @smoke
```

Run in debug mode:
```powershell
npm run test:debug
```

## Approach & Design

- **Playwright** for browser automation
- **Cucumber.js** for BDD scenario execution
- **Mock API responses** for consistent, fast, and reliable tests
- **Centralized selectors** for maintainability
- **Hooks and World** for clean test setup/teardown

## Trade-offs & Decisions

- Mock APIs are used to avoid external dependencies and ensure repeatable results
- BDD scenarios are written in Gherkin for clarity and stakeholder alignment
- Page Object Model is not used in this version for simplicity, but selectors are centralized

## AI Assistance

GitHub Copilot was used for:
- Initial scaffolding
- Generating Gherkin scenarios
- Step definition templates
- Code structure suggestions

All test logic and design decisions were manually reviewed and refined for quality and coverage.