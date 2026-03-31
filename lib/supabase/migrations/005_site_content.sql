-- ============================================================
-- Create site_content table for dynamic admin content
-- ============================================================

CREATE TABLE IF NOT EXISTS public.site_content (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- RLS Policies
ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;

-- Anyone can read public site content
CREATE POLICY "Public can read site content"
  ON public.site_content FOR SELECT
  USING (true);

-- Only admins can modify site content
CREATE POLICY "Admins can manage site content"
  ON public.site_content FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Insert Default Content
INSERT INTO public.site_content (key, value) VALUES 
('hero_section', '{"subtitle": "Everywear Bangladesh Ltd.", "headline": "Luxury Redefined", "cta1_text": "Shop Now", "cta1_link": "/shop", "cta2_text": "Explore Collection", "cta2_link": "/collections", "bg_image": "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1920&q=90"}'),
('featured_categories', '[{"title": "Men", "image": "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=800&q=80", "link": "/category/men"}, {"title": "Women", "image": "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80", "link": "/category/women"}, {"title": "Accessories", "image": "https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&w=800&q=80", "link": "/category/accessories"}]'),
('announcement_bar', '{"text": "Free shipping on orders over ৳10,000", "link": "/shop", "is_active": true}')
ON CONFLICT (key) DO NOTHING;
