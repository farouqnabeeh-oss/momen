'use strict';
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Film } from 'lucide-react';
import { Skill as SkillType } from '@/lib/types';

interface SkillsProps {
  items: SkillType[];
}

export default function Skills({ items }: SkillsProps) {
  // Sort by display order
  const sortedSkills = [...items].sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0));

  // Chunk skills into two halves for multi-row infinite horizontal scroll
  const halfLength = Math.ceil(sortedSkills.length / 2);
  const firstRow = sortedSkills.slice(0, halfLength);
  const secondRow = sortedSkills.slice(halfLength);

  // Duplicating arrays to ensure seamless infinite scroll marquee
  const firstRowRepeated = [...firstRow, ...firstRow, ...firstRow];
  const secondRowRepeated = [...secondRow, ...secondRow, ...secondRow];

  return (
    <section id="skills" className="py-28 md:py-36 bg-background border-t border-gold/10 overflow-hidden relative">
      {/* Background aesthetic lights */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 bg-gold/3 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-[500px] h-[300px] bg-gold/2 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-20">
        {/* Section Header */}
        <div className="max-w-xl">
          <span className="font-mono text-[10px] md:text-[11px] tracking-[0.35em] text-gold uppercase block mb-3 select-none">
            CREATIVE TOOLKIT
          </span>
          <h2 className="font-serif text-4xl md:text-7xl tracking-tight leading-none text-foreground font-light">
            Technical & Creative <span className="italic text-gold block sm:inline">Aptitude</span>
          </h2>
        </div>
      </div>

      {/* Infinite Horizontal Scroll Marquees */}
      <div className="flex flex-col gap-8 w-full relative select-none">
        
        {/* Ambient Overlay to fade out edges */}
        <div className="absolute left-0 top-0 h-full w-24 md:w-56 bg-gradient-to-r from-background via-background/60 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 h-full w-24 md:w-56 bg-gradient-to-l from-background via-background/60 to-transparent z-10 pointer-events-none" />

        {/* Row 1 - Scroll Left */}
        <div className="flex overflow-x-hidden w-full relative">
          <motion.div
            animate={{ x: [0, -1200] }}
            transition={{
              ease: 'linear',
              duration: 32,
              repeat: Infinity,
            }}
            className="flex flex-nowrap gap-5 whitespace-nowrap py-3"
          >
            {firstRowRepeated.map((skill, index) => (
              <div
                key={`${skill.id}-row1-${index}`}
                className="font-mono text-[11px] md:text-[13px] tracking-[0.2em] text-foreground/80 bg-dark-gray/30 hover:bg-gold/5 border border-gold/10 hover:border-gold/40 hover:text-gold px-8 py-4.5 transition-all duration-500 backdrop-blur-sm cursor-default relative group"
              >
                {/* Tech tape corner notches */}
                <div className="absolute top-0 left-0 w-[3px] h-[3px] border-t border-l border-gold/40 opacity-50 group-hover:opacity-100 group-hover:border-gold transition-all duration-300" />
                <div className="absolute top-0 right-0 w-[3px] h-[3px] border-t border-r border-gold/40 opacity-50 group-hover:opacity-100 group-hover:border-gold transition-all duration-300" />
                <div className="absolute bottom-0 left-0 w-[3px] h-[3px] border-b border-l border-gold/40 opacity-50 group-hover:opacity-100 group-hover:border-gold transition-all duration-300" />
                <div className="absolute bottom-0 right-0 w-[3px] h-[3px] border-b border-r border-gold/40 opacity-50 group-hover:opacity-100 group-hover:border-gold transition-all duration-300" />
                
                {skill.name}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Row 2 - Scroll Right */}
        <div className="flex overflow-x-hidden w-full relative">
          <motion.div
            animate={{ x: [-1200, 0] }}
            transition={{
              ease: 'linear',
              duration: 38,
              repeat: Infinity,
            }}
            className="flex flex-nowrap gap-5 whitespace-nowrap py-3"
          >
            {secondRowRepeated.map((skill, index) => (
              <div
                key={`${skill.id}-row2-${index}`}
                className="font-mono text-[11px] md:text-[13px] tracking-[0.2em] text-foreground/80 bg-dark-gray/30 hover:bg-gold/5 border border-gold/10 hover:border-gold/40 hover:text-gold px-8 py-4.5 transition-all duration-500 backdrop-blur-sm cursor-default relative group"
              >
                {/* Tech tape corner notches */}
                <div className="absolute top-0 left-0 w-[3px] h-[3px] border-t border-l border-gold/40 opacity-50 group-hover:opacity-100 group-hover:border-gold transition-all duration-300" />
                <div className="absolute top-0 right-0 w-[3px] h-[3px] border-t border-r border-gold/40 opacity-50 group-hover:opacity-100 group-hover:border-gold transition-all duration-300" />
                <div className="absolute bottom-0 left-0 w-[3px] h-[3px] border-b border-l border-gold/40 opacity-50 group-hover:opacity-100 group-hover:border-gold transition-all duration-300" />
                <div className="absolute bottom-0 right-0 w-[3px] h-[3px] border-b border-r border-gold/40 opacity-50 group-hover:opacity-100 group-hover:border-gold transition-all duration-300" />
                
                {skill.name}
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-20 flex flex-col sm:flex-row items-center justify-between gap-4 select-none">
        <div className="flex items-center space-x-2 text-[10px] tracking-widest font-mono text-gold/60">
          <Film className="w-3.5 h-3.5 text-gold animate-pulse" />
          <span>PRODUCTION-READY EXPERTISE</span>
        </div>
        <div className="flex items-center space-x-2 text-[10px] tracking-widest font-mono text-gold/60">
          <Cpu className="w-3.5 h-3.5 text-gold animate-spin-slow" />
          <span>SCROLLABLE & INTERACTIVE SKILLS</span>
        </div>
      </div>
    </section>
  );
}
