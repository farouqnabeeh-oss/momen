-- 1. PROFILE TABLE
create table profile (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  title text not null,
  bio text,
  email text,
  phone text,
  location text,
  instagram text,
  updated_at timestamptz default now()
);

-- Enable RLS for Profile
alter table profile enable row level security;

-- Profile RLS Policies
create policy "Allow public read access to profiles" 
  on profile for select 
  using (true);

create policy "Allow authenticated insert to profiles" 
  on profile for insert 
  with check (auth.role() = 'authenticated');

create policy "Allow authenticated update to profiles" 
  on profile for update 
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Allow authenticated delete to profiles" 
  on profile for delete 
  using (auth.role() = 'authenticated');


-- 2. EXPERIENCES TABLE
create table experiences (
  id uuid primary key default gen_random_uuid(),
  company text not null,
  role text not null,
  year text,
  display_order int default 0,
  created_at timestamptz default now()
);

-- Enable RLS for Experiences
alter table experiences enable row level security;

-- Experiences RLS Policies
create policy "Allow public read access to experiences" 
  on experiences for select 
  using (true);

create policy "Allow authenticated insert to experiences" 
  on experiences for insert 
  with check (auth.role() = 'authenticated');

create policy "Allow authenticated update to experiences" 
  on experiences for update 
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Allow authenticated delete to experiences" 
  on experiences for delete 
  using (auth.role() = 'authenticated');


-- 3. SKILLS TABLE
create table skills (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  display_order int default 0
);

-- Enable RLS for Skills
alter table skills enable row level security;

-- Skills RLS Policies
create policy "Allow public read access to skills" 
  on skills for select 
  using (true);

create policy "Allow authenticated insert to skills" 
  on skills for insert 
  with check (auth.role() = 'authenticated');

create policy "Allow authenticated update to skills" 
  on skills for update 
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Allow authenticated delete to skills" 
  on skills for delete 
  using (auth.role() = 'authenticated');


-- 4. GEAR TABLE
create table gear (
  id uuid primary key default gen_random_uuid(),
  category text not null check (category in ('camera', 'lens', 'other')),
  name text not null,
  display_order int default 0
);

-- Enable RLS for Gear
alter table gear enable row level security;

-- Gear RLS Policies
create policy "Allow public read access to gear" 
  on gear for select 
  using (true);

create policy "Allow authenticated insert to gear" 
  on gear for insert 
  with check (auth.role() = 'authenticated');

create policy "Allow authenticated update to gear" 
  on gear for update 
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Allow authenticated delete to gear" 
  on gear for delete 
  using (auth.role() = 'authenticated');


-- 5. EDUCATION TABLE
create table education (
  id uuid primary key default gen_random_uuid(),
  institution text not null,
  field text,
  year_start text,
  year_end text,
  display_order int default 0
);

-- Enable RLS for Education
alter table education enable row level security;

-- Education RLS Policies
create policy "Allow public read access to education" 
  on education for select 
  using (true);

create policy "Allow authenticated insert to education" 
  on education for insert 
  with check (auth.role() = 'authenticated');

create policy "Allow authenticated update to education" 
  on education for update 
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Allow authenticated delete to education" 
  on education for delete 
  using (auth.role() = 'authenticated');


-- =========================================================================
-- INITIAL DATA SEEDING
-- =========================================================================

-- Seed Profile
insert into profile (name, title, bio, email, phone, location, instagram)
values (
  'Momen S. Al-Qrinawi',
  'Filmmaker & Video Editor',
  'Filmmaker and video editor with field experience documenting conflict zones, humanitarian efforts, and cultural events across Gaza. Worked with Al Jazeera Mubasher, WHO, and leading regional media companies.',
  'momensameer1998@gmail.com',
  '(+970) 594092650',
  'Albirage, Gaza, Autonomous Palestinian Territories',
  '@momen__sameer'
);

-- Seed Experiences
insert into experiences (company, role, year, display_order) values
('Al Jazeera Mubasher', 'Videographer during Gaza War. Captured high-quality conflict zone footage, collaborated with journalists for broadcast/digital platforms, and ensured accurate, ethical representation.', '2023', 1),
('World Health Organization (WHO)', 'Videographer during Gaza War. Documented humanitarian efforts under challenging conditions to highlight conflict impact on health services and civilians.', '2023', 2),
('Al-Manara Media Company', 'Videographer & Editor during the 2024 War.', '2024', 3),
('The Islamic University of Gaza', 'Filmmaker and Event Photographer. Documented key campus events and filmed institutional promotional content.', '2023', 4),
('Cinta Gaza Malaysia', 'Photographer and Documentarian. Covered field activities, created cinematic promos, and prepared production storyboards.', '2023', 5),
('German Cooperation (Deutsche Zusammenarbeit)', 'Photographer & Documentarian covering regional cooperation projects and impact stories.', '2023', 6),
('El Wedad Society for Community Rehabilitation', 'Photographer and Documentarian, creating video storyboards and promotional summaries.', '2023', 7),
('Aisha Association for Woman & Child Protection', 'Photographer and Documentarian. Covered child protection campaigns and women empowerment activities.', '2023', 8),
('Rowad Association for Community Development', 'Photographer and Documentarian for local development events and visual storytelling.', '2022', 9),
('Nusierat Rehabilitation & Social Training Association', 'Photographer and Documentarian, covering rehabilitation events and training workshops.', '2023', 10),
('Save Youth Future Society', 'Photographer and Documentarian highlighting youth initiatives and capacity building.', '2023', 11),
('Al Umma Forum', 'Event Photographer and Media Documentarian.', '2022', 12),
('White Media', 'Filmmaker, promos, stories, and celebration covers.', '2023', 13),
('Dar Al Quran Al Karim', 'Photographer and Documentarian, developing storyboards and promos.', '2023', 14),
('University College of Applied Sciences', 'Graduation celebrations photographer.', '2023', 15),
('University of Palestine', 'Graduation ceremony filming, welcoming events photography.', '2022–2023', 16),
('Al-Omara Studio & Chalet', 'Aerial photography (crane/drone), video filming, and editor.', '2019–2023', 17),
('Jawwal Telecommunications', 'Corporate event and activities photographer.', '2022', 18),
('Bank of Palestine', 'Corporate events and activity photographer.', '2021', 19),
('Moments', 'Photographer & Video Editor.', '2020', 20),
('International Medical Corps', 'Photographer covering humanitarian medical initiatives.', '2023', 21);

-- Seed Skills
insert into skills (name, display_order) values
('Video Editing', 1),
('Photo Editing', 2),
('Documentary Filmmaking', 3),
('Camera Operation', 4),
('Camera Equipment', 5),
('Camera Interfaces', 6),
('Storyboarding', 7),
('Graphical Editing', 8),
('Adobe Photoshop', 9),
('Adobe InDesign', 10),
('Adobe Dreamweaver', 11),
('Social Media', 12),
('Facebook', 13),
('Microsoft Office', 14),
('Organizational and Planning Skills', 15);

-- Seed Gear
insert into gear (category, name, display_order) values
('camera', 'Canon R6', 1),
('camera', 'Canon 5D Mark IV', 2),
('lens', 'Canon 16–35mm', 3),
('lens', 'Canon 24–105mm', 4),
('lens', 'Canon 70–200mm', 5),
('lens', 'Sigma 24mm f/1.4', 6),
('lens', 'Sigma 50mm f/1.4', 7),
('lens', 'Sigma 85mm f/1.4', 8),
('other', 'Rode Wireless Mic', 9),
('other', 'DJI Ronin RS2 Pro', 10),
('other', 'DJI Ronin S', 11);

-- Seed Education
insert into education (institution, field, year_start, year_end, display_order) values
('Palestine Technical College', 'Multimedia', '2017', '2019', 1);
