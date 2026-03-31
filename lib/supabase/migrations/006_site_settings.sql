-- ============================================================
-- Create site_settings table for Admin Settings Dashboard
-- ============================================================

CREATE TABLE IF NOT EXISTS public.site_settings (
  category TEXT PRIMARY KEY,
  settings JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- RLS Policies
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

-- Admins have full access
CREATE POLICY "Admins can manage site settings"
  ON public.site_settings FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Specifically allow public read for 'appearance' or 'store_info' if needed
CREATE POLICY "Public can read safe settings"
  ON public.site_settings FOR SELECT
  USING (category IN ('store_info', 'appearance', 'shipping'));

-- Insert default rows
INSERT INTO public.site_settings (category, settings) VALUES 
('payment', '{"sslcommerz_enabled": false, "store_id": "", "store_password_enc": ""}'::jsonb),
('shipping', '{"type": "flat", "flat_rate": 100, "free_above": 5000}'::jsonb),
('store_info', '{"address": "House 1, Road 2, Dhaka", "phone": "+8801700000000", "facebook_url": "https://facebook.com/everywear", "whatsapp": "+8801700000000"}'::jsonb),
('email', '{"provider": "resend", "api_key_enc": ""}'::jsonb),
('appearance', '{"default_theme": "system"}'::jsonb)
ON CONFLICT (category) DO NOTHING;
