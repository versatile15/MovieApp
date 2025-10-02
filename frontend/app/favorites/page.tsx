'use client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../../src/lib/api';
import MovieCard from '../../src/components/MovieCard';

export default function FavoritesPage() {
  const qc = useQueryClient();
  const { data } = useQuery({ queryKey: ['favorites'], queryFn: api.getFavorites });

  const removeFav = useMutation({
    mutationFn: (imdbID: string) => api.removeFavorite(imdbID),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['favorites'] }),
  });

  return (
    <div>
      <h1>Favorites</h1>
      {(!data || data.length === 0) && <p>No favorites yet.</p>}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
        gap: 12,
      }}>
        {(data ?? []).map((m) => (
          <MovieCard
            key={m.imdbID}
            movie={m}
            isFavorite={true}
            onRemove={() => removeFav.mutate(m.imdbID)}
          />
        ))}
      </div>
    </div>
  );
}
