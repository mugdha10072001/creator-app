# Creators.app – Bookings

The Bookings area of the Creators.app dashboard. Creators set their hours and prices, then manage paid 1:1 call requests from fans and brands.

## What's in it

| Screen | File | What it does |
| --- | --- | --- |
| Intro | `pages/bookings/BookingsIntro.jsx` | First-time hero and 2-step "Get started" checklist |
| Bookings home | `pages/bookings/BookingsHome.jsx` | Stats, requests needing a response, upcoming calls, next-call card |
| Availability & pricing | `pages/bookings/Availability.jsx` | Weekly hours, unavailable days, booking rules, call pricing |
| Dashboard shell | `pages/Dashboard.jsx` | Sidebar, view switching, call notifications, "join call" demo |

## User flow

1. A new creator lands on the **Intro** screen and clicks *Set up bookings*.
2. In **Availability**, they set weekly hours, unavailable days, booking rules and prices, then save.
3. After the first save, *Bookings* opens the **Bookings home** instead of the intro.
4. On Bookings home they accept or decline requests, join calls, and cancel one or all upcoming calls.

## Features

**Availability**
- Weekly hours with multiple slots per day, add, edit and remove, and overlap checks
- Copy a day's hours to other days (days with identical hours are skipped)
- Unavailable-days calendar with a warning when booked calls fall in the range
- Booking rules: break between calls, notice period, how far ahead people can book
- Pricing for video and voice calls at 15, 30 and 45 minutes
- Timezone selector
- Unsaved-changes guard on tab switch and page navigation (Save / Discard / Keep editing)

**Bookings home**
- Requests list with Accept and Decline, a decline explanation modal, a refund toast and **Undo**
- Upcoming calls with a "Starts in…" status, Join button, and a more menu (Reschedule, Cancel call)
- Cancel all upcoming calls (with confirmation)
- Next-call card with join-window and live states
- After declining a request: summary cards for pending requests, upcoming calls and earnings

**Dashboard**
- Sidebar navigation (Home, Bookings)
- Call notifications on any page: upcoming and call started (join, dismiss, remind me)
- Home placeholder (skeleton layout)

## Demo behaviour (not production logic)

- `Dashboard.jsx` fakes call timing: the join window opens after 5 s and the call goes live after 25 s.
- "Remind me in 5 min" is shortened to 10 s.
- Saved availability is kept in a module-level variable (`SAVED` in `Availability.jsx`). It survives navigation but is lost on page reload.
- The booking page link is built from `user.username` and falls back to `aanya`.
- "Starts in 2h 15m" and "Opens at 3:50 PM" are static text.
- "You're in the call" is a placeholder modal.

## Props

| Component | Props |
| --- | --- |
| `Dashboard` | `user` (`first`, `username`, …) |
| `BookingsIntro` | `done` (0 or 1), `onSetup` |
| `BookingsHome` | `user`, `phase` (`idle` / `window` / `live`), `onManage`, `onJoin` |
| `Availability` | `user`, `onBack`, `onSaved`, `guardRef` |

## Tech stack

- React (function components and hooks)
- Tailwind CSS (utility classes only; v4 syntax such as `size-*`)
- MUI icons: `@mui/icons-material` (needs `@mui/material` and `@emotion/*`)
- Geist font (`font-geist`)

## Dependencies on other project files

- `components/`: `Sidebar`, `Modal`, `Icon`, `CallNotification`
- `pages/bookings/`: `RequestPanel`, `DeclineModal`
- `utils/bookings.js`: `DAYS`, `TIMES`, `DEFAULT_HOURS`, `sameHours`, date helpers
- `utils/calls.js`: `STATS`, `REQUESTS`, `UPCOMING`, `inr`, `whenOf`

## Getting started

```bash
npm install
npm run dev
```

## Design notes

- Layouts and text sizes follow the Figma frames C0, C5, C27, C32, C48, C49, C51 and C51b.
- Palette: ink `#18171D`, border `#E2E0E6`, danger `#E5484D` / `#D94848`, success `#16A34A`.
- Typography is deliberately small (`text-[8px]` to `text-[11px]` for body copy) to match the design.

## Known gaps / TODO

- Persist availability and requests to a backend
- Brand and fan requests are shown together (the tabs were removed to match the design)
- Real call timing instead of demo timers
- Real video or voice call screen
- Restyle `CallNotification` to match frames C51 and C51b
