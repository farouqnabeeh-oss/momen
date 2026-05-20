'use client';

import React, { useRef } from 'react';
import { BuilderSection } from '@/lib/types';
import { motion, useInView } from 'framer-motion';

interface StatisticsSectionProps {
  section: BuilderSection;
}

const AnimatedCounter = ({ value, label }: { value: string; label: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <div ref={ref} className="flex flex-col items-center justify-center text-center p-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.5 }}
        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="text-6xl md:text-8xl font-serif text-[var(--gold)] mb-4"
      >
        {value}
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="font-mono text-xs md:text-sm tracking-[0.2em] uppercase text-[var(--text-color)]/70"
      >
        {label}
      </motion.div>
    </div>
  );
};

export default function StatisticsSection({ section }: StatisticsSectionProps) {
  const { content_json } = section;
  
  const stats = content_json?.stats || [
    { value: '5+', label: 'Years Field Experience' },
    { value: '12', label: 'Organizations' },
    { value: '30+', label: 'Documentary Projects' },
  ];

  return (
    <section className="py-24 bg-background border-y border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {stats.map((stat: any, i: number) => (
            <AnimatedCounter key={i} value={stat.value} label={stat.label} />
          ))}
        </div>
      </div>
    </section>
  );
}
