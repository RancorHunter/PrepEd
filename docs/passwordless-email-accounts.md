# Passwordless email accounts and progress sync

PrepEd uses Supabase Auth email magic links (no passwords) and a per-user progress snapshot. The browser only receives the project's URL and publishable key; never put a service-role/secret key in this static app.

## Provisioning

1. Create or select the Supabase project for PrepEd.
2. Run `supabase/schema/user_progress.sql` in the project's SQL Editor.
3. In Authentication → URL Configuration, set the Site URL to the deployed PrepEd origin and allow the exact `/fnp.html` redirect URL.
4. Enable Email provider and configure an SMTP provider suitable for production delivery and rate limits.
5. Copy the project URL and publishable key into `js/supabase-config.js`.
6. Deploy the updated static site.

## Behavior

- Users enter an email address and receive a one-time magic link. No password is created or requested.
- The first successful email sign-in creates the Auth account.
- The authenticated user's progress is stored in `public.user_progress`.
- Row-level security limits each account to its own row.
- Existing local progress is merged into the account at first sign-in; subsequent changes sync automatically.
- Without project configuration, the UI clearly reports that sign-in is not connected and keeps local progress working.
