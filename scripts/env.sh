# Source this file from a project folder that has a docker-compose.yml:
#   source ../scripts/env.sh
# It starts SQL Server, sets the connection string and finds .NET 10.

_scripts="$(cd "$(dirname "${BASH_SOURCE[0]:-$0}")" && pwd)"

[ -f .env ] || cp .env.example .env
set -a; . ./.env; set +a
export ConnectionStrings__Products="Server=localhost,${MSSQL_PORT};Database=Products;User=sa;Password=${MSSQL_SA_PASSWORD};TrustServerCertificate=True"

if ! dotnet --list-sdks 2>/dev/null | grep -q '^10\.'; then
  echo "No .NET 10 SDK found. Using the official Docker image."
  export PATH="$_scripts/docker-bin:$PATH"
fi

docker compose up -d --wait

# Installs the project tools (dotnet-ef) listed in .config/dotnet-tools.json.
if [ -f .config/dotnet-tools.json ]; then dotnet tool restore; fi
