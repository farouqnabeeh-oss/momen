import React from 'react';
import Navbar from '@/components/landing/Navbar';
import Hero from '@/components/landing/Hero';
import ServicesGrid from '@/components/landing/ServicesGrid';
import Footer from '@/components/landing/Footer';
import HomeStats from '@/components/landing/HomeStats';
import HomeFeatured from '@/components/landing/HomeFeatured';
import HomeAbout from '@/components/landing/HomeAbout';
import HomeCTA from '@/components/landing/HomeCTA';

import { createClient } from '@/lib/supabaseServer';
import { Profile, Experience as ExperienceType, Skill, Gear as GearType, Education as EducationType, Section, FeaturedWork, HomepageSection } from '@/lib/types';

// Force ISR revalidation every 60 seconds
export const revalidate = 60;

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
  color_gold: '#8E7544',
  color_bg: '#FAF8F5',
  color_fg: '#1A1614',
  updated_at: new Date().toISOString(),
};

const defaultHomeSections: HomepageSection[] = [
  { id: 'hero', name: 'Hero Banner', display_order: 1, is_visible: true },
  { id: 'stats', name: 'Cinematic Statistics', display_order: 2, is_visible: true },
  { id: 'featured', name: 'Featured Work', display_order: 3, is_visible: true },
  { id: 'about', name: 'About / Bio', display_order: 4, is_visible: true },
  { id: 'services', name: 'Expertise / Services', display_order: 5, is_visible: true },
  { id: 'cta', name: 'Call to Action', display_order: 6, is_visible: true },
];

export default async function HomePage() {
  let profile = fallbackProfile;
  let homeSections = defaultHomeSections;
  let featuredWorks: FeaturedWork[] = [];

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

    // Fetch featured works
    const { data: dbWorks } = await supabase
      .from('featured_works')
      .select('*')
      .eq('is_visible', true)
      .order('display_order', { ascending: true });
    
    if (dbWorks && dbWorks.length > 0) {
      featuredWorks = dbWorks;
    }

    // Fetch sections order
    const { data: dbSecs } = await supabase
      .from('sections')
      .select('*')
      .order('display_order', { ascending: true });
    
    if (dbSecs && dbSecs.length > 0) {
      // Filter out only the valid homepage section keys
      const validKeys = ['hero', 'stats', 'featured', 'about', 'services', 'cta'];
      const filteredSecs = dbSecs.filter((sec: any) => validKeys.includes(sec.id));
      
      if (filteredSecs.length > 0) {
        homeSections = filteredSecs.map((sec: any) => ({
          id: sec.id,
          name: sec.name,
          name_ar: sec.name_ar,
          display_order: sec.display_order,
          is_visible: sec.is_visible ?? true,
        }));
      }
    }
  } catch (err) {
    console.error('Failed to fetch data in HomePage', err);
  }

  return (
    <>
      {/* Navigation */}
      <Navbar />

      {/* Main Page Sections - Rendered dynamically in user-defined order */}
      <main className="flex-grow">
        {homeSections.map((sec) => {
          if (!sec.is_visible) return null;
          switch (sec.id) {
            case 'hero':
              return (
                <Hero
                  key="hero"
                  name={profile.name}
                  name_ar={profile.name_ar}
                  title={profile.title}
                  title_ar={profile.title_ar}
                  bio={profile.bio}
                  bio_ar={profile.bio_ar}
                  photo_url={profile.photo_url}
                  hero_bg_url={profile.hero_bg_url}
                  hero_fg_url={profile.hero_fg_url}
                  hero_bg_opacity={Number(profile.hero_bg_opacity ?? 0.20)}
                />
              );
            case 'stats':
              return <HomeStats key="stats" />;
            case 'featured':
              return <HomeFeatured key="featured" works={featuredWorks} />;
            case 'about':
              return <HomeAbout key="about" bio={profile.bio} photo_url={profile.photo_url} />;
            case 'services':
              return <ServicesGrid key="services" />;
            case 'cta':
              return <HomeCTA key="cta" />;
            default:
              return null;
          }
        })}
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
