'use client';

import React, { useRef } from 'react';
import { BuilderSection } from '@/lib/types';
import { motion, useScroll, useTransform } from 'framer-motion';

interface TimelineExperienceSectionProps {
  section: BuilderSection;
}

export default function TimelineExperienceSection({ section }: TimelineExperienceSectionProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { content_json } = section;
  
  const title = content_json?.title || 'Timeline of Coverage';
  // Fallback data if not provided
  const events = content_json?.events || [
    { year: '2024', role: 'War Coverage & Documentary', company: 'Al-Manara Media' },
    { year: '2023', role: 'Frontline Videographer', company: 'Al Jazeera Mubasher' },
    { year: '2023', role: 'Humanitarian Documentarian', company: 'WHO' },
  ];

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center']
  });

  // Grow a line down the middle
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={containerRef} className="py-32 bg-background relative px-6">
      <div className="max-w-4xl mx-auto relative z-10">
        <h2 className="text-3xl md:text-5xl font-serif text-center text-[var(--text-color)] mb-24 font-light uppercase tracking-wide">
          {title}
        </h2>

        <div className="relative">
          {/* Background faint line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-[var(--gold)]/10 md:-translate-x-1/2" />
          
          {/* Animated active line */}
          <motion.div 
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-[var(--gold)] md:-translate-x-1/2 origin-top"
            style={{ scaleY: lineScale }}
          />

          <div className="flex flex-col gap-16">
            {events.map((event: any, i: number) => {
              const isEven = i % 2 === 0;
              return (
                <div key={i} className={`relative flex flex-col md:flex-row items-start md:items-center ${isEven ? 'md:flex-row-reverse' : ''}`}>
                  
                  {/* Timeline Dot */}
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-background border-2 border-[var(--gold)] md:-translate-x-1/2 z-10 mt-1.5 md:mt-0 shadow-[0_0_10px_var(--gold)]" />

                  {/* Content Box */}
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className={`pl-12 md:pl-0 w-full md:w-1/2 flex ${isEven ? 'md:justify-start md:pl-16' : 'md:justify-end md:pr-16'}`}
                  >
                    <div className="bg-white/5 border border-[var(--gold)]/10 p-6 md:p-8 backdrop-blur-sm hover:border-[var(--gold)]/30 transition-colors w-full group">
                      <span className="font-mono text-sm text-[var(--gold)] tracking-widest block mb-2">{event.year}</span>
                      <h3 className="text-xl md:text-2xl font-serif text-[var(--text-color)] mb-2">{event.company}</h3>
                      <p className="text-sm text-[var(--text-color)]/60 font-sans font-light">{event.role}</p>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
