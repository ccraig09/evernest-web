# GitHub Cleanup Plan - 2025-12-06 7:00 PM CT

## 📊 Current GitHub State

### Existing Repos Found:

**The-Lab Workspace:**
- ✅ `the-lab` (private) - Already exists, but has OLD structure (last push: 2025-12-03)
  - **Action**: Force push new clean structure

**EverNest (Duplicates!):**
- ⚠️ `EverNest` (public) - Created 2025-11-25 - Old version
- ⚠️ `evernest-web` (public) - Created 2025-12-05 - Was the root duplicate
  - **Action**: Archive both, create fresh `evernest` repo

**Unifyr:**
- ✅ `unifyr-frontend` (private) - The old monorepo we just archived locally
  - **Action**: Keep as archive, create new `unifyr` repo with clean structure
- ✅ `unifyr-backend` (private) - Exists but likely outdated
  - **Action**: Will be replaced by new `unifyr` repo structure
- ✅ `Unifyr-Inspo` (public) - Design inspiration
  - **Action**: Keep as-is for design reference

**Money Shepherd:**
- ❌ Not found - Need to create fresh

---

## 🎯 Cleanup Strategy

### Phase 1: Archive Old Repos (Rename for Safety)

**EverNest Repos** (rename to preserve history):
```
EverNest → EverNest-archive-2025-11
evernest-web → evernest-web-archive-2025-12
```

**Unifyr Repos** (already have archives, can keep or rename):
```
unifyr-frontend → unifyr-frontend-archive-OLD (keep as-is, it's private)
unifyr-backend → unifyr-backend-archive-OLD (keep as-is, it's private)
Unifyr-Inspo → Keep as-is (design reference)
```

---

### Phase 2: Update the-lab with Clean Structure

**Repo**: `ccraig09/the-lab` (private, already exists)

**Actions**:
1. Check local git status
2. Add new clean structure
3. Force push to replace old content (safe because we have local backups)

**Alternative** (if you want to preserve old history):
1. Rename old repo: `the-lab` → `the-lab-archive-OLD`
2. Create fresh `the-lab` repo
3. Push new clean structure

---

### Phase 3: Create New Project Repos

When you open each project in separate windows, you'll create:

**New Repos to Create**:
- `evernest` (private recommended) - Complete app with prototype/
- `unifyr` (private recommended) - Complete unified repo (backend + frontend + prototype)
- `money-shepherd` (private recommended) - Complete app (backend + frontend + prototype)

---

## 📋 Step-by-Step Commands

### For the-lab (We'll Do This Now)

```bash
cd /Users/carloscraig/Development/the-lab

# Check current git status
git status

# If no git repo, initialize
git init

# Add .gitignore for nested projects
cat >> .gitignore << 'EOF'

# Nested project git repos
projects/*/.git/
projects/*/node_modules/
EOF

# Add all files
git add .

# Commit with comprehensive message
git commit -m "feat: restructured the-lab with two-tier prototype system

BREAKING CHANGE: Complete reorganization

- Per-project prototypes: moved workshop/<project> to projects/<project>/prototype
- Self-contained projects: each has DEVELOPMENT_WORKFLOW.md
- Clean root: removed duplicate app code, now documentation-only
- Hardware projects: separated into top-level hardware/ folder
- Workshop: now incubator for new ideas only (boss-pos, hoop-district, etc.)
- Archives: safely preserved old structures
- Complete documentation of changes

Projects ready for independent repos:
- unifyr (backend + frontend + prototype)
- money-shepherd (backend + frontend + prototype)
- evernest (full-stack + prototype)"

# Add remote (already exists)
git remote add origin https://github.com/ccraig09/the-lab.git || echo "Remote already exists"

# Set branch to main
git branch -M main

# Force push to replace old structure (safe, we have backups)
git push -f origin main
```

---

### For Individual Projects (Later, in Separate Windows)

You'll do these one at a time when you open each project:

#### **Option A: Create Fresh Repos (Recommended)**

1. Archive old GitHub repos (rename them)
2. Create new repos with clean names: `unifyr`, `evernest`, `money-shepherd`
3. Push clean local structures

#### **Option B: Keep Existing Repos**

1. Force push to existing repos to replace with clean structure
2. Old history is gone but repos keep same URLs

---

## ⚠️ Safety Checklist

Before any GitHub operations:

- [x] Full local backup exists: `/Users/carloscraig/Development/the-lab-backup-2025-12-06/`
- [x] Archives created locally: `archives/old-unifyr-frontend-monorepo-2025-12-06/`
- [x] Archives created locally: `archives/root-evernest-duplicate-2025-12-06/`
- [ ] Understand force push will replace GitHub history (OK because we have backups)
- [ ] Know how to recover if needed (from local backups)

---

## 🎯 Recommended Approach

### Now (in the-lab window):
1. ✅ Archive old GitHub repos by renaming them
2. ✅ Push new clean the-lab structure
3. ✅ Document everything

### Later (in separate project windows):
1. Open `projects/unifyr` in new Cursor window
2. Initialize git, create new `unifyr` repo on GitHub
3. Push with full backend + frontend + prototype
4. Repeat for money-shepherd and evernest

---

## 📝 GitHub Repo Naming Convention

**Recommended Final State**:
- `the-lab` - Monorepo workspace (docs, workflow, organization)
- `unifyr` - Complete event platform
- `money-shepherd` - Complete finance platform  
- `evernest` - Complete storytelling app
- `Unifyr-Inspo` - Design reference (keep as-is)

**Archives** (preserve old work):
- `the-lab-archive-OLD` (optional, if you want to keep old history)
- `EverNest-archive-2025-11`
- `evernest-web-archive-2025-12`
- `unifyr-frontend-archive-OLD`
- `unifyr-backend-archive-OLD`

---

## 💡 Benefits of Clean Start

**Clear naming**:
- `unifyr` not `unifyr-frontend` or `unifyr-backend`
- One repo per project with full structure

**Complete history**:
- Each project's git log starts clean
- Prototypes included in history
- Clear evolution path

**Easy to share**:
- Share `unifyr` repo → includes everything
- No confusion about which repo is current

---

## 🚀 Ready to Execute?

**We'll start with the-lab first**, then you can handle individual projects in separate windows when ready.

This approach:
- ✅ Preserves all old repos as archives
- ✅ Creates clean new structure
- ✅ Keeps you in control
- ✅ Safe with multiple backups

