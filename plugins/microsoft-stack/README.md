# microsoft-stack

Claude Code plugin with best practices for .NET 10, EF Core, SQL Server, MSTest, React, Fluent UI and Playwright.

- **Commands:** `net-developer` and `ui-developer` plan the work, ask for approval and coordinate specialist subagents. `net-review` checks .NET code without changing it.
- **Agents:** seven specialists, one for each technology.
- **Skills:** one for each technology. Every skill tells the agent to check current documentation, support status and known vulnerabilities before it writes code.
- **MCP:** connects to the public Microsoft Learn server at `learn.microsoft.com`. It needs no account.

Run `/microsoft-stack:net-developer specs/backend.md` in a project that has a spec.
