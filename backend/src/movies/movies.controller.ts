import { Controller, Get, Query } from '@nestjs/common';
import { MoviesService } from './movies.service';
import { SearchDto } from './dto/search.dto';

@Controller('api/movies')
export class MoviesController {
  constructor(private readonly movies: MoviesService) {}

  @Get('search')
  async search(@Query() dto: SearchDto) {
    const { q, page } = dto;
    return this.movies.search(q, page ?? 1);
  }
}
