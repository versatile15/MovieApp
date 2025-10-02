export type Movie = {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
};

export type SearchResponse = {
  items: Movie[];
  total: number;
  error: string | null;
};
