# 📄 Architecture & Implementation Decisions

## 1) Architecture Overview
- **Backend: NestJS (REST)**
  - Why: Opinionated structure, DI, decorators, validation, easy testing.
  - Responsibilities: Proxy/normalize OMDb search, manage favorites.
  - Trade‑off: No DB to stay within timebox; optional JSON persistence for convenience.

- **Frontend: Next.js (App Router) + TanStack Query**
  - Why: Mature React meta‑framework, great DX, easy deploy; TanStack Query excels at async caching and mutations.
  - Approach: **CSR** to keep the app simple; SSR is possible but not necessary here.
  - Trade‑off: CSR means initial render is client‑side; acceptable for this test.

## 2) Data Flow & Contracts
- Search: `GET /api/movies/search?q=...&page=...` → `{ items, total, error }`
- Favorites: `GET /api/favorites` → `Movie[]`; `POST /api/favorites` → add; `DELETE /api/favorites/:imdbID` → remove
- Frontend types mirror backend contracts to keep coupling explicit.

## 3) Pagination Strategy
- OMDb returns 10 items per page. Backend exposes `page`, frontend renders **Prev/Next**.
- Infinite scroll: Provided a ready drop‑in using `useInfiniteQuery` + IntersectionObserver; not enabled by default to keep UX predictable.

## 4) State & Caching
- **TanStack Query** for reads (`useQuery`) and writes (`useMutation`).
- Cache invalidation on success for favorites; optional **optimistic updates** snippet included in guidance to make UI snappier.
- Stale times tuned lightly (search 60s; favorites 30s) to reduce refetch churn.

## 5) Error Handling & Validation
- Backend uses `ValidationPipe` with DTOs (whitelisting + transform).
- OMDb errors are normalized to `{ items: [], total: 0, error }` to simplify UI.
- Frontend shows lightweight loading/error states; can be extended with toasts.

## 6) Security Considerations (Production)
- CORS enabled for convenience; would lock to known origins in prod.
- Add Helmet for headers, rate limiting for public endpoints, request‑id logging.
- Config validation (e.g., zod) for environment variables.
- Auth (JWT/NextAuth) if favorites become user‑scoped.

## 7) Persistence Choices
- **Default**: In‑memory favorites (fast, simple).
- **Optional**: JSON file persistence (`ENABLE_PERSIST=true`) to survive restarts.
- **Prod**: PostgreSQL (Prisma) with migrations; Redis for caching/throttling if needed.

## 8) Testing Strategy
- **Backend**: Unit tests for Favorites service (Jest). Can add e2e with Supertest for controllers.
- **Frontend**: Jest + Testing Library for components and API wrapper. Kept tests focused on: rendering, interactions, and HTTP call shapes.
- CI (future): Lint + typecheck + unit tests for both apps.

## 9) Alternatives Considered
- **SSR vs CSR**: SSR improves perceived perf/SEO; CSR keeps the code simple for this scope.
- **Global state (Redux/Zustand) vs React Query**: Query perfectly fits server state; no server‑agnostic client state needed here.
- **Axios vs fetch**: Axios used on both sides for symmetry and interceptors; fetch is fine too.

## 10) Developer Experience
- Clean file layout; minimal styles but responsive grid.
- Dockerfiles for easy containerization.
- Clear READMEs with copy‑paste commands.

## 11) Future Enhancements
- Search debouncing on input.
- React Query DevTools in dev.
- Retries/backoff for OMDb rate limits.
- Image lazy‑loading and skeleton placeholders.
- Accessibility audit (aria labels, keyboard nav).

---


