'use client';
import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../src/lib/api';
import MovieCard from '../src/components/MovieCard';

export default function Page() {
  const [q, setQ] = useState('batman');
  const [page, setPage] = useState(1);
  const qc = useQueryClient();

  const { data, isFetching } = useQuery({
    queryKey: ['search', q, page],
    queryFn: () => api.searchMovies(q, page),
    enabled: q.length > 0,
    staleTime: 60_000,
  });

  const addFav = useMutation({
    mutationFn: api.addFavorite,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['favorites'] }),
  });
  const removeFav = useMutation({
    mutationFn: (imdbID: string) => api.removeFavorite(imdbID),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['favorites'] }),
  });

  const { data: favorites } = useQuery({
    queryKey: ['favorites'],
    queryFn: api.getFavorites,
    staleTime: 10_000,
  });

  const favSet = new Set((favorites ?? []).map((m) => m.imdbID));

  const total = data?.total ?? 0;
  const pageSize = 10;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div>
      <h1>Movie Search</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setPage(1);
        }}
        style={{ display: 'flex', gap: 8, marginBottom: 16 }}
      >
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search movies (e.g., batman)"
          style={{ flex: 1, padding: 8 }}
        />
        <button type="submit">Search</button>
      </form>

      {isFetching && <p>Loading…</p>}

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
        gap: 12,
      }}>
        {(data?.items ?? []).map((m) => (
          <MovieCard
            key={m.imdbID}
            movie={m}
            isFavorite={favSet.has(m.imdbID)}
            onAdd={() => addFav.mutate(m)}
            onRemove={() => removeFav.mutate(m.imdbID)}
          />
        ))}
      </div>

      {totalPages > 1 && (
        <div style={{ display: 'flex', gap: 8, marginTop: 16, alignItems: 'center' }}>
          <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
            Prev
          </button>
          <span>
            Page {page} / {totalPages}
          </span>
          <button disabled={page === totalPages} onClick={() => setPage((p) => p + 1)}>
            Next
          </button>
        </div>
      )}
    </div>
  );
}
