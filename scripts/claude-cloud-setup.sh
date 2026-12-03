#!/bin/bash
# Installs project dependencies in Claude Code cloud sessions.
# Runs from the SessionStart hook in .claude/settings.json; exits immediately on local machines.

if [ "$CLAUDE_CODE_REMOTE" != "true" ]; then
  exit 0
fi

set -u
cd "$CLAUDE_PROJECT_DIR" || exit 1

# Skip when package.json, package-lock.json and this script are unchanged since the last install
hashes=node_modules/.claude_cloud_setup.sha256
if ! sha256sum --check --status "$hashes" 2>/dev/null; then
  rm -f "$hashes"
  npm ci && sha256sum scripts/claude-cloud-setup.sh package.json package-lock.json > "$hashes"
fi

# Fetchers throw without NEXT_PUBLIC_API_BASE_URL; point at a local blog-api
if [ ! -f .env.local ]; then
  printf 'NEXT_PUBLIC_API_BASE_URL=http://localhost:8000\nNEXT_PUBLIC_GRAPHQL_PATH=/graphql\n' > .env.local
fi
exit 0
