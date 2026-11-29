# Supabase Edge Functions (Phase 2)

Phase 1 has no Edge Functions. In Phase 2, create functions here for:

- YouTube OAuth token exchange + refresh (client secret stays server-side)
- Meta / TikTok / Telegram / WhatsApp token handling
- Encrypted token storage + publish webhooks
- Audit logging for sensitive actions

Rules:
- Never commit secrets. Use `supabase secrets set` for provider credentials.
- Frontend only ever uses `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
- Every function must validate the caller (JWT) and enforce RLS.
