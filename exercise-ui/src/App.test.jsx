import { fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';
import App from './App';
import { formatDate, toApiDate, toIsoDate, weightInKg } from './api';

const EXERCISES = [
  { _id: '1', name: '<b>Squat</b>', reps: 5, weight: 100, unit: 'kgs', date: '01-05-25' },
  { _id: '2', name: 'Bench press', reps: 8, weight: 135, unit: 'lbs', date: '02-10-25' },
  { _id: '3', name: 'Bench press', reps: 6, weight: 155, unit: 'lbs', date: '03-01-25' },
];

function mockApi(data = EXERCISES) {
  vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: true, status: 200, json: async () => data });
}

afterEach(() => vi.restoreAllMocks());

describe('home page', () => {
  test('renders exercises as text, never as HTML', async () => {
    mockApi();
    render(<App />);
    expect(await screen.findByText('<b>Squat</b>')).toBeInTheDocument();
  });

  test('shows summary stats', async () => {
    mockApi();
    render(<App />);
    const stats = await screen.findByRole('region', { name: 'Summary' });
    expect(within(stats).getByText('3')).toBeInTheDocument();
    expect(within(stats).getByText('Bench press')).toBeInTheDocument();
  });

  test('filters by search text', async () => {
    mockApi();
    render(<App />);
    await screen.findByText('<b>Squat</b>');
    fireEvent.change(screen.getByLabelText('Search exercises'), { target: { value: 'bench' } });
    expect(screen.queryByText('<b>Squat</b>')).not.toBeInTheDocument();
    expect(screen.getAllByRole('row')).toHaveLength(3); // header + 2 bench rows
  });

  test('shows a friendly empty state', async () => {
    mockApi([]);
    render(<App />);
    expect(await screen.findByText(/no exercises yet/i)).toBeInTheDocument();
  });
});

describe('date helpers', () => {
  test('convert between the API format and the date picker format', () => {
    expect(toApiDate('2025-01-05')).toBe('01-05-25');
    expect(toIsoDate('01-05-25')).toBe('2025-01-05');
    expect(toIsoDate('garbage')).toBe('');
    expect(formatDate('01-05-25')).toMatch(/2025/);
  });

  test('normalise weight to kilograms', () => {
    expect(weightInKg({ weight: 100, unit: 'kgs' })).toBe(100);
    expect(weightInKg({ weight: 100, unit: 'lbs' })).toBeCloseTo(45.36, 2);
  });
});
