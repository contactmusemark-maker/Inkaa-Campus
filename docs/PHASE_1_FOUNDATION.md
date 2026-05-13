# Inkaa Campus Phase 1 Foundation

## Architecture

```txt
src/
  app/
    auth/callback/          Supabase OAuth callback
    dashboard/              role-safe dashboard redirect
    forgot-password/        password recovery flow
    sign-up-login-screen/   Supabase login and signup UI
    school-admin-dashboard/ protected dashboard shell
    student-management/     protected student module
  components/
    landing/                landing page foundation
    ui/                     shadcn-style primitives
    AppLayout.tsx           responsive dashboard shell
    FloatingAIButton.tsx    global AI assistant entry
    Sidebar.tsx             expandable navigation
    Topbar.tsx              search, notifications, quick actions
  lib/
    supabase/               browser, server, middleware clients
    utils.ts                className helper
  types/
    auth.ts                 roles and role routing
supabase/
  migrations/               PostgreSQL schema, indexes, RLS
middleware.ts               session refresh and auth protection
```

## Environment

Copy `.env.example` to `.env.local` and fill:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_APP_URL=http://localhost:4028
NEXT_PUBLIC_RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
```

## Supabase Setup

1. Run `supabase/migrations/001_phase_1_foundation.sql`.
2. Enable Google provider in Supabase Auth.
3. Add redirect URLs:
   - `http://localhost:4028/auth/callback`
   - `https://your-domain.com/auth/callback`
4. Create the first school and attach the admin profile to `school_id` after signup, or promote a seed user to `super_admin`.

## Auth Flows

- `/sign-up-login-screen`: login and campus signup
- `/forgot-password`: reset link request
- `/auth/callback`: exchanges OAuth/email confirmation code for a session
- Protected by middleware: `/dashboard`, `/school-admin-dashboard`, `/student-management`

## Roles

`super_admin`, `school_admin`, `principal`, `teacher`, `accountant`, `parent`, `student`

Role home paths are defined in `src/types/auth.ts`.

