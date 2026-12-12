---
name: sql-server
description: Best practices for SQL Server schemas, data types, indexes, security and local containers. Use when designing or reviewing tables, queries or a SQL Server setup.
---

# SQL Server

## Research first

What you remember can be out of date. Before you choose a version, a package or an API:

1. Check the current official docs. Prefer the `microsoft-learn` MCP server for Microsoft topics.
2. Confirm that the version is still supported.
3. Check that the package is maintained and has no known vulnerabilities.

Keep it short: one or two searches for what can change the result. If you cannot check something, say so in your report.

## Schema

- Use `decimal` for money, never `float`. Use `datetime2` or `datetimeoffset` for dates.
- Give `nvarchar` columns a real length. Avoid `nvarchar(max)` unless you need it.
- Protect data with constraints: `NOT NULL`, foreign keys, unique and check constraints.
- Store files, images and PDFs in file storage. Keep only the address in the database.

## Queries

- Always use parameters. Never build SQL by joining strings.
- Select the columns you need, not `SELECT *`.
- `LIKE '%text%'` cannot seek an index. It is fine for small tables. For large ones consider full-text search.
- Check the execution plan before you add an index. Each index makes writes slower.

## Security and local setup

- Give the application its own login with the minimum permissions. Use `sa` only on a local machine.
- In Docker, publish the port on `127.0.0.1`, read the password from `.env` and add a health check.
- Use `TrustServerCertificate=True` only in local development.

## Sources

- [SQL injection](https://learn.microsoft.com/en-us/sql/relational-databases/security/sql-injection)
- [float and real are approximate](https://learn.microsoft.com/en-us/sql/t-sql/data-types/float-and-real-transact-sql)
