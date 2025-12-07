# Branch Protection Rules

This document describes the branch protection rules configured for the Unifyr Backend repository.

## Main Branch (`main`)

**Purpose:** Production-ready code

**Protection Rules:**
- ✅ Require pull request reviews before merging
  - Required approvals: **2**
  - Dismiss stale reviews when new commits are pushed
- ✅ Require status checks to pass before merging
  - Required checks:
    - `test` (CI workflow)
    - `build` (CI workflow)
- ✅ Require branches to be up to date before merging
- ✅ Require linear history
- ✅ Do not allow force pushes
- ✅ Do not allow deletions
- ✅ Include administrators

**Merge Strategy:** Squash and merge (recommended) or Merge commit

**Who can merge:** Maintainers and admins only

## Staging Branch (`staging`)

**Purpose:** Pre-production testing and integration

**Protection Rules:**
- ✅ Require pull request reviews before merging
  - Required approvals: **1**
  - Dismiss stale reviews when new commits are pushed
- ✅ Require status checks to pass before merging
  - Required checks:
    - `test` (CI workflow)
    - `build` (CI workflow)
- ✅ Require branches to be up to date before merging
- ✅ Do not allow force pushes
- ✅ Do not allow deletions
- ✅ Include administrators

**Merge Strategy:** Merge commit or Rebase and merge

**Who can merge:** Maintainers and admins

## Dev Branch (`dev`)

**Purpose:** Active development branch

**Protection Rules:**
- ✅ Require pull request reviews before merging
  - Required approvals: **1**
- ✅ Require status checks to pass before merging
  - Required checks:
    - `test` (CI workflow)
- ⚠️ Allow force pushes (for rebasing feature branches)
- ✅ Do not allow deletions
- ✅ Include administrators

**Merge Strategy:** Any merge strategy allowed

**Who can merge:** All team members with write access

## Setting Up Branch Protection

### Via GitHub UI

1. Go to repository **Settings** → **Branches**
2. Click **Add rule** or edit existing rule
3. Configure protection rules as described above
4. Click **Create** or **Save changes**

### Via GitHub API

```bash
# Example: Protect main branch
gh api repos/:owner/:repo/branches/main/protection \
  --method PUT \
  --field required_status_checks='{"strict":true,"contexts":["test","build"]}' \
  --field enforce_admins=true \
  --field required_pull_request_reviews='{"required_approving_review_count":2}' \
  --field restrictions=null
```

### Via Terraform (if using Infrastructure as Code)

```hcl
resource "github_branch_protection" "main" {
  repository_id = github_repository.unifyr_backend.id
  pattern       = "main"

  required_status_checks {
    strict   = true
    contexts = ["test", "build"]
  }

  required_pull_request_reviews {
    required_approving_review_count = 2
    dismiss_stale_reviews           = true
  }

  enforce_admins                  = true
  require_conversation_resolution = true
}
```

## Required Status Checks

### CI Workflow Checks

- **test** - Runs unit and integration tests
- **build** - Builds the application
- **lint** - Runs linter checks

### Deployment Checks (for staging/main)

- **deploy-dev** - Development deployment (for dev branch)
- **deploy-staging** - Staging deployment (for staging branch)
- **deploy-prod** - Production deployment (for main branch)

## Review Requirements

### Main Branch
- **Minimum approvals:** 2
- **Reviewers:** At least one maintainer must approve
- **Stale reviews:** Dismissed when new commits are pushed

### Staging Branch
- **Minimum approvals:** 1
- **Reviewers:** Any team member with write access
- **Stale reviews:** Dismissed when new commits are pushed

### Dev Branch
- **Minimum approvals:** 1
- **Reviewers:** Any team member with write access
- **Stale reviews:** Not dismissed (allows iterative development)

## Bypass Permissions

Only repository administrators can bypass branch protection rules. This should only be used in emergencies (e.g., critical hotfixes).

## Best Practices

1. **Never force push to protected branches** - Use pull requests instead
2. **Keep PRs small** - Easier to review and less likely to have conflicts
3. **Update PRs regularly** - Rebase on target branch to keep up to date
4. **Use draft PRs** - For work in progress
5. **Request specific reviewers** - Tag relevant team members
6. **Respond to review comments** - Address feedback promptly

## Troubleshooting

### PR Cannot Be Merged

**Issue:** "This branch has conflicts that must be resolved"

**Solution:**
```bash
git checkout dev
git pull origin dev
git checkout your-feature-branch
git rebase dev
# Resolve conflicts
git push origin your-feature-branch --force-with-lease
```

### Status Checks Not Running

**Issue:** Required status checks are not appearing

**Solution:**
1. Ensure workflows are in `.github/workflows/`
2. Check workflow syntax is correct
3. Verify workflow runs on the correct branch
4. Check Actions tab for workflow run status

### Cannot Push to Protected Branch

**Issue:** "You cannot push to this branch"

**Solution:**
- Create a feature branch instead
- Create a pull request
- Get required approvals
- Merge via GitHub UI

## Emergency Procedures

### Hotfix to Production

1. Create hotfix branch from `main`
2. Make changes
3. Create PR to `main`
4. Get emergency approval (can reduce to 1 approval)
5. Merge to `main`
6. Immediately merge to `staging` and `dev`

### Rollback Production

1. Revert commit on `main`
2. Create PR with revert commit
3. Fast-track approval
4. Deploy immediately

## Monitoring

- Monitor branch protection compliance via GitHub Insights
- Review PR merge times
- Track force push attempts (should be zero on protected branches)
- Monitor review turnaround times

