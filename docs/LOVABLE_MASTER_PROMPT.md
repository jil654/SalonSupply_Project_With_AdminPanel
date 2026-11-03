# SalonSupply — Lovable Build Prompt

Build a complete mobile-first B2B e-commerce application for SalonSupply, an India-focused single-operator wholesale ordering platform for salon and barber consumables.

## Product goal
Help salon owners, barbershop owners and beauty businesses discover and reorder five categories: disposable cutting capes, soft neck strips, single-use razor cartridges, hair colouring foils, and 30-volume developer peroxide.

## Required stack
- React + TypeScript + Vite
- Tailwind CSS and shadcn/ui
- Supabase PostgreSQL, Auth, Storage and Edge Functions
- Razorpay for INR payments, integrated server-side only
- Deployable to Vercel
- Keep source code exportable and in GitHub

## Design direction
Premium editorial B2B aesthetic: warm off-white background, deep forest green, muted sage, restrained brass accents, clean product photography, refined typography. The UI must feel like a professional trade supplier, not a generic marketplace. Mobile-first, accessible, fast and uncluttered.

## Build these routes
Public: `/`, `/shop`, `/category/:slug`, `/product/:slug`, `/about`, `/contact`, `/faq`, `/shipping-policy`, `/returns-policy`, `/privacy`, `/terms`.
Customer: `/login`, `/register`, `/account`, `/account/orders`, `/account/orders/:id`, `/account/addresses`, `/account/invoices`, `/account/profile`.
Admin: `/admin`, `/admin/products`, `/admin/categories`, `/admin/orders`, `/admin/customers`, `/admin/inventory`, `/admin/batches`, `/admin/suppliers`, `/admin/coupons`, `/admin/reports`, `/admin/settings`.

## Storefront requirements
- Search by product name, brand and SKU; category filters; sort by price and newest; pagination.
- Product cards with pack size, SKU, MOQ, availability, wholesale price and quick view.
- Product details with image gallery, specifications, manufacturer details, quantity selector and related items.
- Persistent cart linked to signed-in account; guest cart can persist locally until login.
- Enforce MOQ and available inventory on the server, not only in UI.
- Show tax, delivery, discount and grand-total breakdown at checkout.
- Clearly distinguish “price on request” from purchasable stock.

## Customer requirements
- Supabase Auth with email/password and mobile OTP where configured.
- Business profile: business name/type, contact, address, optional GSTIN, verification status.
- Multiple saved delivery addresses.
- Order history, order details, invoice downloads, reorder and support requests.
- Customer may only access their own records.

## Admin requirements
- Role-based access. Only admin/inventory roles can access admin routes.
- Product CRUD, image upload, category/brand management, pricing, MOQ, SKU, tax settings and stock.
- Batch/expiry tracking for applicable products.
- Supplier records and purchase/stock movement logs.
- Order processing statuses, cancellation/refund review and shipment tracking.
- Customer verification and suspension.
- Reports: sales, orders, top products, low stock, batch expiry and customer activity.
- Audit log for sensitive admin actions.

## Payment and checkout safety
- Razorpay order must be created on a trusted Supabase Edge Function/server endpoint using server-held credentials.
- Never expose Razorpay Key Secret or Supabase service_role key in frontend code.
- Verify checkout signature server-side.
- Verify webhook HMAC signature using the original raw request body.
- Deduplicate webhook event IDs and make payment/order state transitions idempotent.
- Never mark an order paid based only on a browser callback.
- Only fulfil after server-confirmed captured payment or an explicitly eligible COD order.
- Use test mode until merchant account approval and end-to-end tests are complete.

## Product compliance gates
- Do not activate the 30-volume developer peroxide product by default.
- Require exact manufacturer identity, product label, formulation/concentration as declared, batch, expiry, SDS, storage/transport review and internal compliance approval.
- Keep product `is_active=false` and `compliance_status='pending_review'` until approved.
- Never invent safety claims, manufacturer data, compatibility, prices, GST rates or supplier authorization.
- Razor cartridges must show exact handle/model compatibility; do not guess compatibility.

## Data model
Use the provided SQL migration in `supabase/migrations/0001_initial_schema.sql` as the starting schema. Review and improve it. Enable RLS on every exposed table and test grants plus policies. Customer data must be owner-scoped. Admin permissions must be enforced server-side and in the database, not only by hiding UI.

## Operational configuration
Make launch city, serviceable PIN codes, shipping fees, minimum order value, COD eligibility, GST/tax configuration, contact details, WhatsApp number, business hours and brand settings configurable in the admin panel. Do not hardcode these values.

## Quality gates
- All buttons and links must work.
- Implement loading, empty, error and success states.
- Validate all forms on client and server.
- Avoid placeholder checkout success.
- Add unit/integration tests for cart pricing, MOQ, inventory, authorization and payment webhooks.
- No horizontal overflow at 360px mobile width.
- Add metadata, sitemap and robots.txt.
- Include setup instructions and `.env.example`.
- Do not claim production readiness until security, payment, tax, delivery and product compliance reviews pass.

Start by inspecting the existing repository. Preserve useful existing work. Build in small verifiable milestones. Run the app and tests after each milestone. Do not replace the existing app with a static mockup.
