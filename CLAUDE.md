# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start dev server (Vite HMR)
npm run build     # Production build
npm run preview   # Preview production build locally
npm run lint      # Run ESLint
```

No test suite is configured.

## Architecture

This is a React 19 + Vite single-page habit tracker app. All state is persisted to `localStorage` — there is no backend or external API.

**Data model:**

- `habit-tracker-habits` (localStorage key) — array of habit objects: `{ id, createdAt, name, ... }`
- `habit-tracker-completions` (localStorage key) — flat object keyed by `"<habitId>::<yyyy-MM-dd>"` → `true`

**State layer (`src/hooks/`):**

- `useHabits` — CRUD for habits; reads/writes the habits localStorage key
- `useCompletions` — toggle/delete completions; reads/writes the completions localStorage key

Both hooks initialize state lazily from localStorage and write back on every mutation. The hooks live in `App.jsx`, which is the single source of truth passed down as props.

**Logic layer (`src/utils/`):**

- `streaks.js` — `calculateStreak` (forgiving: counts yesterday if today isn't done yet) and `calculateCompletionRate` (counts days since `createdAt`, excluding today)
- `storage.js` — thin wrappers around `localStorage.getItem/setItem`
- `dateHelpers.js` — date utilities (uses `date-fns`)

**UI layer (`src/components/`):**

- `Dashboard` — summary progress ring + list of `HabitCard`s; computes per-card streak/rate by calling utils directly
- `HabitCard` — single habit row with toggle, edit, delete; renders `StreakBadge` and `CompletionRate`
- `AddHabitModal` / `EditHabitModal` — controlled modals for creating/updating habits
- `Header`, `EmptyState`, `StreakBadge`, `CompletionRate` — presentational

Styling is Tailwind CSS v4 (configured via `@tailwindcss/vite` plugin, no `tailwind.config.js`). Icons are from `lucide-react`.
