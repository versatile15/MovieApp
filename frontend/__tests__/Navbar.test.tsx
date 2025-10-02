import { render, screen } from '@testing-library/react';
import Navbar from '../src/components/Navbar';

test('renders navigation links', () => {
  render(<Navbar />);
  expect(screen.getByRole('link', { name: /search/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /favorites/i })).toBeInTheDocument();
});
