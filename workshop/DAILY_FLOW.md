# Daily Flow: Using Both Workspaces

This guide describes how to use `workshop/` and `projects/` together in a typical day.

## Session Types

Your work naturally falls into two modes:

| Mode              | Workspace                | Mindset                        |
| ----------------- | ------------------------ | ------------------------------ |
| **Design/Explore**| `workshop/`              | Creative, experimental, fast   |
| **Implement**     | `projects/<project>`     | Careful, production-grade      |

You can switch between modes multiple times per day, or dedicate entire sessions to one mode.

---

## Design/Exploration Session

### Setup
```
Open in Cursor: ~/Development/the-lab/workshop
```

Or open the specific project folder:
```
Open in Cursor: ~/Development/the-lab/workshop/unifyr
```

### What You Do
1. **Start with a goal** — What feature or problem are you exploring?
2. **Work in the right subfolder**:
   - New prototype app → `apps/`
   - Component experiment → `ui/`
   - User flow → `flows/`
   - Data shape → `schemas/`
   - AI conversation → `prompts/`
3. **Use AI heavily** — Generate, iterate, refactor freely
4. **Create variations** — Try multiple approaches in parallel
5. **Don't worry about polish** — This is experimental

### Example Session
```
09:00 - Open workshop/unifyr in Cursor
09:05 - Create apps/2025-11-27-settings-page/
09:10 - Generate initial layout with AI
09:30 - Iterate on form design
10:00 - Extract reusable form components to ui/
10:15 - Document decisions in notes/settings-design.md
10:30 - Session complete
```

### Agent Instructions (for Cursor)
When prompting AI in design mode:
> "We're in the workshop. Feel free to generate code quickly. Don't worry about production constraints. Focus on exploring the design."

---

## Implementation Session

### Setup
```
Open in Cursor: ~/Development/the-lab/projects/unifyr
```

### What You Do
1. **Reference the workshop** — Check `workshop/<project>/handoff-log.md` for candidates
2. **Implement with production standards**:
   - Use the project's real stack
   - Follow existing conventions
   - Add proper types and error handling
3. **Convert prototype code** — Don't copy blindly; adapt to the stack
4. **Add tests** — Unit and integration tests as appropriate
5. **Commit and push** — Follow project's git workflow

### Example Session
```
14:00 - Open projects/unifyr in Cursor
14:05 - Check workshop/unifyr/handoff-log.md for candidates
14:10 - Open candidate: workshop/unifyr/apps/candidates/settings-page/
14:15 - Create projects/unifyr/frontend/src/app/settings/
14:20 - Convert components to shadcn + Tailwind
15:00 - Add TypeScript types
15:15 - Wire up to API routes
15:30 - Add tests
16:00 - Commit: "Add settings page (from workshop prototype)"
16:10 - Update workshop/unifyr/handoff-log.md
```

### Agent Instructions (for Cursor)
When prompting AI in implementation mode:
> "We're in the production codebase. Use the existing stack (Next.js, shadcn, Tailwind). Follow the conventions already in the codebase. Write production-quality code."

---

## End-of-Day Hygiene

Spend 5-10 minutes at the end of each day to keep both workspaces clean.

### In `workshop/`
- [ ] **Tag strong prototypes** — Move to `candidates/` or note in `handoff-log.md`
- [ ] **Archive stale experiments** — Move to `archive/` with a short note
- [ ] **Update notes** — Capture any decisions or learnings

### In `projects/`
- [ ] **Commit work in progress** — Don't leave uncommitted changes overnight
- [ ] **Update documentation** — If you added features, update relevant docs

### Hygiene Checklist
```markdown
## End-of-Day Review

### Workshop
- [ ] Any prototypes ready to promote? → Mark as candidate
- [ ] Any dead experiments? → Move to archive
- [ ] Any learnings to capture? → Add to notes

### Projects
- [ ] All changes committed?
- [ ] Any handoffs to log?
- [ ] PRs to review?
```

---

## Weekly Review

Once a week, do a quick review of both workspaces.

### Workshop Review (15 min)
1. **Scan `apps/`** — What's active? What's stale?
2. **Check `candidates/`** — Any ready to promote?
3. **Clean `archive/`** — Delete anything older than 30 days (optional)
4. **Review `handoff-log.md`** — Is it up to date?

### Projects Review (15 min)
1. **Check for orphaned branches** — Clean up merged PRs
2. **Review test coverage** — Any gaps from new features?
3. **Update documentation** — Anything missing?

---

## Switching Between Modes

### Mid-Session Switch
Sometimes you need to jump between modes:

**From Design → Implementation**
1. Note where you stopped in `workshop/`
2. Open `projects/<project>` in a new window or switch
3. Reference the prototype while implementing
4. Don't modify `workshop/` while implementing (keep them separate)

**From Implementation → Design**
1. Commit your work in `projects/`
2. Open `workshop/` to explore alternatives
3. Don't deploy from `workshop/` — always implement in `projects/` first

### Using Side-by-Side Windows
You can open both workspaces in separate Cursor windows:
- Window 1: `~/Development/the-lab/workshop/unifyr`
- Window 2: `~/Development/the-lab/projects/unifyr`

This is useful when converting prototypes to production.

---

## Sample Day

### Morning: Design Session
```
08:30 - Open workshop/unifyr
08:35 - Review yesterday's candidates
08:45 - Start new prototype for onboarding flow
10:30 - Mark v2 as candidate in handoff-log.md
10:45 - Archive v1 (superseded)
11:00 - Break
```

### Afternoon: Implementation Session
```
13:00 - Open projects/unifyr
13:10 - Reference workshop/unifyr/apps/candidates/onboarding-v2
13:15 - Create new route in Next.js app
14:30 - Convert components to shadcn
15:30 - Add tests
16:00 - Commit and push
16:15 - Update handoff-log.md (mark as promoted)
16:30 - Move prototype to archive
```

### End of Day: Hygiene
```
16:45 - Quick review of workshop/
16:50 - Quick review of projects/
17:00 - Done
```

---

## Quick Reference

| Action                     | Location                              |
| -------------------------- | ------------------------------------- |
| Explore new feature        | `workshop/<project>/apps/`            |
| Try component variations   | `workshop/<project>/ui/`              |
| Draft user flows           | `workshop/<project>/flows/`           |
| Save AI prompts            | `workshop/<project>/prompts/`         |
| Mark ready for production  | `workshop/<project>/candidates/`      |
| Implement for real         | `projects/<project>/...`              |
| Log what was promoted      | `workshop/<project>/handoff-log.md`   |
| Archive old experiments    | `workshop/<project>/archive/`         |

