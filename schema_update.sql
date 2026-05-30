-- 1. EXTEND PROFILE TABLE WITH PHOTO AND ARABIC FIELDS
ALTER TABLE profile 
ADD COLUMN IF NOT EXISTS photo_url TEXT,
ADD COLUMN IF NOT EXISTS name_ar TEXT,
ADD COLUMN IF NOT EXISTS title_ar TEXT,
ADD COLUMN IF NOT EXISTS bio_ar TEXT,
ADD COLUMN IF NOT EXISTS location_ar TEXT;

-- 2. EXTEND EXPERIENCES TABLE WITH IMAGE AND ARABIC FIELDS
ALTER TABLE experiences 
ADD COLUMN IF NOT EXISTS image_url TEXT,
ADD COLUMN IF NOT EXISTS company_ar TEXT,
ADD COLUMN IF NOT EXISTS role_ar TEXT;

-- 3. EXTEND SKILLS TABLE WITH ARABIC FIELD
ALTER TABLE skills 
ADD COLUMN IF NOT EXISTS name_ar TEXT;

-- 4. EXTEND GEAR TABLE WITH ARABIC FIELD
ALTER TABLE gear 
ADD COLUMN IF NOT EXISTS name_ar TEXT;

-- 5. EXTEND EDUCATION TABLE WITH ARABIC FIELDS
ALTER TABLE education 
ADD COLUMN IF NOT EXISTS institution_ar TEXT,
ADD COLUMN IF NOT EXISTS field_ar TEXT;

-- 6. CREATE MESSAGES TABLE FOR CONTACT FORM
CREATE TABLE IF NOT EXISTS messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS for Messages
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Messages RLS Policies (Dropped first to prevent duplication errors)
DROP POLICY IF EXISTS "Allow public insert to messages" ON messages;
DROP POLICY IF EXISTS "Allow authenticated read to messages" ON messages;
DROP POLICY IF EXISTS "Allow authenticated delete to messages" ON messages;

-- Allow anyone (public) to insert contact submissions
CREATE POLICY "Allow public insert to messages" 
  ON messages FOR INSERT 
  WITH CHECK (true);

-- Allow only authenticated admins to view messages
CREATE POLICY "Allow authenticated read to messages" 
  ON messages FOR SELECT 
  USING (auth.role() = 'authenticated');

-- Allow only authenticated admins to delete messages
CREATE POLICY "Allow authenticated delete to messages" 
  ON messages FOR DELETE 
  USING (auth.role() = 'authenticated');


-- =========================================================================
-- SEED INITIAL ARABIC DATA FOR THE FIRST RECORD FOR TESTING
-- =========================================================================
UPDATE profile 
SET 
  name_ar = 'مؤمن س. القريناوي',
  title_ar = 'صانع أفلام ومحرر فيديو',
  bio_ar = 'صانع أفلام ومحرر فيديو يتمتع بخبرة ميدانية واسعة في توثيق مناطق الصراع، والجهود الإنسانية، والفعاليات الثقافية في غزة. عمل مع قناة الجزيرة مباشر، منظمة الصحة العالمية، وكبرى الشركات الإعلامية في المنطقة.',
  location_ar = 'البريج، غزة، الأراضي الفلسطينية المستقلة',
  photo_url = 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=600&auto=format&fit=crop'
WHERE id = (SELECT id FROM profile LIMIT 1);

-- 7. CREATE SECTIONS TABLE FOR ORDER AND VISIBILITY MANAGEMENT
CREATE TABLE IF NOT EXISTS sections (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  name_ar TEXT NOT NULL,
  display_order INTEGER NOT NULL,
  is_visible BOOLEAN NOT NULL DEFAULT true
);

-- Enable RLS for Sections
ALTER TABLE sections ENABLE ROW LEVEL SECURITY;

-- Sections RLS Policies (Dropped first to prevent duplication errors)
DROP POLICY IF EXISTS "Allow public read to sections" ON sections;
DROP POLICY IF EXISTS "Allow authenticated edit to sections" ON sections;

-- Allow anyone (public) to view section ordering
CREATE POLICY "Allow public read to sections" 
  ON sections FOR SELECT 
  USING (true);

-- Allow authenticated admins to insert/update section order
CREATE POLICY "Allow authenticated edit to sections" 
  ON sections FOR ALL 
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Seed default sections
INSERT INTO sections (id, name, name_ar, display_order, is_visible) VALUES
  ('experiences', 'Experience', 'الخبرات المهنية', 1, true),
  ('skills', 'Skills', 'المهارات الفنية', 2, true),
  ('gear', 'Gear', 'المعدات والأدوات', 3, true),
  ('education', 'Education', 'المسيرة التعليمية', 4, true),
  ('contact', 'Contact', 'اتصل بي', 5, true)
ON CONFLICT (id) DO UPDATE 
SET 
  name = EXCLUDED.name,
  name_ar = EXCLUDED.name_ar,
  display_order = EXCLUDED.display_order,
  is_visible = EXCLUDED.is_visible;


-- =========================================================================
-- 8. CREATE PORTFOLIO STORAGE BUCKET AND CONFIGURE SECURITY POLICIES
-- =========================================================================
INSERT INTO storage.buckets (id, name, public) 
VALUES ('portfolio', 'portfolio', true)
ON CONFLICT (id) DO NOTHING;

-- RLS policies for storage.objects: (Dropped first to prevent duplication errors)
DROP POLICY IF EXISTS "Allow public read to portfolio bucket" ON storage.objects;
DROP POLICY IF EXISTS "Allow authenticated insert to portfolio bucket" ON storage.objects;
DROP POLICY IF EXISTS "Allow authenticated update to portfolio bucket" ON storage.objects;
DROP POLICY IF EXISTS "Allow authenticated delete from portfolio bucket" ON storage.objects;

-- 1. Allow public select (read) to files
CREATE POLICY "Allow public read to portfolio bucket" 
ON storage.objects FOR SELECT 
USING (bucket_id = 'portfolio');

-- 2. Allow authenticated admins to upload (insert) files
CREATE POLICY "Allow authenticated insert to portfolio bucket" 
ON storage.objects FOR INSERT 
TO authenticated 
WITH CHECK (bucket_id = 'portfolio');

-- 3. Allow authenticated admins to update files
CREATE POLICY "Allow authenticated update to portfolio bucket" 
ON storage.objects FOR UPDATE 
TO authenticated 
USING (bucket_id = 'portfolio');

-- 4. Allow authenticated admins to delete files
CREATE POLICY "Allow authenticated delete from portfolio bucket" 
ON storage.objects FOR DELETE 
TO authenticated 
USING (bucket_id = 'portfolio');


-- =========================================================================
-- 9. ADD CUSTOM THEME COLOR + FONT COLUMNS TO PROFILE TABLE
-- =========================================================================
ALTER TABLE profile 
ADD COLUMN IF NOT EXISTS color_gold TEXT DEFAULT '#8E7544',
ADD COLUMN IF NOT EXISTS color_bg TEXT DEFAULT '#FAF8F5',
ADD COLUMN IF NOT EXISTS color_fg TEXT DEFAULT '#1A1614',
ADD COLUMN IF NOT EXISTS font_heading TEXT DEFAULT 'Cormorant Garamond',
ADD COLUMN IF NOT EXISTS font_body TEXT DEFAULT 'Space Grotesk';

-- Seed default theme values for the existing profile record
UPDATE profile 
SET 
  color_gold = COALESCE(color_gold, '#8E7544'),
  color_bg = COALESCE(color_bg, '#FAF8F5'),
  color_fg = COALESCE(color_fg, '#1A1614'),
  font_heading = COALESCE(font_heading, 'Cormorant Garamond'),
  font_body = COALESCE(font_body, 'Space Grotesk')
WHERE id = (SELECT id FROM profile LIMIT 1);

