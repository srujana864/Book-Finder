import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Book Finder title', () => {
  render(<App />);
  const titleElement = screen.getByText(/Book Finder/i);
  expect(titleElement).toBeInTheDocument();
});

test('renders Search button', () => {
  render(<App />);
  const buttonElement = screen.getByRole('button', { name: /Search/i });
  expect(buttonElement).toBeInTheDocument();
});
