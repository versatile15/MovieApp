import { Movie } from '../types';

export default function MovieCard({
  movie,
  isFavorite = false,
  onAdd,
  onRemove,
}: {
  movie: Movie;
  isFavorite?: boolean;
  onAdd?: () => void;
  onRemove?: () => void;
}) {
  const poster = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : '/placeholder-poster.jpg';

  return (
    <div style={{ border: '1px solid #ddd', borderRadius: 8, padding: 8 }}>
      <div style={{ position: 'relative', width: '100%', aspectRatio: '2 / 3', overflow: 'hidden', borderRadius: 6 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={poster} alt={movie.Title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      <div style={{ marginTop: 8 }}>
        <div style={{ fontWeight: 600 }}>{movie.Title}</div>
        <div style={{ opacity: 0.7 }}>{movie.Year}</div>
      </div>
      <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
        {!isFavorite && onAdd && (
          <button onClick={onAdd}>Add to Favorites</button>
        )}
        {isFavorite && onRemove && (
          <button onClick={onRemove}>Remove</button>
        )}
      </div>
    </div>
  );
}
