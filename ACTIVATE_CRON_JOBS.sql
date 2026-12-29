-- ══════════════════════════════════════════════════════════════════════════════
-- ACTIVATE SCHEDULED EMAIL JOBS
-- Xi Tau Lambda Chapter 607 — North Dallas Alphas
--
-- Run this in: Supabase Dashboard → SQL Editor
--
-- BEFORE RUNNING:
--   1. Enable extensions (if not already on):
--      Supabase Dashboard → Database → Extensions
--        → Enable "pg_cron"
--        → Enable "pg_net"
--
--   2. Set DUES_NOTIFY_SECRET in Supabase secrets:
--      Supabase Dashboard → Edge Functions → Secrets → Add new secret:
--        Name:  DUES_NOTIFY_SECRET
--        Value: (any strong random string — save it somewhere safe)
--      Then replace REPLACE_WITH_DUES_NOTIFY_SECRET below with that exact value.
--
--   3. Replace REPLACE_WITH_SERVICE_ROLE_KEY below with your project's
--      service role key (Supabase Dashboard → Settings → API → service_role key).
--
-- ══════════════════════════════════════════════════════════════════════════════


-- ── 1. Dues Notifications ─────────────────────────────────────────────────────
-- Fires daily at 7:06 AM CST (13:06 UTC).
-- Sends dues reminders, late fee warnings, and deadline alerts on specific dates.

SELECT cron.schedule(
  'dues-notifications-daily',
  '6 13 * * *',
  $$
  SELECT net.http_post(
    url     := 'https://fbjervpgxnbyntylabfr.supabase.co/functions/v1/dues-notifications',
    headers := jsonb_build_object(
      'Content-Type',         'application/json',
      'x-dues-notify-secret', 'REPLACE_WITH_DUES_NOTIFY_SECRET'
    ),
    body    := '{}'::jsonb
  );
  $$
);


-- ── 2. Birthday & Alphaversary Emailer ───────────────────────────────────────
-- Fires daily at 7:30 AM CST (13:30 UTC).
-- Sends birthday and initiation anniversary emails to brothers whose
-- birthday or initiation date matches today.

SELECT cron.schedule(
  'birthday-emailer-daily',
  '30 13 * * *',
  $$
  SELECT net.http_post(
    url     := 'https://fbjervpgxnbyntylabfr.supabase.co/functions/v1/birthday-emailer',
    headers := jsonb_build_object(
      'Content-Type',  'application/json',
      'Authorization', 'Bearer REPLACE_WITH_SERVICE_ROLE_KEY'
    ),
    body    := '{}'::jsonb
  );
  $$
);


-- ── Verify both jobs were created ────────────────────────────────────────────
SELECT jobid, jobname, schedule, active
FROM cron.job
WHERE jobname IN ('dues-notifications-daily', 'birthday-emailer-daily');
