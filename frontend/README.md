# Movie Frontend (Next.js + TanStack Query)

## Setup
```bash
cd frontend
npm i
cp .env.local.example .env.local
# Edit NEXT_PUBLIC_API_BASE if backend not on localhost:4000
npm run dev
```

- Search page: `http://localhost:3000/`
- Favorites page: `http://localhost:3000/favorites`

Uses TanStack Query for queries/mutations + cache.
