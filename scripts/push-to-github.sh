#!/usr/bin/env bash
# Push Flexibly to https://github.com/alison-luk/flexibly
# Prerequisite: create an empty repo named "flexibly" on GitHub (no README/license).

set -euo pipefail

REMOTE_NAME="${REMOTE_NAME:-github}"
REMOTE_URL="${REMOTE_URL:-https://github.com/alison-luk/flexibly.git}"
BRANCH="${BRANCH:-main}"

if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "Run this from the Flexibly repo root." >&2
  exit 1
fi

if git remote get-url "$REMOTE_NAME" >/dev/null 2>&1; then
  echo "Remote $REMOTE_NAME already exists: $(git remote get-url "$REMOTE_NAME")"
else
  git remote add "$REMOTE_NAME" "$REMOTE_URL"
  echo "Added remote $REMOTE_NAME -> $REMOTE_URL"
fi

git push -u "$REMOTE_NAME" "$BRANCH"
echo "Done. Open https://github.com/alison-luk/flexibly"