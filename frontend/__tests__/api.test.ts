/**
 * We mock axios.create to return a stable instance so we can assert calls.
 */
jest.mock('axios', () => {
  const instance = {
    get: jest.fn(),
    post: jest.fn(),
    delete: jest.fn(),
  };
  const mod = {
    __esModule: true,
    default: {
      create: () => instance,
      __instance: instance, // expose for tests
    },
  };
  return mod;
});

import axios from 'axios';
import { api } from '../src/lib/api';

test('searchMovies calls the expected endpoint and returns data', async () => {
  const ax: any = (axios as any);
  ax.__instance.get.mockResolvedValueOnce({ data: { items: [], total: 0, error: null } });
  const res = await api.searchMovies('batman', 2);
  expect(ax.__instance.get).toHaveBeenCalledWith('/api/movies/search', { params: { q: 'batman', page: 2 } });
  expect(res).toEqual({ items: [], total: 0, error: null });
});

test('add/remove/get favorites call expected endpoints', async () => {
  const ax: any = (axios as any);

  const movie = { imdbID: 'tt1', Title: 'X', Year: '2024', Poster: 'N/A' };

  ax.__instance.post.mockResolvedValueOnce({ data: movie });
  const added = await api.addFavorite(movie as any);
  expect(ax.__instance.post).toHaveBeenCalledWith('/api/favorites', movie);
  expect(added).toEqual(movie);

  ax.__instance.get.mockResolvedValueOnce({ data: [movie] });
  const favs = await api.getFavorites();
  expect(ax.__instance.get).toHaveBeenCalledWith('/api/favorites');
  expect(favs).toEqual([movie]);

  ax.__instance.delete.mockResolvedValueOnce({ data: { imdbID: 'tt1' } });
  const removed = await api.removeFavorite('tt1');
  expect(ax.__instance.delete).toHaveBeenCalledWith('/api/favorites/tt1');
  expect(removed).toEqual({ imdbID: 'tt1' });
});
