# Connect Nook to Supabase

1. Create a Supabase project and run [`supabase/schema.sql`](supabase/schema.sql) in the SQL Editor. If you already ran an earlier Nook schema, run [`supabase/migrate_crud.sql`](supabase/migrate_crud.sql) instead. The migration also removes unsafe direct customer writes and adds restricted booking/profile RPCs.
2. Create an admin user in **Authentication > Users**, then run the final `update public.profiles...` statement in the schema with that user’s UUID.
3. Copy the project URL and **publishable/anon key** into `supabase-config.js`, or use **Connect customer account** in the customer app to enter them through the in-app setup form. Never add a service-role or secret key to this file.
4. Serve this website over HTTPS or localhost; browser `file:` pages cannot reliably use Supabase authentication or realtime.
5. Open `admin.html`, sign in as the promoted admin, and add a house-help record. To give a helper access, create their Auth user first and paste that Auth user UUID into **Linked auth user ID** on their helper profile.
6. The helper signs in at `helper.html` to manage availability and view assigned visits. The customer site loads active, available rows and listens for changes through Supabase Realtime.
7. Deploy the secure CRUD functions from the project root with the Supabase CLI:

```powershell
supabase functions deploy admin-users
supabase functions deploy delete-account
```

These functions use the server-side Supabase secret/service-role key provided by the Edge runtime. Never copy that key into any website file.

The schema keeps customer data and bookings protected by RLS. Customers can update only their own profile details, create bookings only with active helpers, change or cancel only their own confirmed bookings, and cannot change roles, reassign helpers, or mark work complete. Only admins can add, edit, pause, or delete house-help profiles.

## Demo form values

The interfaces are prefilled with `customer@nook.test`, `helper@nook.test`, and `admin@nook.test`, using `DemoPass123!`. Create matching Auth users in your Supabase project before using these test credentials for live sign-in. The admin’s sample helper is linked to the placeholder UUID `11111111-1111-4111-8111-111111111111`; replace it with the Auth UUID of the test helper.
