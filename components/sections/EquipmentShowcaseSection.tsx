'use client';

import React, { useRef } from 'react';
import { BuilderSection } from '@/lib/types';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Camera, Video, Mic } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface EquipmentShowcaseSectionProps {
  section: BuilderSection;
}

export default function EquipmentShowcaseSection({ section }: EquipmentShowcaseSectionProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { content_json } = section;
  
  const title = content_json?.title || 'Technical Arsenal';
  const equipment = content_json?.equipment || [
    { name: 'Canon R6', type: 'Camera' },
    { name: 'Canon 5D Mark IV', type: 'Camera' },
    { name: 'Sigma 24mm f/1.4', type: 'Lens' },
    { name: 'DJI Ronin RS2 Pro', type: 'Stabilizer' },
  ];

  useGSAP(() => {
    if (!containerRef.current) return;
    
    const items = gsap.utils.toArray('.gear-item', containerRef.current);
    
    gsap.fromTo(items,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-32 bg-[#050505] px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif text-[var(--text-color)] uppercase tracking-widest font-light">
            {title}
          </h2>
          <div className="w-12 h-[1px] bg-[var(--gold)] mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {equipment.map((item: any, i: number) => {
            const Icon = item.type === 'Camera' ? Camera : item.type === 'Lens' ? Video : Mic;
            
            return (
              <div key={i} className="gear-item opacity-0 bg-white/5 border border-white/10 hover:border-[var(--gold)] p-8 flex flex-col items-center justify-center text-center transition-colors duration-500 group">
                <Icon className="w-8 h-8 text-white/40 group-hover:text-[var(--gold)] mb-4 transition-colors duration-500" />
                <h4 className="font-sans text-lg text-white mb-1 group-hover:text-[var(--gold)] transition-colors">{item.name}</h4>
                <span className="font-mono text-[10px] uppercase tracking-widest text-white/50">{item.type}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
