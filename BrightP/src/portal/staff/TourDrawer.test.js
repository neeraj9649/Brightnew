import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { api } from '../../services/api';
import TourDrawer from './TourDrawer';

jest.mock('../../services/api', () => ({ api: { post: jest.fn() } }));
jest.mock('./Blog', () => ({
  ImagePick: ({ label, onChange }) => (
    <button type="button" onClick={() => onChange('https://example.test/card.jpg')}>Set {label}</button>
  ),
}));

test('saves a Rajasthan tour with its city separate from the destination', async () => {
  api.post.mockResolvedValue({});
  const onSaved = jest.fn();
  render(<TourDrawer onClose={jest.fn()} onSaved={onSaved} />);

  const destination = screen.getByLabelText('Destination');
  expect(screen.queryByLabelText('City')).not.toBeInTheDocument();
  fireEvent.change(destination, { target: { value: 'Rajasthan' } });

  const city = screen.getByLabelText('City');
  expect([...document.getElementById(city.getAttribute('list')).options].map((option) => option.value))
    .toEqual(['Jaipur', 'Jaisalmer', 'Jodhpur', 'Udaipur']);
  fireEvent.change(city, { target: { value: 'Jodhpur' } });
  fireEvent.change(screen.getByLabelText('Package type'), { target: { value: 'individual' } });
  fireEvent.change(screen.getByLabelText('Card title'), { target: { value: 'Old City Walk' } });
  fireEvent.click(screen.getByRole('button', { name: 'Set card image' }));
  fireEvent.click(screen.getByRole('button', { name: 'Save draft' }));

  await waitFor(() => expect(onSaved).toHaveBeenCalled());
  expect(api.post).toHaveBeenCalledWith('/admin/tours/items', expect.objectContaining({
    location: 'Rajasthan', city: 'Jodhpur',
  }));
});
