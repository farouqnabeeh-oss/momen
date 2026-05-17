'use strict';
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { Education as EducationType } from '@/lib/types';

interface EducationProps {
  items: EducationType[];
}

export default function Education({ items }: EducationProps) {
  // Sort items by display order, then by date if needed
  const sortedEdu = [...items].sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0));

  return (
    <section id="education" className="py-28 md:py-36 bg-background border-t border-gold/10 relative overflow-hidden">
      {/* Background light overlay */}
      <div className="absolute top-1/4 left-1/3 w-[300px] h-[300px] bg-gold/2 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-24 select-none">
          <div className="w-12 h-12 border border-gold/15 bg-dark-gray/40 flex items-center justify-center mx-auto mb-6 transition-all duration-500">
            <GraduationCap className="w-5 h-5 text-gold" />
          </div>
          <span className="font-mono text-[10px] md:text-[11px] tracking-[0.35em] text-gold uppercase block mb-3">
            ACADEMIC CREDENTIALS
          </span>
          <h2 className="font-serif text-4xl md:text-[55px] tracking-tight text-foreground font-light leading-none">
            Education & <span className="italic text-gold">Credentials</span>
          </h2>
        </div>

        {/* Timeline container */}
        <div className="relative border-l border-gold/15 pl-8 md:pl-12 ml-4 md:ml-8 space-y-12 select-none">
          {sortedEdu.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: index * 0.15 }}
              className="relative group"
            >
              {/* Timeline indicator node */}
              <div className="absolute -left-[41px] md:-left-[57px] top-1.5 w-6 h-6 rounded-none bg-background border border-gold/30 flex items-center justify-center group-hover:border-gold group-hover:bg-gold/10 transition-all duration-500">
                <div className="w-1.5 h-1.5 bg-gold group-hover:scale-125 transition-transform duration-500" />
              </div>

              {/* Blueprint styled Card Container */}
              <div className="bg-dark-gray/25 border border-gold/5 group-hover:border-gold/20 p-6 md:p-8 transition-all duration-500 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[3px] h-full bg-gold/20 group-hover:bg-gold transition-colors duration-500" />
                
                {/* Year tag */}
                <span className="inline-block font-mono text-[10px] md:text-[11px] tracking-widest text-gold mb-3.5 uppercase">
                  {edu.year_start} – {edu.year_end || 'Present'}
                </span>

                {/* Degree / Field */}
                <h3 className="font-serif text-2xl md:text-3xl text-foreground font-light mb-2 group-hover:text-gold transition-colors duration-300">
                  {edu.field}
                </h3>

                {/* Institution */}
                <p className="font-sans text-foreground/60 text-sm tracking-wide font-light">
                  {edu.institution}
                </p>
              </div>
            </motion.div>
          ))}

          {sortedEdu.length === 0 && (
            <div className="text-center py-8 text-foreground/30 italic text-sm font-light">
              No education records listed yet.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
