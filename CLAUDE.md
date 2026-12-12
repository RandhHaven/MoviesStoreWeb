# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Layout

The git repo root (`MoviesStoreWeb/`) only holds a README and `.gitignore`; the actual app is the Vite + React 18 SPA in `movies-store-web/`. Run all npm commands from there.

Sibling folders outside this repo: `../MoviesStoreApi` (the .NET backend this app calls, `StoresMovieApi.sln`) and `../MoviesStoreMobile`.

## Development rules

Follow [INSTRUCCIONES-SPA.md](INSTRUCCIONES-SPA.md) for all new code: React function components, custom hooks in `src/hooks`, services in `src/services` that call MoviesStoreApi through a shared `src/api/httpClient.js`. The "Architecture" section below describes the current (legacy) state, not the target.

## Commands (from `movies-store-web/`)

```bash
npm install
npm run dev       # Vite dev server
npm run build     # production build to dist/
npm run preview   # serve the built dist/
```

There is no lint config and no test framework set up.

## Architecture

- **Routing**: react-router-dom 6 in `src/router/AppRouter.jsx`; `main.jsx` wraps it in `AuthProvider`. `/login` and `/register` are public; `/` (HomeSite) needs a session and renders inside `components/layout/AppLayout`; `/admin/users` (UsersAdmin) also needs the `Administrator` role via `AdminRoute` (`/users` redirects there).
- **Login** calls `POST /api/users/signin` (email + password) through `AuthService` → `useLogin`; the returned JWT is kept in sessionStorage (`api/tokenStorage.js`).
- **HTTP**: new code uses `src/api/httpClient.js`. In dev, Vite proxies `/api` to `VITE_API_PROXY_TARGET` (`.env.development`) because the API has no CORS. Sign-up is anonymous: `POST /api/users` with `{ email, password }` returns `Result` (`{ succeeded, errors }`, HTTP 200 even on failure; Identity needs ≥ 8 chars with a digit and a unique email); `useRegister` then signs in automatically. Login and Register share `components/auth/AuthLayout`. `GET /api/users` is admin-only and returns a `PaginatedList` (`items`, `totalCount`, `totalPages`), read through `useUsers`; `PUT /api/users/{id}/status` blocks, disables or reactivates consumer accounts (`useUpdateUserStatus`). Roles come from the JWT `role` claim (`tokenStorage`); `AuthProvider` exposes `roles` and `isAdmin`.
- **Inactive accounts**: sign-in of a blocked or disabled account returns 403 with `accountStatus` and `reason`; a request made with the token of an account blocked afterwards returns 401 with the same fields, and `AuthProvider` logs out and shows `sessionMessage` on the login page. Status, reason and role values live in `src/constants/accounts.js`.
- **Components** live in `src/components/<feature>/` with a co-located `<Feature>.css` imported by the component. Shared images/SVGs are in `src/components/resources/`.
- `src/App.jsx` and `components/gifExpertApp/` are leftover scaffolding, not mounted anywhere (and `App.jsx` has broken import paths).

## Known issues in the current code

- Keep import paths' casing identical to file names (e.g. `UsersAdmin`); Windows tolerates mismatches but case-sensitive filesystems/CI do not.
