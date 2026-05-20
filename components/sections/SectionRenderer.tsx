import React from 'react';
import { BuilderSection } from '@/lib/types';
import HeroVideoSection from './HeroVideoSection';
import CinematicHeroSection from './CinematicHeroSection';
import MasonryGallerySection from './MasonryGallerySection';
import DocumentaryIntroSection from './DocumentaryIntroSection';
import FullscreenStorySection from './FullscreenStorySection';
import TimelineExperienceSection from './TimelineExperienceSection';
import StatisticsSection from './StatisticsSection';
import EquipmentShowcaseSection from './EquipmentShowcaseSection';
import CinematicCTASection from './CinematicCTASection';

interface SectionRendererProps {
  sections: BuilderSection[];
}

export default function SectionRenderer({ sections }: SectionRendererProps) {
  if (!sections || sections.length === 0) {
    return null;
  }

  // Ensure sections are sorted by display_order
  const sortedSections = [...sections].sort((a, b) => a.display_order - b.display_order);

  return (
    <div className="flex flex-col w-full">
      {sortedSections.map((section) => {
        switch (section.type) {
          case 'hero-video':
            return <HeroVideoSection key={section.id} section={section} />;
          case 'cinematic-hero':
            return <CinematicHeroSection key={section.id} section={section} />;
          case 'masonry-gallery':
            return <MasonryGallerySection key={section.id} section={section} />;
          case 'split-intro':
            return <DocumentaryIntroSection key={section.id} section={section} />;
          case 'fullscreen-story':
            return <FullscreenStorySection key={section.id} section={section} />;
          case 'timeline':
            return <TimelineExperienceSection key={section.id} section={section} />;
          case 'statistics':
            return <StatisticsSection key={section.id} section={section} />;
          case 'equipment':
            return <EquipmentShowcaseSection key={section.id} section={section} />;
          case 'cta':
            return <CinematicCTASection key={section.id} section={section} />;
          // Fallback for unsupported section types
          default:
            return (
              <div key={section.id} className="p-8 border border-dashed border-zinc-800 text-center text-zinc-500">
                Unsupported section type: {section.type}
              </div>
            );
        }
      })}
    </div>
  );
}
