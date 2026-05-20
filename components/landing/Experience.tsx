'use strict';
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Film, Milestone, Calendar, ArrowRight } from 'lucide-react';
import { Experience as ExperienceType } from '@/lib/types';
import Link from 'next/link';

interface ExperienceProps {
  items: ExperienceType[];
}

export default function Experience({ items }: ExperienceProps) {
  // Safe sort of experiences based on ordering index or year
  const sortedItems = [...items].sort((a, b) => (a.display_order || 0) - (b.display_order || 0));

  return (
    <section id="experience" className="py-24 bg-background relative overflow-hidden px-6 select-none">
      {/* Cinematic grid overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(200,169,110,0.03)_0%,transparent_50%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Cinematic Section Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <div className="flex items-center space-x-2 border border-gold/15 px-3 py-1 bg-dark-gray/30 mb-4">
            <Film className="w-3 h-3 text-gold animate-pulse" />
            <span className="font-mono text-[9px] tracking-[0.3em] text-gold uppercase">
              DIRECTOR'S ARCHIVE
            </span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl text-foreground font-light tracking-wide uppercase">
            Field & Editorial <span className="font-serif italic text-gold">Experience</span>
          </h2>
          <p className="font-sans text-foreground/50 text-xs md:text-sm tracking-wide max-w-xl mt-3 font-light">
            documenting human stories and capture high-fidelity conflict zone footage across regional networks and agencies.
          </p>
        </div>

        {/* Cinematic List Layout */}
        <div className="flex flex-col gap-10">
          {sortedItems.map((item, index) => {
            const hasImage = !!item.image_url;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: 'easeOut' }}
                className="group relative bg-dark-gray/25 border border-gold/10 hover:border-gold/20 p-6 md:p-8 transition-all duration-500 backdrop-blur-sm"
              >
                {/* Widescreen Film Card Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  
                  {/* Left Column: Widescreen Cinematic Image View (only if image_url is provided) */}
                  {hasImage && (
                    <div className="lg:col-span-4 w-full">
                      <div className="relative border border-gold/10 p-1.5 bg-black/40 aspect-[16/10] overflow-hidden group">
                        {/* Film cropping marks */}
                        <div className="absolute top-1 left-1 w-2.5 h-2.5 border-t border-l border-gold/40" />
                        <div className="absolute top-1 right-1 w-2.5 h-2.5 border-t border-r border-gold/40" />
                        <div className="absolute bottom-1 left-1 w-2.5 h-2.5 border-b border-l border-gold/40" />
                        <div className="absolute bottom-1 right-1 w-2.5 h-2.5 border-b border-r border-gold/40" />

                        <div className="absolute top-3 left-3 z-10 flex items-center gap-1 font-mono text-[7px] text-white/90 bg-black/60 px-1.5 py-0.5 select-none border border-white/5">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
                          <span>SCENE {index + 1}</span>
                        </div>

                        {/* Image element */}
                        <img
                          src={item.image_url}
                          alt={item.company}
                          className="w-full h-full object-cover grayscale brightness-95 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 pointer-events-none"
                        />
                        <div className="absolute inset-0 bg-gold/5 mix-blend-color pointer-events-none" />
                      </div>
                    </div>
                  )}

                  {/* Right Column: Dynamic Text metadata description (adapts col-span dynamically) */}
                  <div className={`${hasImage ? 'lg:col-span-8' : 'lg:col-span-12'} flex flex-col justify-center`}>
                    {/* Top Company Row */}
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gold/10 pb-4 mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full border border-gold/15 bg-gold/5 flex items-center justify-center text-gold">
                          <Milestone className="w-3.5 h-3.5" />
                        </div>
                        <div>
                          <h3 className="font-serif text-lg md:text-xl text-foreground font-light group-hover:text-gold transition-colors duration-300">
                            {item.company}
                          </h3>
                        </div>
                      </div>

                      {/* Year badge */}
                      <div className="flex items-center gap-2 bg-gold/5 border border-gold/15 px-3 py-1 font-mono text-[9px] text-gold tracking-widest uppercase">
                        <Calendar className="w-3 h-3" />
                        <span>{item.year}</span>
                      </div>
                    </div>

                    {/* Role Description */}
                    <p className="text-[13px] sm:text-[14px] leading-relaxed text-foreground/80 font-sans font-light tracking-wide mb-6">
                      {item.role}
                    </p>

                    {/* Link to dynamic page */}
                    <Link href="/war-coverage" className="inline-flex items-center gap-2 px-6 py-3 border border-gold/30 hover:border-gold text-gold text-xs font-mono tracking-widest uppercase hover:bg-gold/5 transition-colors self-start">
                      <span>View Experience</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
