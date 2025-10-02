import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import MovieCard from '../src/components/MovieCard';
import { Movie } from '../src/types';

const movie: Movie = {
  imdbID: 'tt123',
  Title: 'Test Movie',
  Year: '2024',
  Poster: 'N/A',
};

test('renders movie title and year', () => {
  render(<MovieCard movie={movie} />);
  expect(screen.getByText('Test Movie')).toBeInTheDocument();
  expect(screen.getByText('2024')).toBeInTheDocument();
  expect(screen.getByRole('img', { name: 'Test Movie' })).toBeInTheDocument();
});

test('shows Add button when not favorite and fires onAdd', async () => {
  const user = userEvent.setup();
  const onAdd = jest.fn();
  render(<MovieCard movie={movie} onAdd={onAdd} />);
  const btn = screen.getByRole('button', { name: /add to favorites/i });
  await user.click(btn);
  expect(onAdd).toHaveBeenCalledTimes(1);
});

test('shows Remove button when favorite and fires onRemove', async () => {
  const user = userEvent.setup();
  const onRemove = jest.fn();
  render(<MovieCard movie={movie} isFavorite onRemove={onRemove} />);
  const btn = screen.getByRole('button', { name: /remove/i });
  await user.click(btn);
  expect(onRemove).toHaveBeenCalledTimes(1);
});
