# Prototype → Production Workflow

This document maps the complete journey from initial idea to production-ready code.

---

## Workflow Overview

```
┌────────────────────────────────────────────────────────────────────────────────┐
│                              INTAKE PHASE                                       │
├────────────────────────────────────────────────────────────────────────────────┤
│  Location: workshop/shared/intake/                                              │
│                                                                                 │
│  CAPTURE           REVIEW            EVALUATE          PROMOTE                 │
│  ┌─────────┐      ┌─────────┐       ┌─────────┐       ┌─────────┐              │
│  │ Raw idea│  ──▶ │ Extract │  ──▶  │ Score & │  ──▶  │ Create  │              │
│  │ from any│      │ insights│       │ decide  │       │ project │              │
│  │ source  │      │         │       │         │       │         │              │
│  └─────────┘      └─────────┘       └─────────┘       └─────────┘              │
│                                                                                 │
└────────────────────────────────────────────────────────────────────────────────┘
                                        │
                                        ▼ PROMOTE TO PROJECT
┌────────────────────────────────────────────────────────────────────────────────┐
│                               SPEC PHASE                                        │
├────────────────────────────────────────────────────────────────────────────────┤
│  Location: projects/<slug>/docs/                                                │
│                                                                                 │
│  INTAKE BRIEF      PRD              ARCHITECTURE       USER STORIES            │
│  ┌─────────┐      ┌─────────┐       ┌─────────┐       ┌─────────┐              │
│  │ docs/   │  ──▶ │ docs/   │  ──▶  │ Stack & │  ──▶  │ AC +    │              │
│  │ intake/ │      │ specs/  │       │ design  │       │ TDD     │              │
│  └─────────┘      └─────────┘       └─────────┘       └─────────┘              │
│                                                                                 │
└────────────────────────────────────────────────────────────────────────────────┘
                                        │
                                        ▼ CREATE WORKSHOP SANDBOX
┌────────────────────────────────────────────────────────────────────────────────┐
│                            WORKSHOP PHASE                                       │
├────────────────────────────────────────────────────────────────────────────────┤
│  Location: workshop/<slug>/                                                     │
│                                                                                 │
│  IDEATE           GENERATE          ITERATE           CANDIDATE                │
│  ┌─────────┐      ┌─────────┐       ┌─────────┐       ┌─────────┐              │
│  │ prompts/│  ──▶ │ apps/   │  ──▶  │ ui/     │  ──▶  │ Mark in │              │
│  │ flows/  │      │ ui/     │       │ apps/   │       │ handoff │              │
│  │ schemas/│      │         │       │         │       │ log     │              │
│  └─────────┘      └─────────┘       └─────────┘       └─────────┘              │
│                                                                                 │
└────────────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼ MANUAL PROMOTION
┌────────────────────────────────────────────────────────────────────────────────┐
│                           PROJECTS PHASE                                        │
├────────────────────────────────────────────────────────────────────────────────┤
│  Location: projects/<slug>/                                                     │
│                                                                                 │
│  CONVERT          INTEGRATE         TEST              DEPLOY                   │
│  ┌─────────┐      ┌─────────┐       ┌─────────┐       ┌─────────┐              │
│  │ Adapt   │  ──▶ │ Wire up │  ──▶  │ Add     │  ──▶  │ Ship    │              │
│  │ to stack│      │ to app  │       │ tests   │       │ to prod │              │
│  └─────────┘      └─────────┘       └─────────┘       └─────────┘              │
│                                                                                 │
└────────────────────────────────────────────────────────────────────────────────┘
                                        │
                                        ▼ ARCHIVE
┌────────────────────────────────────────────────────────────────────────────────┐
│                           ARCHIVE PHASE                                         │
├────────────────────────────────────────────────────────────────────────────────┤
│  Location: workshop/<slug>/archive/                                             │
│                                                                                 │
│  Move promoted prototypes here with notes about what was kept/changed           │
│                                                                                 │
└────────────────────────────────────────────────────────────────────────────────┘
```

---

## Phase 0: Intake (in `workshop/shared/intake/`)

### Purpose

Capture ideas from any source before they become projects.

### Location

- `workshop/shared/intake/` - Central inbox for all ideas

### Activities

1. **Capture the raw idea** using the intake template
2. **Extract insights** (problem, users, features, constraints)
3. **Evaluate viability** using the scoring matrix
4. **Decide**: Promote, hold, or archive

### Intake Sources

| Source | How to Capture |
|--------|----------------|
| Your idea | Write directly or voice-record |
| Voice note | Transcribe with Whisper, save as markdown |
| Meeting | Use meeting template, include transcript |
| Friend/family | Summarize their idea in intake format |
| ChatGPT | Use transform prompt, paste output |
| Inspiration | Screenshot + annotation |

### When to Promote

Promote an idea to a project when:
- Problem and users are clear
- Core features are defined
- You're ready to invest time in specs
- Viability score is acceptable

### Promotion Steps

1. Create `projects/<slug>/docs/intake/<slug>.md`
2. Create `workshop/<slug>/` sandbox structure
3. Update intake file status to `promoted`
4. Log in `workshop/shared/intake/promotion-log.md`
5. Run project-start prompt to generate PRD

---

## Phase 1: Spec (in `projects/<slug>/docs/`)

### Purpose

Transform the intake into actionable specifications.

### Location

- `projects/<slug>/docs/intake/` - Intake brief
- `projects/<slug>/docs/specs/` - PRD and architecture
- `projects/<slug>/docs/reference/` - Hardware docs, vendor info

### Activities

1. **Run project-start prompt** with the intake document
2. **Generate PRD** with vision, personas, journeys, features
3. **Define architecture** using stack decision matrix
4. **Create user stories** with acceptance criteria
5. **Identify risks** and open questions

### Key Outputs

- `<slug>-prd.md` - Product requirements document
- `<slug>-architecture.md` - System design (if complex)
- `<slug>-hardware.md` - Hardware specs (if applicable)

---

## Phase 2: Ideate (in `workshop/<slug>/`)

### Purpose

Explore solutions through prompts, flows, and schemas.

### Location

- `workshop/<slug>/prompts/` - AI prompts, conversation logs
- `workshop/<slug>/flows/` - User journeys, screen flows
- `workshop/<slug>/schemas/` - Data models, API shapes
- `workshop/<slug>/notes/` - Design notes, inspiration

### Activities

1. **Capture requirements** in `prompts/` or `notes/`
2. **Sketch user flows** in `flows/` (markdown, diagrams, wireframes)
3. **Draft data schemas** in `schemas/` (TypeScript types, JSON schemas)
4. **Collect inspiration** in `notes/` with screenshots and URLs

### Example Files

```
workshop/unifyr/
├── prompts/
│   └── 2025-11-27-dashboard-redesign.md
├── flows/
│   └── flow-dashboard-navigation.md
└── schemas/
    └── schema-dashboard-widget.ts
```

---

## Phase 3: Generate (in `workshop/<slug>/`)

### Purpose

Create prototype code with AI assistance.

### Location

- `workshop/<slug>/apps/` - Self-contained prototype apps
- `workshop/<slug>/ui/` - Individual component experiments

### Activities

1. **Create a prototype app** in `apps/YYYY-MM-DD-name/`
   - Use Vite, Create React App, or simple HTML+JS
   - Stack doesn't need to match production
2. **Generate UI components** with AI in `ui/`
3. **Wire up basic interactions** - doesn't need to be complete

### Example Structure

```
workshop/unifyr/apps/2025-11-27-dashboard/
├── package.json
├── vite.config.ts
├── index.html
├── src/
│   ├── App.tsx
│   ├── components/
│   │   ├── DashboardHeader.tsx
│   │   ├── WidgetGrid.tsx
│   │   └── Sidebar.tsx
│   └── styles/
│       └── main.css
└── README.md
```

---

## Phase 4: Iterate (in `workshop/<slug>/`)

### Purpose

Refine prototypes based on feedback and new ideas.

### Activities

1. **Refine the prototype** based on feedback
2. **Create variations** - spawn new folders for alternatives
3. **Extract reusable pieces** from `apps/` to `ui/`

### Variation Strategy

```
workshop/unifyr/apps/
├── 2025-11-27-dashboard-v1/   # Original concept
├── 2025-11-28-dashboard-v2/   # Alternative layout
└── 2025-11-29-dashboard-v3/   # Hybrid approach
```

### When to Stop Iterating

- The prototype clearly answers the design question
- Stakeholder feedback is positive
- You're ready to implement in production

---

## Phase 5: Mark as Candidate (in `workshop/<slug>/`)

### Purpose

Flag prototypes that are ready for production promotion.

### Option A: Add to `handoff-log.md`

```markdown
### 2025-11-29 - Dashboard Redesign - CANDIDATE

**Source**: workshop/unifyr/apps/2025-11-28-dashboard-v2/
**Ready for**: Production implementation in projects/unifyr/frontend

**Key components to promote**:
- DashboardHeader.tsx
- WidgetGrid.tsx
- Sidebar navigation pattern

**Notes**:
- v2 chosen over v1 (cleaner layout) and v3 (too complex)
- Will need conversion to shadcn components

**Status**: Candidate
```

### Option B: Use a `candidates/` Folder

```bash
mkdir -p workshop/unifyr/apps/candidates
mv workshop/unifyr/apps/2025-11-28-dashboard-v2 \
   workshop/unifyr/apps/candidates/
```

---

## Phase 6: Convert (in `projects/<slug>/`)

### Purpose

Adapt prototype code to the production stack.

### Activities

1. **Open the production project** in Cursor
2. **Create new files** in the appropriate location
3. **Adapt the prototype to production stack**

### Common Conversions

| From (workshop) | To (projects/unifyr) |
|-----------------|----------------------|
| React + inline CSS | shadcn/ui + Tailwind |
| Vite | Next.js App Router |
| Mock data | API integration |
| JavaScript | TypeScript with strict types |
| Simple state | Zustand/React Query/Context |

### Conversion Checklist

- [ ] Convert styling to project's design system
- [ ] Add proper TypeScript types (strict mode)
- [ ] Replace mock data with real API calls
- [ ] Add error handling and loading states
- [ ] Follow project file/folder conventions
- [ ] Add accessibility attributes
- [ ] Run linter and fix issues

---

## Phase 7: Integrate (in `projects/<slug>/`)

### Purpose

Wire the converted code into the production app.

### Activities

1. **Wire the component into the app** (routes, layouts)
2. **Connect to existing services** (auth, API, state)
3. **Ensure consistency** with existing UI

### Integration Points

- **Navigation**: Add routes to the new feature
- **Layouts**: Use existing page layouts or shells
- **Data**: Connect to real API endpoints
- **State**: Integrate with app-wide state management

---

## Phase 8: Test (in `projects/<slug>/`)

### Purpose

Ensure the promoted code works correctly.

### Activities

1. **Add unit tests** for new components
2. **Add integration tests** for critical flows
3. **Manual QA** in development environment

### Test Checklist

- [ ] Component renders correctly
- [ ] User interactions work as expected
- [ ] Error states display properly
- [ ] Loading states are smooth
- [ ] Accessibility passes basic checks (axe)

---

## Phase 9: Deploy (in `projects/<slug>/`)

Follow the project's standard deployment workflow.

---

## Phase 10: Archive (in `workshop/<slug>/archive/`)

### Purpose

Preserve context about promoted prototypes.

### Move to Archive

```bash
mv workshop/unifyr/apps/candidates/2025-11-28-dashboard-v2 \
   workshop/unifyr/archive/2025-11-30-dashboard-promoted
```

### Add Archive Note

```markdown
# Dashboard v2 - Promoted 2025-11-30

**Promoted to**: projects/unifyr/frontend/src/app/dashboard/
**Handoff log entry**: 2025-11-30

## What was kept
- DashboardHeader.tsx → shadcn Header
- WidgetGrid.tsx → shadcn Card grid
- Sidebar pattern → integrated into existing shell

## What was changed
- Styling: CSS → Tailwind + shadcn
- Data: Mock → API integration
- Types: Added full TypeScript coverage

## Discarded
- v1 and v3 prototypes (also in archive/)
```

---

## Quick Reference

| Phase | Location | Key Action |
|-------|----------|------------|
| Intake | `workshop/shared/intake/` | Capture ideas from any source |
| Spec | `projects/<slug>/docs/` | Generate PRD and architecture |
| Ideate | `workshop/<slug>/prompts/` | Explore requirements, flows |
| Generate | `workshop/<slug>/apps/` | Create prototype with AI |
| Iterate | `workshop/<slug>/apps/` | Refine, create variations |
| Candidate | `workshop/<slug>/handoff-log.md` | Mark ready for promotion |
| Convert | `projects/<slug>/...` | Adapt to production stack |
| Integrate | `projects/<slug>/...` | Wire into app |
| Test | `projects/<slug>/...` | Add tests, QA |
| Deploy | `projects/<slug>/...` | Ship to production |
| Archive | `workshop/<slug>/archive/` | Preserve context |

---

## Example: Unifyr Auth Page Promotion

### Source

```
workshop/unifyr/apps/unifyr-inspo/
├── pages/Auth.tsx
└── components/Auth/
    ├── AuthLayout.tsx
    ├── LoginForm.tsx
    ├── RegisterForm.tsx
    └── RoleSelect.tsx
```

### Adaptations Made

| Aspect | Workshop | Production |
|--------|----------|------------|
| Stack | Vite + React | Next.js App Router |
| Styling | Custom CSS | shadcn/ui + Tailwind |
| Forms | Manual validation | react-hook-form + zod |
| Types | Basic TypeScript | Strict TypeScript |
| Auth | Console.log placeholders | Ready for AuthContext |

### Target

```
projects/unifyr/frontend/src/app/auth/
├── page.tsx
└── components/
    ├── auth-layout.tsx
    ├── login-form.tsx
    ├── register-form.tsx
    └── role-select.tsx
```

### Handoff Log Entry

See `workshop/unifyr/handoff-log.md` for the full promotion record.
