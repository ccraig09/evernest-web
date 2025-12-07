# Unifyr Structure Analysis - 2025-12-06

## What We Found

### The Confusion: Two Monorepo Structures Nested Together

**Top-Level Structure (intended):**

```
the-lab/
├── projects/       ← Production apps
├── workshop/       ← Prototypes
└── shared/         ← Tools & docs
```

**Nested Structure (old, pulled into unifyr-frontend):**

```
projects/unifyr/frontend/
├── projects/       ← OLD production apps (includes unifyr, money-shepherd, evernest, etc.)
├── workshop/       ← OLD prototypes
└── shared/         ← OLD tools & docs
```

This is why it feels like "everything is under frontend" - the unifyr-frontend repo contains its own complete monorepo structure that mirrors the top-level!

## Detailed Findings

### 1. Unifyr Backend Issues

**Location**: `projects/unifyr/backend/`

- ❌ **Wrong git remote**: Points to `ccraig09/evernest-web.git` (should be `unifyr-backend.git`)
- ❌ **No source code**: Only contains `dist/` folder (compiled output)
- ❌ **Latest commit**: "Initial commit: EverNest Web" (wrong project!)

**Real Unifyr Backend Location**: `projects/unifyr/frontend/projects/unifyr/backend/`

- ✅ Complete NestJS source code in `src/`
- ✅ Prisma schema, package.json, documentation
- ✅ All modules: auth, events, users, vendors, threads, etc.

### 2. Unifyr Frontend

**Location**: `projects/unifyr/frontend/`

- ✅ **Correct git remote**: Points to `ccraig09/unifyr-frontend.git`
- ✅ **Clean working tree**: No uncommitted changes
- ⚠️ **Contains nested monorepo**: Has its own `projects/`, `workshop/`, `shared/` directories

**What's Inside the Nested Structure**:

- `projects/unifyr/frontend/projects/` contains:

  - `unifyr/` (backend + frontend + docs)
  - `money-shepherd/` (backend + frontend)
  - `evernest/` (full Next.js app)
  - `discreet-motion-detector/` (hardware project)
  - `home-sentinel-cam/` (hardware project)
  - `soil-monitor-automation/` (hardware project)
  - `personal-recording-multitool/` (hardware project)
  - And more...

- `projects/unifyr/frontend/workshop/` contains prototypes for:
  - boss-pos, evernest, hoop-district, infinite-os, money-shepherd, unifyr, zayanverse

### 3. Other Projects (Top-Level)

**Money Shepherd**:

- `projects/money-shepherd/backend/` - ✅ Has source code in `src/`
- `projects/money-shepherd/frontend/` - ✅ Has source code in `src/`

**Evernest**:

- `projects/evernest/` - ✅ Has source code in `src/`

**Top-Level Workshop**:

- `workshop/evernest/` - Has prototypes
- `workshop/money-shepherd/` - Has prototypes
- `workshop/unifyr/` - Has prototypes
- `workshop/infinite-os/` - Has prototypes

## The Git Subtree History

From the git logs, we can see:

1. Someone ran `git subtree` commands to pull `unifyr-backend` and `unifyr-frontend` into `the-lab`
2. The frontend pull worked correctly and brought in its entire structure (including its nested projects/workshop)
3. The backend got confused and ended up pointing to evernest repo instead
4. This created the current tangled state

## What This Means

### Source of Truth Locations

| What                    | Where (Currently)                                    | Where (Should Be)                        |
| ----------------------- | ---------------------------------------------------- | ---------------------------------------- |
| Unifyr Backend Source   | `projects/unifyr/frontend/projects/unifyr/backend/`  | `projects/unifyr/backend/`               |
| Unifyr Frontend Source  | `projects/unifyr/frontend/projects/unifyr/frontend/` | `projects/unifyr/frontend/` (root level) |
| Money Shepherd Backend  | ✅ `projects/money-shepherd/backend/`                | ✅ Already correct                       |
| Money Shepherd Frontend | ✅ `projects/money-shepherd/frontend/`               | ✅ Already correct                       |
| Evernest                | ✅ `projects/evernest/`                              | ✅ Already correct                       |

### The Nested Projects We Need to Decide About

Inside `projects/unifyr/frontend/projects/` there are multiple full project folders. We need to decide for each:

**Option A: Promote to Top-Level**

- Move useful projects from `projects/unifyr/frontend/projects/X` → `projects/X/`
- Keep production code at top level
- Move prototypes to `workshop/X/`

**Option B: Archive**

- If they're outdated or already exist at top level, archive them
- Keep in `projects/unifyr/frontend/archives/` for reference

**Option C: Workshop**

- If they're really prototypes, not production code
- Move to `workshop/X/`

## Questions for You Before We Proceed

### About Unifyr Specifically:

**1. Unifyr Backend**:

- The backend at `projects/unifyr/backend/` is broken (wrong remote, no source)
- The REAL backend source is nested at `projects/unifyr/frontend/projects/unifyr/backend/`
- **Should we**: Replace `projects/unifyr/backend/` with the real source from the nested location?

**2. Unifyr Frontend**:

- Is the current `projects/unifyr/frontend/` root the correct Unifyr frontend?
- Or is the real frontend at `projects/unifyr/frontend/projects/unifyr/frontend/`?
- **Should we**: Keep root level, or extract from nested?

### About Other Nested Projects:

**3. Money Shepherd (nested version)**:

- There's a Money Shepherd in `projects/unifyr/frontend/projects/money-shepherd/`
- There's ALSO a Money Shepherd at top-level `projects/money-shepherd/`
- **Which one is newer/correct?** Should we merge them or keep one?

**4. Evernest (nested version)**:

- There's an Evernest in `projects/unifyr/frontend/projects/evernest/`
- There's ALSO an Evernest at top-level `projects/evernest/`
- **Which one is newer/correct?** Should we merge them or keep one?

**5. Hardware Projects**:

- discreet-motion-detector, home-sentinel-cam, soil-monitor-automation, personal-recording-multitool
- These are currently only in the nested structure
- **Should we**: Move them to top-level `projects/`? Or are they old/archived?

**6. Nested Workshop**:

- `projects/unifyr/frontend/workshop/` has prototypes for many projects
- Some of these match top-level `workshop/` projects
- **Should we**: Merge unique prototypes into top-level `workshop/`, then delete nested workshop?

## Next Steps (After Your Answers)

Once you clarify which versions are canonical, we'll:

1. Move/copy the correct source code to the right places
2. Fix the git remotes
3. Deprecate/archive the nested structure
4. Create a clean, single-level projects/workshop hierarchy
5. Document everything in git commits
