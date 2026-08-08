# E-commerce UI Automation Framework

Modern end-to-end UI automation framework using **Playwright + TypeScript** against the public SauceDemo application.

## What this demonstrates
- Page Object Model (POM)
- Custom Playwright fixtures
- Reusable page components
- Test-data separation
- Positive and negative scenarios
- End-to-end checkout flow
- Product sorting validation
- Cross-browser execution (Chromium + Firefox)
- Parallel-ready configuration
- Screenshots, video and traces on failure
- GitHub Actions CI
- Playwright HTML reporting

## Tech Stack
**TypeScript | Playwright Test | Page Object Model | Fixtures | GitHub Actions | Git/GitHub**

## Structure
```text
src/pages        Page Object classes
src/fixtures     Reusable Playwright fixtures
test-data        Test data
tests            Login, product and checkout suites
.github/workflows CI pipeline
```

## Run locally
```bash
npm install
npx playwright install
copy .env.example .env
npm run typecheck
npm test
```

macOS/Linux:
```bash
cp .env.example .env
```

Smoke:
```bash
npm run test:smoke
```

Regression:
```bash
npm run test:regression
```

Chromium:
```bash
npm run test:chromium
```

Report:
```bash
npm run report
```

## CI Pipeline
Git push/PR → Node setup → npm ci → browser install → TypeScript check → Playwright tests → HTML report artifact

## Application under test
SauceDemo public demo application. This repository is a portfolio/learning project and does not claim production ownership.
