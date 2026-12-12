---
name: react-typescript
description: Best practices for React with TypeScript and Vite. Use when writing components, hooks, forms or calls to an API.
---

# React and TypeScript

## Research first

What you remember can be out of date. Before you choose a version, a package or an API:

1. Check the current official docs. Prefer the `microsoft-learn` MCP server for Microsoft topics.
2. Confirm that the version is still supported.
3. Check that the package is maintained and has no known vulnerabilities.

Keep it short: one or two searches for what can change the result. If you cannot check something, say so in your report.

## Types

- Keep `strict` on and avoid `any`.
- Define one type for each API response, next to the API functions.

## Components

- Keep components small, with one purpose. Keep state close to where it is used.
- Calculate values during render. Do not copy props into state.
- Use effects only to synchronize with something external, such as a request. Always clean up.
- Do not add a state library or a router until the spec needs one.

## Data

- Put every request in one API module. Components do not call `fetch` directly.
- Cancel old requests with `AbortController` so a slow response cannot replace a new one.
- Show loading, empty, error and success states.
- Show server validation messages next to their field.
- Use the Vite proxy in development instead of writing the API address in the code.

## Before you finish

- Run the type check and the production build.

## Sources

- [You might not need an effect](https://react.dev/learn/you-might-not-need-an-effect)
- [TypeScript strict mode](https://www.typescriptlang.org/tsconfig/#strict)
- [Vite server proxy](https://vite.dev/config/server-options)
