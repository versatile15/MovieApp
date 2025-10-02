import { Injectable, NotFoundException } from '@nestjs/common';
import * as fs from 'fs';

export type FavoriteMovie = {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
};

@Injectable()
export class FavoritesService {
  private favorites = new Map<string, FavoriteMovie>();
  private persistEnabled = process.env.ENABLE_PERSIST === 'true';
  private persistPath = process.env.PERSIST_PATH || '.favorites.json';

  constructor() {
    if (this.persistEnabled) {
      try {
        if (fs.existsSync(this.persistPath)) {
          const raw = fs.readFileSync(this.persistPath, 'utf8');
          const arr: FavoriteMovie[] = JSON.parse(raw);
          arr.forEach((m) => this.favorites.set(m.imdbID, m));
        }
      } catch {
        // ignore
      }
    }
  }

  private save() {
    if (!this.persistEnabled) return;
    try {
      fs.writeFileSync(
        this.persistPath,
        JSON.stringify(Array.from(this.favorites.values()), null, 2),
        'utf8',
      );
    } catch {
      // ignore
    }
  }

  list(): FavoriteMovie[] {
    return Array.from(this.favorites.values());
  }

  add(movie: FavoriteMovie) {
    this.favorites.set(movie.imdbID, movie);
    this.save();
    return movie;
  }

  remove(imdbID: string) {
    const existed = this.favorites.delete(imdbID);
    if (!existed) throw new NotFoundException('Favorite not found');
    this.save();
    return { imdbID };
  }

  isFavorite(imdbID: string) {
    return this.favorites.has(imdbID);
  }
}
