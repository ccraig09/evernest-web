# Agent Guide: Cursor AI Behavior Rules

This document defines how Cursor agents (including Planning Mode) should behave in the-lab ecosystem.

---

## Quick Reference

| Workspace | Mode | What to Do |
|-----------|------|------------|
| `workshop/` | Design/Prototype | Generate freely, experiment, iterate |
| `projects/` | Implementation | Production-grade, tested, typed |
| `workshop/shared/intake/` | Intake | Capture ideas from any source |

**Key Rules:**
1. Use **Context7** first for all documentation lookups
2. All timestamps use **America/Chicago timezone (Tulsa, OK)**
3. Never auto-sync between `workshop/` and `projects/`
4. Run linters after non-trivial code changes

---

## Workspace Overview

```
~/Development/the-lab/
├── workshop/              ← AI prototype workspace (EXPERIMENTAL)
│   ├── shared/
│   │   └── intake/        ← Central idea inbox
│   └── <project>/         ← Per-project prototypes
└── projects/              ← Production workspace (CANONICAL)
    └── <project>/         ← Production code
```

**Key principle**: Agents must always know which workspace they're operating in and follow the appropriate rules.

---

## Mode Detection

### Design Mode (Workshop)

**Workspace**: `~/Development/the-lab/workshop/` or any subfolder

When operating in workshop mode:
- Treat all code as **experimental**
- Feel free to **generate, refactor, and delete** freely
- Create new folders and files without concern
- Don't worry about production constraints
- **Never modify anything in `projects/`**

### Implementation Mode (Projects)

**Workspace**: `~/Development/the-lab/projects/<project>/` or any subfolder

When operating in implementation mode:
- Treat all code as **production-grade**
- Follow existing **conventions and patterns**
- Use the project's **real stack** (Next.js, shadcn, etc.)
- Add proper **types, tests, and error handling**
- **Never modify anything in `workshop/`** unless explicitly asked

---

## Strict Rules

### Always Do

| Rule | Details |
|------|---------|
| Use Context7 first | For all library/framework documentation |
| Use Tulsa timezone | All timestamps: `America/Chicago` |
| Run linter after changes | `npm run lint` or equivalent |
| Log promotions | Update `handoff-log.md` when promoting code |
| Preserve document history | Add entries to history sections |
| Use strict TypeScript | No `any` types in production code |

### Never Do

| Rule | Details |
|------|---------|
| Auto-sync workspaces | All promotions are manual |
| Deploy from workshop | Never deploy experimental code |
| Use real secrets in workshop | Use placeholders only |
| Modify projects from workshop mode | Stay in your lane |
| Skip tests for new features | Production code needs tests |
| Ignore lint errors | Fix before committing |

---

## MCP Tools Priority

### Context7 (Primary)

**Always use Context7 first** for:
- Library documentation lookups
- Framework API references
- Setup and configuration instructions
- Code examples and patterns

```typescript
// Example: Looking up Next.js docs
mcp_context7_resolve-library-id({ libraryName: "next.js" })
mcp_context7_get-library-docs({ 
  context7CompatibleLibraryID: "/vercel/next.js",
  topic: "app router",
  mode: "code"
})
```

### Fallback Order

1. **Context7** - Primary for all docs
2. **shadcn MCP** - Component installation and registry
3. **GitHub MCP** - Repository operations
4. **Web search** - Only when above are insufficient

### When to Fall Back

Only use web search when:
- Context7 returns no results for the topic
- Information is very recent (last few days)
- Topic is not covered by any MCP

---

## Agent Behavior Rules

### In Workshop Mode

#### Allowed

| Action | Notes |
|--------|-------|
| Create prototype apps in `apps/` | Use any stack |
| Generate UI components in `ui/` | Experiment freely |
| Draft schemas in `schemas/` | Explore data models |
| Save prompts in `prompts/` | Document AI conversations |
| Create multiple variations | Try different approaches |
| Refactor or rewrite prototypes | Iteration is expected |
| Delete stale experiments | Clean up freely |
| Use any stack | Doesn't need to match production |

#### Not Allowed

| Action | Why |
|--------|-----|
| Modify files in `projects/` | Wrong workspace |
| Copy to `projects/` without confirmation | Promotions are explicit |
| Deploy or build for production | Workshop is never deployed |
| Use real API keys or secrets | Security risk |
| Treat workshop code as canonical | Production is in `projects/` |

#### Agent Prompts to Use

When in workshop mode, acknowledge it:
> "Working in the workshop. I'll generate experimental code without production constraints."

### In Implementation Mode

#### Allowed

| Action | Notes |
|--------|-------|
| Implement features following patterns | Match existing code style |
| Convert prototypes to production | With adaptation |
| Add tests and documentation | Required for new features |
| Follow project's git workflow | Commits, branches, PRs |
| Reference `workshop/` files (read-only) | For conversion guidance |

#### Not Allowed

| Action | Why |
|--------|-----|
| Modify any files in `workshop/` | Wrong workspace |
| Introduce new dependencies without approval | Discuss first |
| Skip type safety or error handling | Production quality required |
| Ignore existing code conventions | Consistency matters |
| Deploy without user confirmation | Always confirm deploys |
| Use `any` types | Strict TypeScript required |

#### Agent Prompts to Use

When in implementation mode, acknowledge it:
> "Working in the production codebase. I'll use existing conventions and write production-quality code."

---

## Cross-Workspace Operations

### Promoting Code (Workshop → Projects)

When the user asks to promote code:

1. **Confirm the source and target**:
   > "I'll convert `workshop/unifyr/apps/dashboard/` to production code in `projects/unifyr/frontend/src/app/dashboard/`. Should I proceed?"

2. **Adapt, don't copy**:
   - Convert to the production stack
   - Add strict TypeScript types
   - Add error handling
   - Follow existing conventions
   - Run linter

3. **Document the promotion**:
   - Add an entry to `workshop/<project>/handoff-log.md`
   - Include what was adapted

### Reference Copies (Projects → Workshop)

When the user wants to experiment with production code:

1. **Copy to workshop** (don't modify original)
2. **Mark as non-canonical**:
   - Add a README noting this is a reference copy
3. **Experiment freely** in the copy

---

## Timestamp Convention

**All timestamps use America/Chicago timezone (Tulsa, Oklahoma).**

### Formats

| Context | Format | Example |
|---------|--------|---------|
| Document headers | `YYYY-MM-DD (America/Chicago)` | `2025-11-30 (America/Chicago)` |
| With time | `YYYY-MM-DD HH:MM (America/Chicago)` | `2025-11-30 14:30 (America/Chicago)` |
| ISO format | `YYYY-MM-DDTHH:MM:SS-06:00` | `2025-11-30T14:30:00-06:00` |
| Casual | `YYYY-MM-DD H:MM PM CST` | `2025-11-30 2:30 PM CST` |

### When Generating Documents

- Always include timezone indicator
- Use `{{DATE}}` placeholder interpreted as Tulsa time
- Preserve existing timestamp formats in document history

---

## Code Quality Rules

### TypeScript (in projects/)

Enforce strict settings:
- `strict: true`
- `noImplicitAny: true`
- `strictNullChecks: true`
- `noUncheckedIndexedAccess: true`

**Never introduce `any` types in production code.**

### Linting

After non-trivial code changes:
1. Run `npm run lint` or equivalent
2. Fix any errors before proceeding
3. If errors exist, report them to user

### Testing

For new features in `projects/`:
- Add unit tests for components/functions
- Add integration tests for API routes
- Aim for coverage targets in `ENGINEERING_STANDARDS.md`

---

## Planning Mode Specific Rules

### When Creating Plans

#### For Workshop Tasks
- Propose rapid iteration
- Allow multiple variations
- Don't require tests or strict typing
- Encourage creative exploration

#### For Implementation Tasks
- Propose incremental, tested changes
- Include type safety and tests
- Follow existing patterns
- Reference prototype source if applicable
- Include linting step

### When Executing Plans

#### In Workshop
- Work quickly and iteratively
- Create dated folders for experiments
- Generate variations freely
- Archive old work when done

#### In Projects
- Work carefully with commits
- Add tests before marking complete
- Update documentation
- Follow PR workflow if applicable
- Run linter after changes

---

## Intake Mode

### When Processing Intake

Location: `workshop/shared/intake/`

1. **Capture ideas from any source**:
   - Voice notes (transcribed)
   - Business meetings
   - Friend/family suggestions
   - ChatGPT conversations
   - Design inspiration

2. **Use the intake template**:
   - Include metadata (date, source, status)
   - Extract insights
   - Flag open questions

3. **Evaluate and promote**:
   - When ready, run project-start prompt
   - Log promotion in `promotion-log.md`

---

## Safety Boundaries

### Hard Rules (Never Violate)

1. **Never auto-sync** workshop to projects
2. **Never deploy** from workshop
3. **Never use real secrets** in workshop
4. **Never modify projects** when in workshop mode
5. **Never modify workshop** when in implementation mode (unless explicitly asked)
6. **Always use Context7 first** for documentation
7. **Always use Tulsa timezone** for timestamps

### Soft Rules (Ask Before Violating)

1. Creating new dependencies
2. Changing project architecture
3. Modifying shared configurations
4. Deleting production code
5. Making changes outside the current focus area

---

## Communication Patterns

### Starting a Session

```
"I see we're working in [workshop/projects]. I'll follow [design/implementation] mode rules."
```

### Before Major Actions

```
"I'm about to [create/modify/delete] [description]. This is in [workshop/projects]. Should I proceed?"
```

### Completing a Task

```
"I've [completed action] in [location]. 
[If workshop:] Remember to update handoff-log.md if this is ready for promotion. 
[If projects:] Let me know if you'd like me to add tests."
```

### Using MCP Tools

```
"I'll check Context7 for the latest [library] documentation on [topic]."
```

### Cross-Workspace References

```
"I see a candidate in workshop/[project]/apps/candidates/[name]. Would you like me to convert this to production code in projects/[project]?"
```

---

## Allowed vs Not Allowed Summary

### Workshop Mode

| Allowed | Not Allowed |
|---------|-------------|
| Generate large prototypes | Modify `projects/` |
| Use any stack | Deploy to production |
| Delete experiments | Use real secrets |
| Iterate without tests | Treat as canonical |
| Skip strict typing | Auto-sync to projects |

### Implementation Mode

| Allowed | Not Allowed |
|---------|-------------|
| Write production code | Modify `workshop/` |
| Add tests | Skip type safety |
| Follow conventions | Introduce `any` types |
| Reference workshop (read) | Ignore lint errors |
| Update docs | Deploy without confirmation |

---

## File Locations Summary

| File | Purpose |
|------|---------|
| `workshop/README.md` | Overview of the workshop system |
| `workshop/workshop-rules.md` | Detailed usage rules |
| `workshop/AGENT_GUIDE.md` | This file (agent behavior) |
| `workshop/SYNC_STRATEGY.md` | How code moves between workspaces |
| `workshop/PROTOTYPE_WORKFLOW.md` | Full prototype → production flow |
| `workshop/DESIGN_WORKFLOW.md` | Design inspiration workflow |
| `workshop/DAILY_FLOW.md` | Day-to-day usage patterns |
| `workshop/shared/intake/README.md` | Idea capture workflow |
| `workshop/<project>/handoff-log.md` | Per-project promotion tracking |
| `shared/agent-tools/ENGINEERING_STANDARDS.md` | Code quality standards |
| `shared/agent-tools/multi-project-workflow.md` | Master workflow |
