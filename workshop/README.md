# Workshop - Idea Incubator

> **Early-stage project exploration before creating production folders**

---

## 🎯 Purpose

The workshop is for **brand new ideas** that don't have a project folder yet. Think of it as the **incubation phase**:

- Validating "should this even exist?"
- Testing market fit
- Exploring concepts
- Cross-project experiments
- Learning new technologies

Once an idea graduates, it moves to `projects/<name>/` with its own `prototype/` folder for feature-level experimentation.

---

## 📁 Two-Tier System

### **Tier 1: Workshop (You Are Here)**
**Purpose**: Incubate brand new project ideas

```
workshop/<new-idea>/
├── apps/           Quick prototypes and demos
├── notes/          Research and brainstorming
├── flows/          User flows and wireframes
├── prompts/        AI prompts for exploration
├── schemas/        Data model experiments
└── handoff-log.md  When ready, log promotion to projects/
```

**Rules**:
- 🚀 Maximum speed
- 🚀 Zero production requirements
- 🚀 Throwaway code is expected
- 🚀 Document learnings, not code quality

---

### **Tier 2: Project Prototypes**
**Purpose**: Feature-level iteration for established projects

Once a project exists:
```
projects/<name>/
├── backend/        Production code
├── frontend/       Production code
└── prototype/      Feature experiments for THIS project
```

**Use project `prototype/` for**:
- New features for existing projects
- UI/UX iterations
- Performance experiments
- Integration tests

---

## 🔄 Graduation Flow

### Stage 1: Incubation (workshop/)
```bash
workshop/my-new-idea/
├── apps/mvp-demo/
├── notes/market-research.md
└── handoff-log.md
```

**Questions to answer**:
- Is this worth building?
- Who is it for?
- What's the core value?
- What tech stack makes sense?

---

### Stage 2: Project Creation
When idea is validated:

1. **Create project structure**:
```bash
mkdir -p projects/my-new-idea/{backend,frontend,prototype}
```

2. **Move core concept**:
```bash
cp -R workshop/my-new-idea/apps/mvp-demo projects/my-new-idea/prototype/
```

3. **Build production version**:
```bash
cd projects/my-new-idea/frontend
# Start fresh with production quality
```

4. **Document handoff**:
```bash
# Update workshop/my-new-idea/handoff-log.md
# Archive workshop version
mv workshop/my-new-idea workshop/my-new-idea-archive-YYYY-MM-DD
```

---

### Stage 3: Feature Development (project prototype/)
Once project exists, future experiments happen in project folder:

```bash
cd projects/my-new-idea/prototype/
mkdir new-feature-experiment
# Prototype feature
# When ready, integrate into frontend/ or backend/
```

---

## 🧪 Current Incubating Projects

### boss-pos
- **Status**: Early exploration
- **Concept**: Point of sale system
- **Next**: Validate need and tech approach

### hoop-district
- **Status**: Early exploration  
- **Concept**: Basketball/sports community platform
- **Next**: Define core features and user flows

### infinite-os
- **Status**: Active prototyping
- **Concept**: Personal operating system / life management
- **Next**: See `infinite-os/NEXT_STEPS.md`

### zayanverse
- **Status**: Early exploration
- **Concept**: Creative/content platform
- **Next**: Clarify vision and first use case

---

## 📋 Workshop Guidelines

### Starting a New Idea
```bash
cd workshop/
mkdir -p my-new-idea/{apps,notes,flows,prompts,schemas,archive}
touch my-new-idea/handoff-log.md
# Start exploring in apps/
```

### Documenting Progress
- **notes/**: Research, decisions, learnings
- **flows/**: User journeys, wireframes
- **prompts/**: AI prompts that work well
- **handoff-log.md**: Track milestones and graduation plan

### Keeping Things Tidy
- **Archive old experiments**: Move to `archive/` when done
- **Delete failed attempts**: It's okay to throw away code
- **Update handoff-log**: Keep future-you informed

---

## 🎨 Design Workflow

Lab Studio (Gemini 3) is the design agent:
- Explorations happen in Lab Studio
- Export to `workshop/<project>/apps/` for interactive prototypes
- See `DESIGN_WORKFLOW.md` for full process

---

## 🔧 Workshop vs Project Prototype

| Question | Workshop | Project Prototype |
|----------|----------|-------------------|
| **Does project folder exist?** | No | Yes |
| **What am I testing?** | "Should this exist?" | "How should this feature work?" |
| **Scope** | Entire project concept | Single feature |
| **Throwaway code?** | Yes, expected | Yes, but captures learnings |
| **Production requirements?** | None | None |
| **Next step** | Create project/ folder | Integrate into production |

---

## 💡 Philosophy

1. **Fail fast in workshop** - Quick validation before investing
2. **Graduate deliberately** - Only promote validated concepts
3. **Keep workshop messy** - It's meant for exploration
4. **Document insights** - Future you will thank you

---

## 🔗 Related Documentation

- `PROTOTYPE_WORKFLOW.md` - Detailed workshop process
- `DESIGN_WORKFLOW.md` - Lab Studio integration
- `AGENT_GUIDE.md` - Working with AI agents
- `workshop-rules.md` - Quick reference rules

---

**Workshop**: Where ideas are born, tested, and either graduate or gracefully fade away.

