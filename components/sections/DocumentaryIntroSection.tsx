'use client';

import React from 'react';
import { BuilderSection } from '@/lib/types';
import { motion } from 'framer-motion';

interface DocumentaryIntroSectionProps {
  section: BuilderSection;
}

export default function DocumentaryIntroSection({ section }: DocumentaryIntroSectionProps) {
  const { content_json, config_json } = section;
  const headline = content_json?.headline || 'The Story Behind the Lens';
  const paragraph1 = content_json?.paragraph1 || 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.';
  const paragraph2 = content_json?.paragraph2 || 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.';
  const imageUrl = content_json?.imageUrl || 'https://images.unsplash.com/photo-1541887856402-4b2a8f8dffcf?q=80&w=800&auto=format&fit=crop';
  
  // allow reversing the layout direction
  const reverse = config_json?.reverseLayout || false;

  return (
    <section className="py-32 px-6 md:px-12 lg:px-24 bg-background">
      <div className={`max-w-7xl mx-auto flex flex-col gap-16 lg:gap-24 items-center ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}>
        
        {/* Text Content */}
        <div className="flex-1 space-y-10">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif text-[var(--text-color)] leading-tight"
          >
            {headline}
          </motion.h2>
          
          <div className="space-y-6 max-w-xl">
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-base md:text-lg text-[var(--text-color)]/80 font-sans font-light leading-relaxed"
            >
              {paragraph1}
            </motion.p>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1, delay: 0.3 }}
              className="text-base md:text-lg text-[var(--text-color)]/60 font-sans font-light leading-relaxed"
            >
              {paragraph2}
            </motion.p>
          </div>
        </div>

        {/* Image / Visual Content */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="flex-1 w-full"
        >
          <div className="relative aspect-[3/4] md:aspect-square lg:aspect-[4/5] w-full overflow-hidden border border-[var(--gold)]/20 p-2">
            <img 
              src={imageUrl} 
              alt={headline} 
              className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-1000"
            />
            {/* Cinematic corners */}
            <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-[var(--gold)]/50" />
            <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-[var(--gold)]/50" />
          </div>
        </motion.div>
        
      </div>
    </section>
  );
}
