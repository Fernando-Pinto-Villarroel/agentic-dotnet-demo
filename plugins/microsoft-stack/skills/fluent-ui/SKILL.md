---
name: fluent-ui
description: Best practices for Fluent UI React v9. Use when building or reviewing an interface with Microsoft's Fluent UI components, theming or accessibility.
---

# Fluent UI React v9

## Research first

What you remember can be out of date. Before you choose a version, a package or an API:

1. Check the current official docs. Prefer the `microsoft-learn` MCP server for Microsoft topics.
2. Confirm that the version is still supported.
3. Check that the package is maintained and has no known vulnerabilities.

Keep it short: one or two searches for what can change the result. If you cannot check something, say so in your report.

## Setup

- Use `@fluentui/react-components`. The package `@fluentui/react` is version 8, the previous generation.
- Wrap the app once in `FluentProvider` with a theme.

## Style

- Style with `makeStyles` and `tokens`. Do not write fixed colors, so themes keep working.
- Use the existing component before you create your own.
- Use one primary button per area.

## Accessibility

- Wrap inputs in `Field`. It connects the label, the hint and the validation message.
- Give every icon button an `aria-label` that names the item, such as "Edit USB-C hub".
- Keep `Dialog` mounted and change its `open` property. Removing an open dialog from the tree leaves the page with `aria-hidden` and hides it from screen readers.
- Check that everything works with the keyboard and that focus returns to the button that opened a dialog.

## Sources

- [Fluent 2 design system](https://fluent2.microsoft.design/)
- [Fluent UI repository](https://github.com/microsoft/fluentui)
