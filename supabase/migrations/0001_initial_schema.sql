-- SalonSupply initial schema. Review and apply in a Supabase development project first.
create extension if not exists pgcrypto;

create type public.app_role as enum ('customer','admin','inventory_manager','support');
create type public.business_status as enum ('pending','verified','rejected','suspended');
create type public.order_status as enum ('pending','confirmed','processing','packed','dispatched','out_for_delivery','delivered','cancelled','return_requested','returned','refunded');
create type public.payment_status as enum ('pending','authorized','captured','failed','refunded');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  phone text,
  role public.app_role not null default 'customer',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.business_profiles (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  business_name text not null,
  business_type text not null,
  gstin text,
  verification_status public.business_status not null default 'pending',
  verification_note text,
  created_at timestamptz not null default now()
);

create table public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  label text,
  recipient_name text not null,
  phone text not null,
  line1 text not null,
  line2 text,
  city text not null,
  state text not null,
  pincode text not null,
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.categories (
  id text primary key,
  name text not null,
  description text,
  is_active boolean not null default true,
  sort_order int not null default 0
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  sku text unique not null,
  category_id text references public.categories(id),
  name text not null,
  brand text,
  description text,
  pack_size text,
  unit_price numeric(12,2) not null default 0 check (unit_price >= 0),
  compare_at_price numeric(12,2),
  currency char(3) not null default 'INR',
  min_order_qty int not null default 1 check (min_order_qty > 0),
  stock_on_hand int not null default 0 check (stock_on_hand >= 0),
  is_active boolean not null default false,
  compliance_status text not null default 'pending_review',
  image_url text,
  attributes jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.product_batches (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id),
  batch_number text not null,
  manufactured_on date,
  expires_on date,
  quantity_received int not null default 0,
  quantity_available int not null default 0,
  supplier_name text,
  sds_document_path text,
  compliance_approved_at timestamptz,
  created_at timestamptz not null default now(),
  unique(product_id, batch_number)
);

create table public.carts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.profiles(id) on delete cascade,
  updated_at timestamptz not null default now()
);

create table public.cart_items (
  id uuid primary key default gen_random_uuid(),
  cart_id uuid not null references public.carts(id) on delete cascade,
  product_id uuid not null references public.products(id),
  quantity int not null check (quantity > 0),
  unique(cart_id, product_id)
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text unique not null,
  user_id uuid not null references public.profiles(id),
  business_profile_id uuid references public.business_profiles(id),
  status public.order_status not null default 'pending',
  payment_status public.payment_status not null default 'pending',
  currency char(3) not null default 'INR',
  subtotal numeric(12,2) not null,
  tax_total numeric(12,2) not null default 0,
  shipping_total numeric(12,2) not null default 0,
  discount_total numeric(12,2) not null default 0,
  grand_total numeric(12,2) not null,
  shipping_address_snapshot jsonb not null,
  billing_snapshot jsonb not null,
  created_at timestamptz not null default now()
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id),
  product_name_snapshot text not null,
  sku_snapshot text not null,
  unit_price_snapshot numeric(12,2) not null,
  tax_rate_snapshot numeric(6,3) not null default 0,
  quantity int not null check (quantity > 0),
  line_total numeric(12,2) not null
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id),
  provider text not null default 'razorpay',
  provider_order_id text,
  provider_payment_id text,
  status public.payment_status not null default 'pending',
  amount numeric(12,2) not null,
  currency char(3) not null default 'INR',
  signature_verified_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.shipments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id),
  carrier text,
  tracking_number text,
  tracking_url text,
  shipped_at timestamptz,
  delivered_at timestamptz
);

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id),
  action text not null,
  entity_type text not null,
  entity_id text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- Enable RLS on every exposed table. Policies intentionally start restrictive.
alter table public.profiles enable row level security;
alter table public.business_profiles enable row level security;
alter table public.addresses enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_batches enable row level security;
alter table public.carts enable row level security;
alter table public.cart_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.payments enable row level security;
alter table public.shipments enable row level security;
alter table public.audit_logs enable row level security;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin') $$;

create policy "profiles_select_own_or_admin" on public.profiles
for select to authenticated using (id = auth.uid() or public.is_admin());
create policy "profiles_update_own_or_admin" on public.profiles
for update to authenticated using (id = auth.uid() or public.is_admin())
with check (id = auth.uid() or public.is_admin());

create policy "business_owner_read" on public.business_profiles
for select to authenticated using (owner_id = auth.uid() or public.is_admin());
create policy "business_owner_insert" on public.business_profiles
for insert to authenticated with check (owner_id = auth.uid());
create policy "business_owner_update_pending" on public.business_profiles
for update to authenticated using (owner_id = auth.uid() and verification_status = 'pending')
with check (owner_id = auth.uid());

create policy "addresses_owner_all" on public.addresses
for all to authenticated using (user_id = auth.uid() or public.is_admin())
with check (user_id = auth.uid() or public.is_admin());

create policy "categories_public_read" on public.categories
for select to anon, authenticated using (is_active = true or public.is_admin());
create policy "products_public_read_active" on public.products
for select to anon, authenticated using ((is_active = true and compliance_status = 'approved') or public.is_admin());
create policy "products_admin_write" on public.products
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "batches_admin_only" on public.product_batches
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "cart_owner_all" on public.carts
for all to authenticated using (user_id = auth.uid() or public.is_admin())
with check (user_id = auth.uid() or public.is_admin());
create policy "cart_items_owner_all" on public.cart_items
for all to authenticated using (
  exists(select 1 from public.carts c where c.id = cart_id and (c.user_id = auth.uid() or public.is_admin()))
) with check (
  exists(select 1 from public.carts c where c.id = cart_id and (c.user_id = auth.uid() or public.is_admin()))
);

create policy "orders_owner_read_admin_all" on public.orders
for select to authenticated using (user_id = auth.uid() or public.is_admin());
create policy "order_items_owner_read_admin_all" on public.order_items
for select to authenticated using (
  exists(select 1 from public.orders o where o.id = order_id and (o.user_id = auth.uid() or public.is_admin()))
);
create policy "payments_owner_read_admin_all" on public.payments
for select to authenticated using (
  exists(select 1 from public.orders o where o.id = order_id and (o.user_id = auth.uid() or public.is_admin()))
);
create policy "shipments_owner_read_admin_all" on public.shipments
for select to authenticated using (
  exists(select 1 from public.orders o where o.id = order_id and (o.user_id = auth.uid() or public.is_admin()))
);
create policy "audit_admin_read" on public.audit_logs
for select to authenticated using (public.is_admin());

insert into public.categories(id,name,description,sort_order) values
('capes','Disposable Cutting Capes','Disposable and reusable cutting capes',1),
('neck-strips','Soft Neck Strips','Disposable neck strips',2),
('razors','Single-Use Razor Cartridges','Professional single-use razor cartridges',3),
('foils','Hair Coloring Foils','Foil rolls and pre-cut sheets',4),
('developer','30-Volume Developer Peroxide','Professional developer products; approval required before listing',5)
on conflict (id) do nothing;

-- IMPORTANT:
-- 1) Never expose service_role or payment secrets to the browser.
-- 2) Add order creation, stock reservation, pricing/tax calculation and Razorpay calls in trusted Edge Functions.
-- 3) Customer clients must not be allowed to directly set order/payment statuses or prices.
-- 4) Review and test all grants/RLS policies before production.
