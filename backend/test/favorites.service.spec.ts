import { FavoritesService } from '../src/favorites/favorites.service';

describe('FavoritesService', () => {
  it('adds and lists favorites', () => {
    const svc = new FavoritesService();
    svc.add({ imdbID: 'tt123', Title: 'Test', Year: '2020', Poster: 'N/A' });
    const all = svc.list();
    expect(all).toHaveLength(1);
    expect(all[0].imdbID).toBe('tt123');
  });

  it('removes favorites', () => {
    const svc = new FavoritesService();
    svc.add({ imdbID: 'tt123', Title: 'Test', Year: '2020', Poster: 'N/A' });
    svc.remove('tt123');
    expect(svc.list()).toHaveLength(0);
  });
});
