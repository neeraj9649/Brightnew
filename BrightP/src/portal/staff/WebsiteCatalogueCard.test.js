import React from 'react';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { api } from '../../services/api';
import { CatalogueDeleteButton } from './WebsiteCatalogueCard';

jest.mock('../../services/api', () => ({ api: { delete: jest.fn() } }));

test('deletes a tour only after the admin confirms in the dialog', async () => {
  const endpoint = '/admin/tours/items/tour-1';
  const onDeleted = jest.fn();
  api.delete.mockResolvedValue({});

  render(<CatalogueDeleteButton endpoint={endpoint} title="Dubai tour" itemType="tour" onDeleted={onDeleted} />);
  const trigger = screen.getByRole('button', { name: 'Delete Dubai tour' });
  fireEvent.click(trigger);
  const dialog = screen.getByRole('dialog', { name: 'Delete tour?' });
  expect(dialog).toHaveTextContent('Permanently delete Dubai tour? Its reviews will also be deleted.');
  expect(api.delete).not.toHaveBeenCalled();

  fireEvent.click(within(dialog).getByRole('button', { name: 'Cancel' }));
  expect(dialog).not.toBeInTheDocument();
  expect(trigger).toHaveFocus();
  expect(api.delete).not.toHaveBeenCalled();

  fireEvent.click(trigger);
  fireEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Delete' }));
  await waitFor(() => expect(onDeleted).toHaveBeenCalledTimes(1));
  expect(api.delete).toHaveBeenCalledTimes(1);
  expect(api.delete).toHaveBeenCalledWith(endpoint);
});
