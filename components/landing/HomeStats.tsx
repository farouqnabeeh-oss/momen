'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const stats = [
  { value: '5+',   label: 'Years of Experience' },
  { value: '15+',  label: 'Media Partners' },
  { value: '500+', label: 'Hours of Footage' },
  { value: '3',    label: 'War Coverage Zones' },
];

export default function HomeStats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-24 bg-background border-t border-b border-[var(--border-tone)]">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-0">
        {stats.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center justify-center py-12 px-4 border-r border-[var(--border-tone)] last:border-r-0 odd:border-b lg:border-b-0"
          >
            <span className="font-serif text-5xl md:text-7xl text-foreground font-light mb-3">{s.value}</span>
            <span className="font-mono text-[9px] md:text-[10px] tracking-[0.25em] text-foreground/40 uppercase text-center">{s.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
