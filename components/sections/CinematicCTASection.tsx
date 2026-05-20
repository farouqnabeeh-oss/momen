'use client';

import React from 'react';
import { BuilderSection } from '@/lib/types';
import { motion } from 'framer-motion';

interface CinematicCTASectionProps {
  section: BuilderSection;
}

export default function CinematicCTASection({ section }: CinematicCTASectionProps) {
  const { content_json } = section;
  
  const headline = content_json?.headline || 'Stories Must Be Witnessed.';
  const buttonText = content_json?.buttonText || 'Contact For Assignments';
  const buttonLink = content_json?.buttonLink || 'mailto:momensameer1998@gmail.com';

  return (
    <section className="relative py-48 bg-black overflow-hidden flex items-center justify-center text-center border-t border-white/5 px-6">
      {/* Ambient glowing orb in background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] md:w-[40vw] md:h-[40vw] bg-[var(--gold)] opacity-5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="text-4xl md:text-6xl lg:text-7xl font-serif text-[var(--gold)] mb-12 leading-tight"
        >
          {headline}
        </motion.h2>

        <motion.a 
          href={buttonLink}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="px-8 py-4 border border-[var(--gold)]/50 text-[var(--text-color)] hover:bg-[var(--gold)] hover:text-black hover:border-[var(--gold)] transition-all duration-500 font-mono uppercase tracking-[0.2em] text-xs"
        >
          {buttonText}
        </motion.a>
      </div>
    </section>
  );
}
