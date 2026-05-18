'use strict';
'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wrench, Disc, Radio, Eye } from 'lucide-react';
import { Gear as GearType } from '@/lib/types';

interface GearProps {
  items: GearType[];
}

export default function Gear({ items }: GearProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'camera' | 'lens' | 'other'>('all');

  const categories = [
    { id: 'all', name: 'All Arsenal' },
    { id: 'camera', name: 'Camera Rigs' },
    { id: 'lens', name: 'Lenses & Optics' },
    { id: 'other', name: 'Stabilizer & Audio' },
  ];

  // Filtering
  const filteredGear = items.filter(item => {
    if (activeCategory === 'all') return true;
    return item.category === activeCategory;
  });

  const sortedGear = [...filteredGear].sort((a, b) => (a.display_order || 0) - (b.display_order || 0));

  return (
    <section id="gear" className="py-24 bg-background relative overflow-hidden px-6 select-none">
      {/* Background camera lens focus lines overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(200,169,110,0.01)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center space-x-2 border border-gold/15 px-3 py-1 bg-dark-gray/30 mb-4">
            <Wrench className="w-3 h-3 text-gold animate-pulse" />
            <span className="font-mono text-[9px] tracking-[0.3em] text-gold uppercase">
              PRODUCTION INVENTORY
            </span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl text-foreground font-light tracking-wide uppercase">
            Cinema Gear & <span className="font-serif italic text-gold">Equipment</span>
          </h2>
          <p className="font-sans text-foreground/50 text-xs md:text-sm tracking-wide max-w-xl mt-3 font-light">
            Professional high-end capture bodies, prime cinematic lenses, stabilizers, and wireless recording units.
          </p>
        </div>

        {/* Filter Category Switches */}
        <div className="flex flex-wrap justify-center gap-3 mb-16 max-w-2xl mx-auto">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`font-mono text-[10px] tracking-widest uppercase px-5 py-2.5 transition-all duration-500 rounded-none border outline-none select-none ${
                  isActive
                    ? 'bg-gold border-gold text-background font-semibold'
                    : 'bg-dark-gray/25 border-gold/15 text-foreground/75 hover:text-gold hover:border-gold'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Dynamic Animate Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto min-h-[250px]"
        >
          <AnimatePresence mode="popLayout">
            {sortedGear.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                key={item.id}
                className="group relative bg-dark-gray/10 hover:bg-dark-gray/30 border border-gold/10 hover:border-gold/25 p-5 transition-all duration-300 flex items-center justify-between"
              >
                {/* Visual Camera Focus Grid corner ticks */}
                <div className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-gold/20 group-hover:border-gold" />
                <div className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-gold/20 group-hover:border-gold" />

                <div className="flex items-center space-x-4">
                  {/* Category icon wrapper */}
                  <div className="w-10 h-10 border border-gold/15 bg-background flex items-center justify-center text-gold group-hover:bg-gold/5 transition-colors duration-300">
                    {item.category === 'camera' ? (
                      <Eye className="w-4 h-4 animate-spin-slow" />
                    ) : item.category === 'lens' ? (
                      <Disc className="w-4 h-4 text-gold" />
                    ) : (
                      <Radio className="w-4 h-4 text-gold" />
                    )}
                  </div>
                  
                  <div>
                    <h3 className="font-serif text-sm md:text-base text-foreground font-light group-hover:text-gold transition-colors duration-300">
                      {item.name}
                    </h3>
                    <span className="font-mono text-[8px] tracking-widest text-gold/50 uppercase block mt-0.5">
                      {item.category === 'camera' ? 'Camera' : item.category === 'lens' ? 'Optic Lens' : 'Production Accessory'}
                    </span>
                  </div>
                </div>

                {/* Telemetry metadata numbers */}
                <div className="font-mono text-[9px] text-gold/30 group-hover:text-gold/50 transition-colors duration-300">
                  {String(item.display_order).padStart(2, '0')}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
