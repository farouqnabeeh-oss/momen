'use strict';
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Film, ArrowDownRight, Compass } from 'lucide-react';

interface HeroProps {
  name: string;
  title: string;
  bio: string;
}

export default function Hero({ name, title, bio }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background px-6 pt-24 pb-20">
      {/* 1. Cinematic Ambient Projector Lamp & Atmospheric Blur */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(200,169,110,0.06)_0%,transparent_60%)] pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-gold/5 rounded-full filter blur-[150px] pointer-events-none animate-pulse duration-[8000ms]" />
      
      {/* 2. Interactive Camera Viewfinder Framing Overlay */}
      <div className="absolute inset-5 md:inset-10 border border-gold/10 pointer-events-none z-20">
        {/* Shutter Telemetry Details in Corners */}
        <div className="absolute top-4 left-4 font-mono text-[9px] tracking-[0.2em] text-gold/50 hidden sm:flex items-center gap-2 select-none">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
          <span>REC 4K</span>
        </div>
        <div className="absolute top-4 right-4 font-mono text-[9px] tracking-[0.2em] text-gold/50 hidden sm:block select-none">
          <span>24 FPS</span>
        </div>
        <div className="absolute bottom-4 left-4 font-mono text-[9px] tracking-[0.2em] text-gold/50 hidden sm:block select-none">
          <span>ISO 800 / 180° SHUTTER</span>
        </div>
        <div className="absolute bottom-4 right-4 font-mono text-[9px] tracking-[0.2em] text-gold/50 hidden sm:block select-none">
          <span>TC 00:19:98:21</span>
        </div>

        {/* Viewfinder Corner Crop Marks */}
        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-gold/40" />
        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-gold/40" />
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-gold/40" />
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-gold/40" />
      </div>

      {/* Decorative vertical film sprocket strip simulation on screen edges */}
      <div className="absolute left-16 top-0 h-full w-[1px] bg-gradient-to-b from-transparent via-gold/10 to-transparent hidden lg:block" />
      <div className="absolute right-16 top-0 h-full w-[1px] bg-gradient-to-b from-transparent via-gold/10 to-transparent hidden lg:block" />

      <div className="max-w-5xl mx-auto text-center z-10 flex flex-col items-center relative">
        
        {/* Directors Cut Header Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center space-x-2 border border-gold/20 px-4 py-1.5 mb-8 bg-dark-gray/40 backdrop-blur-md relative"
        >
          <span className="absolute -inset-[1px] bg-gradient-to-r from-gold/0 via-gold/20 to-gold/0 rounded-none pointer-events-none" />
          <Film className="w-3.5 h-3.5 text-gold animate-spin-slow" />
          <span className="font-mono text-[10px] tracking-[0.3em] text-gold uppercase">
            FILMMAKER / PALESTINE
          </span>
        </motion.div>

        {/* Big Cinematic Display Name */}
        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-5xl sm:text-7xl md:text-[90px] lg:text-[110px] tracking-tight leading-none mb-6 relative select-none"
        >
          <span className="block font-light text-foreground tracking-tight drop-shadow-[0_10px_20px_rgba(0,0,0,0.4)]">
            {name}
          </span>
        </motion.h1>

        {/* Cinematic Golden Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif italic text-gold text-2xl sm:text-3xl md:text-4xl tracking-wide mb-8 font-light"
        >
          {title}
        </motion.p>

        {/* Sleek description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl text-[14px] sm:text-[16px] leading-relaxed text-foreground/80 font-sans tracking-wide mb-12 font-light"
        >
          {bio}
        </motion.p>

        {/* Modern Glassmorphic Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-5 justify-center w-full max-w-sm sm:max-w-none"
        >
          <a
            href="#experience"
            className="group flex items-center justify-center gap-3 bg-gold hover:bg-transparent text-background hover:text-gold px-10 py-4.5 font-mono text-[12px] tracking-[0.25em] uppercase font-bold transition-all duration-500 shadow-[0_4px_25px_rgba(200,169,110,0.15)] border border-gold hover:shadow-[0_0_20px_rgba(200,169,110,0.2)] rounded-none"
          >
            <span>Explore Works</span>
            <Compass className="w-4 h-4 transition-transform duration-500 group-hover:rotate-90" />
          </a>
          
          <a
            href="#contact"
            className="group flex items-center justify-center gap-3 border border-gold/25 hover:border-gold bg-dark-gray/30 hover:bg-gold/5 px-10 py-4.5 font-mono text-[12px] tracking-[0.25em] uppercase text-foreground hover:text-gold transition-all duration-500 rounded-none backdrop-blur-sm"
          >
            <span>Inquire Project</span>
            <ArrowDownRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1" />
          </a>
        </motion.div>
      </div>

      {/* Down Scroll Indicator with elegant micro-line */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 3, delay: 1 }}
        className="absolute bottom-12 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer pointer-events-none z-20"
      >
        <span className="font-mono text-[8px] tracking-[0.4em] text-gold/60 uppercase">Run Showreel</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gold/60 to-transparent" />
      </motion.div>
    </section>
  );
}
