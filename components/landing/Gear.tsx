'use strict';
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Aperture, Sliders } from 'lucide-react';
import { Gear as GearType } from '@/lib/types';

interface GearProps {
  items: GearType[];
}

export default function Gear({ items }: GearProps) {
  // Sort gear by display order
  const sortedGear = [...items].sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0));

  // Separate gear into categories
  const cameras = sortedGear.filter((g) => g.category === 'camera');
  const lenses = sortedGear.filter((g) => g.category === 'lens');
  const stabilizersAndAudio = sortedGear.filter((g) => g.category === 'other');

  const categories = [
    {
      kitCode: 'SYS-A // IMAGING',
      title: 'Cameras & Rigs',
      icon: <Camera className="w-5 h-5 text-gold" />,
      items: cameras,
      description: 'Primary and secondary cinema-grade recording bodies.',
    },
    {
      kitCode: 'SYS-B // OPTICS',
      title: 'Lenses & Glass',
      icon: <Aperture className="w-5 h-5 text-gold" />,
      items: lenses,
      description: 'High-speed cinema prime and zoom lenses.',
    },
    {
      kitCode: 'SYS-C // STABILIZATION',
      title: 'Sound & Balance',
      icon: <Sliders className="w-5 h-5 text-gold" />,
      items: stabilizersAndAudio,
      description: 'Precision stabilizers, audio captures, and drone units.',
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const columnVariants = {
    hidden: { opacity: 0, y: 30 },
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
    <section id="gear" className="py-28 md:py-36 bg-background border-t border-gold/10 relative overflow-hidden">
      {/* Background Projector light */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-gold/2 rounded-full filter blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gold/3 rounded-full filter blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="mb-20 md:mb-28 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-xl">
            <span className="font-mono text-[10px] md:text-[11px] tracking-[0.35em] text-gold uppercase block mb-3 select-none">
              PRODUCTION EQUIPMENT
            </span>
            <h2 className="font-serif text-4xl md:text-7xl tracking-tight leading-none text-foreground font-light">
              Cinema Gear & <span className="italic text-gold block sm:inline">Equipment</span>
            </h2>
          </div>
          <p className="font-sans text-foreground/60 max-w-sm text-sm tracking-wide leading-relaxed font-light">
            Professional camera bodies, high-speed prime glass, stabilization devices, and precision spatial audio recorders.
          </p>
        </div>

        {/* Technical Blueprint Schematics Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              variants={columnVariants}
              className="bg-dark-gray/25 border border-gold/10 hover:border-gold/30 p-8 md:p-10 flex flex-col justify-between transition-all duration-500 group relative overflow-hidden select-none"
            >
              {/* Internal ambient card shine */}
              <div className="absolute -inset-[100px] bg-[radial-gradient(circle_at_center,rgba(200,169,110,0.06)_0%,transparent_60%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              
              {/* Tech specifications label block */}
              <div className="absolute top-0 right-0 p-2 font-mono text-[8px] tracking-widest text-gold/30 group-hover:text-gold/50 transition-colors select-none">
                {cat.kitCode}
              </div>

              <div>
                {/* Column Top Shutter Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 border border-gold/15 group-hover:border-gold/40 bg-dark-gray/60 transition-all duration-500 flex items-center justify-center">
                    {cat.icon}
                  </div>
                  <h3 className="font-serif text-xl md:text-2xl text-foreground font-medium group-hover:text-gold transition-colors duration-300">
                    {cat.title}
                  </h3>
                </div>
                
                <p className="font-sans text-foreground/50 text-[12px] leading-relaxed mb-8 tracking-wide font-light">
                  {cat.description}
                </p>

                {/* List Blueprint Items */}
                <ul className="space-y-4 font-mono text-[12px] tracking-wider text-foreground/80">
                  {cat.items.length > 0 ? (
                    cat.items.map((item, itemIdx) => {
                      const listNum = String(itemIdx + 1).padStart(2, '0');
                      return (
                        <li key={item.id} className="flex items-start gap-3 group/li">
                          <span className="text-gold/50 text-[10px] mt-[3px] font-mono group-hover/li:text-gold transition-colors">
                            {listNum}
                          </span>
                          <span className="group-hover/li:text-gold transition-colors duration-300 leading-relaxed font-light">
                            {item.name}
                          </span>
                        </li>
                      );
                    })
                  ) : (
                    <li className="text-foreground/30 italic text-xs">No devices added.</li>
                  )}
                </ul>
              </div>

              {/* Technical blueprints edge marks */}
              <div className="w-full h-[1px] bg-gradient-to-r from-gold/0 via-gold/10 to-gold/0 mt-8 group-hover:via-gold/30 transition-all duration-500" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
