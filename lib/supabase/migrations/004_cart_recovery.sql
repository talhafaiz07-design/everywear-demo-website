-- ============================================================
-- Add recovery_email_sent_at to the cart table
-- ============================================================

ALTER TABLE public.cart 
ADD COLUMN IF NOT EXISTS recovery_email_sent_at TIMESTAMPTZ;

-- Add index to speed up the cron job query
CREATE INDEX IF NOT EXISTS cart_recovery_email_sent_at_idx ON public.cart (recovery_email_sent_at);
