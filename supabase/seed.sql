-- ============================================================================
-- Crewly — Demo Seed Data for Supabase
-- Run this AFTER supabase/schema.sql in Supabase Dashboard -> SQL Editor
-- ============================================================================

-- 1. Departments (insert without supervisor first, then update after employees exist)
insert into public.departments (id, name) values
  ('D1', 'Engineering'),
  ('D2', 'Human Resources'),
  ('D3', 'Finance'),
  ('D4', 'Sales'),
  ('D5', 'Marketing'),
  ('D6', 'Design'),
  ('D7', 'Operations')
on conflict (id) do nothing;

-- 2. Employees
insert into public.employees (id, name, email, job_title, department_id, join_date) values
  ('E1',  'Ravi Kumar',          'ravi@company.com',    'Engineering Lead',         'D1', '2022-03-14'),
  ('E2',  'Meera Nair',          'meera@company.com',   'HR Manager',               'D2', '2021-07-01'),
  ('E3',  'Asha Rao',            'asha@company.com',    'Software Engineer',        'D1', '2023-01-09'),
  ('E4',  'Priya Sharma',        'priya@company.com',   'Finance Manager',          'D3', '2021-11-22'),
  ('E5',  'Arjun Mehta',         'arjun@company.com',   'Senior Backend Developer', 'D1', '2022-08-01'),
  ('E6',  'Sneha Iyer',          'sneha@company.com',   'Product Designer',         'D6', '2023-04-17'),
  ('E7',  'Vikram Singh',        'vikram@company.com',  'Sales Lead',               'D4', '2022-01-10'),
  ('E8',  'Ananya Reddy',        'ananya@company.com',  'Marketing Lead',           'D5', '2022-06-06'),
  ('E9',  'Rohan Das',           'rohan@company.com',   'Frontend Developer',       'D1', '2023-09-04'),
  ('E10', 'Kavya Menon',         'kavya@company.com',   'HR Executive',             'D2', '2023-02-13'),
  ('E11', 'Imran Khan',          'imran@company.com',   'Operations Lead',          'D7', '2021-09-20'),
  ('E12', 'Tanvi Joshi',         'tanvi@company.com',   'QA Engineer',              'D1', '2024-01-08'),
  ('E13', 'Karthik Subramanian', 'karthik@company.com', 'Accountant',               'D3', '2023-07-24'),
  ('E14', 'Neha Kapoor',         'neha@company.com',    'Content Strategist',       'D5', '2024-03-11'),
  ('E15', 'Aditya Verma',        'aditya@company.com',  'Account Manager',          'D4', '2023-11-06')
on conflict (id) do nothing;

-- Assign department supervisors
update public.departments set supervisor_id = 'E1'  where id = 'D1';
update public.departments set supervisor_id = 'E2'  where id = 'D2';
update public.departments set supervisor_id = 'E4'  where id = 'D3';
update public.departments set supervisor_id = 'E7'  where id = 'D4';
update public.departments set supervisor_id = 'E8'  where id = 'D5';
update public.departments set supervisor_id = 'E6'  where id = 'D6';
update public.departments set supervisor_id = 'E11' where id = 'D7';

-- 3. App Users (link auth_user_id after creating users in Supabase Auth)
insert into public.app_users (username, role, employee_id) values
  ('admin', 'Admin',      'E1'),
  ('hr',    'HR Manager', 'E2'),
  ('asha',  'Employee',   'E3')
on conflict (username) do nothing;

-- 4. Salaries
insert into public.salaries (employee_id, basic, hra, allowances, bonus) values
  ('E1',  90000, 36000, 9000, 0),
  ('E2',  65000, 26000, 6000, 0),
  ('E3',  50000, 20000, 5000, 0),
  ('E4',  80000, 32000, 8000, 0),
  ('E5',  78000, 31200, 7800, 0),
  ('E6',  60000, 24000, 6000, 0),
  ('E7',  70000, 28000, 7000, 0),
  ('E8',  68000, 27200, 6800, 0),
  ('E9',  48000, 19200, 4800, 0),
  ('E10', 40000, 16000, 4000, 0),
  ('E11', 66000, 26400, 6600, 0),
  ('E12', 45000, 18000, 4500, 0),
  ('E13', 42000, 16800, 4200, 0),
  ('E14', 44000, 17600, 4400, 0),
  ('E15', 52000, 20800, 5200, 0)
on conflict (employee_id) do nothing;

-- 5. Holidays
insert into public.holidays (id, holiday_date, name) values
  ('H1', '2026-12-25', 'Christmas'),
  ('H2', '2027-01-01', 'New Year''s Day'),
  ('H3', '2027-01-14', 'Pongal / Makar Sankranti'),
  ('H4', '2027-01-26', 'Republic Day')
on conflict (id) do nothing;

-- 6. Announcements
insert into public.announcements (id, title, body, ann_date, author) values
  ('A1', 'Welcome to Crewly', 'Payroll, leave and expense modules are now live.', current_date, 'admin'),
  ('A2', 'Year-end team lunch', 'Join us this Friday at 1 PM in the cafeteria. Everyone is invited!', current_date - 1, 'hr')
on conflict (id) do nothing;

-- 7. Jobs & Candidates
insert into public.jobs (id, title, department_id) values
  ('J1', 'Backend Developer', 'D1'),
  ('J2', 'Sales Executive',   'D4')
on conflict (id) do nothing;

insert into public.candidates (id, job_id, name, stage) values
  ('C1', 'J1', 'Kiran P',      'Applied'),
  ('C2', 'J1', 'Divya S',      'Interview'),
  ('C3', 'J2', 'Manish Gupta', 'Screening')
on conflict (id) do nothing;

-- 8. Assets
insert into public.assets (id, name, tag, employee_id, condition) values
  ('AS1', 'MacBook Air M3',    'LAP-001', 'E3', 'Good'),
  ('AS2', 'Dell 27" Monitor',  'MON-014', null, 'New'),
  ('AS3', 'MacBook Pro 14"',   'LAP-002', 'E5', 'Good'),
  ('AS4', 'iPad Pro',          'TAB-003', 'E6', 'New')
on conflict (id) do nothing;

-- 9. Tasks
insert into public.tasks (id, title, employee_id, due_date, status) values
  ('T1', 'Ship onboarding flow v2',    'E3',  current_date,     'Doing'),
  ('T2', 'Design the new pricing page','E6',  current_date + 3, 'Doing'),
  ('T3', 'Close Q4 books',             'E4',  current_date + 6, 'To do'),
  ('T4', 'Launch winter campaign',     'E8',  current_date + 4, 'To do'),
  ('T5', 'Regression test for v2.4',   'E12', current_date - 1, 'Done')
on conflict (id) do nothing;

-- 10. Kudos
insert into public.kudos (id, from_employee_id, to_employee_id, message, kudos_date) values
  ('K1', 'E2', 'E3', 'Crushed the release, thank you!',     current_date),
  ('K2', 'E1', 'E5', 'Brilliant fix on the payments bug.',  current_date - 1),
  ('K3', 'E8', 'E6', 'The campaign visuals look stunning.', current_date - 2)
on conflict (id) do nothing;
