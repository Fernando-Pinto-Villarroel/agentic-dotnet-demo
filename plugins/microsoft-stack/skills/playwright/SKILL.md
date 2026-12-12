---
name: playwright
description: Best practices for end-to-end tests with Playwright and TypeScript. Use when writing, running or fixing browser tests.
---

# Playwright

## Research first

What you remember can be out of date. Before you choose a version, a package or an API:

1. Check the current official docs. Prefer the `microsoft-learn` MCP server for Microsoft topics.
2. Confirm that the version is still supported.
3. Check that the package is maintained and has no known vulnerabilities.

Keep it short: one or two searches for what can change the result. If you cannot check something, say so in your report.

## Tests

- Test what the user sees. Find elements with `getByRole` and `getByLabel`, not with CSS classes.
- Use web assertions that wait, such as `await expect(row).toBeVisible()`. Never use `waitForTimeout`.
- Create unique data in each test and remove it at the end.
- Keep a few tests for the main flows. Leave small rules to faster API or unit tests.

## Configuration

- Start the UI with `webServer` and set `baseURL`.
- Keep a trace when a test fails: `trace: "retain-on-failure"`.

## When a test fails

- Read the error and the page snapshot first. A missing role or name is often a real accessibility bug.
- Fix the application when the application is wrong. Do not weaken the test.

## Sources

- [Playwright best practices](https://playwright.dev/docs/best-practices)
