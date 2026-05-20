'use client';

import React, { useRef } from 'react';
import { BuilderSection } from '@/lib/types';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface HeroVideoSectionProps {
  section: BuilderSection;
}

export default function HeroVideoSection({ section }: HeroVideoSectionProps) {
  const containerRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  
  const { config_json, content_json } = section;
  const title = content_json?.title || 'Cinematic Title';
  const subtitle = content_json?.subtitle || '';
  const videoUrl = content_json?.videoUrl || '';
  const imageUrl = content_json?.imageUrl || '';
  const overlayOpacity = config_json?.overlayOpacity ?? 0.6;

  // GSAP slow zoom and parallax effect on the background media
  useGSAP(() => {
    if (!containerRef.current || !mediaRef.current) return;

    gsap.to(mediaRef.current, {
      yPercent: 30, // Parallax down as we scroll down
      scale: 1.15,  // Slow zoom effect
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      }
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="relative w-full h-screen overflow-hidden bg-black select-none">
      {/* Background Media Container */}
      <div ref={mediaRef} className="absolute inset-0 w-full h-full scale-105 origin-center">
        {videoUrl ? (
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="w-full h-full object-cover"
          >
            <source src={videoUrl} type="video/mp4" />
          </video>
        ) : imageUrl ? (
          <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-zinc-900" />
        )}
      </div>
      
      {/* Cinematic Dark Overlay */}
      <div 
        className="absolute inset-0 bg-black z-10" 
        style={{ opacity: overlayOpacity }}
      />
      {/* Gradient for bottom fade */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center justify-center w-full h-full px-6 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-[var(--text-color)] mb-6 leading-[1.1] max-w-5xl"
        >
          {title}
        </motion.h1>
        
        {subtitle && (
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, ease: 'easeOut', delay: 1 }}
            className="text-lg md:text-2xl text-[var(--text-color)]/70 font-sans max-w-2xl font-light tracking-wide uppercase text-[11px] md:text-[13px]"
          >
            {subtitle}
          </motion.p>
        )}
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-[var(--text-color)]/50"
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
