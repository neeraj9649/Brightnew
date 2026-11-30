import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { api } from '../../services/api';
import Stories from './Stories';

jest.mock('../../services/api', () => ({ api: { get: jest.fn(), put: jest.fn(), upload: jest.fn() } }));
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

test('rejects oversized video files and saves a single uploaded video', async () => {
  const story = {
    id: 'story-1', title: 'Dubai holiday', location: 'Dubai',
    description: 'Trip notes', thumbnail: 'https://example.test/thumbnail.jpg', videos: [],
    show_on_home: false,
  };
  api.get.mockImplementation(async (path) => path.endsWith('/locations') ? ['Dubai'] : [story]);
  api.upload.mockResolvedValue({ url: 'https://example.test/clip.mp4' });
  api.put.mockResolvedValue({});

  render(<Stories />);
  await screen.findByText(story.title);
  await waitFor(() => expect(screen.getByRole('button', { name: 'Edit' })).toBeEnabled());
  fireEvent.click(screen.getByRole('button', { name: 'Edit' }));

  const picker = screen.getByLabelText('Story video');
  expect(picker).not.toHaveAttribute('multiple');
  const large = new File(['video'], 'large.mp4', { type: 'video/mp4' });
  Object.defineProperty(large, 'size', { value: 100_000_001 });
  fireEvent.change(picker, { target: { files: [large] } });
  expect(screen.getByText('The video must be 100 MB or smaller.')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Save story' })).toBeDisabled();
  expect(api.upload).not.toHaveBeenCalled();

  const video = new File(['video'], 'clip.mp4', { type: 'video/mp4' });
  fireEvent.change(picker, { target: { files: [video] } });
  fireEvent.click(screen.getByRole('button', { name: 'Save story' }));
  await waitFor(() => expect(api.put).toHaveBeenCalledWith('/admin/stories/story-1', {
    ...story, videos: ['https://example.test/clip.mp4'],
  }));
  expect(api.upload).toHaveBeenCalledTimes(1);
  const [path, body] = api.upload.mock.calls[0];
  expect(path).toBe('/uploads/story-video');
  expect(body.getAll('file')).toEqual([video]);
});
