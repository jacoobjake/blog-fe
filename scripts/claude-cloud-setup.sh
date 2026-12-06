#!/bin/bash
# Installs project dependencies in Claude Code cloud sessions.
# Started in the background by the SessionStart hook in .claude/settings.json; exits immediately on local machines.
# Progress: /tmp/claude-cloud-setup-<repo>.status (running | ok | failed) and /tmp/claude-cloud-setup-<repo>.log
# Rerun by hand from the repo root: bash scripts/claude-cloud-setup.sh

if [ "$CLAUDE_CODE_REMOTE" != "true" ]; then
  exit 0
fi

CLAUDE_PROJECT_DIR="${CLAUDE_PROJECT_DIR:-$(cd "$(dirname "$0")/.." && pwd)}"
cd "$CLAUDE_PROJECT_DIR" || exit 1
name=$(basename "$CLAUDE_PROJECT_DIR")
status=/tmp/claude-cloud-setup-$name.status
log=/tmp/claude-cloud-setup-$name.log
lock=/tmp/claude-cloud-setup-$name.lock

# One run at a time; take over a lock left by a run that was killed
if ! mkdir "$lock" 2>/dev/null; then
  if kill -0 "$(cat "$lock/pid" 2>/dev/null)" 2>/dev/null; then
    exit 0
  fi
  rm -rf "$lock" && mkdir "$lock" || exit 1
fi
echo $$ > "$lock/pid"
trap 'rm -rf "$lock"' EXIT

setup() {
  # Node: skip when the lockfile and this script are unchanged; --ignore-scripts skips git-hook installers
  local nhashes=node_modules/.claude_cloud_setup.sha256
  if ! sha256sum --check --status "$nhashes" 2>/dev/null; then
    rm -f "$nhashes"
    if [ -f package-lock.json ]; then
      npm ci --ignore-scripts --no-audit --no-fund || return 1
      sha256sum scripts/claude-cloud-setup.sh package.json package-lock.json > "$nhashes"
    else
      npm install --ignore-scripts --no-audit --no-fund || return 1
      sha256sum scripts/claude-cloud-setup.sh package.json > "$nhashes"
    fi
  fi

  # Fetchers throw without NEXT_PUBLIC_API_BASE_URL; point at a local blog-api
  if [ ! -f .env.local ]; then
    printf 'NEXT_PUBLIC_API_BASE_URL=http://localhost:8000\nNEXT_PUBLIC_GRAPHQL_PATH=/graphql\n' > .env.local || return 1
  fi
}

echo running > "$status"
if setup > "$log" 2>&1; then
  echo ok > "$status"
else
  echo "failed: see $log" > "$status"
fi
exit 0
