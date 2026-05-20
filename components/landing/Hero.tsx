'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, ArrowRight, Volume2, VolumeX, X, Radio, Eye, Camera, Film, Award } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

interface HeroProps {
  name: string;
  name_ar?: string;
  title: string;
  title_ar?: string;
  bio: string;
  bio_ar?: string;
  photo_url?: string;
}

export default function Hero({ name, name_ar, title, title_ar, bio, bio_ar, photo_url }: HeroProps) {
  const { isRtl } = useLanguage();
  
  // High fidelity default cinematic assets
  const displayPhoto = photo_url || 'https://images.unsplash.com/photo-1579273166629-de99e82937be?q=80&w=2000&auto=format&fit=crop';
  const showreelVideoUrl = 'https://cdn.pixabay.com/vimeo/328238734/smoke-22448.mp4?width=1280&hash=8b5840d421cbabde6461a1b1836a9b40742d4a7c';
  const youtubeShowreelId = 'd866a2xS-04'; // Default YouTube ID for showreel modal

  const [isMuted, setIsMuted] = useState(true);
  const [playModal, setPlayModal] = useState(false);
  const [timecode, setTimecode] = useState('00:00:00:00');

  // Simulated Timecode Generator (24fps)
  useEffect(() => {
    let frames = 0;
    const interval = setInterval(() => {
      frames++;
      const hrs = Math.floor(frames / (24 * 3600)) % 24;
      const mins = Math.floor(frames / (24 * 60)) % 60;
      const secs = Math.floor(frames / 24) % 60;
      const frs = frames % 24;
      
      const format = (n: number) => n.toString().padStart(2, '0');
      setTimecode(`${format(hrs)}:${format(mins)}:${format(secs)}:${format(frs)}`);
    }, 1000 / 24);

    return () => clearInterval(interval);
  }, []);

  const partners = [
    'Al Jazeera Mubasher',
    'World Health Organization',
    'Al-Manara Media',
    'Cinta Gaza Malaysia'
  ];

  const displayName = isRtl && name_ar ? name_ar : name;
  const displayTitle = isRtl && title_ar ? title_ar : title;
  const displayBio = isRtl && bio_ar ? bio_ar : bio;

  // Stats Grid
  const stats = [
    { value: '10+', label: isRtl ? 'سنوات خبرة' : 'Years Experience', icon: Camera },
    { value: '50+', label: isRtl ? 'وثائقيات ومنتجات' : 'Documentaries', icon: Film },
    { value: '12M+', label: isRtl ? 'مشاهدات البث' : 'Broadcast Views', icon: Award }
  ];

  return (
    <section 
      id="hero" 
      className="relative min-h-screen w-full flex flex-col justify-between bg-[#030303] text-white overflow-hidden select-none"
    >
      {/* Dynamic Theme Color Injection for Realtime Dashboard Visual Feedback */}
      <style id="hero-custom-styles" dangerouslySetInnerHTML={{ __html: `
        .gold-glow-text {
          text-shadow: 0 0 40px rgba(200, 169, 110, 0.15);
        }
        .hud-border {
          border-image: linear-gradient(to right, rgba(200, 169, 110, 0.3), rgba(200, 169, 110, 0.05)) 1;
        }
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
      `}} />

      {/* Full-bleed Ambient Cinematic Backdrop */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Main Background Image Fallback */}
        <img 
          src={displayPhoto} 
          alt="Cinematic Backdrop" 
          className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-luminosity scale-105"
        />

        {/* Looping Atmospheric Video Layer */}
        <video
          autoPlay
          loop
          muted={isMuted}
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-35 mix-blend-screen"
        >
          <source src={showreelVideoUrl} type="video/mp4" />
        </video>

        {/* Dynamic Dark Shading Vignetts */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/50 to-black z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-transparent to-black/95 z-10" />
        
        {/* Interactive Ambient Glows */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gold/5 rounded-full filter blur-[120px] opacity-40 animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-gold/3 rounded-full filter blur-[150px] opacity-30 animate-pulse" />
        
        {/* Fine Digital Grid Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:24px_24px] opacity-40 z-20" />
      </div>

      {/* 1. TOP METADATA HUD BAR (Cinematic Tech Specs) */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 pt-28 flex justify-between items-center text-[7px] md:text-[8px] font-mono tracking-[0.3em] text-white/40 uppercase">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping" />
          <Radio className="w-3 h-3 text-gold" />
          <span>LIVE CONTROLLER // GAZA ZONE</span>
        </div>
        <div className="hidden lg:flex items-center gap-6">
          <span>TC: {timecode}</span>
          <span>fps: 24.00</span>
          <span>shut: 180°</span>
          <span>iso: 800</span>
          <span>temp: 5600k</span>
        </div>
        <div className="flex items-center gap-2">
          <Eye className="w-3 h-3 text-gold" />
          <span>SCOPE: 2.39:1 ANAMORPHIC</span>
        </div>
      </div>

      {/* 2. MIDDLE CORE CONTENT (Typography and Primary Callout) */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 flex-grow flex items-center py-12">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Text Info */}
          <div className={`col-span-1 lg:col-span-7 flex flex-col gap-6 md:gap-8 text-left ${isRtl ? 'lg:order-2 text-right' : 'lg:order-1'}`}>
            {/* Subtle Accent Lens Tag */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className={`flex items-center gap-3 font-mono text-[9px] md:text-[10px] tracking-[0.35em] text-gold uppercase ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <span className="w-1.5 h-1.5 bg-gold animate-pulse rounded-full" />
              <span>{isRtl ? 'توثيق الحقيقة السينمائية من قلب الحدث' : 'Independent Cinematic Journalism'}</span>
            </motion.div>

            {/* Majestic Serif Name Stack */}
            <div className="overflow-hidden">
              <motion.h1 
                initial={{ opacity: 0, y: 80 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-[85px] font-light tracking-wide leading-[0.95] text-white gold-glow-text"
              >
                {displayName}
              </motion.h1>
            </div>

            {/* Dramatic Profile Title with coordinates overlay */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className={`flex items-center gap-4 border-l-2 border-gold pl-4 ${isRtl ? 'border-r-2 border-l-0 pr-4 pl-0 justify-end' : ''}`}
            >
              <span className="font-mono text-xs md:text-sm tracking-[0.25em] text-white/90 uppercase font-semibold">
                {displayTitle}
              </span>
            </motion.div>

            {/* Condensed Editorial Narrative Bio */}
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.85 }}
              transition={{ duration: 2, delay: 0.4 }}
              className="font-sans text-xs sm:text-sm md:text-base text-white/70 leading-relaxed font-light max-w-xl tracking-wide"
              dir={isRtl ? 'rtl' : 'ltr'}
            >
              {displayBio}
            </motion.p>

            {/* Stats Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.5, delay: 0.6 }}
              className={`grid grid-cols-3 gap-4 border-y border-white/10 py-6 max-w-lg ${isRtl ? 'direction-rtl text-right' : ''}`}
            >
              {stats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <div key={i} className="flex flex-col gap-1">
                    <div className={`flex items-center gap-2 text-gold ${isRtl ? 'justify-end' : ''}`}>
                      <Icon className="w-3.5 h-3.5 opacity-70" />
                      <span className="font-serif text-lg md:text-xl font-bold tracking-tight">{stat.value}</span>
                    </div>
                    <span className="font-mono text-[8px] md:text-[9px] tracking-wider text-white/50 uppercase">{stat.label}</span>
                  </div>
                );
              })}
            </motion.div>

            {/* Actions Row */}
            <motion.div 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.5, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className={`flex flex-wrap items-center gap-6 mt-2 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}
            >
              {/* Showreel Button */}
              <button
                onClick={() => setPlayModal(true)}
                className="group relative overflow-hidden bg-gold text-black px-8 py-4 font-mono text-[9px] md:text-[10px] tracking-[0.3em] uppercase font-bold transition-all duration-300 hover:bg-white hover:text-black flex items-center gap-3 cursor-pointer rounded-none border border-gold"
              >
                <Play className="w-3 h-3 fill-black text-black group-hover:scale-110 transition-transform" />
                <span>{isRtl ? 'شاهد العرض البصري' : 'Watch Showreel'}</span>
              </button>

              {/* Hire Contact Link */}
              <a
                href="/contact"
                className={`group flex items-center gap-2.5 font-mono text-[9px] md:text-[10px] tracking-[0.3em] uppercase text-white hover:text-gold transition-colors duration-300 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}
              >
                <span>{isRtl ? 'تواصل معي' : 'Contact & Bookings'}</span>
                <ArrowRight className={`w-3.5 h-3.5 transition-transform duration-300 ${isRtl ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
              </a>

              {/* Interactive Audio Wave Control */}
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="flex items-center gap-2.5 font-mono text-[8px] tracking-[0.2em] text-white/40 hover:text-gold transition-colors cursor-pointer ml-auto rtl:mr-auto rtl:ml-0"
              >
                {isMuted ? (
                  <>
                    <VolumeX className="w-3.5 h-3.5 text-gold/30" />
                    <span className="hidden sm:inline">PLAY ATMOSPHERE AUDIO</span>
                  </>
                ) : (
                  <>
                    {/* Live Waveform Indicator */}
                    <div className="flex gap-0.5 items-end h-3 w-4">
                      <span className="w-0.5 bg-gold animate-[bounce_0.8s_infinite_0.1s] h-1" />
                      <span className="w-0.5 bg-gold animate-[bounce_0.8s_infinite_0.3s] h-3" />
                      <span className="w-0.5 bg-gold animate-[bounce_0.8s_infinite_0.2s] h-2" />
                      <span className="w-0.5 bg-gold animate-[bounce_0.8s_infinite_0.4s] h-1.5" />
                    </div>
                    <span className="text-gold">MUTE AUDIO</span>
                  </>
                )}
              </button>
            </motion.div>
          </div>

          {/* Right Column: High-Tech Floating Camera LCD Preview */}
          <div className={`col-span-1 lg:col-span-5 flex justify-center items-center ${isRtl ? 'lg:order-1' : 'lg:order-2'}`}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[400px] aspect-[16/11] bg-black border border-gold/15 p-1.5 shadow-[0_0_50px_rgba(0,0,0,0.8)]"
            >
              {/* Telemetry markings */}
              <div className="absolute top-3 left-4 font-mono text-[7px] text-white/30 uppercase tracking-widest">LUT: REC709</div>
              <div className="absolute top-3 right-4 font-mono text-[7px] text-white/30 uppercase tracking-widest">BATT 98%</div>
              <div className="absolute bottom-3 left-4 font-mono text-[7px] text-white/30 uppercase tracking-widest">EXP: -0.3ev</div>
              <div className="absolute bottom-3 right-4 font-mono text-[7px] text-white/30 uppercase tracking-widest">VOL: -12dB</div>

              {/* Viewfinder crosshair overlay */}
              <div className="absolute inset-4 border border-white/5 pointer-events-none flex items-center justify-center">
                <div className="w-3 h-[1px] bg-white/20" />
                <div className="h-3 w-[1px] bg-white/20 absolute" />
              </div>

              {/* Outer corner frame marks */}
              <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-gold/60" />
              <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-gold/60" />
              <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-gold/60" />
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-gold/60" />

              {/* Inner content overlay triggering play */}
              <div 
                onClick={() => setPlayModal(true)}
                className="w-full h-full relative group overflow-hidden cursor-pointer"
              >
                <img 
                  src={displayPhoto} 
                  alt="Momen S. Al-Qrinawi Work" 
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-1000 grayscale group-hover:grayscale-0"
                />
                
                {/* Glowing warm overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-65 group-hover:opacity-40 transition-opacity duration-500" />
                
                {/* Pulsating play container */}
                <div className="absolute inset-0 flex flex-col justify-center items-center gap-3">
                  <div className="w-14 h-14 rounded-full border border-gold/40 bg-black/60 group-hover:bg-gold/25 group-hover:border-gold flex items-center justify-center transition-all duration-300 backdrop-blur-sm group-hover:scale-110">
                    <Play className="w-5 h-5 fill-gold text-gold ml-0.5" />
                  </div>
                  <span className="font-mono text-[7px] text-white/50 group-hover:text-gold uppercase tracking-[0.25em] transition-colors">
                    {isRtl ? 'شاهد العرض البصري' : 'PLAY SHOWREEL'}
                  </span>
                </div>

                {/* Rec box animation */}
                <div className="absolute top-3 left-3 bg-red-600/90 text-white font-mono text-[6px] px-1.5 py-0.5 tracking-wider uppercase font-semibold flex items-center gap-1">
                  <span className="w-1 h-1 bg-white rounded-full animate-ping" />
                  REC
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>

      {/* 3. BOTTOM HUD ROSTER (Press Alliances) */}
      <div className="relative z-20 w-full border-t border-white/5 bg-black/40 backdrop-blur-sm py-6 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <div className="flex items-center gap-2 shrink-0">
            <Radio className="w-3.5 h-3.5 text-gold/60" />
            <span className="font-mono text-[8px] tracking-[0.3em] text-white/30 uppercase">
              {isRtl ? 'شركاء البث والتوثيق الإعلامي' : 'Broadcast & Media Alliances'}
            </span>
          </div>

          {/* Endless Marquee Loop */}
          <div className="flex-1 overflow-hidden relative w-full select-none" style={{ maskImage: 'linear-gradient(to right, transparent, white 20%, white 80%, transparent)' }}>
            <div className="flex whitespace-nowrap gap-12 w-max animate-marquee">
              {/* Loop 1 */}
              {partners.concat(partners).map((partner, index) => (
                <div key={index} className="inline-flex items-center gap-3">
                  <span className="font-mono text-[9px] tracking-widest text-white/40 hover:text-gold transition-colors duration-300 uppercase">{partner}</span>
                  <span className="w-1 h-1 bg-gold/30 rounded-full" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 4. THEATRIC YOUTUBE LIGHTBOX MODAL (Perfect Overlay z-[9999]) */}
      <AnimatePresence>
        {playModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-black/98 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 select-none"
          >
            {/* Massive Overlay Close Button at Top Right */}
            <button 
              onClick={() => setPlayModal(false)}
              className="absolute top-6 right-6 z-[10000] text-white/60 hover:text-white border border-white/10 hover:border-gold rounded-full w-12 h-12 flex items-center justify-center bg-black/40 hover:bg-gold/10 hover:scale-105 transition-all duration-300 cursor-pointer shadow-[0_0_20px_rgba(0,0,0,0.8)]"
              aria-label="Close Showreel"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Embedded Theater Frame */}
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-5xl aspect-video border border-gold/20 shadow-[0_0_80px_rgba(200,169,110,0.15)] bg-black relative"
            >
              {/* Corner Telemetry details */}
              <div className="absolute -top-6 left-0 font-mono text-[7px] md:text-[8px] tracking-widest text-white/40 uppercase">
                SHOWREEL.MP4 // 21:9 CINEMATIC MASTER
              </div>
              <div className="absolute -bottom-6 right-0 font-mono text-[7px] md:text-[8px] tracking-widest text-gold uppercase">
                DIRECTED BY MOMEN S. AL-QRINAWI
              </div>

              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${youtubeShowreelId}?autoplay=1`}
                title="Cinematic Showreel Player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
