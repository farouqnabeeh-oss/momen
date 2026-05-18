'use strict';
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Film, ArrowDownRight, Compass, Aperture } from 'lucide-react';

interface HeroProps {
  name: string;
  name_ar?: string;
  title: string;
  title_ar?: string;
  bio: string;
  bio_ar?: string;
  photo_url?: string;
}

export default function Hero({ name, title, bio, photo_url }: HeroProps) {
  // High-end placeholder of a professional camera/filmmaker if no image is uploaded yet
  const displayPhoto = photo_url || 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=800&auto=format&fit=crop';

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background px-6 pt-28 pb-20 select-none">
      {/* 1. Cinematic Ambient Projector Lamp & Atmospheric Blur */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(200,169,110,0.05)_0%,transparent_60%)] pointer-events-none" />
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gold/5 rounded-full filter blur-[150px] pointer-events-none animate-pulse duration-[8000ms]" />
      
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

      <div className="max-w-7xl mx-auto w-full z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-16 relative">
        
        {/* Left Column: Bio & Core Info */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left w-full">
          {/* Director's Cut Header Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center space-x-2 border border-gold/20 px-4 py-1.5 mb-6 bg-dark-gray/40 backdrop-blur-md relative"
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
            className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-[85px] tracking-tight leading-none mb-6 relative select-none w-full"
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
            className="font-serif italic text-gold text-xl sm:text-2xl md:text-3xl tracking-wide mb-6 font-light w-full"
          >
            {title}
          </motion.p>

          {/* Sleek description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl text-[14px] sm:text-[16px] leading-relaxed text-foreground/80 font-sans tracking-wide mb-10 font-light"
          >
            {bio}
          </motion.p>

          {/* Modern Glassmorphic Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start w-full max-w-sm sm:max-w-none"
          >
            <a
              href="#experience"
              className="group flex items-center justify-center gap-3 bg-gold hover:bg-transparent text-background hover:text-gold px-8 py-4 font-mono text-[11px] tracking-[0.25em] uppercase font-bold transition-all duration-500 shadow-[0_4px_25px_rgba(200,169,110,0.15)] border border-gold hover:shadow-[0_0_20px_rgba(200,169,110,0.2)] rounded-none"
            >
              <span>Explore Works</span>
              <Compass className="w-4 h-4 transition-transform duration-500 group-hover:rotate-90" />
            </a>
            
            <a
              href="#contact"
              className="group flex items-center justify-center gap-3 border border-gold/25 hover:border-gold bg-dark-gray/30 hover:bg-gold/5 px-8 py-4 font-mono text-[11px] tracking-[0.25em] uppercase text-foreground hover:text-gold transition-all duration-500 rounded-none backdrop-blur-sm"
            >
              <span>Inquire Project</span>
              <ArrowDownRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1" />
            </a>
          </motion.div>
        </div>

        {/* Right Column: Premium Viewfinder Photo Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex justify-center items-center relative w-full px-4"
        >
          {/* Outer glow aura */}
          <div className="absolute w-[80%] h-[80%] rounded-full bg-gold/5 filter blur-[60px] pointer-events-none" />
          {/* Cinematic Shutter Card frame with dynamic breathing, glowing, and tilting animations */}
          <motion.div
            animate={{ 
              y: [0, -12, 0],
              boxShadow: [
                '0 10px 30px rgba(0, 0, 0, 0.5)',
                '0 20px 45px rgba(200, 169, 110, 0.15)',
                '0 10px 30px rgba(0, 0, 0, 0.5)'
              ]
            }}
            transition={{ 
              repeat: Infinity, 
              duration: 5, 
              ease: "easeInOut" 
            }}
            whileHover={{ 
              scale: 1.03,
              rotate: 1.5,
              borderColor: 'rgba(200, 169, 110, 0.4)'
            }}
            className="relative border border-gold/15 bg-dark-gray/35 p-3.5 backdrop-blur-md shadow-2xl transition-all duration-500 w-full max-w-[360px] md:max-w-[400px] cursor-default group"
          >
            {/* Viewfinder ticks on the image border */}
            <div className="absolute top-1.5 left-1.5 w-3 h-3 border-t border-l border-gold/45" />
            <div className="absolute top-1.5 right-1.5 w-3 h-3 border-t border-r border-gold/45" />
            <div className="absolute bottom-1.5 left-1.5 w-3 h-3 border-b border-l border-gold/45" />
            <div className="absolute bottom-1.5 right-1.5 w-3 h-3 border-b border-r border-gold/45" />

            {/* Blinking REC Status inside the picture */}
            <div className="absolute top-6 left-6 z-10 flex items-center gap-1.5 font-mono text-[9px] text-white/90 bg-black/60 px-2 py-1 select-none backdrop-blur-sm border border-white/10">
              <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
              <span>LIVE</span>
            </div>

            {/* Camera Iris Icon top-right */}
            <div className="absolute top-6 right-6 z-10 text-gold/80 bg-black/60 p-1 select-none backdrop-blur-sm border border-white/10">
              <Aperture className="w-3.5 h-3.5 animate-spin-slow" />
            </div>

            {/* Image Wrap */}
            <div className="overflow-hidden relative aspect-[3/4] bg-background">
              <img
                src={displayPhoto}
                alt={name}
                className="w-full h-full object-cover grayscale brightness-95 contrast-105 hover:grayscale-0 hover:scale-105 transition-all duration-[1500ms] ease-out select-none"
                loading="eager"
              />
              {/* Cinematic vertical widescreen crop line overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 pointer-events-none" />
              <div className="absolute inset-0 bg-gold/10 mix-blend-color hover:opacity-0 transition-opacity duration-700 pointer-events-none" />
            </div>

            {/* Photo description tag below */}
            <div className="mt-3 flex items-center justify-between font-mono text-[9px] text-gold/60 uppercase pl-1.5 pr-1.5">
              <span>CAM 01</span>
              <span>LEN 50MM F1.2</span>
              <span>1/48 SEC</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Down Scroll Indicator with elegant micro-line */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 3, delay: 1 }}
        className="absolute bottom-12 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer pointer-events-none z-20"
      >
        <span className="font-mono text-[8px] tracking-[0.4em] text-gold/60 uppercase">
          Run Showreel
        </span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gold/60 to-transparent" />
      </motion.div>
    </section>
  );
}
