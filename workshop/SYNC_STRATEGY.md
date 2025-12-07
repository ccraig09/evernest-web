# Sync Strategy: Workshop ↔ Projects

This document defines how code and artifacts flow between `workshop/` and `projects/`.

---

## Core Principle

```
┌─────────────────┐                      ┌─────────────────┐
│                 │     MANUAL           │                 │
│   workshop/     │    PROMOTION         │   projects/     │
│   (prototype)   │ ─────────────────▶   │   (production)  │
│                 │                      │                 │
│   EXPERIMENTAL  │ ◀─────────────────   │   CANONICAL     │
│   DISPOSABLE    │    REFERENCE         │   STABLE        │
│                 │      COPY            │                 │
└─────────────────┘                      └─────────────────┘
```

**`projects/` is always canonical. `workshop/` is always experimental.**

---

## Directionality

### Primary Direction: `workshop/` → `projects/`

- Prototypes are developed in `workshop/`
- When ready, code is **manually copied and adapted** to `projects/`
- This is a **promotion** — code is reviewed, converted, and integrated
- All promotions are logged in `handoff-log.md`

### Occasional Backflow: `projects/` → `workshop/`

- Sometimes you need production code as a reference for experimentation
- Copy it into `workshop/` and **mark it as a non-canonical copy**
- Example: Copy a production component to try alternative implementations
- The `workshop/` copy is never authoritative

---

## Promotion Workflow

### Step 1: Identify a Candidate

When a prototype is ready for production, mark it in `handoff-log.md`:

```markdown
### 2025-11-29 - [Feature] - CANDIDATE

**Source**: workshop/<project>/apps/<prototype>/
**Ready for**: Production implementation
**Key components**: [List what to promote]
**Notes**: [Why this version, what needs conversion]
**Status**: Candidate
```

Or move to a `candidates/` subfolder:

```
workshop/unifyr/apps/candidates/2025-11-28-dashboard-v2/
```

### Step 2: Manual Copy and Adapt

1. Open both workspaces (or navigate between them)
2. Copy relevant files to `projects/<project>/`
3. **Adapt to production stack**:
   - Convert styling (e.g., CSS → Tailwind → shadcn)
   - Add TypeScript types (strict mode)
   - Integrate with existing architecture
   - Add tests
   - Follow project conventions
   - Run linter and fix issues

### Step 3: Document the Promotion

Update `handoff-log.md`:

```markdown
### 2025-12-01 - Login Form Component

**Source**: workshop/unifyr/ui/ui-login-form.tsx
**Target**: projects/unifyr/frontend/src/components/auth/LoginForm.tsx

**What was promoted**:
- Login form with email/password
- Validation logic
- Error states

**Adaptations made**:
- Converted from React + CSS to shadcn Form + Input components
- Added Zod schema for validation
- Integrated with existing auth context
- Added unit tests

**Status**: Promoted
```

### Step 4: Archive the Original

Move the promoted prototype to `archive/`:

```bash
mv workshop/unifyr/apps/candidates/2025-11-25-login-form \
   workshop/unifyr/archive/2025-12-01-login-form-promoted
```

Add a note in the archive:

```markdown
# Login Form - Promoted 2025-12-01

Promoted to: projects/unifyr/frontend/src/components/auth/
See: handoff-log.md entry for 2025-12-01
```

---

## Reference Copy Workflow (Backflow)

When copying production code INTO `workshop/`:

### Step 1: Copy with Clear Marking

```bash
# Create a reference folder
mkdir -p workshop/unifyr/apps/reference-copies

# Copy production code
cp -r projects/unifyr/frontend/src/components/Button \
      workshop/unifyr/apps/reference-copies/production-button-copy
```

### Step 2: Add a README

In the copied folder:

```markdown
# Production Copy - NOT CANONICAL

**Source**: projects/unifyr/frontend/src/components/Button
**Copied**: 2025-12-05 (America/Chicago)
**Purpose**: Reference for experimenting with alternative button variants

⚠️ This is a snapshot. The canonical version is in `projects/`.
Changes here do NOT propagate back automatically.
```

### Step 3: Experiment Freely

- Modify the copy
- Try alternatives
- If improvements are found, promote back via normal workflow

---

## Shared Assets Strategy

For patterns in `workshop/shared/`:

### When to Use `shared/`

- Auth patterns that apply to multiple projects
- Common dashboard layouts
- Reusable form components
- Design system explorations
- Cross-project inspiration

### Promoting Shared Patterns

1. Document in `workshop/shared/handoff-log.md`
2. List ALL projects that receive the pattern
3. Note per-project adaptations

Example:

```markdown
### 2025-12-15 - Auth Flow Pattern

**Source**: workshop/shared/flows/flow-auth-login.md, workshop/shared/ui/ui-login-form.tsx
**Target Projects**:
- projects/unifyr/frontend/src/...
- projects/boss-pos/frontend/src/...

**Adaptations per project**:
- Unifyr: NextAuth integration, shadcn components
- BOSS POS: Custom auth service, Material UI

**Status**: Promoted
```

---

## Sync Rules Summary

### Allowed

| Action | Details |
|--------|---------|
| Manual copy `workshop/` → `projects/` | With adaptation and logging |
| Reference copies `projects/` → `workshop/` | Marked non-canonical |
| Different stacks in `workshop/` vs `projects/` | Expected and encouraged |
| Multiple prototype variations | For the same feature |
| AI-generated code in `workshop/` | Without production constraints |

### Not Allowed

| Action | Why |
|--------|-----|
| Automated scripts that bulk overwrite `projects/` | Bypasses review and adaptation |
| Symlinks between workspaces | Creates confusion about canonical source |
| Treating `workshop/` as canonical | Production code lives in `projects/` |
| Skipping adaptation during promotion | No blind copy-paste |
| Deploying from `workshop/` | Never deployed |
| Real secrets in `workshop/` | Security risk |

### Conventions

- All promotions logged in `handoff-log.md`
- Reference copies clearly marked with README
- Archives retain context about what was promoted
- Timestamps use America/Chicago timezone (Tulsa, OK)

---

## Example: Unifyr Sync Flow

### Workshop Structure

```
workshop/unifyr/
├── apps/
│   ├── unifyr-inspo/           # Lab Studio import (prototype source)
│   ├── candidates/             # Ready for promotion
│   └── reference-copies/       # Production code for experimentation
├── archive/
│   └── 2025-11-27-auth-promoted/
└── handoff-log.md
```

### Projects Structure

```
projects/unifyr/
├── frontend/
│   └── src/
│       ├── app/auth/           # Promoted from workshop
│       └── components/
└── docs/
    └── HANDOFF_SUMMARY.md      # Links to workshop
```

### Coordination

1. **Workshop handoff-log.md** tracks what left `workshop/unifyr/`
2. **Projects HANDOFF_SUMMARY.md** references workshop location
3. **Archive** preserves original prototype context

---

## Conflict Resolution

### If Same Feature Exists in Both

1. `projects/` version is canonical
2. If `workshop/` has improvements, promote via normal workflow
3. Don't maintain parallel versions long-term

### If Unsure Which is Newer

1. Check `handoff-log.md` for promotion dates
2. Check git history in `projects/`
3. When in doubt, treat `projects/` as authoritative

### If Promotion Was Incomplete

1. Add a note to `handoff-log.md` with status "Partial"
2. List what was and wasn't promoted
3. Complete the promotion or archive the remainder
