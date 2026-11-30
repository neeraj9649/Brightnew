import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { api } from '../../services/api';
import Stories from './Stories';

jest.mock('../../services/api', () => ({ api: { get: jest.fn() } }));
jest.mock('./StaffShell', () => ({ __esModule: true, default: ({ children, actions }) => <>{actions}{children}</> }));

test('shows story and location API errors and lets admins retry', async () => {
  api.get.mockImplementation(async (path) => {
    throw new Error(path.endsWith('/locations') ? 'Locations unavailable' : 'Stories unavailable');
  });

  render(<Stories />);
  expect(await screen.findByText('Stories unavailable')).toBeInTheDocument();
  expect(await screen.findByText('Locations unavailable')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'New story' })).toBeDisabled();

  api.get.mockImplementation(async (path) => path.endsWith('/locations') ? ['Dubai'] : []);
  screen.getAllByRole('button', { name: 'Try again' }).forEach((button) => fireEvent.click(button));

  expect(await screen.findByText('No stories yet')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'New story' })).toBeEnabled();
});
