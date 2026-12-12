---
name: mstest
description: Best practices for testing .NET code with MSTest 4. Use when writing, running or reviewing unit tests or ASP.NET Core API tests.
---

# MSTest

## Research first

What you remember can be out of date. Before you choose a version, a package or an API:

1. Check the current official docs. Prefer the `microsoft-learn` MCP server for Microsoft topics.
2. Confirm that the version is still supported.
3. Check that the package is maintained and has no known vulnerabilities.

If you cannot check something, say so in your report.

## Tests

- Test behavior from the spec, not private details. Cover the success case and every error case.
- Name tests `Method_Condition_Result`.
- Arrange, act, assert. Each test checks one behavior.
- Use `[DataRow]` instead of copying a test.
- Make every test independent: create new data for each one and never depend on the order.
- Pass `TestContext.CancellationToken` to async calls.

## APIs

- Test the real pipeline with `WebApplicationFactory<Program>`.
- SQLite in memory is fast, but it is not SQL Server. Do not use the EF Core in-memory provider. Test SQL Server features against a real container.
- For a 400 response, check which field failed, not only the status code.

## Before you finish

- Run `dotnet test` and report the real result.
- Break the code once to confirm that an important test can fail.
- Never change a correct test only to make it pass.
