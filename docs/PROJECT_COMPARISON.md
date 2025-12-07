# Project Version Comparison - 2025-12-06

## Summary

**VERDICT**: The **nested versions** (inside `projects/unifyr/frontend/projects/`) are the REAL, complete projects. The top-level versions are just empty scaffolding.

---

## Money Shepherd Comparison

### Top-Level: `projects/money-shepherd/`
**Status**: ❌ **Nearly Empty - Scaffolding Only**

**Backend**:
- Only has `dist/` (compiled output from elsewhere)
- `src/` exists but only contains:
  - `common/filters/` (empty)
  - `config/` (empty)
- ❌ No `package.json`
- ❌ No actual source code

**Frontend**:
- `src/` exists but only contains:
  - `app/` (empty)
  - `components/ui/` (empty)
- ❌ No `package.json`
- ❌ No actual source code

### Nested: `projects/unifyr/frontend/projects/money-shepherd/`
**Status**: ✅ **Complete, Production-Ready Application**

**Backend**:
- ✅ Full `package.json` with NestJS 10.4.15, Prisma 7.0.1, JWT auth, OpenAI integration
- ✅ Complete source in `src/`:
  - `app.module.ts` and `main.ts`
  - Full authentication system (JWT + refresh tokens)
  - 11 feature modules: accounts, ai, auth, billing, dashboard, envelopes, health, households, imports, investments, transactions, users
  - Each module has controllers, services, DTOs
  - Prisma integration (module + service)
- ✅ Package manager: pnpm@10.20.0
- ✅ Full dev scripts, database scripts, testing setup

**Frontend**:
- ✅ Full `package.json` with Next.js 14.1.0, React 18, Tailwind, shadcn components
- ✅ Complete UI component library
- ✅ All dev/build/lint scripts configured

**Decision**: ✅ **Keep nested version, replace top-level**

---

## Evernest Comparison

### Top-Level: `projects/evernest/`
**Status**: ❌ **Nearly Empty - Scaffolding Only**

- Only has `node_modules/` (dependencies but no source)
- `src/` exists but nearly empty:
  - `app/(app)/generate/` (empty)
  - `components/shared/` (empty)
  - `features/` (empty)
- ❌ No `package.json` in root
- ❌ No actual application code

### Nested: `projects/unifyr/frontend/projects/evernest/`
**Status**: ✅ **Complete, Production-Ready Application**

- ✅ Full `package.json` with:
  - Next.js 15.1.4 with Turbopack
  - NextAuth with Prisma adapter
  - Google Generative AI (@google/genai)
  - Prisma 7.1.0 with Neon adapter
  - Complete Radix UI component library
  - Full testing setup (Jest)
- ✅ Complete source in `src/`:
  - Full app router structure with routes: dashboard, library, settings, auth
  - API routes for auth (NextAuth) and stories
  - Complete component library (layout, providers, ui)
  - Generated Prisma client
  - Server utilities and services (story-service, ai-service, gemini)
  - Auth configuration with Google provider
  - TypeScript type definitions
  - Tests (`__tests__/utils.test.ts`)
- ✅ Prisma setup with schema and seed script
- ✅ All configuration files (Jest, ESLint, PostCSS, Tailwind, etc.)

**Decision**: ✅ **Keep nested version, replace top-level**

---

## Recommended Actions

### 1. Money Shepherd
- **Action**: Move `projects/unifyr/frontend/projects/money-shepherd/` → `projects/money-shepherd/`
- **Method**: 
  - Delete empty top-level `projects/money-shepherd/`
  - Copy nested version to top-level
  - Verify all files transferred correctly

### 2. Evernest
- **Action**: Move `projects/unifyr/frontend/projects/evernest/` → `projects/evernest/`
- **Method**:
  - Delete empty top-level `projects/evernest/`
  - Copy nested version to top-level
  - Verify all files transferred correctly

### 3. Hardware Projects
- **Action**: Archive (as user requested)
- **Projects**: discreet-motion-detector, home-sentinel-cam, soil-monitor-automation, personal-recording-multitool
- **Method**: Move to `projects/unifyr/frontend/archives/hardware-projects/`

### 4. Unifyr Backend
- **Action**: Move `projects/unifyr/frontend/projects/unifyr/backend/` → `projects/unifyr/backend/`
- **Method**:
  - Delete broken top-level `projects/unifyr/backend/`
  - Copy nested backend to top-level
  - Fix git remote to point to unifyr-backend repo (not evernest)

### 5. Nested Workshop
- **Action**: Merge unique prototypes, then remove nested
- **Method**:
  - Compare `projects/unifyr/frontend/workshop/` vs top-level `workshop/`
  - Copy any unique prototypes to top-level
  - Remove nested workshop once verified

---

## Note About Spec Docs

User mentioned some spec docs were accidentally updated to include hardware project moves. This can be addressed separately after the main restructuring is complete.

