---
name: dotnet-10
description: Best practices for C# and ASP.NET Core on .NET 10. Use when creating or changing a .NET project, an API endpoint, validation, configuration, logging or dependency injection.
---

# C# and ASP.NET Core on .NET 10

## Research first

What you remember can be out of date. Before you choose a version, a package or an API:

1. Check the current official docs. Prefer the `microsoft-learn` MCP server for Microsoft topics.
2. Confirm that the version is still supported.
3. Check that the package is maintained and has no known vulnerabilities.

Keep it short: one or two searches for what can change the result. If you cannot check something, say so in your report.

## Project

- Target `net10.0`. It is the LTS release, supported until November 2028. .NET 8 and .NET 9 reached end of support on November 10, 2026.
- Put shared settings in `Directory.Build.props`: nullable reference types, implicit usings, analyzers and warnings as errors.
- Run `dotnet list package --vulnerable --include-transitive` after adding packages.

## Code

- Use async from end to end. Never block with `.Result` or `.Wait()`.
- Accept a `CancellationToken` in every endpoint and pass it on.
- Get services through dependency injection, not with `new`.
- Use records for requests and responses. Never return EF entities from the API.
- Log with `ILogger` and message templates, not `Console.WriteLine`. Do not log personal data or secrets.
- Catch only exceptions you can handle. Do not swallow `Exception`.

## Minimal APIs

- Group endpoints by feature in an extension method: `app.MapProductEndpoints()`.
- Return `TypedResults`, so the OpenAPI document is correct.
- Validate with data annotations and `builder.Services.AddValidation()`, built into .NET 10.
- Return errors as Problem Details: `AddProblemDetails()` and `UseExceptionHandler()`.
- Use `Microsoft.AspNetCore.OpenApi` for the document. Show Swagger UI in development only.

## Configuration

- Keep secrets out of the repository: user secrets or environment variables locally, a secret store in production.
- Allow only known origins in CORS.

## Official skill from the .NET team

If `dotnet-aspnetcore:dotnet-webapi` is installed, load it too. It goes into more detail. When it disagrees with this skill, follow it, unless the project spec says otherwise.

## Sources

- [ASP.NET Core best practices](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/best-practices)
- [Minimal APIs](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/minimal-apis)
- [Keep secrets out of code](https://learn.microsoft.com/en-us/aspnet/core/security/app-secrets)
- [.NET support policy](https://dotnet.microsoft.com/en-us/platform/support/policy)
