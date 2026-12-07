import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  window.history.pushState({}, '', '/');
  window.scrollTo = jest.fn();
  global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => [] });
});

test('opens directly on discovery with no account or purchasing controls', () => {
  global.fetch.mockReturnValue(new Promise(() => {}));
  render(<App />);
  expect(screen.getByRole('heading', { name: /find your next game/i })).toBeInTheDocument();
  expect(screen.queryByRole('link', { name: /log in|sign up|checkout|buy/i })).not.toBeInTheDocument();
});

test('filters games and opens a game detail without a purchase flow', async () => {
  window.history.pushState({}, '', '/games');
  render(<App />);
  await waitFor(() => expect(screen.queryByText(/loading more games/i)).not.toBeInTheDocument());
  fireEvent.change(screen.getByRole('searchbox', { name: /search games/i }), { target: { value: 'rocket' } });
  expect(screen.getByRole('heading', { name: 'Rocket League' })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Overwatch 2' })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('link', { name: /rocket league/i }));
  expect(await screen.findByRole('heading', { name: /rocket league/i })).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: /buy|checkout/i })).not.toBeInTheDocument();
});

test('shows featured games and a notice when the catalog fails', async () => {
  global.fetch.mockRejectedValue(new Error('Network error'));
  jest.spyOn(console, 'error').mockImplementation(() => {});
  window.history.pushState({}, '', '/games?genre=Racing');
  render(<App />);
  expect(await screen.findByText(/full game catalog is unavailable/i)).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Forza Motorsport' })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Rocket League' })).not.toBeInTheDocument();
  await waitFor(() => expect(console.error).toHaveBeenCalled());
  console.error.mockRestore();
});
