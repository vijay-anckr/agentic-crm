-- Agentic Banking CRM Assistant - Database Schema
-- Run this in Supabase SQL Editor

-- Enable UUID extension
create extension if not exists "pgcrypto";

-- Customers
create table if not exists customers (
  customer_id uuid primary key default gen_random_uuid(),
  name text not null,
  age int,
  city text,
  occupation text,
  monthly_income numeric,
  avg_balance numeric,
  credit_score int,
  relationship_years int,
  existing_personal_loan boolean default false,
  existing_home_loan boolean default false,
  existing_credit_card boolean default false,
  created_at timestamp default now()
);

-- Transactions
create table if not exists transactions (
  transaction_id uuid primary key default gen_random_uuid(),
  customer_id uuid references customers(customer_id),
  transaction_date date not null,
  amount numeric not null,
  transaction_type text check (transaction_type in ('credit', 'debit')),
  category text,
  description text,
  created_at timestamp default now()
);

-- Products
create table if not exists products (
  product_id uuid primary key default gen_random_uuid(),
  product_name text not null,
  product_type text not null,
  min_income numeric,
  min_credit_score int,
  interest_rate numeric,
  max_amount numeric,
  tenure_months int,
  description text,
  created_at timestamp default now()
);

-- Interactions
create table if not exists interactions (
  interaction_id uuid primary key default gen_random_uuid(),
  customer_id uuid references customers(customer_id),
  interaction_date date not null,
  channel text,
  product_discussed text,
  outcome text,
  notes text,
  created_at timestamp default now()
);

-- Customer Preferences
create table if not exists customer_preferences (
  preference_id uuid primary key default gen_random_uuid(),
  customer_id uuid references customers(customer_id),
  preferred_channel text default 'WhatsApp',
  preferred_language text default 'English',
  preferred_tone text default 'professional-friendly',
  best_contact_time text,
  do_not_contact boolean default false,
  created_at timestamp default now()
);

-- Customer 360 Aggregation View
create or replace view customer_360_view as
select
  c.customer_id,
  c.name,
  c.age,
  c.city,
  c.occupation,
  c.monthly_income,
  c.avg_balance,
  c.credit_score,
  c.relationship_years,
  c.existing_personal_loan,
  c.existing_home_loan,
  c.existing_credit_card,

  coalesce(sum(case
    when t.transaction_type = 'credit'
    and t.transaction_date >= current_date - interval '30 days'
    then t.amount else 0 end), 0) as total_credit_last_30_days,

  coalesce(sum(case
    when t.transaction_type = 'debit'
    and t.transaction_date >= current_date - interval '30 days'
    then t.amount else 0 end), 0) as total_debit_last_30_days,

  count(case
    when t.amount >= 50000
    and t.transaction_date >= current_date - interval '30 days'
    then 1 end) as large_transactions_last_30_days,

  count(case
    when lower(t.category) = 'salary'
    and t.transaction_type = 'credit'
    and t.transaction_date >= current_date - interval '30 days'
    then 1 end) as salary_credits_last_30_days,

  max(i.interaction_date) as last_interaction_date,
  max(i.product_discussed) as last_product_discussed,
  max(i.outcome) as last_interaction_outcome,
  max(i.notes) as last_interaction_notes,

  cp.preferred_channel,
  cp.preferred_language,
  cp.preferred_tone,
  cp.best_contact_time,
  cp.do_not_contact

from customers c
left join transactions t on c.customer_id = t.customer_id
left join interactions i on c.customer_id = i.customer_id
left join customer_preferences cp on c.customer_id = cp.customer_id
group by
  c.customer_id,
  cp.preferred_channel,
  cp.preferred_language,
  cp.preferred_tone,
  cp.best_contact_time,
  cp.do_not_contact;

-- Safe SQL execution function
create or replace function execute_safe_sql(query text)
returns json
language plpgsql
security definer
as $$
declare
  result json;
begin
  if lower(trim(query)) not like 'select%' then
    raise exception 'Only SELECT queries are allowed';
  end if;

  if lower(query) ~ '(insert|update|delete|drop|alter|create|truncate|grant|revoke)' then
    raise exception 'Unsafe SQL detected';
  end if;

  execute 'select json_agg(row_to_json(t)) from (' || query || ') t' into result;

  return coalesce(result, '[]'::json);
end;
$$;

-- Grant execute permission to authenticated and service role
grant execute on function execute_safe_sql(text) to authenticated, service_role;
