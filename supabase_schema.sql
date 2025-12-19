-- Run this in your Supabase SQL Editor

-- Create transactions table
create table if not exists transactions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  amount numeric not null,
  type text check (type in ('income', 'expense')) not null,
  description text,
  date timestamptz default now(),
  created_at timestamptz default now()
);

-- Enable Row Level Security (RLS)
alter table transactions enable row level security;

-- Create policy to allow users to see and manage ONLY their own transactions
create policy "Users can manage own transactions"
  on transactions for all
  using (auth.uid() = user_id);
