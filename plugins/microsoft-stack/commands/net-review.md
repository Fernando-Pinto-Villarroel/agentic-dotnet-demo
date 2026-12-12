---
description: Review .NET code against current best practices, without changing it
argument-hint: "[path, or empty for the current changes]"
---

Review this .NET code: $ARGUMENTS

If no path is given, review the current Git changes. If there are none, review the backend. Do not edit any file.

Load the `microsoft-stack:dotnet-10`, `microsoft-stack:ef-core` and `microsoft-stack:mstest` skills first. Then check:

1. Async from end to end, with no `.Result` or `.Wait()`
2. Dependency injection instead of `new` for services
3. Nullable reference types enabled, with no unexplained `!`
4. `AsNoTracking` for read-only queries, and no N+1 queries
5. SQL always with parameters
6. `ILogger` instead of `Console.WriteLine`
7. No swallowed exceptions
8. Supported target framework and no vulnerable packages
9. No secrets in the code
10. Tests for the success and error cases

Show one line per check: ✓ passes, ! could improve, ✗ must be fixed. For each problem give the file and line, why it matters and the smallest fix. Report only what you confirmed in the code. End with the one change you would make first.
