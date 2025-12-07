# Branching Strategy Setup

## Quick Start

The Unifyr Backend uses a **Git Flow** inspired branching strategy with three main branches:

- **`main`** - Production-ready code
- **`staging`** - Pre-production testing
- **`dev`** - Active development

## Initial Setup

### 1. Initialize Branches

```bash
# Make script executable
chmod +x scripts/setup-branches.sh

# Run setup script
./scripts/setup-branches.sh
```

Or manually:

```bash
# Create dev branch
git checkout -b dev
git push -u origin dev

# Create staging branch
git checkout -b staging
git push -u origin staging

# Return to main
git checkout main
```

### 2. Set Up Branch Protection

See `.github/BRANCH_PROTECTION.md` for detailed instructions.

**Quick setup via GitHub UI:**
1. Go to **Settings** → **Branches**
2. Add protection rules for `main`, `staging`, and `dev`
3. Configure as described in `BRANCH_PROTECTION.md`

### 3. Configure Environments

Each branch maps to an environment:

- **`main`** → Production (use `.env.prod.example` as template)
- **`staging`** → Staging (use `.env.staging.example` as template)
- **`dev`** → Development (use `.env.dev.example` as template)

**Set up environment variables:**

1. **Local Development:**
   ```bash
   cp env.dev.example .env
   # Edit .env with your local values
   ```

2. **GitHub Secrets** (for CI/CD):
   - Go to **Settings** → **Secrets and variables** → **Actions**
   - Add secrets for each environment:
     - `DEV_DATABASE_URL`
     - `STAGING_DATABASE_URL`
     - `PROD_DATABASE_URL`
     - `JWT_SECRET` (per environment)
     - `JWT_REFRESH_SECRET` (per environment)

### 4. Verify GitHub Actions

Workflows are configured in `.github/workflows/`:

- **`ci.yml`** - Runs on all branches (test, lint, build)
- **`deploy-dev.yml`** - Deploys to dev on push to `dev` branch
- **`deploy-staging.yml`** - Deploys to staging on push to `staging` branch
- **`deploy-prod.yml`** - Deploys to production on push to `main` branch

**Enable workflows:**
1. Go to **Actions** tab in GitHub
2. Workflows should be automatically enabled
3. Update deployment steps in workflow files with your deployment platform

## Workflow Overview

### Feature Development

```bash
# 1. Start from dev
git checkout dev
git pull origin dev

# 2. Create feature branch
git checkout -b feature/my-feature

# 3. Develop and commit
git add .
git commit -m "feat: add new feature"

# 4. Push and create PR
git push origin feature/my-feature
# Create PR: feature/my-feature -> dev
```

### Staging Release

```bash
# 1. Merge dev to staging
git checkout staging
git pull origin staging
git merge dev
git push origin staging

# 2. Test on staging environment
# 3. Create PR: staging -> main (for production)
```

### Production Release

```bash
# 1. Merge staging to main
git checkout main
git pull origin main
git merge staging
git tag v1.0.0
git push origin main --tags

# 2. Production deployment happens automatically via GitHub Actions
```

## Environment Configuration

### Development
- **Branch:** `dev`
- **Environment File:** `.env.dev` (copy from `env.dev.example`)
- **Database:** `unifyr_dev`
- **URL:** `http://localhost:3001` or `https://dev-api.unifyr.com`

### Staging
- **Branch:** `staging`
- **Environment File:** Use GitHub Secrets (reference `env.staging.example`)
- **Database:** `unifyr_staging`
- **URL:** `https://staging-api.unifyr.com`

### Production
- **Branch:** `main`
- **Environment File:** Use secrets management (reference `env.prod.example`)
- **Database:** `unifyr_prod`
- **URL:** `https://api.unifyr.com`

## Documentation

- **`GIT_WORKFLOW.md`** - Complete git workflow guide
- **`.github/BRANCH_PROTECTION.md`** - Branch protection rules
- **`.github/PULL_REQUEST_TEMPLATE.md`** - PR template
- **`env.*.example`** - Environment configuration templates

## Best Practices

1. ✅ Always branch from `dev` for new features
2. ✅ Keep feature branches small and focused
3. ✅ Use conventional commit messages
4. ✅ Create PRs for all changes
5. ✅ Get required approvals before merging
6. ✅ Test on staging before production
7. ✅ Never push directly to `main` or `staging`
8. ✅ Use tags for production releases

## Troubleshooting

### Branch Doesn't Exist on Remote

```bash
git push -u origin <branch-name>
```

### Need to Update Branch Protection

See `.github/BRANCH_PROTECTION.md` for instructions.

### CI/CD Not Running

1. Check workflow files in `.github/workflows/`
2. Verify workflows are enabled in GitHub Actions
3. Check workflow syntax
4. Review Actions tab for errors

## Support

For questions or issues:
1. Check `GIT_WORKFLOW.md` for detailed workflow
2. Review `.github/BRANCH_PROTECTION.md` for branch rules
3. Check GitHub Actions logs for CI/CD issues

