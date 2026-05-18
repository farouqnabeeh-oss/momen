'use strict';
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Milestone, Landmark, Calendar } from 'lucide-react';
import { Education as EducationType } from '@/lib/types';

interface EducationProps {
  items: EducationType[];
}

export default function Education({ items }: EducationProps) {
  // Sort education chronologically by ordering index
  const sortedItems = [...items].sort((a, b) => (a.display_order || 0) - (b.display_order || 0));

  return (
    <section id="education" className="py-24 bg-dark-gray/20 relative overflow-hidden px-6 select-none border-t border-gold/5">
      {/* Background spot */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(200,169,110,0.02)_0%,transparent_50%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <div className="flex items-center space-x-2 border border-gold/15 px-3 py-1 bg-dark-gray/30 mb-4">
            <GraduationCap className="w-3 h-3 text-gold animate-pulse" />
            <span className="font-mono text-[9px] tracking-[0.3em] text-gold uppercase">
              ACADEMIC TIMELINE
            </span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl text-foreground font-light tracking-wide uppercase">
            Education & <span className="font-serif italic text-gold">Background</span>
          </h2>
          <p className="font-sans text-foreground/50 text-xs md:text-sm tracking-wide max-w-xl mt-3 font-light">
            Multimedia technologies, visual storytelling degrees, and key institutional achievements.
          </p>
        </div>

        {/* Timeline Flow */}
        <div className="max-w-4xl mx-auto relative">
          
          {/* Vertical central connection line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-gold/30 via-gold/10 to-transparent transform -translate-x-1/2" />

          {/* Timeline Nodes */}
          <div className="flex flex-col gap-12">
            {sortedItems.map((edu, index) => {
              const isEven = index % 2 === 0;

              return (
                <div key={edu.id} className="relative flex flex-col md:flex-row items-start md:items-center">
                  
                  {/* Central Timeline Badge Dot */}
                  <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 z-20 flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="w-8 h-8 rounded-full border border-gold bg-background flex items-center justify-center text-gold shadow-[0_0_15px_rgba(200,169,110,0.2)]"
                    >
                      <Landmark className="w-3.5 h-3.5" />
                    </motion.div>
                  </div>

                  {/* Left Side Content (English flow: even indexes align left, odd right on desktop) */}
                  <div className={`w-full md:w-1/2 pl-12 md:pl-0 md:pr-12 flex justify-start md:justify-end ${isEven ? '' : 'md:opacity-0 md:pointer-events-none md:absolute'}`}>
                    {isEven && (
                      <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: index * 0.1, ease: 'easeOut' }}
                        className="bg-dark-gray/25 border border-gold/10 hover:border-gold/20 p-6 md:p-8 transition-all duration-300 backdrop-blur-sm w-full max-w-md relative text-left md:text-right"
                      >
                        {/* Interactive focus ticks */}
                        <div className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-gold/25" />
                        <div className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l border-gold/25" />

                        <div className="flex flex-col gap-2">
                          <span className="font-mono text-[9px] text-gold tracking-widest uppercase flex items-center gap-1.5 justify-start md:justify-end">
                            <Calendar className="w-3 h-3" />
                            <span>{edu.year_start} – {edu.year_end || 'Present'}</span>
                          </span>
                          <h3 className="font-serif text-lg text-foreground font-light tracking-wide">
                            {edu.field}
                          </h3>
                          <span className="font-mono text-[10px] tracking-widest text-foreground/50 uppercase">
                            {edu.institution}
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </div>

                  {/* Right Side Content */}
                  <div className={`w-full md:w-1/2 pl-12 md:pl-12 flex justify-start ${!isEven ? '' : 'md:opacity-0 md:pointer-events-none md:absolute'}`}>
                    {!isEven && (
                      <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: index * 0.1, ease: 'easeOut' }}
                        className="bg-dark-gray/25 border border-gold/10 hover:border-gold/20 p-6 md:p-8 transition-all duration-300 backdrop-blur-sm w-full max-w-md relative text-left"
                      >
                        {/* Interactive focus ticks */}
                        <div className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-gold/25" />
                        <div className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-gold/25" />

                        <div className="flex flex-col gap-2">
                          <span className="font-mono text-[9px] text-gold tracking-widest uppercase flex items-center gap-1.5">
                            <Calendar className="w-3 h-3" />
                            <span>{edu.year_start} – {edu.year_end || 'Present'}</span>
                          </span>
                          <h3 className="font-serif text-lg text-foreground font-light tracking-wide">
                            {edu.field}
                          </h3>
                          <span className="font-mono text-[10px] tracking-widest text-foreground/50 uppercase">
                            {edu.institution}
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </div>

                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
