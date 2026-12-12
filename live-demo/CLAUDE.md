# Product catalog

Demo project: .NET 10 API, SQL Server and a React UI. Only the specs exist at the start.

## Where things are
- `specs/`: the source of truth. Read the matching spec before you write code.
- `backend/`: ASP.NET Core minimal API, EF Core and MSTest.
- `frontend/`: React, TypeScript, Fluent UI and Playwright.

## Commands
- Database: already running when you start with `./start.sh`, which also sets `ConnectionStrings__Products`
- API: `dotnet run --project backend/src/Products.Api`
- API tests: `dotnet test` inside `backend/`
- UI: `npm run dev` inside `frontend/`
- UI tests: `npm run test:e2e` inside `frontend/`, with the API running

## Rules
- Target .NET 10 (LTS). Check current docs before adding a package.
- If the spec does not say it, ask. Do not assume.
- Never commit secrets. Local passwords live in `.env` and user secrets.
- Code, comments and commit messages are in English.
