# Stubbed Buttons Tracker

> Last updated: 2025-12-02 (America/Chicago)

This document tracks buttons and features that are not yet fully implemented.
Each entry shows the current stub behavior and intended future functionality.

## Next Session Checklist

Pick 2–3 of these to tackle next:

1. [ ] **Search** – Wire up to events API with query params
2. [ ] **Category filtering** – Filter events by category in sidebar
3. [ ] **Save event** – Implement bookmarking API and state

---

## Login Flow

| Button / Location                     | Current Behavior          | Intended Behavior                      | Status       |
| ------------------------------------- | ------------------------- | -------------------------------------- | ------------ |
| `login-form.tsx` > "Forgot password?" | Shows "Coming soon" toast | Opens password reset flow, sends email | Not designed |

---

## App Header (`app-header.tsx`)

| Button / Location        | Current Behavior          | Intended Behavior                         | Status       |
| ------------------------ | ------------------------- | ----------------------------------------- | ------------ |
| Location selector button | Shows "Coming soon" toast | Opens location picker modal, updates feed | Not designed |
| Search input (submit)    | Shows "Coming soon" toast | Navigates to `/events?q=...` with results | Designed     |
| Messages icon            | Shows "Coming soon" toast | Routes to `/messages`                     | Not designed |
| Settings menu item       | Shows "Coming soon" toast | Routes to `/settings`                     | Not designed |

---

## App Sidebar (`app-sidebar.tsx`)

| Button / Location          | Current Behavior          | Intended Behavior                     | Status       |
| -------------------------- | ------------------------- | ------------------------------------- | ------------ |
| Category buttons (non-ALL) | Shows "Coming soon" toast | Filters events feed by category       | Designed     |
| "More" button              | Shows "Coming soon" toast | Expands to show additional categories | Not designed |

---

## Mobile Nav (`mobile-nav.tsx`)

| Button / Location | Current Behavior          | Intended Behavior                         | Status       |
| ----------------- | ------------------------- | ----------------------------------------- | ------------ |
| Search tab        | Shows "Coming soon" toast | Opens search modal or navigates to search | Designed     |
| Profile tab       | Shows "Coming soon" toast | Navigates to user profile page            | Not designed |

---

## Top Picks Rail (`top-picks-rail.tsx`)

| Button / Location             | Current Behavior          | Intended Behavior                           | Status       |
| ----------------------------- | ------------------------- | ------------------------------------------- | ------------ |
| Time filter pills (non-first) | Shows "Coming soon" toast | Filters events by time range                | Designed     |
| Date filter                   | Shows "Coming soon" toast | Opens date picker, filters events           | Designed     |
| Distance filter               | Shows "Coming soon" toast | Opens distance slider, filters events       | Designed     |
| Category filter               | Shows "Coming soon" toast | Opens category selector, filters events     | Designed     |
| Price filter                  | Shows "Coming soon" toast | Opens price range selector, filters events  | Designed     |
| Accessibility filter          | Shows "Coming soon" toast | Opens accessibility options, filters events | Not designed |

---

## Event Card (`event-card.tsx`)

| Button / Location    | Current Behavior          | Intended Behavior                     | Status   |
| -------------------- | ------------------------- | ------------------------------------- | -------- |
| Save (bookmark) icon | Shows "Coming soon" toast | Saves event to user's bookmarks       | Designed |
| Share icon           | Shows "Coming soon" toast | Opens share sheet (copy link, social) | Designed |

---

## Status Legend

- **Not designed**: No UX spec exists yet
- **Designed**: UX spec exists in workshop, ready for implementation
- **Wired up**: Fully functional

---

## How to Use This Doc

1. Before starting a work session, pick 2–3 items from the "Next Session Checklist"
2. Move items to "Wired up" status as you complete them
3. Add new stubs here when you add placeholder functionality
4. Keep the "Next Session Checklist" updated with priority items
