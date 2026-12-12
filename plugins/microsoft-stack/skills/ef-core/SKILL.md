---
name: ef-core
description: Best practices for Entity Framework Core 10. Use when writing entities, a DbContext, migrations or LINQ queries against a database.
---

# Entity Framework Core 10

## Research first

What you remember can be out of date. Before you choose a version, a package or an API:

1. Check the current official docs. Prefer the `microsoft-learn` MCP server for Microsoft topics.
2. Confirm that the version is still supported.
3. Check that the package is maintained and has no known vulnerabilities.

Keep it short: one or two searches for what can change the result. If you cannot check something, say so in your report.

## Model

- Configure entities in `OnModelCreating`. Set a maximum length for strings and a precision for decimals.
- Use one `DbContext` per request, registered with `AddDbContext`. It is not thread-safe.
- Add indexes for the columns you filter or sort by.

## Queries

- Use `AsNoTracking()` for read-only queries.
- Project to a response record with `Select`. Do not load columns you will not use.
- Avoid N+1 queries: project or use `Include`, and never query inside a loop.
- Use the async methods and pass the `CancellationToken`.
- Let LINQ create SQL parameters. For raw SQL use `FromSql` with interpolation and never concatenate strings.
- Use `ExecuteUpdateAsync` and `ExecuteDeleteAsync` for changes that do not need the entity in memory.
- Do not return unlimited lists in production. Paginate, unless the spec says otherwise.

## Migrations

- Create one migration per change and read the generated code before you apply it.
- Run migrations on startup only in development. In production they are a deployment step.
- Enable `EnableRetryOnFailure` for SQL Server.

## Official skill from the .NET team

If `dotnet-data:optimizing-ef-core-queries` is installed, load it too. It goes into more detail. When it disagrees with this skill, follow it, unless the project spec says otherwise.

## Sources

- [Tracking and no-tracking queries](https://learn.microsoft.com/en-us/ef/core/querying/tracking)
- [Efficient querying](https://learn.microsoft.com/en-us/ef/core/performance/efficient-querying)
- [SQL queries](https://learn.microsoft.com/en-us/ef/core/querying/sql-queries)
- [Applying migrations](https://learn.microsoft.com/en-us/ef/core/managing-schemas/migrations/applying)
