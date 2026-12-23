# Passwordless email accounts and cloud progress sync

PrepEd's Supabase backend is provisioned. Email sign-in uses one-time magic links; users do not create or enter passwords.

## Provisioned backend

- Project: `PrepEd`
- Organization: `THE BUCKY`
- Project reference: `ljawmtymhkdqgbkudzmi`
- Region: `us-east-1`
- Supabase project cost at provisioning: **$0/month (free tier)**
- Project URL: `https://ljawmtymhkdqgbkudzmi.supabase.co`

The public project URL and publishable key are configured in `js/supabase-config.js`. No service-role or secret key is present in browser code.

## Database security

The `public.user_progress` table is provisioned with a primary key linked to `auth.users`, JSONB progress payload, and an update timestamp trigger.

- Row-level security is enabled.
- Anonymous table access is revoked.
- Authenticated users receive only SELECT, INSERT, and UPDATE privileges.
- Each policy checks `auth.uid() = user_id` for the row being read or written.
- There is no client-side DELETE permission.

The migration is tracked in `supabase/schema/user_progress.sql`.

## Client behavior

- Users enter an email and receive a one-time sign-in link.
- The static client uses Supabase's browser-only implicit session flow and the default magic-link confirmation URL; no server-side PKCE callback endpoint is required.
- The email redirect is derived from the current PrepEd page, currently `https://preped.onrender.com/fnp.html`.
- First sign-in merges existing anonymous browser progress into that account.
- Later syncs merge attempts, exam history, active sessions, bookmarks, and remote-only state.
- Per-key deletion metadata and per-question bookmark change records propagate cleared sessions and unbookmarks.
- A local account marker prevents progress from one signed-in account being uploaded to another account on a shared browser. When accounts change, only the new account's cloud snapshot is restored.
- Local progress remains available if the cloud service is unavailable.

## Remaining dashboard activation

When ready to finish email activation:

1. In Authentication → URL Configuration, set Site URL to `https://preped.onrender.com`.
2. Add `https://preped.onrender.com/fnp.html` to the allowed redirect URLs.
3. Configure a production SMTP provider under Authentication → SMTP Settings. Keep SMTP credentials in Supabase Dashboard only; never commit them.
4. Test magic-link delivery, sign-in, sign-out, account switching, and progress sync on a second browser/device.

Until the redirect and SMTP settings are configured, the project/database and client code are ready, but real production email delivery has not yet been verified. No production deployment has been performed.
