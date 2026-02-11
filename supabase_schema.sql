-- Create a table for public profiles
create table profiles (
  id uuid references auth.users on delete cascade not null primary key,
  name text not null,
  kelas text not null,
  phone text not null,
  role text default 'siswa' check (role in ('siswa', 'admin')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Set up Row Level Security (RLS)
-- See https://supabase.com/docs/guides/auth/row-level-security for more details.
alter table profiles enable row level security;

create policy "Public profiles are viewable by everyone." on profiles
  for select using (true);

create policy "Users can insert their own profile." on profiles
  for insert with check (auth.uid() = id);

create policy "Users can update own profile." on profiles
  for update using (auth.uid() = id);

-- Create a secure way to make someone an admin (Database function)
-- You can run this function from the Supabase SQL editor: select make_admin('user_uuid_here');
create or replace function make_admin(user_id uuid)
returns void as $$
begin
  update profiles
  set role = 'admin'
  where id = user_id;
end;
$$ language plpgsql security definer;
