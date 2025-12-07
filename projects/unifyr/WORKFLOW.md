# Unifyr Development Workflow

This document describes how to work with the Unifyr backend and frontend as standalone repositories, and how to sync changes back into `the-lab` monorepo.

## Repository Structure

- **Standalone repos** (primary development):
  - `unifyr-backend`: `/Users/carloscraig/Development/the-lab/projects/unifyr-backend`
  - `unifyr-frontend`: `/Users/carloscraig/Development/the-lab/projects/unifyr-frontend`
- **Monorepo integration**:
  - `the-lab`: Contains `projects/unifyr/backend` and `projects/unifyr/frontend` as git subtrees

## Daily Development Workflow

### Working in Standalone Repos

1. **Open the repo directly in Cursor:**

   ```bash
   # For backend work
   cd /Users/carloscraig/Development/the-lab/projects/unifyr-backend
   cursor .

   # For frontend work
   cd /Users/carloscraig/Development/the-lab/projects/unifyr-frontend
   cursor .
   ```

2. **Make your changes** in the standalone repo as normal
3. **Commit and push** to the standalone repo:
   ```bash
   git add .
   git commit -m "feat: your changes"
   git push origin main
   ```

### Syncing Changes into the-lab Monorepo

When you want to update `the-lab` with changes from the standalone repos:

1. **Navigate to the-lab:**

   ```bash
   cd /Users/carloscraig/Development/the-lab
   ```

2. **Pull latest changes from standalone repos:**

   ```bash
   # Update backend subtree
   git subtree pull --prefix=projects/unifyr/backend unifyr-backend main --squash

   # Update frontend subtree
   git subtree pull --prefix=projects/unifyr/frontend unifyr-frontend main --squash
   ```

3. **Commit the subtree updates:**
   ```bash
   git add projects/unifyr/backend projects/unifyr/frontend
   git commit -m "chore: sync backend and frontend from standalone repos"
   git push origin master
   ```

## Git Subtree Commands Reference

### Adding Subtrees (already done, for reference)

```bash
# Add backend subtree
git subtree add --prefix=projects/unifyr/backend unifyr-backend main --squash

# Add frontend subtree
git subtree add --prefix=projects/unifyr/frontend unifyr-frontend main --squash
```

### Pulling Updates (use this regularly)

```bash
# Pull backend updates
git subtree pull --prefix=projects/unifyr/backend unifyr-backend main --squash

# Pull frontend updates
git subtree pull --prefix=projects/unifyr/frontend unifyr-frontend main --squash
```

### Pushing Updates (if you make changes directly in the-lab)

**Note:** Generally, you should make changes in the standalone repos, not directly in `the-lab`. But if you need to push changes from `the-lab` back to the standalone repos:

```bash
# Push backend changes
git subtree push --prefix=projects/unifyr/backend unifyr-backend main

# Push frontend changes
git subtree push --prefix=projects/unifyr/frontend unifyr-frontend main
```

## Best Practices

1. **Primary development happens in standalone repos** - Open `unifyr-backend` or `unifyr-frontend` directly in Cursor for daily work
2. **Sync to the-lab periodically** - When you want to update the monorepo, use `git subtree pull`
3. **Don't edit directly in the-lab** - Changes should be made in standalone repos, then synced
4. **Use conventional commits** - Follow the commit message conventions in each repo's documentation

## Troubleshooting

### Merge conflicts during subtree pull

If you get conflicts when pulling subtrees:

```bash
# Resolve conflicts manually, then:
git add projects/unifyr/backend  # or frontend
git commit
```

### Forgot to sync for a while

If you've made many commits in standalone repos and want to sync:

```bash
cd /Users/carloscraig/Development/the-lab
git subtree pull --prefix=projects/unifyr/backend unifyr-backend main --squash
git subtree pull --prefix=projects/unifyr/frontend unifyr-frontend main --squash
git commit -m "chore: sync latest backend and frontend changes"
```

## Remote Configuration

The `the-lab` repo has these remotes configured:

- `origin`: The main the-lab repository
- `unifyr-backend`: Points to `https://github.com/ccraig09/unifyr-backend.git`
- `unifyr-frontend`: Points to `https://github.com/ccraig09/unifyr-frontend.git`

You can verify with:

```bash
git remote -v
```
