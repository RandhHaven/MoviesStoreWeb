# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Layout

The git repo root (`MoviesStoreWeb/`) only holds a README and `.gitignore`; the actual app is the Vite + React 18 SPA in `movies-store-web/`. Run all npm commands from there.

Sibling folders outside this repo: `../MoviesStoreApi` (the .NET backend this app calls, `StoresMovieApi.sln`) and `../MoviesStoreMobile`.

## Development rules

Follow [INSTRUCCIONES-SPA.md](INSTRUCCIONES-SPA.md) for all new code: React function components, feature-based folders (`src/features/<domain>/{components,hooks,services,utils}`), thin pages in `src/pages`, generic UI in `src/components`, and services that call MoviesStoreApi through the shared `src/api/httpClient.js`. Import across folders with the `@/` alias (`src/`, set in `vite.config.js` and `jsconfig.json`).

## Commands (from `movies-store-web/`)

```bash
npm install
npm run dev       # Vite dev server
npm run build     # production build to dist/
npm run preview   # serve the built dist/
```

There is no lint config and no test framework set up.

## Architecture

- **Routing**: react-router-dom 6 `createBrowserRouter` in `src/app/router.jsx`, which assembles `app/routes/<area>Routes.jsx` (pages via `React.lazy`, errors via `components/RouteError`). New screens load data in route loaders under `app/loaders`; loaders run before the guards render, so wrap them in `withSession`/`withRole`; `app/App.jsx` wraps it in `AuthProvider`. The guards live in `features/auth/components`; `PublicRoute` also navigates after sign-in. `/login` and `/register` are public; `/` (HomePage) needs a session and renders inside `layouts/MainLayout`; `/admin/users` (UsersPage) also needs the `Administrator` role via `AdminRoute` (`/users` redirects there). `/profiles` (ProfilesPage) is consumer-only (`ConsumerRoute`) and renders inside `layouts/FullScreenLayout`.
- **Active profile**: consumers must pick a profile before `/` (loaders redirect to `/profiles` through `withProfile`/`withCatalogAccess` in `app/loaders/withProfile.js`). It is kept in sessionStorage per account (`api/profileStorage.js`), read in components with `useProfile`, and cleared on logout.
- **Catalog**: `/` (rows), `/catalog` (filters and page in the URL), `/movies/:movieId` and `/series/:seriesId` load through `app/loaders/catalogLoaders.js`; secondary data goes through `optional` so a failure does not break the screen. The API does not filter by age rating, so the loaders drop titles above the profile's limit. Pages compose the `catalog`, `watchlist`, `ratings` and `playback` features, which do not import each other. Build player links with `utils/watchPath.js`.
- **My list and history**: `/my-list` (`useMyList`) and `/history?page=` (`useHistory`) are consumer-only, render inside `MainLayout` and load through `withProfile` in `app/loaders/consumptionLoaders.js`. The API already filters both by the profile's age rating.
- **Commerce**: `/plans` is public (`withOptionalSession`, `user` is null for visitors) and also uses `MainLayout`; `/subscribe/:planId`, `/account/subscription`, `/account/subscription/renew` and `/account/payments` are consumer-only and need no profile. Loaders are in `app/loaders/commerceLoaders.js`. Checkout only pays with a quote of the current form values, and `usePayPlan` blocks a second charge: when the outcome is unknown (no response or 5xx) the user must verify the subscription before paying again. Keep those guards.
- **Administration**: `/admin/{users,plans,subscriptions,payments}` share `layouts/AdminLayout` (tabs in `AdminNav`; add new admin screens there) and load through `app/loaders/adminLoaders.js`; `/admin/users` still loads through its hook. `PUT plans/{id}` replaces every field, so always resend `productCategoryId`. The API ignores unknown filter values instead of returning 400.
- **Player**: `/watch/movies/:movieId` and `/watch/episodes/:episodeId` (`WatchPage`, `features/playback`) use `FullScreenLayout` and a native `<video>`. `watchLoader` turns a 403 into `playback: null` (no current subscription). `useSaveProgress` saves every 15 s of playback, on pause and on exit (`keepalive`), and never before playback starts, so opening a finished title does not reset it. Subtitles are downloaded and served to `<track>` as a blob URL: do not add `crossOrigin` to the `<video>`, it would break videos from servers without CORS.
- **Login** calls `POST /api/users/signin` (email + password) through `AuthService` → `useLogin` → `useLoginForm`; the returned JWT is kept in sessionStorage (`api/tokenStorage.js`).
- **HTTP**: new code uses `src/api/httpClient.js`. In dev, Vite proxies `/api` to `VITE_API_PROXY_TARGET` (`.env.development`) because the API has no CORS. Sign-up is anonymous: `POST /api/users` with `{ email, password }` returns `Result` (`{ succeeded, errors }`, HTTP 200 even on failure; Identity needs ≥ 8 chars with a digit and a unique email); `useRegister` then signs in automatically. Login and Register share `layouts/AuthLayout` and `features/auth/components/AuthForm`. `GET /api/users` is admin-only and returns a `PaginatedList` (`items`, `totalCount`, `totalPages`), read through `useUsers`; `PUT /api/users/{id}/status` blocks, disables or reactivates consumer accounts (`useUpdateUserStatus`). Roles come from the JWT `role` claim (`tokenStorage`); `AuthProvider` exposes `roles`, `isAdmin` and `isConsumer`.
- **Inactive accounts**: sign-in of a blocked or disabled account returns 403 with `accountStatus` and `reason`; a request made with the token of an account blocked afterwards returns 401 with the same fields, and `AuthProvider` logs out and shows `sessionMessage` on the login page. Status, reason and role values live in `src/constants/accounts.js`.
- **Components**: each has a co-located `.css`. Generic ones (`Button`, `Input`, `FormField`, `Modal`, `Alert`, `Pagination`, `Poster`, `Badge`, `Table`, `PageSection`) are in `src/components` with the `ui-` class prefix. Images/SVGs and the theme are in `src/assets`.

## Known issues in the current code

- Keep import paths' casing identical to file names (e.g. `UsersTable`); Windows tolerates mismatches but case-sensitive filesystems/CI do not.
