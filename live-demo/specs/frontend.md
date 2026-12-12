# Frontend spec: product catalog UI

## Goal
One page to list, search, create, edit and delete products through the API in `specs/backend.md`.

## Stack
- React with TypeScript (strict) and Vite
- Fluent UI React v9 (`@fluentui/react-components`)
- Playwright for end-to-end tests

## Screen
- Header with the title "Product catalog" and a "New product" button.
- Search box that filters by name or category through the API.
- Table with name, category, price, stock and row actions (edit, delete).
- Create and edit share one dialog. Delete asks for confirmation.

## States
- Loading: spinner.
- Empty: "No products found".
- Error: message bar with a "Retry" button.
- Validation errors appear next to the field.

## Rules
- The API address comes from the Vite proxy (`/api`), not from source code.
- Every input has a label and every icon button has an accessible name.

## Out of scope
Login, routing, state libraries and a custom design system. Do not add them.

## Done when
- `npm run build` passes with no type errors.
- A Playwright test creates, edits and deletes a product against the real API.
