# Flow: Login → Attendee Dashboard

> Last updated: 2025-12-04 (America/Chicago)

## Overview

This document specifies the user flow from the login screen to the attendee dashboard,
including all button behaviors, states, and navigation.

---

## Flow Steps

1. **User arrives at `/auth`**

   - Default tab is "Log In"
   - Can switch to "Create Account" tab

2. **User fills login form and submits**

   - Form validates email and password
   - Shows loading state on submit button
   - On success: Shows success toast, redirects to `/dashboard/attendee`
   - On error: Shows error message inline

3. **User lands on attendee dashboard**
   - Protected by `AuthGuard` (redirects to `/auth` if not authenticated)
   - Shows personalized greeting header with role badge
   - Shows "Next Event" hero card (if upcoming events exist)
   - Shows stats row with 4 tiles
   - Shows feed toggle (Upcoming/Saved)
   - Shows horizontal reels-style event feed

---

## Dashboard Layout (New)

### Header Block
- **Personalized greeting**: "Hey [FirstName], here's your week"
- **Role badge**: Pill-style badge showing "Attendee" with teal indicator dot

### Next Event Card
- Large hero card for the user's next upcoming event
- Shows: Event thumbnail, title, date/time countdown badge, location
- Actions: "View Ticket" (primary), "Add to Calendar" (secondary)

### Stats Row
4 stat tiles in a responsive grid (2 cols mobile, 4 cols desktop):
| Stat | Icon | Source |
|------|------|--------|
| Upcoming | Calendar | Count of CONFIRMED/MAYBE registrations |
| Saved | Bookmark | Count of saved events (placeholder) |
| Following | Users | Count of followed hosts (placeholder) |
| Check-ins | MapPin | Count of check-ins (placeholder) |

### Feed Toggle
Pill toggle buttons for switching between views:
- **Upcoming** (default active): Shows RSVP'd events
- **Saved**: Shows bookmarked events

### Event Reels Feed
Horizontal scrolling row of tall cards (160x280px):
- Event thumbnail (65% height)
- Status badge: "Confirmed" (green), "Maybe" (yellow), or heart icon (Saved)
- Event title (2 lines max)
- Date + time
- Host name

---

## Button Specifications

### Login Form (`login-form.tsx`)

| Button                  | Trigger        | Behavior                                                                                                                       |
| ----------------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| **Log In** (submit)     | Click or Enter | Calls `POST /auth/login`, shows loading spinner, on success redirects to `/dashboard/attendee` and shows "Welcome back!" toast |
| **Forgot password?**    | Click          | Shows "Coming soon" toast (stub)                                                                                               |
| **Create an account →** | Click          | Switches to register tab                                                                                                       |

### Attendee Dashboard

#### Header Block (`attendee-summary-header.tsx`)
| Element | Trigger | Behavior |
|---------|---------|----------|
| **Greeting** | - | Displays personalized "Hey [Name]" text |
| **Role badge** | - | Static indicator of attendee role |

#### Next Event Card (`next-event-card.tsx`)
| Element | Trigger | Behavior |
|---------|---------|----------|
| **Card container** | Click | Navigates to `/events/[id]` |
| **"View Ticket" button** | Click | Navigates to `/events/[id]` |
| **"Add to Calendar" button** | Click | Shows "Coming soon" toast (stub) |

#### Feed Toggle (`feed-toggle.tsx`)
| Element | Trigger | Behavior |
|---------|---------|----------|
| **"Upcoming" pill** | Click | Shows upcoming registrations feed |
| **"Saved" pill** | Click | Shows saved events feed |

#### Upcoming Plans Section (`upcoming-plans-section.tsx`)

| Element                       | Trigger | Behavior                                       |
| ----------------------------- | ------- | ---------------------------------------------- |
| **Event rail card**           | Click   | Navigates to `/events/[id]` for that event     |

#### Saved Events Section (`saved-events-section.tsx`)

| Element              | Trigger | Behavior                                   |
| -------------------- | ------- | ------------------------------------------ |
| **"See all" button** | Click   | Navigates to `/events`                     |
| **Event rail card**  | Click   | Navigates to `/events/[id]` for that event |

---

## States

### Login Form States

| State       | Visual                                | Behavior                   |
| ----------- | ------------------------------------- | -------------------------- |
| **Default** | Empty form, button enabled            | User can type and submit   |
| **Loading** | Button shows spinner, inputs disabled | Waiting for API response   |
| **Error**   | Red error banner above form           | User can correct and retry |
| **Success** | Toast appears, redirect happens       | User sees dashboard        |

### Dashboard States

| State         | Visual                                  | Behavior                        |
| ------------- | --------------------------------------- | ------------------------------- |
| **Loading**   | Skeleton cards in stats and rails       | Fetching data                   |
| **Empty**     | Empty state with icon, message, and CTA | User prompted to explore events |
| **Error**     | Error message with retry option         | User can retry or navigate away |
| **Populated** | Full layout with hero, stats, and rails | User can interact with content  |

### Empty States

#### Upcoming (no registrations)
- Icon: Calendar
- Title: "No upcoming plans"
- Description: "Explore events and RSVP to start building your schedule."

#### Saved (no saved events)
- Icon: Bookmark
- Title: "No saved events yet"
- Description: "Explore events and tap the bookmark icon to save them for later."
- CTA: "Explore Events" button → `/events`

---

## API Calls

| Endpoint            | Method | When Called               | Response                        |
| ------------------- | ------ | ------------------------- | ------------------------------- |
| `/auth/login`       | POST   | Login form submit         | `{ user, token, refreshToken }` |
| `/users/me`         | GET    | On page load (auth check) | User object                     |
| `/attendee/registrations` | GET    | Dashboard load      | Array of registrations          |
| `/events`           | GET    | Saved events section      | Paginated events list           |

---

## Navigation Map

```
/auth
  ├── [Login success as ATTENDEE] → /dashboard/attendee
  ├── [Login success as HOST] → /dashboard/host
  └── [Login success as VENDOR] → /dashboard/vendor

/dashboard/attendee
  ├── [Click next event card] → /events/[id]
  ├── [Click rail card] → /events/[id]
  ├── [Click "See all"] → /events
  ├── [Click "Explore Events" CTA] → /events
  └── [Unauthenticated] → /auth (redirect)
```

---

## Component Structure

```
app/(main)/dashboard/attendee/
├── page.tsx                    # Server component, metadata
└── content.tsx                 # Client component, orchestrates layout

features/attendees/components/
├── attendee-summary-header.tsx # Greeting + role badge
├── next-event-card.tsx         # Hero card for next event
├── attendee-stats-row.tsx      # 4 stat tiles
├── feed-toggle.tsx             # Upcoming/Saved toggle
├── attendee-event-rail-card.tsx# Individual rail card
├── upcoming-plans-section.tsx  # Horizontal rail for upcoming
├── saved-events-section.tsx    # Horizontal rail for saved
└── index.ts                    # Barrel exports
```

---

## Implementation Checklist

- [x] Login form with loading/error states
- [x] Role-based redirect after login
- [x] AuthGuard on attendee dashboard
- [x] Personalized greeting header with role badge
- [x] Next event hero card with countdown
- [x] Stats row (Upcoming, Saved, Following, Check-ins)
- [x] Feed toggle (Upcoming/Saved pills)
- [x] Horizontal reels-style event rails
- [x] Clickable rail cards → event detail navigation
- [x] Empty states for no upcoming/saved events
- [x] Success/error toasts for login
- [ ] Forgot password flow (stubbed)
- [ ] Actual saved events API integration
- [ ] Following hosts count API
- [ ] Check-ins count API
- [ ] Add to calendar functionality
