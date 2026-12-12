#!/usr/bin/env bash
# Prepares the database and opens Claude Code with the local plugin.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
source ../scripts/env.sh
exec claude --plugin-dir ../plugins/microsoft-stack --permission-mode acceptEdits "$@"
