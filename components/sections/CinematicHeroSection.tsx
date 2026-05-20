import React from 'react';
import { BuilderSection } from '@/lib/types';

interface CinematicHeroSectionProps {
  section: BuilderSection;
}

export default function CinematicHeroSection({ section }: CinematicHeroSectionProps) {
  const { config_json, content_json } = section;
  const title = content_json?.title || 'Cinematic Title';
  const description = content_json?.description || 'Immersive storytelling experience.';
  const imageUrl = content_json?.imageUrl || '';
  
  return (
    <section className="relative w-full min-h-[80vh] flex items-center bg-[#0a0a0a]">
      {imageUrl && (
        <div 
          className="absolute inset-0 z-0 opacity-40 bg-cover bg-center"
          style={{ backgroundImage: `url(${imageUrl})` }}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent z-10" />
      
      <div className="container mx-auto px-6 relative z-20">
        <div className="max-w-3xl">
          <h2 className="text-4xl md:text-6xl font-serif text-[#c8a96e] mb-4">
            {title}
          </h2>
          <p className="text-xl text-[#f0ece4] opacity-90 leading-relaxed font-sans">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
