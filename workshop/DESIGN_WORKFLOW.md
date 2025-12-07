# Design Workflow: Inspiration to Implementation

This document describes how to capture design inspiration, review it with AI, and convert it into actionable flows and components. **Lab Studio (Gemini 3) is the canonical design surface** — every screen should originate or be refined there before promotion. Figma is optional and only used if a stakeholder explicitly requests it.

---

## Overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           DESIGN WORKFLOW                                    │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  CAPTURE           REVIEW            EXTRACT           IMPLEMENT            │
│  ┌─────────┐      ┌─────────┐       ┌─────────┐       ┌─────────┐           │
│  │ Screens │  ──▶ │ AI      │  ──▶  │ Flows & │  ──▶  │ Proto-  │           │
│  │ URLs    │      │ Analysis│       │ Patterns│       │ type    │           │
│  │ Mobbin  │      │         │       │         │       │         │           │
│  └─────────┘      └─────────┘       └─────────┘       └─────────┘           │
│                                                                              │
│  Location: workshop/<project>/notes/  →  flows/  →  ui/  →  apps/           │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Inspiration Sources

### Where to Find Inspiration

| Source                   | Description                    | Best For                      |
| ------------------------ | ------------------------------ | ----------------------------- |
| **Mobbin**               | Curated mobile/web UI patterns | Specific interaction patterns |
| **Dribbble**             | Visual design concepts         | Color, typography, aesthetics |
| **Behance**              | Full project case studies      | End-to-end design thinking    |
| **Competitor sites**     | Real-world implementations     | Feature parity research       |
| **App Store/Play Store** | Live apps                      | Mobile-specific patterns      |
| **Awwwards**             | Award-winning websites         | Premium web experiences       |
| **Land-book**            | Landing page inspiration       | Marketing pages               |

### What to Capture

- **UI Patterns**: Navigation, cards, forms, modals, lists
- **Interactions**: Animations, transitions, micro-interactions
- **Visual Style**: Colors, typography, spacing, shadows
- **Layouts**: Grid systems, responsive patterns, component arrangement
- **Flows**: User journeys, multi-step processes, onboarding

---

## Capturing Inspiration

> **Lab Studio reminder**: When you clip inspiration, immediately think about how it will translate into a Lab Studio (Gemini 3) prompt. Screens, annotations, and notes all feed the Gemini session that produces the canonical design files.

### File Organization

Save inspiration to `workshop/<project>/notes/` or `workshop/shared/notes/`:

```
workshop/unifyr/notes/
├── inspiration/
│   ├── 2025-11-30-mobbin-event-cards.md
│   ├── 2025-11-30-competitor-dashboard.md
│   └── screenshots/
│       ├── mobbin-event-card-1.png
│       ├── mobbin-event-card-2.png
│       └── competitor-dashboard.png
└── design-decisions/
    └── 2025-11-30-card-layout-decision.md
```

### Inspiration Document Template

```markdown
# Inspiration: [Source Name]

**URL**: [link to source]
**Captured**: YYYY-MM-DD (America/Chicago)
**Project**: [project-slug]
**Type**: [UI pattern | interaction | visual style | layout | flow]

## What's Inspiring

- [Specific element 1 - be detailed]
- [Specific element 2]
- [Specific element 3]

## Screenshots

| Screenshot                 | Description     |
| -------------------------- | --------------- |
| `./screenshots/name-1.png` | [What it shows] |
| `./screenshots/name-2.png` | [What it shows] |

## How to Apply

- [How this could work in our project]
- [Specific components or pages this applies to]

## Concerns / Adaptations Needed

- [Any IP concerns]
- [What needs to change for our context]
- [Technical constraints]

## Related

- [Links to related inspiration docs]
- [Links to flows or specs this informs]
```

### Screenshot Workflow

1. **Capture the screenshot**

   - Use browser dev tools for full-page captures
   - Use Cleanshot, Snagit, or native screenshot tools
   - Capture both desktop and mobile if relevant

2. **Save to project**

   ```bash
   # Create screenshots folder if needed
   mkdir -p workshop/unifyr/notes/inspiration/screenshots

   # Move screenshot
   mv ~/Desktop/screenshot.png workshop/unifyr/notes/inspiration/screenshots/mobbin-event-card.png
   ```

3. **Create inspiration doc**
   - Reference the screenshot path
   - Add context and annotations

---

## AI Design Review

Whenever possible, include the resulting Lab Studio prompt / response in your notes so you have a reproducible path from inspiration → Gemini output → references repo.

### Reviewing Screenshots

To have Cursor analyze a screenshot in the repo:

```
Please review this design screenshot at workshop/unifyr/notes/inspiration/screenshots/mobbin-event-card.png

Extract:
1. Key UI patterns and their implementation approach
2. Visual design elements (colors, typography, spacing)
3. Component structure and hierarchy
4. Interaction hints (buttons, links, hover states)
5. How these could be implemented with shadcn/ui + Tailwind

Use Context7 to find relevant shadcn components for each pattern.
```

### Reviewing Live URLs

To have AI review a live website:

```
Please analyze the design at [URL] and extract:

1. Overall layout structure and grid system
2. Navigation patterns
3. Key UI components and their behavior
4. Color palette and typography choices
5. Responsive design approach
6. Notable interactions or animations

Then suggest how to implement the best elements using:
- shadcn/ui components
- Tailwind CSS utilities
- Framer Motion for animations (if applicable)

Use Context7 for component documentation.
```

### Reviewing Mobbin Patterns

For Mobbin-specific reviews:

```
I found this pattern on Mobbin: [describe or paste screenshot]

Please analyze:
1. What problem does this pattern solve?
2. What are the key UI elements?
3. How does the interaction flow work?
4. What accessibility considerations are important?
5. How would you implement this with shadcn/ui?

Compare with similar patterns in the shadcn registry using the shadcn MCP.
```

---

## Extracting Patterns

### From Inspiration to Flow

After reviewing inspiration, create flow documents:

```markdown
# Flow: [Flow Name]

**Based on**: [Link to inspiration doc]
**Created**: YYYY-MM-DD (America/Chicago)

## User Journey

1. User lands on [page]
2. User sees [element]
3. User clicks [action]
4. System shows [response]
5. User completes [goal]

## Screen States

### State 1: Initial

- [Description of what user sees]
- [Key elements visible]

### State 2: Loading

- [Loading indicator behavior]

### State 3: Success

- [Success state elements]

### State 4: Error

- [Error handling]

## Components Needed

| Component | Type          | Notes                  |
| --------- | ------------- | ---------------------- |
| [Name]    | shadcn/[type] | [Customization needed] |

## Interactions

- [Hover effect on X]
- [Click animation on Y]
- [Transition between states]
```

### From Inspiration to Component

Create component specs in `workshop/<project>/ui/`:

```markdown
# Component: [Component Name]

**Based on**: [Link to inspiration doc]
**Created**: YYYY-MM-DD (America/Chicago)

## Purpose

[What this component does]

## Props

| Prop    | Type   | Default   | Description   |
| ------- | ------ | --------- | ------------- |
| variant | string | "default" | [Description] |

## Visual Spec

- Background: [color]
- Border: [style]
- Padding: [spacing]
- Typography: [font details]

## States

- Default
- Hover
- Active
- Disabled
- Loading

## shadcn Base

Uses: `@shadcn/[component]`

## Customizations

[What needs to change from the base component]
```

---

## Lab Studio Export → Workshop → Projects

1. **Generate / refine inside Lab Studio (Gemini 3).**
2. **Export** the generated code/assets into `references/<project>-Inspo/` (e.g., `references/Unifyr-Inspo/`). Commit the changes there so we always have a synced mirror.
3. **Import to workshop**: copy the export to `workshop/<project>/apps/<lab-studio-import>/` for any additional prototyping.
4. **Document decisions** in `notes/design-decisions/` so production engineers know the rationale.
5. **Promote to projects** following the normal workflow (convert to shadcn, add tests, etc.).

## From Design to Architecture

### When to Pause Design

Stop design exploration and move to architecture when:

- Core user flows are mapped
- Key screens are identified
- Component inventory is clear
- Visual direction is established

### Architecture Transition

1. **Create IA document** in `workshop/<project>/flows/`

   - Sitemap
   - Navigation structure
   - Page hierarchy

2. **Define data models** in `workshop/<project>/schemas/`

   - Entity relationships
   - API shapes
   - State structure

3. **Update PRD** in `projects/<project>/docs/specs/`

   - Add wireframe references
   - Update feature slices with design details
   - Link to flow documents

4. **Begin prototyping** in `workshop/<project>/apps/`
   - Use flows and component specs as guide
   - Implement in any stack
   - Iterate freely

---

## Mobbin-Specific Workflow

### Browsing Mobbin

1. **Search by pattern**: "onboarding", "checkout", "dashboard"
2. **Filter by platform**: iOS, Android, Web
3. **Filter by industry**: E-commerce, Social, Productivity

### Saving Mobbin Inspiration

```markdown
# Mobbin: [App Name] - [Pattern Name]

**URL**: https://mobbin.com/...
**Captured**: YYYY-MM-DD (America/Chicago)
**Platform**: [iOS | Android | Web]
**Category**: [Onboarding | Navigation | Cards | etc.]

## Screens Captured

1. `./screenshots/mobbin-[app]-1.png` - [Description]
2. `./screenshots/mobbin-[app]-2.png` - [Description]

## Pattern Analysis

### What Works

- [Element 1]
- [Element 2]

### Interaction Flow

1. [Step 1]
2. [Step 2]

### Implementation Notes

- [How to build this]
- [shadcn components to use]
```

---

## Design Decision Records

When making design decisions, document them:

```markdown
# Decision: [Title]

**Date**: YYYY-MM-DD (America/Chicago)
**Status**: [Proposed | Accepted | Deprecated]
**Deciders**: [Names]

## Context

[What prompted this decision]

## Options Considered

### Option A: [Name]

- Pros: [list]
- Cons: [list]

### Option B: [Name]

- Pros: [list]
- Cons: [list]

## Decision

[Which option was chosen and why]

## Consequences

- [Impact 1]
- [Impact 2]

## Related

- [Links to inspiration]
- [Links to flows]
- [Links to components]
```

---

## Quick Reference

### File Locations

| Type             | Location                                            |
| ---------------- | --------------------------------------------------- |
| Inspiration docs | `workshop/<project>/notes/inspiration/`             |
| Screenshots      | `workshop/<project>/notes/inspiration/screenshots/` |
| Design decisions | `workshop/<project>/notes/design-decisions/`        |
| User flows       | `workshop/<project>/flows/`                         |
| Component specs  | `workshop/<project>/ui/`                            |
| Data schemas     | `workshop/<project>/schemas/`                       |

### AI Review Prompts

| Task               | Prompt Start                                 |
| ------------------ | -------------------------------------------- |
| Screenshot review  | "Please review this design screenshot at..." |
| URL review         | "Please analyze the design at [URL]..."      |
| Pattern extraction | "Extract the UI patterns from..."            |
| Component mapping  | "Map this design to shadcn components..."    |
| Flow creation      | "Create a user flow document for..."         |

### MCP Tools

| Tool          | Use For                                         |
| ------------- | ----------------------------------------------- |
| Context7      | shadcn docs, React patterns, Tailwind utilities |
| shadcn MCP    | Component search, installation commands         |
| Browser tools | Live site analysis, screenshot capture          |
