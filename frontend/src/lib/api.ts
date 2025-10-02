import axios from 'axios';
import { Movie, SearchResponse } from '../types';

const baseURL = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000';
const http = axios.create({ baseURL });

export const api = {
  async searchMovies(q: string, page = 1): Promise<SearchResponse> {
    const { data } = await http.get('/api/movies/search', { params: { q, page } });
    return data;
  },
  async getFavorites(): Promise<Movie[]> {
    const { data } = await http.get('/api/favorites');
    return data;
  },
  async addFavorite(movie: Movie): Promise<Movie> {
    const { data } = await http.post('/api/favorites', movie);
    return data;
  },
  async removeFavorite(imdbID: string): Promise<{ imdbID: string }> {
    const { data } = await http.delete(`/api/favorites/${imdbID}`);
    return data;
  },
};
