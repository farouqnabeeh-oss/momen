-- =========================================================================
-- DATABASE UPGRADE V3: HERO IMAGE CONTROLS, FEATURED WORKS CRUD & HOMEPAGE SECTIONS
-- =========================================================================

-- 1. Extend profile table with independent Hero image controls and visual themes
ALTER TABLE profile 
ADD COLUMN IF NOT EXISTS hero_bg_url TEXT,
ADD COLUMN IF NOT EXISTS hero_fg_url TEXT,
ADD COLUMN IF NOT EXISTS hero_bg_opacity NUMERIC DEFAULT 0.20,
ADD COLUMN IF NOT EXISTS color_gold TEXT DEFAULT '#8E7544',
ADD COLUMN IF NOT EXISTS color_bg TEXT DEFAULT '#FAF8F5',
ADD COLUMN IF NOT EXISTS color_fg TEXT DEFAULT '#1A1614',
ADD COLUMN IF NOT EXISTS font_heading TEXT DEFAULT 'Cormorant Garamond',
ADD COLUMN IF NOT EXISTS font_body TEXT DEFAULT 'Space Grotesk';

-- Seed default Hero controls and theme styling values for the existing profile
UPDATE profile 
SET 
  hero_bg_url = COALESCE(hero_bg_url, photo_url, 'https://images.unsplash.com/photo-1579273166629-de99e82937be?q=80&w=2000&auto=format&fit=crop'),
  hero_fg_url = COALESCE(hero_fg_url, photo_url, 'https://images.unsplash.com/photo-1579273166629-de99e82937be?q=80&w=2000&auto=format&fit=crop'),
  hero_bg_opacity = COALESCE(hero_bg_opacity, 0.20),
  color_gold = COALESCE(color_gold, '#8E7544'),
  color_bg = COALESCE(color_bg, '#FAF8F5'),
  color_fg = COALESCE(color_fg, '#1A1614'),
  font_heading = COALESCE(font_heading, 'Cormorant Garamond'),
  font_body = COALESCE(font_body, 'Space Grotesk')
WHERE id = (SELECT id FROM profile LIMIT 1);


-- 2. Create featured_works table for dynamic showcases
CREATE TABLE IF NOT EXISTS featured_works (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  number TEXT,
  category TEXT NOT NULL,
  category_ar TEXT,
  title TEXT NOT NULL,
  title_ar TEXT,
  year TEXT NOT NULL,
  href TEXT NOT NULL DEFAULT '/videos',
  image_url TEXT NOT NULL,
  spec_cam TEXT,
  spec_lens TEXT,
  spec_shutter TEXT,
  spec_fstop TEXT,
  spec_lut TEXT,
  spec_fps TEXT,
  spec_codec TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_visible BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS for Featured Works
ALTER TABLE featured_works ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist to prevent duplicates
DROP POLICY IF EXISTS "Allow public read to featured_works" ON featured_works;
DROP POLICY IF EXISTS "Allow authenticated edit to featured_works" ON featured_works;

-- Create policies
CREATE POLICY "Allow public read to featured_works" ON featured_works FOR SELECT USING (true);
CREATE POLICY "Allow authenticated edit to featured_works" ON featured_works FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

-- Seed initial Featured Works
INSERT INTO featured_works (number, category, category_ar, title, title_ar, year, href, image_url, spec_cam, spec_lens, spec_shutter, spec_fstop, spec_lut, spec_fps, spec_codec, display_order)
VALUES 
  ('01', 'War Coverage — Documentary', 'تغطية الحرب — فيلم وثائقي', 'Gaza Frontlines: Shadows of Resolute', 'خطوط غزة الأمامية: ظلال الصمود', '2023–2024', '/videos', 'https://images.unsplash.com/photo-1587569106208-d20a3dd911d7?q=80&w=1600&auto=format&fit=crop', 'RED Komodo 6K', 'Sigma Cine 24mm T1.5', '1/48s', 'T2.0', 'KODAK 2383 FILM LOOK', '24 fps', 'ProRes 422 HQ', 1),
  ('02', 'Videography — Humanitarian', 'تصوير وثائقي — عمل إنساني', 'World Health Organization: Echoes in Ruins', 'منظمة الصحة العالمية: أصداء تحت الأنقاض', '2023', '/videos', 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1600&auto=format&fit=crop', 'Canon EOS R5 C', 'RF 50mm f/1.2 L USM', '1/50s', 'f/1.8', 'WHO TEAL & ORANGE', '23.976 fps', 'Cinema RAW Light', 2),
  ('03', 'Photography — Editorial Journalism', 'تصوير فوتوغرافي — صحافة ميدانية', 'Field Archives: Unseen Everyday Gaza', 'أرشيف الميدان: تفاصيل غزة غير المرئية', '2024', '/images', 'https://images.unsplash.com/photo-1533604101037-92040441ab3a?q=80&w=1600&auto=format&fit=crop', 'Sony A7R V', 'FE 85mm f/1.4 GM', '1/250s', 'f/1.4', 'PORTRA 400 EMULATION', 'STATIC STILL', '14-BIT RAW ARW', 3)
ON CONFLICT DO NOTHING;


-- 3. Update homepage_sections layout reordering
-- Delete old resume sections if they are present in the 'sections' layout config
DELETE FROM sections WHERE id IN ('experiences', 'skills', 'gear', 'education', 'contact');

-- Insert dynamic homepage sections
INSERT INTO sections (id, name, name_ar, display_order, is_visible) VALUES
  ('hero', 'Hero Banner', 'الواجهة الرئيسية', 1, true),
  ('stats', 'Cinematic Statistics', 'الإحصائيات السينمائية', 2, true),
  ('featured', 'Featured Work', 'الأعمال المميزة', 3, true),
  ('about', 'About / Bio', 'من أنا / السيرة الذاتية', 4, true),
  ('services', 'Expertise / Services', 'مجالات الخبرة والخدمات', 5, true),
  ('cta', 'Call to Action', 'دعوة للتواصل', 6, true)
ON CONFLICT (id) DO UPDATE 
SET 
  name = EXCLUDED.name,
  name_ar = EXCLUDED.name_ar,
  display_order = EXCLUDED.display_order,
  is_visible = EXCLUDED.is_visible;
