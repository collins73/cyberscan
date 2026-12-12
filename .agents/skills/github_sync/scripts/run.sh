#!/bin/bash

# GitHub Sync Skill - Checks for changes and auto-commits/pushes to GitHub
# Usage: run_skill github_sync autodoctor

PROJECT_NAME="$1"
TIMESTAMP=$(date '+%Y-%m-%d %H:%M:%S')

if [ "$PROJECT_NAME" = "autodoctor" ]; then
  REPO_PATH="/app"
  REPO_URL="https://github.com/collins73/autodoctor-ai"
  GIT_TOKEN="$AUTODOCTOR"
elif [ "$PROJECT_NAME" = "codeguard" ]; then
  REPO_PATH="/app"
  REPO_URL="https://github.com/collins73/cyberscan"
  GIT_TOKEN="$CODEGUARD"
else
  echo "Unknown project: $PROJECT_NAME"
  exit 1
fi

if [ -z "$GIT_TOKEN" ]; then
  echo "GitHub token not found for $PROJECT_NAME"
  exit 1
fi

cd "$REPO_PATH" 2>/dev/null || {
  echo "Repository path not found: $REPO_PATH"
  exit 1
}

# Check if this is a git repo
if [ ! -d .git ]; then
  echo "Not a git repository: $REPO_PATH"
  exit 1
fi

# Auth: the token is read from the environment at call time by an in-memory
# credential helper. Nothing is ever written to disk.
export GIT_TOKEN
git_auth() {
  git -c credential.helper= \
      -c 'credential.helper=!f() { echo username=collinsd73; echo "password=$GIT_TOKEN"; }; f' \
      "$@"
}
# Remove any plain-text credentials left by older versions of this script
rm -f ~/.git-credentials
git config --global --unset credential.helper 2>/dev/null || true

# Check for changes
git_auth fetch origin 2>/dev/null || true
git status --porcelain > /tmp/git_status.txt

if [ -s /tmp/git_status.txt ]; then
  echo "Changes detected in $PROJECT_NAME:"
  cat /tmp/git_status.txt
  
  # Stage and commit
  git add -A
  git commit -m "Auto-sync: $TIMESTAMP" || echo "Nothing new to commit"
  
  # Push to origin
  git_auth push origin main 2>&1 || git_auth push origin master 2>&1 || echo "Push failed"
  
  echo "✓ Changes committed and pushed at $TIMESTAMP"
else
  echo "Repository is up to date ($PROJECT_NAME)"
fi

# Cleanup
rm -f /tmp/git_status.txt