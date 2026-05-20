'use client';

import React, { useRef } from 'react';
import { BuilderSection } from '@/lib/types';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface FullscreenStorySectionProps {
  section: BuilderSection;
}

export default function FullscreenStorySection({ section }: FullscreenStorySectionProps) {
  const containerRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  
  const { content_json, config_json } = section;
  const caption = content_json?.caption || 'A powerful moment captured in time.';
  const subCaption = content_json?.subCaption || 'Gaza, 2023';
  const imageUrl = content_json?.imageUrl || 'https://images.unsplash.com/photo-1587569106208-d20a3dd911d7?q=80&w=2000&auto=format&fit=crop';
  
  // Parallax subtle effect
  useGSAP(() => {
    if (!containerRef.current || !imageRef.current) return;

    gsap.fromTo(imageRef.current, 
      { yPercent: -15 },
      {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="relative w-full h-[80vh] md:h-screen overflow-hidden bg-black flex items-end">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full overflow-hidden scale-110">
        <img 
          ref={imageRef}
          src={imageUrl} 
          alt={caption} 
          className="w-full h-full object-cover opacity-80"
        />
      </div>

      {/* Cinematic Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
      <div className="absolute inset-0 bg-black/20 z-10" />

      {/* Caption Content */}
      <div className="relative z-20 w-full p-8 md:p-16 lg:p-24 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono text-[10px] md:text-xs text-[var(--gold)] tracking-[0.3em] uppercase mb-4">
            {subCaption}
          </p>
          <h3 className="text-2xl md:text-4xl lg:text-5xl font-serif text-[var(--text-color)] leading-snug font-light">
            "{caption}"
          </h3>
        </motion.div>
      </div>
    </section>
  );
}
