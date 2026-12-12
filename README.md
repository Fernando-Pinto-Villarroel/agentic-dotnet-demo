# Agentic .NET demo

How to build software with AI agents and Microsoft technologies, without vibe coding. Companion repository for a talk at .NET Conf 2026 Bolivia.

| Folder | What it has |
|---|---|
| `plugins/microsoft-stack/` | Claude Code plugin with 7 specialist agents, 7 skills and 3 commands |
| `finished-project/` | A product catalog built from its specs: .NET 10, EF Core, SQL Server, React and Fluent UI |
| `live-demo/` | Only the specs and the context file, ready for the agents to build |

## Use the plugin in your own projects

In Claude Code:

```
/plugin marketplace add Fernando-Pinto-Villarroel/agentic-dotnet-demo
/plugin install microsoft-stack@agentic-dotnet
```

| Command | What it does |
|---|---|
| `/microsoft-stack:net-developer specs/backend.md` | Plans the backend, asks for approval and coordinates the specialists |
| `/microsoft-stack:ui-developer specs/frontend.md` | Does the same for the front end |
| `/microsoft-stack:net-review` | Reviews .NET code against a checklist, without changing it |

The plugin connects to the Microsoft Learn MCP server, so agents can check current documentation before they write code.

## Run the finished project

You need the .NET 10 SDK, Node.js 22 or later, Docker and Google Chrome (for the UI tests).

```bash
cd finished-project
cp .env.example .env
docker compose up -d --wait

# Use the password from your .env file
dotnet user-secrets set "ConnectionStrings:Products" \
  "Server=localhost,14333;Database=Products;User=sa;Password=<your password>;TrustServerCertificate=True" \
  --project backend/src/Products.Api

dotnet run --project backend/src/Products.Api   # http://localhost:5080/swagger
```

In another terminal:

```bash
cd finished-project/frontend
npm install
npm run dev                                     # http://localhost:5173
```

Tests:

```bash
(cd finished-project/backend && dotnet test)
(cd finished-project/frontend && npm run test:e2e)
```

## Try the live demo

```bash
cd live-demo
cp .env.example .env
claude --plugin-dir ../plugins/microsoft-stack
```

Then run `/microsoft-stack:net-developer specs/backend.md`.

## Official Microsoft resources

- [dotnet/skills](https://github.com/dotnet/skills): agent skills from the .NET team
- [Microsoft Learn MCP server](https://github.com/MicrosoftDocs/mcp)

## License

MIT
