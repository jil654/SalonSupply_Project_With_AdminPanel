# SalonSupply MVP Starter

This is the first development starter for SalonSupply: a responsive storefront prototype plus an initial Supabase database schema and a Lovable implementation brief.

## What's included
- Responsive React + TypeScript + Vite storefront
- Five product categories and searchable product catalogue
- Product quick-view modal
- Cart interactions (prototype state only)
- Initial PostgreSQL schema and restrictive starter RLS policies
- Lovable master prompt for completing customer, admin, checkout and operational workflows

## Run locally
1. Install Node.js 20+.
2. Extract the ZIP.
3. Run `npm install`.
4. Copy `.env.example` to `.env.local`.
5. Run `npm run dev`.

The storefront can run without Supabase credentials in prototype mode.

## Important limitations
- Cart is currently in-memory and is not persisted or connected to a backend.
- Authentication, checkout, Razorpay, invoicing, shipping, admin CRUD and notifications are not yet implemented.
- Product prices and images are illustrative placeholders, not supplier quotations or verified product listings.
- Developer peroxide is intentionally unavailable until compliance approval.
- Do not accept real customer payments or orders using this prototype.

## Next implementation steps
1. Create a Supabase development project.
2. Review and apply `supabase/migrations/0001_initial_schema.sql`.
3. Add and test RLS policies and server-side functions.
4. Connect auth, products and cart.
5. Implement server-side pricing, order creation and Razorpay test mode.
6. Build admin workflows and automated tests.
7. Configure real supplier catalogue, GST, delivery and policy information.
8. Complete security and compliance review before launch.

## Secrets
Never place Supabase `service_role`, Razorpay Key Secret, webhook secrets or other private credentials in frontend variables or Git. Use server-side secrets / Supabase Edge Function secrets.

## Admin panel (MVP preview)

The starter now includes a separate admin workspace at `/admin`.

- Dashboard overview with sample sales, order and catalogue metrics.
- Product catalogue management (create, edit, delete, availability toggle).
- Order list with editable fulfilment status.
- Customer list and inventory overview.
- Basic store settings screen.

Run locally with `npm install` and `npm run dev`, then open `http://localhost:5173/admin`.

**Important:** This is a frontend MVP preview. Product and order edits are stored in the current browser's local storage; sample order/customer/analytics data is illustrative. There is no secure admin authentication or shared database connection in this starter. Before production, configure Supabase Auth, admin-role authorization/RLS, and persist products, orders and customers in Supabase. Do not use the preview settings screen as a substitute for access control.

## Admin panel (MVP preview)

The starter now includes a separate admin workspace at `/admin`.

- Dashboard overview with sample sales, order and catalogue metrics.
- Product catalogue management (create, edit, delete, availability toggle).
- Order list with editable fulfilment status.
- Customer list and inventory overview.
- Basic store settings screen.

Run locally with `npm install` and `npm run dev`, then open `http://localhost:5173/admin`.

**Important:** This is a frontend MVP preview. Product and order edits are stored in the current browser's local storage; sample order/customer/analytics data is illustrative. There is no secure admin authentication or shared database connection in this starter. Before production, configure Supabase Auth, admin-role authorization/RLS, and persist products, orders and customers in Supabase. Do not use the preview settings screen as a substitute for access control.
