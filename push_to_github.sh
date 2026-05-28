#!/bin/bash
set -e

REPO_URL="https://TOTALLYMAJOR:${GITHUB_TOKEN}@github.com/TOTALLYMAJOR/ChampionSimulatorPearlEdition-.git"

git config user.email "agent@replit.com"
git config user.name "Replit Agent"

if git remote get-url origin > /dev/null 2>&1; then
  git remote set-url origin "$REPO_URL"
else
  git remote add origin "$REPO_URL"
fi

git push -u origin main
