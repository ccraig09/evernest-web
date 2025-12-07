#!/bin/bash

# Setup Git Branches for Unifyr Backend
# This script initializes the proper branching structure

set -e

echo "🚀 Setting up Git branches for Unifyr Backend..."

# Check if we're in a git repository
if [ ! -d .git ]; then
    echo "❌ Error: Not in a git repository"
    echo "   Initialize git first: git init"
    exit 1
fi

# Get current branch
CURRENT_BRANCH=$(git branch --show-current)

# Create dev branch if it doesn't exist
if ! git show-ref --verify --quiet refs/heads/dev; then
    echo "📦 Creating dev branch..."
    git checkout -b dev
    echo "✅ dev branch created"
else
    echo "ℹ️  dev branch already exists"
fi

# Create staging branch if it doesn't exist
if ! git show-ref --verify --quiet refs/heads/staging; then
    echo "📦 Creating staging branch..."
    git checkout -b staging
    echo "✅ staging branch created"
else
    echo "ℹ️  staging branch already exists"
fi

# Switch back to original branch
git checkout $CURRENT_BRANCH

echo ""
echo "✅ Branch setup complete!"
echo ""
echo "Current branches:"
git branch -a
echo ""
echo "Next steps:"
echo "1. Push branches to remote: git push -u origin dev staging"
echo "2. Set up branch protection rules (see .github/BRANCH_PROTECTION.md)"
echo "3. Configure GitHub Actions workflows"
echo "4. Set up environment variables in GitHub Secrets"

