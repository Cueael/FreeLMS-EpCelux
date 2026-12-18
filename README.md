# FreeLMS Caribbean

A three-page responsive website for FreeLMS Caribbean / USUANE LaDea FreeLMS Education.

Contact: [Epelux@gmail.Com](mailto:Epelux@gmail.Com)

## Pages

- `index.html` — Home
- `xecpanel.html` — XeCpanel
- `innet.html` — InNET
- `community-events.html` — Community Events

## Project publication

- [LDAPoints Project Allocation Note](LDAPOINTS-PROJECT-NOTE.md) — clearly labeled calculation and budgeting proposal; not a verified ownership or payout record.

Open `index.html` in a browser or enable GitHub Pages from repository Settings → Pages.

## Shared student achievement records

The Property Material / Folio page shows 457,234 LDAPoints for the opening balance. A positive-only record set uses 457,233 plus the positive adjustments; a negative-only record set uses 457,235 minus the negative adjustments; mixed records use 457,234 plus their signed adjustments. Visitors can view records, while Supabase staff accounts marked with the `student_records_staff` app-metadata claim can add, edit, and delete them.

To enable shared records:

1. Create a Supabase project and run `supabase-student-records.sql` in its SQL Editor.
2. In `supabase-config.js`, replace the project URL and anon/public key with the values from the Supabase project's API settings. The anon key is intended for browser use; never put a `service_role` or secret key in this file.
3. In Supabase Authentication, enable email/password sign-in and invite/create staff accounts. In the SQL Editor, mark each authorized staff account by replacing the email below and running:

   ```sql
   update auth.users
   set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb)
     || '{"student_records_staff":true}'::jsonb
   where email = 'staff@example.com';
   ```

   Run this only for trusted staff. The database row-level security policies enforce staff-only writes; ordinary authenticated users cannot edit records.
4. Publish the site. Add only information suitable for public viewing: the records table is readable by anyone, including visitors who do not sign in.

The Supabase project is not provisioned by this repository. Until its URL/key are configured and the SQL is applied, the page displays the opening balance and setup notice, but shared record management is unavailable.
