# Movie Backend (NestJS)

## Setup
```bash
cd backend
npm i
cp .env.example .env
# Edit .env to add OMDB_API_KEY
npm run start:dev
```

### API
- `GET /api/movies/search?q=batman&page=1` → `{ items: [...], total, error }`
- `GET /api/favorites` → `FavoriteMovie[]`
- `POST /api/favorites` body `{ imdbID, Title, Year, Poster }`
- `DELETE /api/favorites/:imdbID`

CORS is enabled. Default port is `4000`.

Optional persistence: set `ENABLE_PERSIST=true` to persist favorites to `.favorites.json`.
