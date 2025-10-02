import axios from 'axios';
import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { OmdbSearchResponse } from '../common/omdb';

@Injectable()
export class MoviesService {
  private readonly apiKey = process.env.OMDB_API_KEY;

  async search(query: string, page = 1) {
    if (!this.apiKey) {
      throw new InternalServerErrorException('OMDB_API_KEY not configured');
    }
    try {
      const url = `https://www.omdbapi.com/?apikey=${this.apiKey}&s=${encodeURIComponent(
        query,
      )}&type=movie&page=${page}`;
      const { data } = await axios.get<OmdbSearchResponse>(url);
      if (data.Response === 'False') {
        return { items: [], total: 0, error: data.Error ?? null };
      }
      const items = (data.Search ?? []).map((m) => ({
        imdbID: m.imdbID,
        Title: m.Title,
        Year: m.Year,
        Poster: m.Poster,
      }));
      const total = Number(data.totalResults ?? 0);
      return { items, total, error: null };
    } catch (e) {
      throw new InternalServerErrorException('Failed to fetch OMDb');
    }
  }
}
