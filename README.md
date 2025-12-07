# The Lab

> **A personal development workspace for software, hardware, and creative projects**

The Lab is an organized monorepo that separates experimental work from production code, providing a clear mental map for managing multiple projects across different stages of development.

---

## 🗂️ Structure

```
the-lab/
├── projects/          Software production apps (ready to ship)
├── workshop/          Software prototypes & experiments
├── hardware/          Hardware/IoT projects (firmware, specs, docs)
├── shared/            Shared tools, prompts, and workflows
├── docs/              Repository documentation
└── archives/          Historical snapshots and retired code
```

---

## 📁 Directory Guide

### `projects/` - Production Software

Production-ready applications with:

- Complete test coverage
- Linting and type safety
- Documentation
- Ready for deployment

**Active Projects:**

- **evernest** - AI-powered prenatal storytelling companion (Next.js + Google Gemini)
- **money-shepherd** - Spiritual finance management platform (NestJS backend + Next.js frontend)
- **unifyr** - Event discovery and community platform (NestJS backend + Next.js frontend)

Each project is fully independent with its own `package.json`, dependencies, and configuration.

**Per-Project Structure:**

```
projects/<name>/
├── backend/          Production API (if applicable)
├── frontend/         Production app (if applicable)
├── prototype/        Feature experiments for THIS project
├── references/       Design mockups and inspiration (if applicable)
└── DEVELOPMENT_WORKFLOW.md  Complete workflow guide
```

```bash
# Work on a specific project
cd projects/evernest
npm install
npm run dev
```

### `workshop/` - Idea Incubator (New Projects Only)

Early-stage exploration for **brand new project ideas**:

- "Should this even exist?"
- Market validation
- Concept testing
- Technology evaluation

**No production requirements** - move fast, break things, learn.

**Currently Incubating:**

- boss-pos, hoop-district, infinite-os, zayanverse

**Two-Tier Workflow:**

**Tier 1 - New Ideas** (top-level `workshop/`):
1. Incubate in `workshop/<new-idea>/`
2. Validate concept
3. When ready, create `projects/<new-idea>/`
4. Document in `workshop/<new-idea>/handoff-log.md`

**Tier 2 - Feature Experiments** (per-project `prototype/`):
- Once project exists, experiments move to `projects/<name>/prototype/`
- Feature-level iteration happens in-project
- Keeps production and experiments co-located

**Examples:**
- `workshop/boss-pos/` - New idea being validated
- `projects/unifyr/prototype/` - Feature experiments for existing Unifyr project

### `hardware/` - IoT & Physical Projects

Hardware projects with firmware, specs, and documentation:

- **discreet-motion-detector** - ESP32-based motion sensor (has firmware)
- **home-sentinel-cam** - Security camera system
- **soil-monitor-automation** - Garden automation
- **personal-recording-multitool** - Recording device

Each includes:

- `docs/intake/` - Original project brief
- `docs/specs/` - Technical specifications
- `docs/reference/` - Hardware guides and datasheets
- `firmware/` - Embedded code (where applicable)

### `shared/` - Tools & Workflows

Shared resources across all projects:

- Agent tools and prompts
- Project templates
- Workflow documentation

### `docs/` - Repository Documentation

Meta-documentation about the-lab itself:

- Architecture decisions
- Cleanup history
- Project comparisons

### `archives/` - Historical Snapshots

Safe storage for:

- Old code structures
- Backup snapshots
- Retired implementations

---

## 🚀 Getting Started

### Prerequisites

- Node.js 20+ (for software projects)
- Your choice of package manager: npm, pnpm, or yarn
- Git

### Working on a Project

Each project is independent - navigate to its directory and work normally:

```bash
# Example: Working on EverNest
cd projects/evernest
npm install
cp env.example .env.local
# Configure .env.local with your keys
npm run dev
```

```bash
# Example: Working on Money Shepherd backend
cd projects/money-shepherd/backend
pnpm install
cp env.example .env
# Configure .env with your database
pnpm run dev
```

### Starting a New Prototype

```bash
# Create workshop structure
mkdir -p workshop/my-new-idea/{apps,archive,flows,notes,prompts,schemas,ui}
touch workshop/my-new-idea/handoff-log.md

# Start prototyping in workshop/my-new-idea/apps/
```

### Promoting to Production

When a prototype is ready:

1. Create production structure in `projects/<name>/`
2. Adapt prototype code to production standards (tests, linting, types)
3. Update `workshop/<name>/handoff-log.md`
4. Archive prototype in `workshop/<name>/archive/`

---

## 🧠 Philosophy

### Independent Projects

- Each project manages its own dependencies
- Mix and match technologies freely
- Work on one without affecting others
- Clear isolation = clear thinking

### Workshop → Projects Flow

- **Workshop**: Fast, experimental, disposable
- **Projects**: Polished, tested, documented
- **Clear promotion path** with intentional migration

### ADHD-Friendly Organization

- Visual separation (folders match mental model)
- One project, one directory
- Predictable structure across projects
- Documentation captures context

---

## 🛠️ Tech Stack Overview

### Software Projects

- **Frontend**: Next.js 14-16, React, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: NestJS, Express, Prisma ORM
- **Databases**: PostgreSQL (Neon, Supabase)
- **AI**: Google Gemini, OpenAI
- **Auth**: Auth.js (NextAuth v5)

### Hardware Projects

- **Platforms**: ESP32, Raspberry Pi Pico
- **Languages**: C, MicroPython
- **Frameworks**: ESP-IDF

---

## 📦 Project Independence

**No root package.json** - Each project stands alone.

**Why?**

- Freedom to use different package managers
- Projects don't break each other
- Easy to extract projects as standalone repos
- Simple mental model

**To run multiple projects:**

```bash
# Terminal 1
cd projects/unifyr/backend && pnpm run dev

# Terminal 2
cd projects/unifyr/frontend && npm run dev

# Terminal 3
cd projects/money-shepherd/backend && pnpm run dev
```

---

## 📋 Timezone Convention

All timestamps and documentation use **America/Chicago (Tulsa, Oklahoma)**.

---

## 🔧 Maintenance

### Backups

- Before major changes, create timestamped backup in `archives/`
- Example: `archives/old-unifyr-frontend-monorepo-2025-12-06/`

### Cleanup History

- 2025-12-06: Restructured nested projects, extracted real source code
- See `docs/CLEANUP_COMPLETE.md` for full cleanup history

---

## 📚 Documentation

- `workshop/PROTOTYPE_WORKFLOW.md` - Workshop best practices
- `workshop/DESIGN_WORKFLOW.md` - Design process using Lab Studio
- `workshop/AGENT_GUIDE.md` - AI agent collaboration guide
- `shared/agent-tools/` - Prompts and tools for AI assistance

---

## 🔑 Key Principles

1. **Prototype fast** in workshop/
2. **Promote deliberately** to projects/
3. **Document context** as you go
4. **Keep projects independent**
5. **Archive old work** rather than delete

---

## 📄 License

See [LICENSE](LICENSE) for details.

---

**The Lab**: Where ideas become reality, one project at a time.
