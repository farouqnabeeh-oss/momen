-- =========================================================================
-- DATABASE ARCHITECTURE UPGRADE: PAGE BUILDER & DYNAMIC SECTIONS
-- =========================================================================

-- 1. THEMES TABLE
create table themes (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  config_json jsonb not null default '{}'::jsonb, -- Store colors, fonts, film grain, etc.
  created_at timestamptz default now()
);

-- Enable RLS for Themes
alter table themes enable row level security;

create policy "Allow public read access to themes" on themes for select using (true);
create policy "Allow authenticated all to themes" on themes for all using (auth.role() = 'authenticated');

-- 2. LAYOUT PRESETS TABLE
create table layout_presets (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  config_json jsonb not null default '{}'::jsonb,
  created_at timestamptz default now()
);

-- Enable RLS for Layout Presets
alter table layout_presets enable row level security;
create policy "Allow public read access to layout_presets" on layout_presets for select using (true);
create policy "Allow authenticated all to layout_presets" on layout_presets for all using (auth.role() = 'authenticated');

-- 3. PAGES TABLE
create table pages (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,          -- Used for /projects/[slug] or dynamic IDs
  route_path text not null unique,    -- The actual semantic path (e.g., '/', '/about', '/projects/aljazeera')
  title text not null,
  theme_id uuid references themes(id) on delete set null,
  is_published boolean default false,
  seo_metadata jsonb default '{}'::jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Enable RLS for Pages
alter table pages enable row level security;
create policy "Allow public read access to published pages" on pages for select using (is_published = true or auth.role() = 'authenticated');
create policy "Allow authenticated all to pages" on pages for all using (auth.role() = 'authenticated');

-- 4. SECTIONS TABLE
create table sections (
  id uuid primary key default gen_random_uuid(),
  page_id uuid references pages(id) on delete cascade not null,
  type text not null, -- 'hero-video', 'bento-grid', 'masonry-gallery', etc.
  display_order int default 0 not null,
  config_json jsonb not null default '{}'::jsonb,  -- Colors, animations, typography for this specific section
  content_json jsonb not null default '{}'::jsonb, -- Text, image URLs, video URLs
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Enable RLS for Sections
alter table sections enable row level security;
create policy "Allow public read access to sections of published pages" on sections for select 
  using (
    exists (
      select 1 from pages where pages.id = sections.page_id and (pages.is_published = true or auth.role() = 'authenticated')
    )
  );
create policy "Allow authenticated all to sections" on sections for all using (auth.role() = 'authenticated');

-- 5. MEDIA TABLE
create table media (
  id uuid primary key default gen_random_uuid(),
  file_name text not null,
  file_url text not null,
  file_type text not null, -- 'image/jpeg', 'video/mp4', etc.
  alt_text text,
  metadata jsonb default '{}'::jsonb, -- Dimensions, duration, size
  created_at timestamptz default now()
);

-- Enable RLS for Media
alter table media enable row level security;
create policy "Allow public read access to media" on media for select using (true);
create policy "Allow authenticated all to media" on media for all using (auth.role() = 'authenticated');

-- 6. GALLERIES TABLE
create table galleries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  created_at timestamptz default now()
);

-- Enable RLS for Galleries
alter table galleries enable row level security;
create policy "Allow public read access to galleries" on galleries for select using (true);
create policy "Allow authenticated all to galleries" on galleries for all using (auth.role() = 'authenticated');

-- 7. GALLERY_MEDIA TABLE (Many-to-Many linking galleries and media)
create table gallery_media (
  gallery_id uuid references galleries(id) on delete cascade not null,
  media_id uuid references media(id) on delete cascade not null,
  display_order int default 0 not null,
  primary key (gallery_id, media_id)
);

-- Enable RLS for Gallery Media
alter table gallery_media enable row level security;
create policy "Allow public read access to gallery_media" on gallery_media for select using (true);
create policy "Allow authenticated all to gallery_media" on gallery_media for all using (auth.role() = 'authenticated');


-- =========================================================================
-- INITIAL SEED DATA (Themes & Pages)
-- =========================================================================

-- Insert Default Theme
insert into themes (name, config_json) values (
  'Default Cinematic',
  '{"bg_color": "#0a0a0a", "text_color": "#f0ece4", "accent_color": "#c8a96e", "font_primary": "Cormorant Garamond", "font_secondary": "Space Grotesk", "film_grain": true}'
);

-- Insert Home Page
insert into pages (slug, route_path, title, is_published) values (
  'home',
  '/',
  'Home | Momen S. Al-Qrinawi',
  true
);

-- Note: The theme_id will need to be linked dynamically in the application, or you can update the page record later once the theme uuid is known.
