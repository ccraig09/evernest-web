# Workshop Rules

This document defines the usage rules and constraints for the `workshop/` directory. These rules ensure safe separation between experimental prototypes and production code.

---

## Core Principles

1. **`workshop/` is never a source of truth** - Production code lives in `projects/`
2. **Disposable by design** - Everything here can be deleted, refactored, or rewritten
3. **Promotion is manual** - No auto-sync; all transfers to `projects/` are explicit
4. **Stacks are flexible** - Prototypes don't need to match production stacks
5. **Intake is centralized** - All new ideas start in `workshop/shared/intake/`

---

## What IS Allowed

### Code and Experiments

- React + CSS prototypes
- React + Tailwind prototypes
- Vite-based playground apps
- Small Next.js sandboxes
- React Native samples
- Any experimental stack or library
- Rough drafts and incomplete code
- Multiple variations of the same feature
- AI-generated code without review

### Files and Artifacts

- UI component drafts
- User flow diagrams and specs
- Data schema explorations
- API shape definitions
- AI prompts and conversations
- Design notes and scratchpads
- Screenshots and mockups
- Inspiration from Mobbin, Dribbble, competitors

### Operations

- Bulk deletions of old experiments
- Large-scale refactors
- Creating new project sandboxes
- Archiving dated experiments
- Free iteration without review
- Trying competing approaches in parallel

---

## What is NOT Allowed

### Security and Secrets

- **No production secrets** (API keys, tokens, passwords)
- **No `.env` files with real credentials**
- **No sensitive customer data**

Use placeholder values like:

```
GEMINI_API_KEY=your-api-key-here
DATABASE_URL=placeholder://localhost:5432/dev
```

### Deployments

- **No direct deployments** from `workshop/`
- **No CI/CD pipelines** pointing to `workshop/`
- **No production builds** generated here

### Critical Logic

- **Don't treat `workshop/` as the only location** of important business logic
- If something is critical, it must exist in `projects/` (canonical)

### Auto-Sync

- **No automated scripts** that bulk overwrite `projects/` from `workshop/`
- **No symlinks** from `projects/` into `workshop/`

---

## Stack Flexibility

Prototypes in `workshop/` do NOT need to match production stacks:

| Project | Production Stack | Workshop Can Use |
|---------|------------------|------------------|
| Unifyr | Next.js + shadcn + Tailwind | React + CSS, Vite + Tailwind |
| Boss POS | (TBD) | Any React variant |
| Hoop District | (TBD) | Any React/RN variant |
| ZayanVerse | (TBD) | Any stack |

**Conversions are explicit**: When promoting a prototype, adapt it to the real stack rather than copying blindly.

---

## Intake Rules

### Central Inbox

All new ideas go to `workshop/shared/intake/` first, regardless of source:
- Your ideas
- Voice notes
- Business meetings
- Friend/family suggestions
- ChatGPT conversations
- Design inspiration

### Promotion Path

Ideas are promoted from intake to projects:
1. Capture in `workshop/shared/intake/`
2. Review and evaluate
3. Create project structure in `projects/<slug>/`
4. Create workshop sandbox in `workshop/<slug>/`
5. Log promotion in `workshop/shared/intake/promotion-log.md`

---

## Per-Project Customization

Each project sandbox can have its own rules section in `handoff-log.md`:

Example for Unifyr:

```markdown
## Production Stack Reference

- **Frontend**: Next.js + shadcn/ui + Tailwind CSS
- **Backend**: NestJS + Prisma
- **Location**: ~/Development/the-lab/projects/unifyr/

## Conversion Notes

- UI components promoted from here must be converted to shadcn equivalents
- Use the existing Tailwind config from projects/unifyr/frontend
- Add TypeScript strict types during conversion
- Forms must use react-hook-form + zod
```

---

## Risk Containment

### Safe Operations in `workshop/`

| Operation | Risk Level | Notes |
|-----------|------------|-------|
| Delete entire `apps/` experiments | Safe | Disposable by design |
| Rewrite component drafts from scratch | Safe | Expected iteration |
| Try competing approaches in parallel | Safe | Encouraged |
| Let AI generate large amounts of code | Safe | No production impact |
| Use different stacks than production | Safe | Conversions are explicit |

### Operations That Require Caution

| Operation | Risk Level | Mitigation |
|-----------|------------|------------|
| Copying real code FROM `projects/` | Medium | Mark as non-canonical copy |
| Using real API endpoints | Medium | Prefer mocks |
| Storing anything that looks like production data | High | Don't do it |

---

## Enforcement

These rules are enforced by:

1. **Convention** - Following this document
2. **Agent instructions** - Cursor agents are told to respect workspace boundaries
3. **Review during promotion** - Changes to `projects/` are reviewed; code is adapted, not copied
4. **Handoff logging** - All promotions are documented

There are no automated enforcement tools. The separation is maintained through discipline and clear documentation.

---

## Timezone Convention

All timestamps in `workshop/` documents use **America/Chicago timezone (Tulsa, Oklahoma)**.

Format examples:
- `2025-11-30`
- `2025-11-30 2:30 PM CST`
- `2025-11-30T14:30:00-06:00`

---

## MCP Usage

### Context7 (Primary for Documentation)

Always use Context7 first for library/framework documentation:

```
mcp_context7_resolve-library-id({ libraryName: "react" })
mcp_context7_get-library-docs({ context7CompatibleLibraryID: "/facebook/react", topic: "hooks" })
```

### shadcn MCP (Component Research)

Use for component installation and registry exploration:

```
mcp_shadcn_search_items_in_registries({ registries: ["@shadcn"], query: "form" })
```

### Fallback Order

1. Context7 (primary)
2. shadcn MCP (for UI components)
3. Web search (only when above are insufficient)

---

## Quick Reference

| Aspect | Rule |
|--------|------|
| Canonical source | `projects/` always |
| Promotion method | Manual with adaptation |
| Secrets | Never real ones |
| Deployments | Never from workshop |
| Stacks | Flexible in workshop |
| Intake location | `workshop/shared/intake/` |
| Logging | Required in `handoff-log.md` |
| Timezone | America/Chicago (Tulsa, OK) |
| MCP priority | Context7 first |
