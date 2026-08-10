# FreshCart Pro — GitHub Pages + Supabase

## What is included

- Professional responsive grocery storefront
- Real product images
- Search and category filtering
- Cart with quantity controls
- Customer order form
- Orders saved to Supabase
- WhatsApp ordering
- Admin login
- Product management
- Order status management
- Dashboard totals
- GitHub Pages-ready frontend

## Important architecture

GitHub Pages hosts the frontend only. Supabase provides the database and authentication.

Real online payments such as Razorpay should NOT be implemented by putting a secret key in this repository. A secure server/serverless function must create the payment order and verify the payment signature.

## Setup

1. Create a Supabase project.
2. Open SQL Editor.
3. Run `supabase.sql`.
4. Create an admin user in Authentication > Users.
5. Copy that user's UUID.
6. Insert the admin profile:
   `insert into public.profiles(id,role) values ('YOUR-UUID','admin');`
7. Open `config.js`.
8. Add your Supabase project URL and anon/publishable key.
9. Replace `91XXXXXXXXXX` with the store WhatsApp number, digits only.
10. Upload all files to a GitHub repository.
11. Enable GitHub Pages from Settings > Pages > Deploy from branch > main > /root.

## GitHub files

Keep these files in the repository root:

index.html
admin.html
style.css
app.js
admin.js
config.js
supabase.sql
README.md

## Payment

For a real Razorpay integration, use a server/serverless function:
customer -> server creates Razorpay order -> checkout -> server verifies signature -> database marks payment paid.

Never put a Razorpay Key Secret in GitHub or browser JavaScript.

## Before launch

- Replace demo contact details.
- Add your real store products.
- Test customer ordering.
- Test admin login.
- Test order status updates.
- Add proper business/legal details and delivery policy.
- Configure a secure server-side payment integration if accepting online payments.
