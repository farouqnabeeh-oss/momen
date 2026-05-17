import React from 'react';
import Navbar from '@/components/landing/Navbar';
import Hero from '@/components/landing/Hero';
import Experience from '@/components/landing/Experience';
import Skills from '@/components/landing/Skills';
import Gear from '@/components/landing/Gear';
import Education from '@/components/landing/Education';
import Contact from '@/components/landing/Contact';
import Footer from '@/components/landing/Footer';

import { createClient } from '@/lib/supabaseServer';
import { Profile, Experience as ExperienceType, Skill, Gear as GearType, Education as EducationType } from '@/lib/types';

// Force ISR revalidation every 60 seconds
export const revalidate = 60;
export const dynamic = 'force-static';

// Fallback seed data if database is empty or connection fails
const fallbackProfile: Profile = {
  id: 'default',
  name: 'Momen S. Al-Qrinawi',
  title: 'Filmmaker & Video Editor',
  bio: 'Filmmaker and video editor with field experience documenting conflict zones, humanitarian efforts, and cultural events across Gaza. Worked with Al Jazeera Mubasher, WHO, and leading regional media companies.',
  email: 'momensameer1998@gmail.com',
  phone: '(+970) 594092650',
  location: 'Albirage, Gaza, Autonomous Palestinian Territories',
  instagram: '@momen__sameer',
  updated_at: new Date().toISOString(),
};

const fallbackExperiences: ExperienceType[] = [
  { id: '1', company: 'Al Jazeera Mubasher', role: 'Videographer during Gaza War. Captured high-quality conflict zone footage, collaborated with journalists for broadcast/digital platforms, and ensured accurate, ethical representation.', year: '2023', display_order: 1, created_at: '' },
  { id: '2', company: 'World Health Organization (WHO)', role: 'Videographer during Gaza War. Documented humanitarian efforts under challenging conditions to highlight conflict impact on health services and civilians.', year: '2023', display_order: 2, created_at: '' },
  { id: '3', company: 'Al-Manara Media Company', role: 'Videographer & Editor during the 2024 War.', year: '2024', display_order: 3, created_at: '' },
  { id: '4', company: 'The Islamic University of Gaza', role: 'Filmmaker and Event Photographer. Documented key campus events and filmed institutional promotional content.', year: '2023', display_order: 4, created_at: '' },
  { id: '5', company: 'Cinta Gaza Malaysia', role: 'Photographer and Documentarian. Covered field activities, created cinematic promos, and prepared production storyboards.', year: '2023', display_order: 5, created_at: '' },
  { id: '6', company: 'German Cooperation (Deutsche Zusammenarbeit)', role: 'Photographer & Documentarian covering regional cooperation projects and impact stories.', year: '2023', display_order: 6, created_at: '' },
  { id: '7', company: 'El Wedad Society for Community Rehabilitation', role: 'Photographer and Documentarian, creating video storyboards and promotional summaries.', year: '2023', display_order: 7, created_at: '' },
  { id: '8', company: 'Aisha Association for Woman & Child Protection', role: 'Photographer and Documentarian. Covered child protection campaigns and women empowerment activities.', year: '2023', display_order: 8, created_at: '' },
  { id: '9', company: 'Rowad Association for Community Development', role: 'Photographer and Documentarian for local development events and visual storytelling.', year: '2022', display_order: 9, created_at: '' },
  { id: '10', company: 'Nusierat Rehabilitation & Social Training Association', role: 'Photographer and Documentarian, covering rehabilitation events and training workshops.', year: '2023', display_order: 10, created_at: '' },
  { id: '11', company: 'Save Youth Future Society', role: 'Photographer and Documentarian highlighting youth initiatives and capacity building.', year: '2023', display_order: 11, created_at: '' },
  { id: '12', company: 'Al Umma Forum', role: 'Event Photographer and Media Documentarian.', year: '2022', display_order: 12, created_at: '' },
  { id: '13', company: 'White Media', role: 'Filmmaker, promos, stories, and celebration covers.', year: '2023', display_order: 13, created_at: '' },
  { id: '14', company: 'Dar Al Quran Al Karim', role: 'Photographer and Documentarian, developing storyboards and promos.', year: '2023', display_order: 14, created_at: '' },
  { id: '15', company: 'University College of Applied Sciences', role: 'Graduation celebrations photographer.', year: '2023', display_order: 15, created_at: '' },
  { id: '16', company: 'University of Palestine', role: 'Graduation ceremony filming, welcoming events photography.', year: '2022–2023', display_order: 16, created_at: '' },
  { id: '17', company: 'Al-Omara Studio & Chalet', role: 'Aerial photography (crane/drone), video filming, and editor.', year: '2019–2023', display_order: 17, created_at: '' },
  { id: '18', company: 'Jawwal Telecommunications', role: 'Corporate event and activities photographer.', year: '2022', display_order: 18, created_at: '' },
  { id: '19', company: 'Bank of Palestine', role: 'Corporate events and activity photographer.', year: '2021', display_order: 19, created_at: '' },
  { id: '20', company: 'Moments', role: 'Photographer & Video Editor.', year: '2020', display_order: 20, created_at: '' },
  { id: '21', company: 'International Medical Corps', role: 'Photographer covering humanitarian medical initiatives.', year: '2023', display_order: 21, created_at: '' },
];

const fallbackSkills: Skill[] = [
  'Video Editing', 'Photo Editing', 'Documentary Filmmaking', 'Camera Operation',
  'Camera Equipment', 'Camera Interfaces', 'Storyboarding', 'Graphical Editing',
  'Adobe Photoshop', 'Adobe InDesign', 'Adobe Dreamweaver', 'Social Media',
  'Facebook', 'Microsoft Office', 'Organizational and Planning Skills'
].map((s, i) => ({ id: String(i), name: s, display_order: i + 1 }));

const fallbackGear: GearType[] = [
  { id: '1', category: 'camera', name: 'Canon R6', display_order: 1 },
  { id: '2', category: 'camera', name: 'Canon 5D Mark IV', display_order: 2 },
  { id: '3', category: 'lens', name: 'Canon 16–35mm', display_order: 3 },
  { id: '4', category: 'lens', name: 'Canon 24–105mm', display_order: 4 },
  { id: '5', category: 'lens', name: 'Canon 70–200mm', display_order: 5 },
  { id: '6', category: 'lens', name: 'Sigma 24mm f/1.4', display_order: 6 },
  { id: '7', category: 'lens', name: 'Sigma 50mm f/1.4', display_order: 7 },
  { id: '8', category: 'lens', name: 'Sigma 85mm f/1.4', display_order: 8 },
  { id: '9', category: 'other', name: 'Rode Wireless Mic', display_order: 9 },
  { id: '10', category: 'other', name: 'DJI Ronin RS2 Pro', display_order: 10 },
  { id: '11', category: 'other', name: 'DJI Ronin S', display_order: 11 },
];

const fallbackEducation: EducationType[] = [
  { id: '1', institution: 'Palestine Technical College', field: 'Multimedia', year_start: '2017', year_end: '2019', display_order: 1 },
];

export default async function HomePage() {
  let profile = fallbackProfile;
  let experiences = fallbackExperiences;
  let skills = fallbackSkills;
  let gear = fallbackGear;
  let education = fallbackEducation;

  // Attempt to fetch live data from Supabase
  try {
    const supabase = await createClient();
    
    // Fetch profile
    const { data: dbProfile, error: profileErr } = await supabase
      .from('profile')
      .select('*')
      .limit(1)
      .maybeSingle();
    
    if (dbProfile && !profileErr) {
      profile = dbProfile;
    }

    // Fetch experiences
    const { data: dbExp, error: expErr } = await supabase
      .from('experiences')
      .select('*')
      .order('display_order', { ascending: true });
    
    if (dbExp && dbExp.length > 0 && !expErr) {
      experiences = dbExp;
    }

    // Fetch skills
    const { data: dbSkills, error: skillsErr } = await supabase
      .from('skills')
      .select('*')
      .order('display_order', { ascending: true });
    
    if (dbSkills && dbSkills.length > 0 && !skillsErr) {
      skills = dbSkills;
    }

    // Fetch gear
    const { data: dbGear, error: gearErr } = await supabase
      .from('gear')
      .select('*')
      .order('display_order', { ascending: true });
    
    if (dbGear && dbGear.length > 0 && !gearErr) {
      gear = dbGear;
    }

    // Fetch education
    const { data: dbEdu, error: eduErr } = await supabase
      .from('education')
      .select('*')
      .order('display_order', { ascending: true });
    
    if (dbEdu && dbEdu.length > 0 && !eduErr) {
      education = dbEdu;
    }
  } catch (err) {
    console.error('Supabase connection failed or environment is not configured. Falling back to built-in seed data.', err);
  }

  return (
    <>
      {/* Navigation */}
      <Navbar />

      {/* Main Page Sections */}
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero
          name={profile.name}
          title={profile.title}
          bio={profile.bio}
        />

        {/* Experience Section */}
        <Experience items={experiences} />

        {/* Skills Section */}
        <Skills items={skills} />

        {/* Gear / Equipment Section */}
        <Gear items={gear} />

        {/* Education Section */}
        <Education items={education} />

        {/* Contact Section */}
        <Contact
          email={profile.email}
          phone={profile.phone}
          location={profile.location}
          instagram={profile.instagram}
        />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
