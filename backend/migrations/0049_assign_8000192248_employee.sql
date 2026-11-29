-- Let the existing administrator preview the Staff Portal as an employee.
UPDATE users
SET role = 'employee'
WHERE phone = '8000192248'
  AND role = 'admin';
