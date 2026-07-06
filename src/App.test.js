import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Meal DB heading', () => {
  render(<App />);
  const heading = screen.getByText(/Meal DB App/i);
  expect(heading).toBeInTheDocument();
});