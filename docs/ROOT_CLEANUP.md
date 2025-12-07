# Root Directory Cleanup - 2025-12-06

## Problem Identified

The root of `the-lab` was configured as an EverNest application, creating confusion:

- Root `package.json` said "evernest-web"
- Root `README.md` described EverNest specifically
- Root `src/` directory was a duplicate of `projects/evernest/src/`
- All EverNest configs (Next.js, Prisma, Jest, etc.) were at root
- Made it unclear what "the-lab" actually was

## Decision: Option B - Independent Projects

**Chosen approach**: Root as documentation/organization layer, all projects fully independent.

**Why Option B?**

1. ADHD-friendly: Each project is self-contained and isolated
2. Flexible: Projects can use different package managers (npm, pnpm, yarn)
3. Simple mental model: Root = docs, projects = apps
4. Matches existing workflow (workshop → projects)
5. Easy to work on one project without affecting others

**Rejected alternatives:**

- **Option A (True Monorepo)**: Too complex, harder to isolate projects
- **Option C (Hybrid)**: Still added complexity without enough benefit

## Changes Made

### Files Archived

Moved to `archives/root-evernest-duplicate-2025-12-06/`:

- `src/` - Duplicate EverNest source code
- `prisma/` - Duplicate EverNest database schema
- `components.json` - EverNest shadcn config
- `env.example` - EverNest environment template
- `eslint.config.mjs` - EverNest linting config
- `jest.config.ts` + `jest.setup.ts` - EverNest test config
- `next.config.ts` - EverNest Next.js config
- `package.json` - EverNest dependencies
- `package-lock.json` - Lock file
- `postcss.config.mjs` - EverNest PostCSS config
- `prisma.config.ts` - EverNest Prisma config
- `SETUP_TODO.md` - EverNest setup instructions
- `tsconfig.json` - EverNest TypeScript config
- `README.md` - Old EverNest-specific README

### Files Kept at Root

- `LICENSE` - MIT license for the entire repository
- `.gitignore` - Git ignore rules (already existed)
- Folder structure: `archives/`, `docs/`, `hardware/`, `projects/`, `workshop/`, `shared/`

### Files Created

- **`README.md`** - New the-lab overview explaining:
  - Repository structure and philosophy
  - How to work with independent projects
  - Workshop → Projects workflow
  - Getting started guides
  - Tech stack overview
  - Key principles

## New Root Structure

```
the-lab/
├── README.md          ← NEW: Explains the-lab (not EverNest)
├── LICENSE
├── .gitignore
├── archives/          ← Safe historical snapshots
├── docs/              ← Repository documentation
├── hardware/          ← IoT projects
├── projects/          ← Production software (each self-contained)
│   ├── evernest/
│   ├── money-shepherd/
│   └── unifyr/
├── shared/            ← Shared tools and prompts
└── workshop/          ← Prototypes and experiments
```

**No root package.json** - Maximum simplicity, each project manages itself.

## Working with Projects Now

Each project is completely independent:

```bash
# EverNest
cd projects/evernest
npm install
npm run dev

# Money Shepherd Backend
cd projects/money-shepherd/backend
pnpm install
pnpm run dev

# Unifyr Frontend
cd projects/unifyr/frontend
npm install
npm run dev
```

## Benefits

### For Your Brain

- ✅ Clear identity: the-lab is a workspace, not a single app
- ✅ No confusion about which EverNest is "real"
- ✅ Root README explains the whole system
- ✅ Predictable: projects are always in `projects/`

### For Your Workflow

- ✅ Each project has its own README, setup, and docs
- ✅ Mix package managers freely (npm vs pnpm)
- ✅ Projects don't interfere with each other
- ✅ Easy to extract a project as standalone repo later

### For Future You

- ✅ Root README provides orientation when returning after time away
- ✅ Clear documentation of cleanup decisions
- ✅ Nothing was lost - duplicates safely archived

## Verification

✅ Root no longer has application code  
✅ Root no longer has package.json  
✅ Root README describes the-lab structure  
✅ All EverNest configs archived and accessible  
✅ Each project in `projects/` is self-contained  
✅ Workshop structure preserved  
✅ Hardware projects organized separately

## Recovery

If you need the old root files:

```bash
cd archives/root-evernest-duplicate-2025-12-06/
# All original root files are here
```

## Next Steps (Optional)

- [ ] Review new root README.md and adjust if needed
- [ ] Test each project runs correctly from its directory
- [ ] Add any project-specific notes to individual project READMEs
- [ ] Consider if `shared/` needs organization (currently empty)

---

**Result**: the-lab now has a clean, purposeful root that explains the workspace rather than being an app itself.
