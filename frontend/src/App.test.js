import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the brain tumor classification homepage', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', { name: /Brain Tumor Classification Model/i })
  ).toBeInTheDocument();
});
