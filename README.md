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

You need Docker, Node.js 22 or later and the .NET 10 SDK. Without the SDK, the script uses the official Docker image.

```bash
./finished-project/start.sh
```

It creates `.env` from `.env.example` and starts everything:

- UI: http://localhost:5173
- Swagger: http://localhost:5080/swagger

Tests:

```bash
(cd finished-project/backend && dotnet test)
(cd finished-project/frontend && npm run test:e2e)   # needs the app running and Google Chrome
```

## Try the live demo

```bash
./live-demo/start.sh
```

It starts SQL Server and opens Claude Code with the local plugin. It uses other ports (5090 and 5174), so the finished project can run at the same time. Then run:

```
/microsoft-stack:net-developer specs/backend.md
```

## Where the practices come from

The skills in this repository are our own short summaries. Each one ends with the official pages it is based on, mostly from Microsoft Learn.

The .NET team also publishes its own skills. They go deeper, and this plugin uses them when they are installed:

```
/plugin marketplace add dotnet/skills
/plugin install dotnet-aspnetcore@dotnet-agent-skills
/plugin install dotnet-data@dotnet-agent-skills
/plugin install dotnet-test@dotnet-agent-skills
```

## Other AI tools

`SKILL.md` is an [open standard](https://agentskills.io), so you can copy the `skills/` folders to other tools, such as GitHub Copilot, Codex or Gemini CLI. Agents and commands use a different format in each tool and need changes.

## Official Microsoft resources

- [dotnet/skills](https://github.com/dotnet/skills): agent skills from the .NET team
- [Microsoft Learn MCP server](https://github.com/MicrosoftDocs/mcp)

## License

MIT
