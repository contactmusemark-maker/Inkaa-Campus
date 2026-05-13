# Inkaa Campus Phase 2 + Phase 3 Enterprise Foundation

## Module Routes

- `/student-management`
- `/staff-management`
- `/attendance`
- `/fees-finance`
- `/exams-results`
- `/timetable-management`
- `/library-management`
- `/hostel-management`
- `/transport-management`
- `/ai-dashboard`
- `/ai-admissions`
- `/parent-portal`
- `/student-portal`
- `/communications`
- `/advanced-operations`
- `/compliance-reporting`
- `/integrations`
- `/super-admin`

## Backend APIs

- `GET/POST/PATCH/DELETE /api/erp/[resource]`
- `GET /api/exports/[resource]?format=csv`
- `GET /api/exports/[resource]?format=pdf`
- `POST /api/ai/chat`
- `GET /api/ai/insights`
- `POST /api/notifications/send`
- `POST /api/razorpay/create-order`
- `POST /api/razorpay/webhook`
- `POST /api/subscriptions/webhook`
- `POST /api/integrations/[provider]/webhook`

## Database Migrations

- `001_phase_1_foundation.sql`: tenants, auth profiles, core school schema, RLS
- `002_phase_2_core_erp_modules.sql`: student records, staff, attendance, finance, exams, timetable, library, hostel, transport
- `003_phase_3_ai_portals_enterprise.sql`: AI, portals, communications, advanced ops, compliance, integrations, super-admin health

## Production Notes

- Webhooks use `SUPABASE_SERVICE_ROLE_KEY` server-side only.
- User-facing APIs rely on Supabase Auth plus tenant RLS.
- CSV exports download directly; PDF exports return print-ready HTML.
- AI endpoints are provider-ready and log token usage to `ai_usage_logs`.
- Landing page now includes AI showcase, ROI calculator, case studies, demo form, pricing, testimonials, FAQ, and WhatsApp CTA.

