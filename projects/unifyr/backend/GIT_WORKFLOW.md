# Git Workflow Guide for Unifyr Backend

## Branching Strategy

We use a **Git Flow** inspired branching strategy with three main branches:

### Main Branches

1. **`main`** - Production-ready code
   - Always deployable
   - Protected branch (requires PR approval)
   - Only merged from `staging`
   - Tagged with version numbers

2. **`staging`** - Pre-production testing
   - Integration branch for testing
   - Protected branch (requires PR approval)
   - Merged from `dev` after feature completion
   - Deployed to staging environment

3. **`dev`** - Development branch
   - Active development branch
   - All feature branches merge here
   - Deployed to development environment

### Supporting Branches

- **`feature/*`** - New features
  - Branch from: `dev`
  - Merge back to: `dev`
  - Naming: `feature/user-authentication`, `feature/event-crud`

- **`bugfix/*`** - Bug fixes
  - Branch from: `dev` (or `staging` for hotfixes)
  - Merge back to: `dev` (and `staging` if needed)
  - Naming: `bugfix/login-error`, `bugfix/event-deletion`

- **`hotfix/*`** - Critical production fixes
  - Branch from: `main`
  - Merge back to: `main` and `staging`
  - Naming: `hotfix/security-patch`, `hotfix/critical-bug`

- **`release/*`** - Release preparation
  - Branch from: `staging`
  - Merge back to: `main` and `dev`
  - Naming: `release/v1.0.0`

## Workflow Examples

### Feature Development

```bash
# 1. Start from dev branch
git checkout dev
git pull origin dev

# 2. Create feature branch
git checkout -b feature/new-endpoint

# 3. Develop and commit
git add .
git commit -m "feat: add new endpoint"

# 4. Push and create PR
git push origin feature/new-endpoint
# Create PR: feature/new-endpoint -> dev

# 5. After PR approval, merge to dev
# (Done via GitHub UI)

# 6. Delete local branch
git checkout dev
git pull origin dev
git branch -d feature/new-endpoint
```

### Staging Release

```bash
# 1. Merge dev to staging
git checkout staging
git pull origin staging
git merge dev

# 2. Resolve conflicts if any
# 3. Test on staging environment
# 4. Push to staging
git push origin staging

# 5. Create PR: staging -> main (for production release)
```

### Hotfix (Production Bug)

```bash
# 1. Create hotfix from main
git checkout main
git pull origin main
git checkout -b hotfix/critical-bug

# 2. Fix and commit
git add .
git commit -m "fix: critical bug in production"

# 3. Merge to main
git checkout main
git merge hotfix/critical-bug
git push origin main

# 4. Merge to staging
git checkout staging
git merge hotfix/critical-bug
git push origin staging

# 5. Merge to dev
git checkout dev
git merge hotfix/critical-bug
git push origin dev
```

## Commit Message Convention

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks
- `perf`: Performance improvements
- `ci`: CI/CD changes

### Examples

```bash
feat(auth): add JWT refresh token endpoint
fix(events): resolve event deletion bug
docs(readme): update setup instructions
refactor(users): simplify user service logic
test(auth): add integration tests for login
chore(deps): update NestJS to v10.3.0
```

## Branch Protection Rules

### Main Branch
- ✅ Require pull request reviews (2 approvals)
- ✅ Require status checks to pass
- ✅ Require branches to be up to date
- ✅ Require linear history
- ✅ Do not allow force pushes
- ✅ Do not allow deletions

### Staging Branch
- ✅ Require pull request reviews (1 approval)
- ✅ Require status checks to pass
- ✅ Require branches to be up to date
- ✅ Do not allow force pushes

### Dev Branch
- ✅ Require pull request reviews (1 approval)
- ✅ Require status checks to pass
- ⚠️ Allow force pushes (for rebasing)

## Environment Configuration

Each branch maps to an environment:

- **`main`** → Production (`.env.prod`)
- **`staging`** → Staging (`.env.staging`)
- **`dev`** → Development (`.env.dev`)

### Setting Environment Variables

1. **Local Development:**
   ```bash
   cp .env.dev .env
   # Edit .env with your local values
   ```

2. **Staging:**
   - Use GitHub Secrets or environment variables in deployment platform
   - Reference `.env.staging` as template

3. **Production:**
   - Use secrets management (AWS Secrets Manager, HashiCorp Vault, etc.)
   - Never commit production secrets to git

## Pull Request Process

### Creating a PR

1. **Title:** Use conventional commit format
   ```
   feat(auth): add refresh token endpoint
   ```

2. **Description:** Include
   - What changed
   - Why it changed
   - How to test
   - Screenshots (if UI changes)

3. **Labels:** Add appropriate labels
   - `feature`, `bugfix`, `hotfix`
   - `breaking-change` (if applicable)
   - `documentation`, `test`

4. **Reviewers:** Assign at least one reviewer

### PR Checklist

- [ ] Code follows style guidelines
- [ ] Tests added/updated
- [ ] Documentation updated
- [ ] No console.logs or debug code
- [ ] Environment variables documented
- [ ] Migration scripts included (if DB changes)
- [ ] Breaking changes documented

## Release Process

### Version Numbering

We use [Semantic Versioning](https://semver.org/):
- `MAJOR.MINOR.PATCH` (e.g., `1.2.3`)
- `MAJOR`: Breaking changes
- `MINOR`: New features (backward compatible)
- `PATCH`: Bug fixes

### Release Steps

1. **Create release branch from staging**
   ```bash
   git checkout staging
   git pull origin staging
   git checkout -b release/v1.2.0
   ```

2. **Update version**
   ```bash
   # Update package.json version
   npm version 1.2.0 --no-git-tag
   ```

3. **Update CHANGELOG.md**
   - Document all changes since last release

4. **Merge to main**
   ```bash
   git checkout main
   git merge release/v1.2.0
   git tag v1.2.0
   git push origin main --tags
   ```

5. **Merge back to dev**
   ```bash
   git checkout dev
   git merge release/v1.2.0
   git push origin dev
   ```

6. **Create GitHub Release**
   - Use tag `v1.2.0`
   - Include changelog
   - Attach release notes

## CI/CD Integration

### GitHub Actions Workflows

- **On PR to `dev`:** Run tests, lint, build
- **On PR to `staging`:** Run tests, lint, build, deploy to staging
- **On merge to `main`:** Run tests, lint, build, deploy to production

See `.github/workflows/` for workflow definitions.

## Best Practices

1. **Keep branches small:** One feature per branch
2. **Commit often:** Small, logical commits
3. **Write good commit messages:** Clear and descriptive
4. **Test before PR:** Run tests locally
5. **Update docs:** Keep documentation current
6. **Review carefully:** Don't rush PR reviews
7. **Communicate:** Use PR comments for discussion

## Troubleshooting

### Merge Conflicts

```bash
# Update your branch
git checkout dev
git pull origin dev

# Rebase your feature branch
git checkout feature/my-feature
git rebase dev

# Resolve conflicts, then continue
git add .
git rebase --continue
```

### Undo Last Commit (before push)

```bash
git reset --soft HEAD~1
```

### Update Branch from Remote

```bash
git fetch origin
git checkout dev
git pull origin dev
```

## Resources

- [Git Flow](https://nvie.com/posts/a-successful-git-branching-model/)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [Semantic Versioning](https://semver.org/)
- [GitHub Flow](https://guides.github.com/introduction/flow/)

