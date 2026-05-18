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
import { Profile, Experience as ExperienceType, Skill, Gear as GearType, Education as EducationType, Section } from '@/lib/types';

// Force ISR revalidation every 60 seconds
export const revalidate = 60;
export const dynamic = 'force-static';

// Fallback seed data if database is empty or connection fails
const fallbackProfile: Profile = {
  id: 'default',
  name: 'Momen S. Al-Qrinawi',
  name_ar: 'مؤمن س. القريناوي',
  title: 'Filmmaker & Video Editor',
  title_ar: 'صانع أفلام ومحرر فيديو',
  bio: 'Filmmaker and video editor with field experience documenting conflict zones, humanitarian efforts, and cultural events across Gaza. Worked with Al Jazeera Mubasher, WHO, and leading regional media companies.',
  bio_ar: 'صانع أفلام ومحرر فيديو يتمتع بخبرة ميدانية واسعة في توثيق مناطق الصراع، والجهود الإنسانية، والفعاليات الثقافية في غزة. عمل مع قناة الجزيرة مباشر، منظمة الصحة العالمية، وكبرى الشركات الإعلامية في المنطقة.',
  email: 'momensameer1998@gmail.com',
  phone: '(+970) 594092650',
  location: 'Albirage, Gaza, Autonomous Palestinian Territories',
  location_ar: 'البريج، غزة، الأراضي الفلسطينية المستقلة',
  instagram: '@momen__sameer',
  photo_url: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=600&auto=format&fit=crop',
  color_gold: '#c8a96e',
  color_bg: '#0a0a0a',
  color_fg: '#f0ece4',
  updated_at: new Date().toISOString(),
};

const fallbackExperiences: ExperienceType[] = [
  { 
    id: '1', 
    company: 'Al Jazeera Mubasher', 
    company_ar: 'الجزيرة مباشر',
    role: 'Videographer during Gaza War. Captured high-quality conflict zone footage, collaborated with journalists for broadcast/digital platforms, and ensured accurate, ethical representation.', 
    role_ar: 'مصور صحفي ميداني خلال حرب غزة. التقاط لقطات عالية الجودة لمناطق الصراع، والتعاون مع الصحفيين للبث التلفزيوني والمنصات الرقمية، وضمان التمثيل الأخلاقي والدقيق للأحداث.',
    year: '2023', 
    display_order: 1, 
    created_at: '',
    image_url: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=400&auto=format&fit=crop'
  },
  { 
    id: '2', 
    company: 'World Health Organization (WHO)', 
    company_ar: 'منظمة الصحة العالمية',
    role: 'Videographer during Gaza War. Documented humanitarian efforts under challenging conditions to highlight conflict impact on health services and civilians.', 
    role_ar: 'مصور وثائقي ميداني خلال حرب غزة. توثيق الجهود الإنسانية والطبية تحت ظروف صعبة لتسليط الضوء على آثار الحرب على الخدمات الصحية والمدنيين.',
    year: '2023', 
    display_order: 2, 
    created_at: '',
    image_url: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=400&auto=format&fit=crop'
  },
  { 
    id: '3', 
    company: 'Al-Manara Media Company', 
    company_ar: 'شركة المنارة للإعلام',
    role: 'Videographer & Editor during the 2024 War.', 
    role_ar: 'مصور ومحرر فيديو ميداني خلال حرب 2024.',
    year: '2024', 
    display_order: 3, 
    created_at: '',
    image_url: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=400&auto=format&fit=crop'
  },
  { 
    id: '4', 
    company: 'The Islamic University of Gaza', 
    company_ar: 'الجامعة الإسلامية بغزة',
    role: 'Filmmaker and Event Photographer. Documented key campus events and filmed institutional promotional content.', 
    role_ar: 'صانع أفلام ومصور فعاليات الجامعة. توثيق الفعاليات الأكاديمية وصناعة المحتوى الترويجي والوثائقي للمؤسسة.',
    year: '2023', 
    display_order: 4, 
    created_at: '',
    image_url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=400&auto=format&fit=crop'
  },
  { 
    id: '5', 
    company: 'Cinta Gaza Malaysia', 
    company_ar: 'جمعية سينتا غزة ماليزيا',
    role: 'Photographer and Documentarian. Covered field activities, created cinematic promos, and prepared production storyboards.', 
    role_ar: 'مصور وموثق ميداني للأنشطة الإنسانية. تغطية المشاريع الميدانية، صناعة الإعلانات المرئية السينمائية، وإعداد مخططات القصة الإنتاجية.',
    year: '2023', 
    display_order: 5, 
    created_at: '' 
  },
];

const fallbackSkills: Skill[] = [
  { name: 'Video Editing', name_ar: 'مونتاج وتحرير الفيديو' },
  { name: 'Photo Editing', name_ar: 'تعديل ومعالجة الصور' },
  { name: 'Documentary Filmmaking', name_ar: 'صناعة الأفلام الوثائقية' },
  { name: 'Camera Operation', name_ar: 'تشغيل وإدارة الكاميرات' },
  { name: 'Camera Equipment', name_ar: 'معدات التصوير والملحقات' },
  { name: 'Camera Interfaces', name_ar: 'واجهات الكاميرات الفنية' },
  { name: 'Storyboarding', name_ar: 'تخطيط ورسم سيناريو القصة' },
  { name: 'Graphical Editing', name_ar: 'التصميم الجرافيكي المرئي' },
  { name: 'Adobe Photoshop', name_ar: 'أدوبي فوتوشوب' },
  { name: 'Adobe InDesign', name_ar: 'أدوبي إن ديزاين' },
  { name: 'Adobe Dreamweaver', name_ar: 'أدوبي دريم ويفر' },
  { name: 'Social Media', name_ar: 'إدارة منصات التواصل الاجتماعي' },
  { name: 'Facebook', name_ar: 'فيسبوك' },
  { name: 'Microsoft Office', name_ar: 'مايكروسوفت أوفيس' },
  { name: 'Organizational and Planning Skills', name_ar: 'مهارات التنظيم والتخطيط الفني' }
].map((s, i) => ({ id: String(i), name: s.name, name_ar: s.name_ar, display_order: i + 1 }));

const fallbackGear: GearType[] = [
  { id: '1', category: 'camera', name: 'Canon R6', name_ar: 'كانون R6', display_order: 1 },
  { id: '2', category: 'camera', name: 'Canon 5D Mark IV', name_ar: 'كانون 5D Mark IV', display_order: 2 },
  { id: '3', category: 'lens', name: 'Canon 16–35mm', name_ar: 'عدسة كانون 16–35mm', display_order: 3 },
  { id: '4', category: 'lens', name: 'Canon 24–105mm', name_ar: 'عدسة كانون 24–105mm', display_order: 4 },
  { id: '5', category: 'lens', name: 'Canon 70–200mm', name_ar: 'عدسة كانون 70–200mm', display_order: 5 },
  { id: '6', category: 'lens', name: 'Sigma 24mm f/1.4', name_ar: 'عدسة سيجما 24mm f/1.4', display_order: 6 },
  { id: '7', category: 'lens', name: 'Sigma 50mm f/1.4', name_ar: 'عدسة سيجما 50mm f/1.4', display_order: 7 },
  { id: '8', category: 'lens', name: 'Sigma 85mm f/1.4', name_ar: 'عدسة سيجما 85mm f/1.4', display_order: 8 },
  { id: '9', category: 'other', name: 'Rode Wireless Mic', name_ar: 'ميكروفون رود لاسلكي', display_order: 9 },
  { id: '10', category: 'other', name: 'DJI Ronin RS2 Pro', name_ar: 'مانع اهتزاز دي جي آي رونين RS2 برو', display_order: 10 },
  { id: '11', category: 'other', name: 'DJI Ronin S', name_ar: 'مانع اهتزاز دي جي آي رونين S', display_order: 11 },
];

const fallbackEducation: EducationType[] = [
  { id: '1', institution: 'Palestine Technical College', institution_ar: 'كلية فلسطين التقنية', field: 'Multimedia', field_ar: 'الوسائط المتعددة (تكنولوجيا الإعلام)', year_start: '2017', year_end: '2019', display_order: 1 },
];

const fallbackSections: Section[] = [
  { id: 'experiences', name: 'Experience', name_ar: 'الخبرات المهنية', display_order: 1, is_visible: true },
  { id: 'skills', name: 'Skills', name_ar: 'المهارات الفنية', display_order: 2, is_visible: true },
  { id: 'gear', name: 'Gear', name_ar: 'المعدات والأدوات', display_order: 3, is_visible: true },
  { id: 'education', name: 'Education', name_ar: 'المسيرة التعليمية', display_order: 4, is_visible: true },
  { id: 'contact', name: 'Contact', name_ar: 'اتصل بي', display_order: 5, is_visible: true },
];

export default async function HomePage() {
  let profile = fallbackProfile;
  let experiences = fallbackExperiences;
  let skills = fallbackSkills;
  let gear = fallbackGear;
  let education = fallbackEducation;
  let sections = fallbackSections;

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

    // Fetch sections order
    const { data: dbSec, error: secErr } = await supabase
      .from('sections')
      .select('*')
      .order('display_order', { ascending: true });
    
    if (dbSec && dbSec.length > 0 && !secErr) {
      sections = dbSec;
    }
  } catch (err) {
    console.error('Supabase connection failed or environment is not configured. Falling back to built-in seed data.', err);
  }

  // Map each section ID to its component
  const sectionComponents: Record<string, React.ReactNode> = {
    experiences: <Experience key="experiences" items={experiences} />,
    skills: <Skills key="skills" items={skills} />,
    gear: <Gear key="gear" items={gear} />,
    education: <Education key="education" items={education} />,
    contact: (
      <Contact
        key="contact"
        email={profile.email}
        phone={profile.phone}
        location={profile.location}
        instagram={profile.instagram}
      />
    ),
  };

  // Sort sections based on display_order
  const sortedSections = [...sections].sort((a, b) => a.display_order - b.display_order);

  // Helper to adjust color brightness dynamically for hover states (e.g. gold hover)
  const adjustColorBrightness = (hex: string, percent: number): string => {
    try {
      let num = parseInt(hex.replace("#", ""), 16),
          amt = Math.round(2.55 * percent),
          R = (num >> 16) + amt,
          G = (num >> 8 & 0x00FF) + amt,
          B = (num & 0x0000FF) + amt;
      return "#" + (0x1000000 + (R < 255 ? R < 0 ? 0 : R : 255) * 0x10000 + (G < 255 ? G < 0 ? 0 : G : 255) * 0x100 + (B < 255 ? B < 0 ? 0 : B : 255)).toString(16).slice(1);
    } catch {
      return '#b39459';
    }
  };

  const currentGold = profile.color_gold || '#c8a96e';
  const currentBg = profile.color_bg || '#0a0a0a';
  const currentFg = profile.color_fg || '#f0ece4';
  const currentGoldHover = adjustColorBrightness(currentGold, -10);

  return (
    <>
      {/* Dynamic Theme Color Injection */}
      <style dangerouslySetInnerHTML={{ __html: `
        :root {
          --background: ${currentBg} !important;
          --foreground: ${currentFg} !important;
          --gold: ${currentGold} !important;
          --gold-hover: ${currentGoldHover} !important;
        }
        body {
          background-color: ${currentBg} !important;
          color: ${currentFg} !important;
        }
      `}} />

      {/* Navigation */}
      <Navbar />

      {/* Main Page Sections */}
      <main className="flex-grow">
        {/* Hero Section (Always on top) */}
        <Hero
          name={profile.name}
          name_ar={profile.name_ar}
          title={profile.title}
          title_ar={profile.title_ar}
          bio={profile.bio}
          bio_ar={profile.bio_ar}
          photo_url={profile.photo_url}
        />

        {/* Dynamic Sorted Sections */}
        {sortedSections.map((section) => {
          if (!section.is_visible) return null;
          return sectionComponents[section.id] || null;
        })}
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
