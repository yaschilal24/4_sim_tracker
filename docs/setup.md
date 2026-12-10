<!-- FILE: docs/setup.md -->
# Setup

## Supabase

1. Create a project.
2. Run `supabase/migrations/001_profiles.sql` … `008_rpc_functions.sql` in the SQL editor, in order.
3. Enable Email auth; disable email confirmation for dev.
4. Copy Project URL + anon key into `.env`.

## Local project

```bash
cp .env.example .env
npm install
npx expo prebuild --clean
npm run typecheck