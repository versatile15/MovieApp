import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { FavoritesService, FavoriteMovie } from './favorites.service';

@Controller('api/favorites')
export class FavoritesController {
  constructor(private readonly favorites: FavoritesService) {}

  @Get()
  list() {
    return this.favorites.list();
  }

  @Post()
  add(@Body() movie: FavoriteMovie) {
    return this.favorites.add(movie);
  }

  @Delete(':imdbID')
  remove(@Param('imdbID') imdbID: string) {
    return this.favorites.remove(imdbID);
  }
}
