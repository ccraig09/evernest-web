# Two-Tier Prototype System - 2025-12-06

## 🎯 The Idea

Instead of having all prototypes in a separate top-level `workshop/` folder, move project-specific prototypes **into their respective project folders**. This creates a two-tier system that keeps related work co-located.

---

## ✅ What Changed

### **Before**: Single Workshop Layer
```
the-lab/
├── workshop/
│   ├── unifyr/          ← Unifyr prototypes
│   ├── money-shepherd/  ← Money Shepherd prototypes
│   ├── evernest/        ← EverNest prototypes
│   ├── boss-pos/        ← New idea
│   └── hoop-district/   ← New idea
└── projects/
    ├── unifyr/
    ├── money-shepherd/
    └── evernest/
```

### **After**: Two-Tier System
```
the-lab/
├── workshop/              ← TIER 1: New ideas only
│   ├── boss-pos/          ← Incubating
│   ├── hoop-district/     ← Incubating
│   ├── infinite-os/       ← Incubating
│   └── zayanverse/        ← Incubating
└── projects/
    ├── unifyr/
    │   ├── backend/
    │   ├── frontend/
    │   └── prototype/     ← TIER 2: Unifyr feature experiments
    ├── money-shepherd/
    │   ├── backend/
    │   ├── frontend/
    │   └── prototype/     ← TIER 2: Money Shepherd experiments
    └── evernest/
        ├── src/
        └── prototype/     ← TIER 2: EverNest experiments
```

---

## 🎯 The Two Tiers

### **Tier 1: Workshop (Incubator)**
**Location**: Top-level `workshop/`  
**Purpose**: Brand new project ideas  
**Question**: "Should this even exist?"

**Use for**:
- Validating new concepts
- Market research
- Technology evaluation
- Cross-project experiments
- Learning new stacks

**Current Projects**:
- boss-pos, hoop-district, infinite-os, zayanverse

---

### **Tier 2: Project Prototypes**
**Location**: `projects/<name>/prototype/`  
**Purpose**: Feature-level iteration  
**Question**: "How should this feature work?"

**Use for**:
- New features for existing projects
- UI/UX iterations
- Performance testing
- Integration experiments

**Current Projects**:
- `projects/unifyr/prototype/`
- `projects/money-shepherd/prototype/`
- `projects/evernest/prototype/`

---

## 📋 Files Moved

### Unifyr
- `workshop/unifyr/` → `projects/unifyr/prototype/`
- Created `projects/unifyr/DEVELOPMENT_WORKFLOW.md`

### Money Shepherd
- `workshop/money-shepherd/` → `projects/money-shepherd/prototype/`
- Created `projects/money-shepherd/DEVELOPMENT_WORKFLOW.md`

### EverNest
- `workshop/evernest/` → `projects/evernest/prototype/`
- Created `projects/evernest/DEVELOPMENT_WORKFLOW.md`

### Remained in Workshop
- boss-pos (still incubating)
- hoop-district (still incubating)
- infinite-os (still incubating)
- zayanverse (still incubating)

---

## 📝 Documentation Created

### Per-Project Workflow Docs
Each project now has a **complete, self-contained** `DEVELOPMENT_WORKFLOW.md` that includes:

1. **Project structure** overview
2. **Two development modes**: PROJECTS MODE vs WORKSHOP MODE
3. **Feature development flow**: prototype → review → production → archive
4. **Project-specific standards**: tech stack, testing, conventions
5. **Getting started**: installation, environment, scripts
6. **Testing guidelines**: coverage targets, what to test
7. **Common tasks**: how to add features, debug, refactor
8. **Quality checklist**: what to verify before merging

**Why this matters**: When you open a project folder in a new Cursor window, the agent has **all context needed** without referencing parent folders.

### Updated Documentation
- `workshop/README.md` - Explains two-tier system
- `the-lab/README.md` - Updated to show both tiers
- `docs/TWO_TIER_PROTOTYPE_SYSTEM.md` - This document

---

## 🧠 Mental Model

### New Project Flow
```
1. Idea → workshop/new-idea/
   [Validate concept]
   
2. Create → projects/new-idea/
   [Build production structure]
   
3. Features → projects/new-idea/prototype/
   [Iterate on features]
```

### Existing Project Flow
```
1. Feature idea → projects/existing/prototype/new-feature/
   [Fast prototype]
   
2. Review → Decide if worth building
   [Test with users]
   
3. Production → projects/existing/frontend/ or backend/
   [Build with quality]
   
4. Archive → projects/existing/prototype/archive/new-feature/
   [Document learnings]
```

---

## ✅ Benefits

### For Your Brain (ADHD-Friendly)
- ✅ **Everything related to unifyr is in the unifyr folder**
- ✅ No jumping between `workshop/unifyr` and `projects/unifyr`
- ✅ Clear mental model: workshop = new ideas, prototype = feature iteration
- ✅ Opening a project folder = complete context

### For Agents
- ✅ **Self-contained projects** - All context in one place
- ✅ **Clear workflow docs** - DEVELOPMENT_WORKFLOW.md explains everything
- ✅ **No parent folder references** - Agent doesn't need to navigate up to the-lab
- ✅ **Project isolation** - Work on unifyr without knowing about money-shepherd

### For Workflow
- ✅ **Natural progression** - Idea → Project → Features
- ✅ **Co-location** - Production and prototypes live together
- ✅ **Easy comparison** - See prototype vs production side-by-side
- ✅ **Git friendly** - If you extract a project, prototypes come with it

### For Per-Project Git Repos
- ✅ **Complete history** - Prototype evolution included
- ✅ **Makes sense standalone** - "This is the unifyr repo with its experiments"
- ✅ **Easier extraction** - Move project to standalone repo keeps prototypes

---

## 🎨 Agent Experience

### Before (Confusing)
```
Agent: "I'm working on unifyr"
Reality: 
  - Production code in projects/unifyr/
  - Prototypes in workshop/unifyr/
  - Must remember two locations
  - Need to reference root docs
```

### After (Clear)
```
Agent: "I'm working on unifyr"
Reality:
  - Open projects/unifyr/ in Cursor
  - See: backend/, frontend/, prototype/, DEVELOPMENT_WORKFLOW.md
  - Everything needed is RIGHT HERE
  - Clear: production vs experiments
```

---

## 🔄 Evolution Flow Examples

### Example 1: New Social Feed for Unifyr
```bash
cd projects/unifyr/prototype/
mkdir social-feed-experiment

# Prototype quickly (WORKSHOP MODE)
# - No tests
# - Fast iteration
# - Document what works

# When ready, integrate (PROJECTS MODE)
cd ../frontend/src/features/social/
# - Full TypeScript
# - Tests required
# - Production quality

# Archive prototype
cd ../../prototype/
mv social-feed-experiment archive/
```

### Example 2: New Project "Boss POS"
```bash
# Stage 1: Validate in workshop
cd workshop/boss-pos/
# Build MVP, test with users

# Stage 2: Create project
mkdir -p projects/boss-pos/{backend,frontend,prototype}

# Move MVP to prototype for reference
cp -R workshop/boss-pos/apps/mvp projects/boss-pos/prototype/

# Build production version
cd projects/boss-pos/frontend/
# Start fresh with production quality

# Stage 3: Future features
cd projects/boss-pos/prototype/
mkdir inventory-system-experiment
# Prototype new features here
```

---

## 🎯 Decision Criteria

### Put it in workshop/ when:
- [ ] Project doesn't exist yet
- [ ] You're validating the concept
- [ ] You're exploring tech stacks
- [ ] It's cross-project inspiration

### Put it in projects/X/prototype/ when:
- [ ] Project folder already exists
- [ ] You're iterating on a specific feature
- [ ] You want to compare with production code
- [ ] It's tightly coupled to this one project

---

## 🔧 Workflow Summaries

### WORKSHOP MODE (Both Tiers)
- 🚀 Speed over perfection
- 🚀 No tests required
- 🚀 No linting required
- 🚀 `any` types are fine
- 🚀 Document learnings, not code

### PROJECTS MODE (Production Code)
- ✅ Strict TypeScript
- ✅ Full test coverage
- ✅ Linting must pass
- ✅ Code review required
- ✅ Complete documentation

---

## 📖 Key Documents

**For Users:**
- Each project's `DEVELOPMENT_WORKFLOW.md` - Complete guide
- `workshop/README.md` - Incubator guide
- `the-lab/README.md` - Overall structure

**For History:**
- `docs/CLEANUP_COMPLETE.md` - Original restructuring
- `docs/TWO_TIER_PROTOTYPE_SYSTEM.md` - This change
- `docs/ROOT_CLEANUP.md` - Root simplification

---

## 💡 Philosophy

1. **Incubate in workshop** - New ideas need space
2. **Co-locate once established** - Keep related work together
3. **Make projects self-contained** - Each folder tells its own story
4. **Document for future you** - You'll forget, docs won't

---

**Result**: A clear, ADHD-friendly structure where workshop = incubator, projects = established work (production + experiments).

