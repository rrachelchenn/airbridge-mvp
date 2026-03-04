#!/usr/bin/env bash
# Run this script from the project root after accepting the Xcode license:
#   sudo xcodebuild -license
# Then: ./push-to-github.sh

set -e
cd "$(dirname "$0")"

echo "→ Checking Git..."
if ! git rev-parse --git-dir >/dev/null 2>&1; then
  git init
  git add .
  git commit -m "AirBridge MVP: Unified Precision Departure Engine"
  git branch -M main
  echo "✓ Git repo initialized and committed."
else
  if [ -n "$(git status --porcelain)" ]; then
    git add .
    git commit -m "AirBridge MVP: updates" || true
  fi
  echo "✓ Git repo already initialized."
fi

echo ""
echo "→ Creating GitHub repo and pushing..."
if command -v gh >/dev/null 2>&1; then
  if gh auth status 2>/dev/null; then
    gh repo create airbridge-mvp --public --source=. --remote=origin --push
    echo ""
    echo "✓ Done! Repo: https://github.com/$(gh repo view --json nameWithOwner -q .nameWithOwner)"
    echo "  Deploy at: https://vercel.com/new (import this repo)"
    exit 0
  fi
fi

echo "  GitHub CLI (gh) not available or not logged in."
echo ""
echo "  Do this manually:"
echo "  1. Create a new repo at https://github.com/new (name: airbridge-mvp, public, no README)"
echo "  2. Run:"
echo "     git remote add origin https://github.com/YOUR_USERNAME/airbridge-mvp.git"
echo "     git push -u origin main"
echo "  3. Deploy at https://vercel.com/new by importing the repo."
