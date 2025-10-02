# 🎬 Movie Search + Favorites

Full-stack take-home: **NestJS** backend + **Next.js** frontend + **TanStack Query**.

- Search movies from OMDb
- Add/Remove favorites
- Pagination (Prev/Next), mobile-friendly UI
- Persist favorites between reloads
- Clear API surface and tests (backend + frontend)

---

## Table of Contents
- [Quick Start](#quick-start)
- [Requirements](#requirements)
- [Project Structure](#project-structure)
- [Environment Variables](#environment-variables)
- [Backend (NestJS)](#backend-nestjs)
- [Frontend (Nextjs)](#frontend-nextjs)
- [API](#api)
- [Tests](#tests)
- [Production Start](#production-start)
- [Docker](#docker)
- [Health Checks](#health-checks)
- [Pagination & Infinite Scrolling](#pagination--infinite-scrolling)
- [Design Decisions](#design-decisions)
- [Production Notes](#production-notes-what-id-add)
- [Troubleshooting](#troubleshooting)
- [Scripts Cheat Sheet](#scripts-cheat-sheet)

---

## Quick Start
```bash
# 1) Backend
cd backend
npm i
cp .env.example .env
# Add OMDB_API_KEY
npm run start:dev

# 2) Frontend
cd ../frontend
npm i
cp .env.local.example .env.local
# Ensure NEXT_PUBLIC_API_BASE matches backend
npm run dev
```

---

## Requirements
- **Node.js**: v18 or v20 recommended (works on Windows/macOS/Linux).  
  (Nest CLI + Next work best on LTS. Node v22 may require extra care.)
- **npm**: v9+ recommended
- **OMDb API key** (free): http://www.omdbapi.com/apikey.aspx

---

## Project Structure
```
movie-app/
├─ backend/                # NestJS app (REST API)
│  ├─ src/
│  │  ├─ app.module.ts
│  │  ├─ main.ts
│  │  ├─ common/omdb.ts
│  │  ├─ movies/ (search endpoint + DTO)
│  │  └─ favorites/ (in-memory favorites service)
│  ├─ test/favorites.service.spec.ts
│  ├─ jest.config.ts
│  ├─ .env.example
│  └─ ...
└─ frontend/               # Next.js (App Router) + TanStack Query
   ├─ app/
   │  ├─ layout.tsx
   │  ├─ page.tsx              # Search page
   │  └─ favorites/page.tsx    # Favorites page
   ├─ src/
   │  ├─ components/
   │  │  ├─ Navbar.tsx
   │  │  └─ MovieCard.tsx
   │  │  └─ QueryProvider.tsx  # React Query (client component)
   │  └─ lib/api.ts
   ├─ __tests__/               # Frontend unit tests
   ├─ jest.config.js
   ├─ jest.setup.ts
   ├─ .env.local.example
   └─ ...
```

---

## Environment Variables

### Backend (`backend/.env`)
```dotenv
OMDB_API_KEY=your_real_key_here
PORT=4000

# Optional persistence across restarts (JSON file)
ENABLE_PERSIST=false
PERSIST_PATH=.favorites.json
```

How to get `OMDB_API_KEY`:
1) Go to http://www.omdbapi.com/apikey.aspx  
2) Choose free plan, enter your email  
3) They’ll email you an API key

### Frontend (`frontend/.env.local`)
```dotenv
NEXT_PUBLIC_API_BASE=http://localhost:4000
```

---

## Backend (NestJS)

**Run (development):**
```bash
cd backend
npm i
npm run start:dev         # watch mode (ts-node via Nest CLI)
```

**Build & run (dist):**
```bash
npm run build             # compiles to dist/
npm run start             # node dist/main.js
# or
npm run start:prod
```

---

## Frontend (Next.js)

**Run (development):**
```bash
cd frontend
npm i
npm run dev               # http://localhost:3000
```

**Build & run (production):**
```bash
npm run build
npm start                 # serves .next/ on port 3000 (use PORT=8080 npm start to change)
```

---

## API
- `GET /api/movies/search?q=QUERY&page=1`  
  Response:  
  ```json
  { "items": [{ "imdbID": "...", "Title": "...", "Year": "...", "Poster": "..." }], "total": 123, "error": null }
  ```
- `GET /api/favorites` → `Movie[]`
- `POST /api/favorites` body:
  ```json
  { "imdbID": "tt1234567", "Title": "Batman", "Year": "1989", "Poster": "..." }
  ```
- `DELETE /api/favorites/:imdbID`

---

## Tests

### Backend (Jest + ts-jest)
```bash
cd backend
npm i
npm test            # runs unit tests (Favorites service)
npm run test -- --watch
```

### Frontend (Jest + Testing Library)
```bash
cd frontend
npm i
npm test            # component & API wrapper tests
npm run test:watch
```

Included tests:
- `MovieCard.test.tsx` – renders title/year; add/remove handlers
- `Navbar.test.tsx` – navigation links render
- `api.test.ts` – verifies axios calls in `src/lib/api.ts`

---

## Production Start

### Backend
```bash
cd backend
# ensure .env has OMDB_API_KEY and PORT
npm i
npm run build
npm run start:prod   # or: npm run start
```

**With PM2 (keep process alive):**
```bash
npm i -g pm2
pm2 start dist/main.js --name movie-backend --time
pm2 save
```

### Frontend
```bash
cd frontend
# ensure .env.local has NEXT_PUBLIC_API_BASE pointing to backend
npm i
npm run build
npm start
```

---

## Docker

### Backend
```bash
cd backend
docker build -t movie-backend .
docker run -d --name movie-backend -p 4000:4000   -e OMDB_API_KEY=your_real_key   -e PORT=4000   -e ENABLE_PERSIST=true   movie-backend
```

### Frontend
```bash
cd frontend
docker build -t movie-frontend .
docker run -d --name movie-frontend -p 3000:3000   -e NEXT_PUBLIC_API_BASE=http://host.docker.internal:4000   movie-frontend
```

> Tip: In Linux compose setups, replace `host.docker.internal` with your backend container name or bridge IP.


## Health Checks
- Backend: `GET http://localhost:4000/api/movies/search?q=batman&page=1`  
  Expected: JSON with `items`, `total`, `error`
- Frontend:
  - `http://localhost:3000/` (Search page)
  - `http://localhost:3000/favorites` (Favorites page)


## Design Decisions
A detailed rationale—architecture, state/caching choices, validation, testing, and production hardening—is documented in **[DECISIONS.md](./DECISIONS.md)**.

---

## Production Notes (what I’d add)
- **Auth**: JWT or session (e.g., NextAuth) so favorites are user-scoped.
- **DB**: PostgreSQL (Prisma) instead of memory/JSON; add migrations + seed.
- **Error handling & Observability**: structured logs (pino), request IDs, OpenTelemetry traces, Sentry.
- **Config**: zod-validated env schema; separate prod/stage/dev configs.
- **Security**: rate-limit public endpoints, input validation (already present), CORS allow-list, Helmet, OWASP headers, dependency scanning.
- **Caching**: CDN cache for OMDb responses; server-side cache (Redis) with TTL.
- **E2E & Unit tests**: Supertest e2e for controllers; React Testing Library for pages.
- **CI/CD**: GitHub Actions with lint/typecheck/test/build; Docker images for both services.
- **Deployment**: Render/Fly/Heroku for backend (or AWS ECS/Fargate); Vercel/Netlify for frontend.

---


## Scripts Cheat Sheet

### Backend
```bash
npm run start:dev   # dev (watch)
npm run build       # compile to dist/
npm run start       # node dist/main.js
npm run start:prod  # same as start, intended for prod
npm test            # unit tests (Jest)
```

### Frontend
```bash
npm run dev         # Next dev server
npm run build       # Next production build
npm start           # Next production start
npm test            # Jest + RTL tests
npm run test:watch  # watch mode
```
