-- Lock down donation tables.
--
-- The original migration created these tables in the public schema without
-- row level security, which lets anyone holding the public anon key read
-- donor emails through the Supabase REST API. The Stripe webhook writes with
-- the service role key, which bypasses RLS, so enabling RLS with no policies
-- keeps the webhook working while denying all access to anon and
-- authenticated clients.

alter table public.donations enable row level security;
alter table public.stripe_events enable row level security;

revoke all on table public.donations from anon, authenticated;
revoke all on table public.stripe_events from anon, authenticated;
