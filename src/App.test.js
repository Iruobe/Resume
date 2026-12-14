import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the hero heading', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: /iruobe akpatason/i })).toBeInTheDocument();
});

test('shows the featured projects', () => {
  render(<App />);
  expect(screen.getByText(/scalable movie recommendation/i)).toBeInTheDocument();
  expect(screen.getAllByText(/plant it/i).length).toBeGreaterThan(0);
});
