-- Restore member access for the account used to preview the Staff Portal.
UPDATE users
SET role = 'customer'
WHERE phone = '8000192248'
  AND role IN ('employee', 'admin');
