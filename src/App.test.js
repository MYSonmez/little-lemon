import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the Little Lemon heading', () => {
  render(<App />);
  const headingElements = screen.getAllByText(/little lemon/i);
  expect(headingElements.length).toBeGreaterThan(0);
});
