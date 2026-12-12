#!/usr/bin/env bash
# Starts SQL Server, the API and the UI. Press Ctrl+C to stop the API and the UI.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
source ../scripts/env.sh

[ -d frontend/node_modules ] || (cd frontend && npm ci)

# Killing the Docker client does not always stop its container, so name it and remove it.
export DOTNET_CONTAINER_NAME="agentic-dotnet-api"
stop() {
  trap - EXIT INT TERM
  docker rm -f "$DOTNET_CONTAINER_NAME" >/dev/null 2>&1 || true
  kill 0
}
trap stop EXIT INT TERM

(cd backend && dotnet run --project src/Products.Api --launch-profile http) &
(cd frontend && npm run dev) &

echo "UI:      http://localhost:5173"
echo "Swagger: http://localhost:5080/swagger"
wait
