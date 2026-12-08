-- ============================================================================
-- Crewly — Supabase PostgreSQL Schema
-- Run this in Supabase Dashboard -> SQL Editor
-- ============================================================================

create extension if not exists pgcrypto;

-- 1. Departments (supervisor FK added after employees table exists)
create table if not exists public.departments (
  id text primary key,
  name text not null,
  supervisor_id text,
  created_at timestamptz not null default now()
);

-- 2. Employees
create table if not exists public.employees (
  id text primary key,
  name text not null,
  email text not null default '',
  phone text not null default '',
  job_title text not null default '',
  department_id text references public.departments(id) on delete set null,
  join_date date not null default current_date,
  created_at timestamptz not null default now()
);

alter table public.departments
  drop constraint if exists departments_supervisor_fk;
alter table public.departments
  add constraint departments_supervisor_fk
  foreign key (supervisor_id) references public.employees(id) on delete set null;

-- 3. App Users & Roles (links optional Supabase Auth user to employee record)
create table if not exists public.app_users (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid unique references auth.users(id) on delete cascade,
  username text unique not null,
  role text not null check (role in ('Admin', 'HR Manager', 'Employee')),
  employee_id text unique references public.employees(id) on delete cascade,
  created_at timestamptz not null default now()
);

-- 4. Salary Structures
create table if not exists public.salaries (
  employee_id text primary key references public.employees(id) on delete cascade,
  basic integer not null default 0 check (basic >= 0),
  hra integer not null default 0 check (hra >= 0),
  allowances integer not null default 0 check (allowances >= 0),
  bonus integer not null default 0 check (bonus >= 0),
  updated_at timestamptz not null default now()
);

-- 5. Attendance Logs
create table if not exists public.attendance (
  id text primary key,
  employee_id text not null references public.employees(id) on delete cascade,
  work_date date not null default current_date,
  clock_in text not null default '',
  clock_out text not null default '',
  note text not null default '',
  created_at timestamptz not null default now()
);
create index if not exists idx_attendance_emp_date on public.attendance(employee_id, work_date desc);

-- 6. Leave Requests
create table if not exists public.leaves (
  id text primary key,
  employee_id text not null references public.employees(id) on delete cascade,
  leave_type text not null check (leave_type in ('Casual', 'Sick', 'Earned', 'Unpaid')),
  date_from date not null,
  date_to date not null,
  days integer not null check (days > 0),
  reason text not null default '',
  status text not null default 'Pending' check (status in ('Pending', 'Approved', 'Rejected')),
  reviewed_by text not null default '',
  created_at timestamptz not null default now()
);
create index if not exists idx_leaves_emp_status on public.leaves(employee_id, status);

-- 7. Expense Claims
create table if not exists public.expenses (
  id text primary key,
  employee_id text not null references public.employees(id) on delete cascade,
  category text not null,
  amount integer not null check (amount > 0),
  description text not null default '',
  expense_date date not null default current_date,
  status text not null default 'Pending' check (status in ('Pending', 'Approved', 'Rejected')),
  paid_in text not null default '',
  created_at timestamptz not null default now()
);
create index if not exists idx_expenses_emp_status on public.expenses(employee_id, status);

-- 8. Payroll Slips
create table if not exists public.payroll_slips (
  id text primary key,
  employee_id text not null references public.employees(id) on delete cascade,
  month text not null, -- YYYY-MM
  basic integer not null default 0,
  hra integer not null default 0,
  allowances integer not null default 0,
  bonus integer not null default 0,
  gross integer not null default 0,
  lop_days integer not null default 0,
  lop integer not null default 0,
  reimb integer not null default 0,
  pf integer not null default 0,
  tax integer not null default 0,
  net integer not null default 0,
  status text not null default 'Generated' check (status in ('Generated', 'Paid')),
  paid_on date,
  created_at timestamptz not null default now(),
  unique (employee_id, month)
);

-- 9. Performance Reviews
create table if not exists public.reviews (
  id text primary key,
  employee_id text not null references public.employees(id) on delete cascade,
  period text not null,
  rating integer not null check (rating between 1 and 5),
  comment text not null default '',
  created_at timestamptz not null default now()
);

-- 10. Recruitment: Jobs & Candidates
create table if not exists public.jobs (
  id text primary key,
  title text not null,
  department_id text references public.departments(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.candidates (
  id text primary key,
  job_id text not null references public.jobs(id) on delete cascade,
  name text not null,
  stage text not null default 'Applied' check (stage in ('Applied', 'Screening', 'Interview', 'Offer', 'Hired')),
  created_at timestamptz not null default now()
);

-- 11. Documents
create table if not exists public.documents (
  id text primary key,
  employee_id text not null references public.employees(id) on delete cascade,
  doc_type text not null,
  title text not null default '',
  file_name text not null default '',
  file_url text not null default '',
  doc_date date not null default current_date,
  created_at timestamptz not null default now()
);

-- 12. Announcements
create table if not exists public.announcements (
  id text primary key,
  title text not null,
  body text not null default '',
  ann_date date not null default current_date,
  author text not null default '',
  created_at timestamptz not null default now()
);

-- 13. Tasks
create table if not exists public.tasks (
  id text primary key,
  title text not null,
  employee_id text not null references public.employees(id) on delete cascade,
  due_date date not null default current_date,
  status text not null default 'To do' check (status in ('To do', 'Doing', 'Done')),
  created_at timestamptz not null default now()
);

-- 14. Helpdesk Tickets
create table if not exists public.tickets (
  id text primary key,
  employee_id text not null references public.employees(id) on delete cascade,
  category text not null,
  title text not null,
  status text not null default 'Open' check (status in ('Open', 'In progress', 'Resolved')),
  ticket_date date not null default current_date,
  created_at timestamptz not null default now()
);

-- 15. Company Assets
create table if not exists public.assets (
  id text primary key,
  name text not null,
  tag text not null default '',
  employee_id text references public.employees(id) on delete set null,
  condition text not null default 'New' check (condition in ('New', 'Good', 'Needs repair')),
  created_at timestamptz not null default now()
);

-- 16. Holidays
create table if not exists public.holidays (
  id text primary key,
  holiday_date date not null,
  name text not null,
  created_at timestamptz not null default now()
);

-- 17. Kudos Wall
create table if not exists public.kudos (
  id text primary key,
  from_employee_id text not null references public.employees(id) on delete cascade,
  to_employee_id text not null references public.employees(id) on delete cascade,
  message text not null,
  kudos_date date not null default current_date,
  created_at timestamptz not null default now()
);

-- ============================================================================
-- Helper Functions & Row Level Security (RLS)
-- ============================================================================

create or replace function public.current_emp_id()
returns text language sql stable security definer as $$
  select employee_id from public.app_users where auth_user_id = auth.uid() limit 1;
$$;

create or replace function public.is_staff()
returns boolean language sql stable security definer as $$
  select exists (
    select 1 from public.app_users
    where auth_user_id = auth.uid() and role in ('Admin', 'HR Manager')
  );
$$;

create or replace function public.is_admin()
returns boolean language sql stable security definer as $$
  select exists (
    select 1 from public.app_users
    where auth_user_id = auth.uid() and role = 'Admin'
  );
$$;

-- Enable RLS on all tables
alter table public.departments enable row level security;
alter table public.employees enable row level security;
alter table public.app_users enable row level security;
alter table public.salaries enable row level security;
alter table public.attendance enable row level security;
alter table public.leaves enable row level security;
alter table public.expenses enable row level security;
alter table public.payroll_slips enable row level security;
alter table public.reviews enable row level security;
alter table public.jobs enable row level security;
alter table public.candidates enable row level security;
alter table public.documents enable row level security;
alter table public.announcements enable row level security;
alter table public.tasks enable row level security;
alter table public.tickets enable row level security;
alter table public.assets enable row level security;
alter table public.holidays enable row level security;
alter table public.kudos enable row level security;

-- Company-wide read tables (all authenticated users can read; staff can write)
create policy "auth_read_departments" on public.departments for select to authenticated using (true);
create policy "staff_write_departments" on public.departments for all to authenticated using (public.is_staff()) with check (public.is_staff());

create policy "auth_read_employees" on public.employees for select to authenticated using (true);
create policy "staff_write_employees" on public.employees for all to authenticated using (public.is_staff()) with check (public.is_staff());
create policy "self_update_employee" on public.employees for update to authenticated using (id = public.current_emp_id()) with check (id = public.current_emp_id());

create policy "auth_read_announcements" on public.announcements for select to authenticated using (true);
create policy "staff_write_announcements" on public.announcements for all to authenticated using (public.is_staff()) with check (public.is_staff());

create policy "auth_read_holidays" on public.holidays for select to authenticated using (true);
create policy "staff_write_holidays" on public.holidays for all to authenticated using (public.is_staff()) with check (public.is_staff());

create policy "auth_read_kudos" on public.kudos for select to authenticated using (true);
create policy "auth_insert_kudos" on public.kudos for insert to authenticated with check (from_employee_id = public.current_emp_id());

-- Admin-only user/role management (users can read their own mapping)
create policy "read_own_or_admin_users" on public.app_users for select to authenticated using (auth_user_id = auth.uid() or public.is_admin());
create policy "admin_write_users" on public.app_users for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Staff-only management tables
create policy "staff_all_jobs" on public.jobs for all to authenticated using (public.is_staff()) with check (public.is_staff());
create policy "staff_all_candidates" on public.candidates for all to authenticated using (public.is_staff()) with check (public.is_staff());
create policy "staff_all_assets" on public.assets for all to authenticated using (public.is_staff()) with check (public.is_staff());

-- Employee-scoped tables (self read/write + staff full access)
create policy "sal_read" on public.salaries for select to authenticated using (employee_id = public.current_emp_id() or public.is_staff());
create policy "sal_staff_write" on public.salaries for all to authenticated using (public.is_staff()) with check (public.is_staff());

create policy "att_select" on public.attendance for select to authenticated using (employee_id = public.current_emp_id() or public.is_staff());
create policy "att_insert" on public.attendance for insert to authenticated with check (employee_id = public.current_emp_id() or public.is_staff());
create policy "att_update" on public.attendance for update to authenticated using (employee_id = public.current_emp_id() or public.is_staff());

create policy "leaves_select" on public.leaves for select to authenticated using (employee_id = public.current_emp_id() or public.is_staff());
create policy "leaves_insert" on public.leaves for insert to authenticated with check (employee_id = public.current_emp_id() or public.is_staff());
create policy "leaves_update_staff" on public.leaves for update to authenticated using (public.is_staff());
create policy "leaves_delete_own_pending" on public.leaves for delete to authenticated using (employee_id = public.current_emp_id() and status = 'Pending');

create policy "exp_select" on public.expenses for select to authenticated using (employee_id = public.current_emp_id() or public.is_staff());
create policy "exp_insert" on public.expenses for insert to authenticated with check (employee_id = public.current_emp_id() or public.is_staff());
create policy "exp_update_staff" on public.expenses for update to authenticated using (public.is_staff());
create policy "exp_delete_own_pending" on public.expenses for delete to authenticated using (employee_id = public.current_emp_id() and status = 'Pending');

create policy "pay_read" on public.payroll_slips for select to authenticated using (employee_id = public.current_emp_id() or public.is_staff());
create policy "pay_staff_write" on public.payroll_slips for all to authenticated using (public.is_staff()) with check (public.is_staff());

create policy "rev_read" on public.reviews for select to authenticated using (employee_id = public.current_emp_id() or public.is_staff());
create policy "rev_staff_write" on public.reviews for all to authenticated using (public.is_staff()) with check (public.is_staff());

create policy "docs_select" on public.documents for select to authenticated using (employee_id = public.current_emp_id() or public.is_staff());
create policy "docs_insert" on public.documents for insert to authenticated with check (employee_id = public.current_emp_id() or public.is_staff());
create policy "docs_delete" on public.documents for delete to authenticated using (employee_id = public.current_emp_id() or public.is_staff());

create policy "tasks_select" on public.tasks for select to authenticated using (employee_id = public.current_emp_id() or public.is_staff());
create policy "tasks_update" on public.tasks for update to authenticated using (employee_id = public.current_emp_id() or public.is_staff());
create policy "tasks_staff_insert_delete" on public.tasks for insert to authenticated with check (public.is_staff());
create policy "tasks_staff_delete" on public.tasks for delete to authenticated using (public.is_staff());

create policy "tickets_select" on public.tickets for select to authenticated using (employee_id = public.current_emp_id() or public.is_staff());
create policy "tickets_insert" on public.tickets for insert to authenticated with check (employee_id = public.current_emp_id() or public.is_staff());
create policy "tickets_update_staff" on public.tickets for update to authenticated using (public.is_staff());
