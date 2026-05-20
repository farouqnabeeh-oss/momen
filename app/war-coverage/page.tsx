'use client';

import React from 'react';
import SectionRenderer from '@/components/sections/SectionRenderer';
import ThemeEngine from '@/components/ThemeEngine';
import { BuilderSection } from '@/lib/types';

const MOCK_THEME = {
  id: 'theme-war',
  name: 'War Coverage Dark',
  config_json: {
    bg_color: '#050505',
    text_color: '#f0ece4',
    accent_color: '#8b0000', // Muted dark red for war theme
    font_primary: 'Cormorant Garamond',
    font_secondary: 'Space Grotesk',
    film_grain: true,
  }
};

const MOCK_SECTIONS: BuilderSection[] = [
  {
    id: 'sec-1',
    page_id: 'war-page',
    type: 'hero-video',
    display_order: 1,
    config_json: { overlayOpacity: 0.7 },
    content_json: {
      title: 'Documenting the Reality of War',
      subtitle: 'Visual storytelling from the frontlines of Gaza.',
      videoUrl: 'https://cdn.pixabay.com/vimeo/328238734/smoke-22448.mp4?width=1280&hash=8b5840d421cbabde6461a1b1836a9b40742d4a7c'
    }
  },
  {
    id: 'sec-2',
    page_id: 'war-page',
    type: 'split-intro',
    display_order: 2,
    config_json: { reverseLayout: false },
    content_json: {
      headline: 'The Story Behind the Lens',
      paragraph1: 'The camera is not just a tool; it is the eye that refuses to close when the world looks away. Over the past years, documenting the reality on the ground has become a duty rather than a profession.',
      paragraph2: 'Working alongside Al Jazeera and WHO, I have witnessed the resilience of the human spirit amidst unimaginable destruction. These are their stories.',
      imageUrl: 'https://images.unsplash.com/photo-1579273166629-de99e82937be?q=80&w=1200&auto=format&fit=crop'
    }
  },
  {
    id: 'sec-3',
    page_id: 'war-page',
    type: 'fullscreen-story',
    display_order: 3,
    config_json: {},
    content_json: {
      caption: 'When words fail, images speak.',
      subCaption: 'Gaza, 2023 - Al Shifa Hospital',
      imageUrl: 'https://images.unsplash.com/photo-1587569106208-d20a3dd911d7?q=80&w=2000&auto=format&fit=crop'
    }
  },
  {
    id: 'sec-4',
    page_id: 'war-page',
    type: 'timeline',
    display_order: 4,
    config_json: {},
    content_json: {
      title: 'Timeline of Coverage',
      events: [
        { year: '2024', role: 'Frontline Videographer & Editor', company: 'Al-Manara Media' },
        { year: '2023', role: 'War Correspondent Cameraman', company: 'Al Jazeera Mubasher' },
        { year: '2023', role: 'Humanitarian Documentarian', company: 'World Health Organization (WHO)' },
        { year: '2021', role: 'Field Documentarian', company: 'Cinta Gaza Malaysia' },
      ]
    }
  },
  {
    id: 'sec-5',
    page_id: 'war-page',
    type: 'masonry-gallery',
    display_order: 5,
    config_json: {},
    content_json: {
      title: 'Frontline Archives',
      images: [
        'https://images.unsplash.com/photo-1533604101037-92040441ab3a?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1605806616949-1e87b487cb2a?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1541887856402-4b2a8f8dffcf?q=80&w=800&auto=format&fit=crop'
      ]
    }
  },
  {
    id: 'sec-6',
    page_id: 'war-page',
    type: 'statistics',
    display_order: 6,
    config_json: {},
    content_json: {
      stats: [
        { value: '5+', label: 'Years Field Experience' },
        { value: '15+', label: 'Global Media Partners' },
        { value: '500+', label: 'Hours of Footage' },
      ]
    }
  },
  {
    id: 'sec-7',
    page_id: 'war-page',
    type: 'equipment',
    display_order: 7,
    config_json: {},
    content_json: {
      title: 'Technical Arsenal',
      equipment: [
        { name: 'Canon R6', type: 'Camera' },
        { name: 'Canon 5D Mark IV', type: 'Camera' },
        { name: 'Sigma 24mm f/1.4', type: 'Lens' },
        { name: 'DJI Ronin RS2 Pro', type: 'Stabilizer' },
      ]
    }
  },
  {
    id: 'sec-8',
    page_id: 'war-page',
    type: 'cta',
    display_order: 8,
    config_json: {},
    content_json: {
      headline: 'Stories Must Be Witnessed.',
      buttonText: 'Contact For Assignments',
      buttonLink: 'mailto:momensameer1998@gmail.com'
    }
  }
];

export default function WarCoveragePage() {
  return (
    <main className="min-h-screen w-full flex flex-col bg-[#050505]">
      <ThemeEngine theme={MOCK_THEME} />
      <SectionRenderer sections={MOCK_SECTIONS} />
    </main>
  );
}
