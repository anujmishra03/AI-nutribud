create table if not exists profiles (
  id uuid primary key references auth.users(id),
  email text,
  age int,
  weight float,
  goal text,
  created_at timestamp default now()
);
