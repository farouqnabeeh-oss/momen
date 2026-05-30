'use client';

import React from 'react';
import Link from 'next/link';
import { Camera, Video, Plane, Share2, MonitorSmartphone } from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
  { id: 'photography', title: 'Photography', icon: Camera, slug: 'photography' },
  { id: 'videography', title: 'Videography', icon: Video, slug: 'videography' },
  { id: 'drone-pilot', title: 'Drone Pilot', icon: Plane, slug: 'drone-pilot' },
  { id: 'social-media', title: 'Social Media Design', icon: Share2, slug: 'social-media-design' },
  { id: 'web-design', title: 'Website Design & Development', icon: MonitorSmartphone, slug: 'web-design' },
];

export default function ServicesGrid() {
  return (
    <section id="expertise" className="relative py-32 bg-background flex flex-col items-center justify-center px-6 min-h-[60vh] overflow-hidden border-b border-[var(--border-tone)]">
      
      {/* Extremely subtle background texture */}
      <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/7/76/1k_Dissolve_Noise_Texture.png')] opacity-[0.02] mix-blend-overlay pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center">
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-2xl md:text-4xl font-serif text-foreground tracking-[0.3em] uppercase mb-20 text-center font-light flex items-center gap-6"
        >
          <span className="w-12 h-[1px] bg-[var(--border-tone)] hidden md:block" />
          <span>Expertise</span>
          <span className="w-12 h-[1px] bg-[var(--border-tone)] hidden md:block" />
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 w-full border-t border-[var(--border-tone)]">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 1, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="border-b lg:border-b-0 lg:border-r border-[var(--border-tone)] last:border-r-0"
            >
              <Link 
                href={`/${service.slug}`}
                className="group flex flex-col items-center justify-center p-12 h-full min-h-[280px] bg-transparent hover:bg-foreground/[0.01] transition-colors duration-700 relative overflow-hidden"
              >
                {/* Subtle Hover Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                
                <service.icon className="w-8 h-8 md:w-10 md:h-10 text-foreground/40 group-hover:text-gold mb-8 transition-colors duration-500 stroke-[1]" />
                
                <span className="font-sans text-[10px] md:text-xs text-center text-foreground/70 uppercase tracking-[0.2em] group-hover:text-foreground transition-colors duration-500">
                  {service.title}
                </span>
                
                {/* Reveal arrow on hover */}
                <div className="absolute bottom-6 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 text-gold text-lg font-light">
                  ↓
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
