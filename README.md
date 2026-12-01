# Angular host + React app POC

A React app (Vite + React Router) running inside an Angular shell.

- `angular-host/` – Angular 21 (standalone components). Routes: `/home`, `/about`, `/react/**`.
- `react-app/` – Vite + React + TypeScript + react-router-dom. Routes (under basename `/react`): `/dashboard`, `/profile`, `/settings`.
- `scripts/build-react.sh` – builds React as a library and copies it into `angular-host/public/react-app/`.

Requires Node >= 20.19 (Angular 21 and Vite 8 both support it) and npm.

## Run

```bash
npm run install:all   # once: installs both apps
npm start             # builds React, copies it into Angular, runs `ng serve`
```

Open http://localhost:4200 (try `/react/profile` directly, and refresh it).
After changing React code, re-run `npm run build:react` (ng serve picks up the new files).

Other commands:

```bash
npm run build                      # React lib build + copy + production `ng build`
cd react-app && npm run dev        # React standalone at http://localhost:5173/react/dashboard
```

## How the integration works

1. `react-app/src/remote.tsx` exports `mount(el, { basename, onNavigate })` and `unmount(el)`.
   `vite.lib.config.ts` builds it as an ES module (`react-app.js` + `react-app.css`).
2. The build script copies these to `angular-host/public/react-app/`, so Angular serves them at `/react-app/react-app.js`.
3. `ReactHostComponent` (`angular-host/src/app/react-host.ts`) dynamically imports that module at runtime
   (not part of the Angular bundle), calls `mount` in `ngAfterViewInit` and `unmount` in `ngOnDestroy`.
4. The Angular route uses a custom `matcher` (`app.routes.ts`) matching `/react` and everything below it, so deep links
   and refresh work; the same component instance stays alive while moving between React pages.
5. React uses `BrowserRouter basename="/react"`, so it reads/writes the real browser URL and back/forward work.
   Two small bridges keep both routers in sync: React reports navigation via `onNavigate` (Angular updates its
   router state with `skipLocationChange`), and Angular-initiated navigation within `/react` fires a `popstate`
   event so React Router re-reads the URL.

## Caveats

- Not hot-reloaded across apps: rebuild React to see changes inside Angular.
- Both apps bundle/share nothing; React brings its own copy of React (~90 kB gzipped).
- The `/react` basename is hard-coded in `react-app/src/main.tsx` and `react-host.ts`.
