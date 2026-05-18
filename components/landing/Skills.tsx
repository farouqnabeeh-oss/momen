'use strict';
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Award, Compass, Eye, Heart } from 'lucide-react';
import { Skill } from '@/lib/types';

interface SkillsProps {
  items: Skill[];
}

export default function Skills({ items }: SkillsProps) {
  // Sort skills
  const sortedItems = [...items].sort((a, b) => (a.display_order || 0) - (b.display_order || 0));

  return (
    <section id="skills" className="py-24 bg-dark-gray/20 border-t border-b border-gold/5 relative px-6 select-none">
      {/* Background radial spotlight */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(200,169,110,0.02)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Cinematic Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center space-x-2 border border-gold/15 px-3 py-1 bg-dark-gray/30 mb-4">
            <Award className="w-3 h-3 text-gold animate-pulse" />
            <span className="font-mono text-[9px] tracking-[0.3em] text-gold uppercase">
              TECHNICAL ABILITIES
            </span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl text-foreground font-light tracking-wide uppercase">
            Key <span className="font-serif italic text-gold">Competencies</span>
          </h2>
          <p className="font-sans text-foreground/50 text-xs md:text-sm tracking-wide max-w-xl mt-3 font-light">
            Creative capabilities and software standards utilized during post-production workflow, recording, and media strategy.
          </p>
        </div>

        {/* Skill tags list wrapper */}
        <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
          {sortedItems.map((skill, index) => (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.04 }}
              className="group relative border border-gold/15 bg-background hover:border-gold hover:shadow-[0_0_15px_rgba(200,169,110,0.1)] px-5 py-3 transition-all duration-300 backdrop-blur-sm select-none"
            >
              {/* Corner accent micro-line */}
              <div className="absolute top-0 right-0 w-1 h-1 border-t border-r border-gold/30 group-hover:border-gold" />
              
              <div className="flex items-center space-x-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-gold/40 group-hover:bg-gold transition-colors duration-300" />
                <span className="font-mono text-[11px] tracking-widest text-foreground/80 group-hover:text-foreground transition-colors duration-300 uppercase">
                  {skill.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
