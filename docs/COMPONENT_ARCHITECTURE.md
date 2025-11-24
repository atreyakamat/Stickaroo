# Component Architecture

## Pages
- `LandingPage` — hero + parallax gallery
- `WorkspacePage` — infinite canvas, note controls
- `FoldersPage` — cabinet UI, folder CRUD
- `SettingsPage` — theme + personalization sliders
- `Auth/*` — login/register/forgot

## Layout
- `Shell` — protected layout with nav + content area
- `ProtectedRoute` — gate routes using auth token

## Notes UI
- `WorkspaceCanvas` — hosts drag grid, handles fetch/update
- `StickyNote` — single note card, motion + pointer interactions
- `ContextMenu` (future) — right-click actions, uses pointer context

## UI System
- `LuxButton`, `LuxCard`, `LuxLoader`, `LuxFallback`

## Hooks
- `useParallax` — hero parallax offsets
- `useAutosave` — interval-based autosave fetch

## State
- `auth.store` — token, profile, login/register/logout
- `note.store` — notes array, undo/redo history, optimistic updates, drag toggles

## API Layer
- `lib/api/client` — Axios instance with interceptors
- `auth.api`, `notes.api`, `folders.api`
