'use strict';
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Film, Briefcase, Play, Calendar } from 'lucide-react';
import { Experience as ExperienceType } from '@/lib/types';

interface ExperienceProps {
  items: ExperienceType[];
}

export default function Experience({ items }: ExperienceProps) {
  // Sort items by display_order, then by created_at or id
  const sortedItems = [...items].sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0));

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as any,
      },
    },
  };

  return (
    <section id="experience" className="py-28 md:py-36 bg-background border-t border-gold/10 relative overflow-hidden">
      {/* Dynamic ambient lights */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold/3 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-[500px] h-[500px] bg-gold/2 rounded-full filter blur-[150px] pointer-events-none" />

      {/* Decorative Cinematic Overlay Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_80%,rgba(0,0,0,0.5))] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="mb-20 md:mb-28 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-xl">
            <span className="font-mono text-[10px] md:text-[11px] tracking-[0.35em] text-gold uppercase block mb-3 select-none">
              DIRECTOR'S ARCHIVE
            </span>
            <h2 className="font-serif text-4xl md:text-7xl tracking-tight leading-none text-foreground font-light">
              Field & Editorial <span className="italic text-gold block sm:inline">Experience</span>
            </h2>
          </div>
          <p className="font-sans text-foreground/60 max-w-sm text-sm tracking-wide leading-relaxed font-light">
            Documenting historic transitions, human resilience, and profound narratives across conflict zones and global media organizations.
          </p>
        </div>

        {/* Storyboard Film Reel / Vertical Timeline Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="relative border-l border-gold/15 ml-2 md:ml-8 space-y-12"
        >
          {sortedItems.map((item, index) => {
            const sceneNumber = String(index + 1).padStart(2, '0');

            return (
              <motion.div
                key={item.id}
                variants={cardVariants}
                className="relative pl-6 md:pl-12 group"
              >
                {/* Timeline Connector Shutter Ring */}
                <div className="absolute -left-[6px] top-1.5 w-3 h-3 bg-background border border-gold/40 rounded-none group-hover:bg-gold group-hover:border-gold transition-colors duration-500 flex items-center justify-center">
                  <div className="w-1 h-1 bg-transparent group-hover:bg-background transition-colors duration-500 rounded-none" />
                </div>

                {/* Elegant Storyboard Card Container */}
                <div className="bg-dark-gray/25 hover:bg-dark-gray/45 border border-gold/5 hover:border-gold/25 p-8 md:p-10 transition-all duration-500 relative flex flex-col md:flex-row md:items-start justify-between gap-8 overflow-hidden select-none">
                  
                  {/* Subtle Film Strip Pattern Accent (Top) */}
                  <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-gold/0 via-gold/20 to-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  
                  {/* Left Column: Telemetry & Core Info */}
                  <div className="flex-grow max-w-3xl">
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span className="font-mono text-[9px] tracking-widest text-gold bg-gold/5 border border-gold/20 px-2.5 py-0.5 uppercase">
                        SCENE {sceneNumber}
                      </span>
                      <span className="font-mono text-[10px] tracking-wider text-foreground/50 flex items-center gap-1.5">
                        <Calendar className="w-3 h-3 text-gold/60" />
                        {item.year || 'Present'}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl md:text-3xl text-gold font-medium mb-3 group-hover:text-foreground transition-colors duration-300">
                      {item.company}
                    </h3>
                    
                    <p className="font-sans text-foreground/80 text-[13px] leading-relaxed font-light tracking-wide max-w-2xl">
                      {item.role}
                    </p>
                  </div>

                  {/* Right Column: Mini Action Shutter */}
                  <div className="flex-shrink-0 flex items-center md:self-center">
                    <div className="w-12 h-12 border border-gold/10 group-hover:border-gold/30 bg-dark-gray/60 group-hover:bg-gold/10 flex items-center justify-center transition-all duration-500 rounded-none">
                      <Play className="w-4 h-4 text-gold/40 group-hover:text-gold transition-colors duration-500 fill-transparent group-hover:fill-gold/10" />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
