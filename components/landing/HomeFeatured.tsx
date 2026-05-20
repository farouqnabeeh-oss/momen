'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Aperture, Video, Layers, Calendar, ChevronRight } from 'lucide-react';

interface ProjectSpec {
  cam: string;
  lens: string;
  shutter: string;
  fStop: string;
  lut: string;
  fps: string;
  codec: string;
}

interface WorkItem {
  id: string;
  number: string;
  category: string;
  category_ar: string;
  title: string;
  title_ar: string;
  year: string;
  href: string;
  image: string;
  specs: ProjectSpec;
}

const works: WorkItem[] = [
  {
    id: '1',
    number: '01',
    category: 'War Coverage — Documentary',
    category_ar: 'تغطية الحرب — فيلم وثائقي',
    title: 'Gaza Frontlines: Shadows of Resolute',
    title_ar: 'خطوط غزة الأمامية: ظلال الصمود',
    year: '2023–2024',
    href: '/videos',
    image: 'https://images.unsplash.com/photo-1587569106208-d20a3dd911d7?q=80&w=1600&auto=format&fit=crop',
    specs: {
      cam: 'RED Komodo 6K',
      lens: 'Sigma Cine 24mm T1.5',
      shutter: '1/48s',
      fStop: 'T2.0',
      lut: 'KODAK 2383 FILM LOOK',
      fps: '24 fps',
      codec: 'ProRes 422 HQ'
    }
  },
  {
    id: '2',
    number: '02',
    category: 'Videography — Humanitarian',
    category_ar: 'تصوير وثائقي — عمل إنساني',
    title: 'World Health Organization: Echoes in Ruins',
    title_ar: 'منظمة الصحة العالمية: أصداء تحت الأنقاض',
    year: '2023',
    href: '/videos',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1600&auto=format&fit=crop',
    specs: {
      cam: 'Canon EOS R5 C',
      lens: 'RF 50mm f/1.2 L USM',
      shutter: '1/50s',
      fStop: 'f/1.8',
      lut: 'WHO TEAL & ORANGE',
      fps: '23.976 fps',
      codec: 'Cinema RAW Light'
    }
  },
  {
    id: '3',
    number: '03',
    category: 'Photography — Editorial Journalism',
    category_ar: 'تصوير فوتوغرافي — صحافة ميدانية',
    title: 'Field Archives: Unseen Everyday Gaza',
    title_ar: 'أرشيف الميدان: تفاصيل غزة غير المرئية',
    year: '2024',
    href: '/images',
    image: 'https://images.unsplash.com/photo-1533604101037-92040441ab3a?q=80&w=1600&auto=format&fit=crop',
    specs: {
      cam: 'Sony A7R V',
      lens: 'FE 85mm f/1.4 GM',
      shutter: '1/250s',
      fStop: 'f/1.4',
      lut: 'PORTRA 400 EMULATION',
      fps: 'STATIC STILL',
      codec: '14-BIT RAW ARW'
    }
  }
];

export default function HomeFeatured() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeWork = works[activeIndex];

  return (
    <section className="py-32 px-6 md:px-12 bg-[#030303] relative border-b border-white/5 overflow-hidden">
      
      {/* Background Matrix/Grid lines */}
      <div className="absolute inset-0 grid grid-cols-4 gap-0 pointer-events-none opacity-[0.02]">
        <div className="border-r border-white h-full" />
        <div className="border-r border-white h-full" />
        <div className="border-r border-white h-full" />
        <div className="border-r border-white h-full" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-[1px] bg-gold" />
              <span className="font-mono text-[9px] tracking-[0.4em] text-gold uppercase">Selected Archives</span>
            </div>
            <h2 className="font-serif text-4xl md:text-6xl text-white font-light tracking-wide uppercase leading-none">
              Featured Work
            </h2>
          </div>
          
          <Link 
            href="/videos" 
            className="group inline-flex items-center gap-4 font-mono text-[10px] tracking-[0.3em] uppercase text-white/50 hover:text-gold transition-colors duration-500"
          >
            <span>Browse Vault</span>
            <span className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center group-hover:border-gold group-hover:bg-gold/5 transition-all duration-500 text-xs">
              <ChevronRight className="w-4 h-4 text-white group-hover:text-gold transition-colors" />
            </span>
          </Link>
        </div>

        {/* ASYMMETRICAL MAGAZINE LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* LEFT SIDE: Active Project Widescreen Viewfinder (7 Columns) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="relative w-full aspect-[16/10] sm:aspect-[21/9] lg:aspect-[16/10] overflow-hidden border border-white/5 bg-[#080808]">
              
              {/* Dynamic Camera Target Reticles */}
              <div className="absolute inset-0 z-20 pointer-events-none p-6 flex flex-col justify-between">
                <div className="flex justify-between">
                  <div className="w-4 h-4 border-t border-l border-gold/30" />
                  <div className="w-4 h-4 border-t border-r border-gold/30" />
                </div>
                <div className="self-center w-6 h-6 border border-dashed border-white/15 rounded-full flex items-center justify-center">
                  <div className="w-1 h-1 bg-gold/40 rounded-full" />
                </div>
                <div className="flex justify-between">
                  <div className="w-4 h-4 border-b border-l border-gold/30" />
                  <div className="w-4 h-4 border-b border-r border-gold/30" />
                </div>
              </div>

              {/* Animate image transitions smoothly */}
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeWork.id}
                  src={activeWork.image}
                  alt={activeWork.title}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 0.6, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 w-full h-full object-cover grayscale active-glow"
                />
              </AnimatePresence>

              {/* Gradient dark overlays */}
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-black via-transparent to-black/30 pointer-events-none" />

              {/* Active Project Overlay Details */}
              <div className="absolute bottom-6 left-6 right-6 z-20 flex justify-between items-end">
                <div className="max-w-[70%]">
                  <span className="font-mono text-[8px] tracking-[0.25em] text-gold uppercase block mb-1">
                    {activeWork.year} • {activeWork.category}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl text-white font-light uppercase tracking-wide leading-tight">
                    {activeWork.title}
                  </h3>
                </div>

                <Link
                  href={activeWork.href}
                  className="w-10 h-10 rounded-full border border-white/20 bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:border-gold hover:text-gold transition-all duration-300 shadow-[0_0_15px_rgba(0,0,0,0.5)]"
                >
                  <span className="text-xs">↗</span>
                </Link>
              </div>

            </div>
          </div>

          {/* RIGHT SIDE: Refining List (5 Columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-3">
              {works.map((work, index) => {
                const isActive = activeIndex === index;
                return (
                  <div
                    key={work.id}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => setActiveIndex(index)}
                    className={`group relative border p-6 transition-all duration-500 cursor-pointer flex flex-col justify-between ${
                      isActive 
                        ? 'bg-[#0a0a0a] border-gold/40 shadow-[0_0_30px_rgba(200,169,110,0.03)]' 
                        : 'bg-transparent border-white/5 hover:border-white/15'
                    }`}
                  >
                    
                    {/* Watermark Big Number */}
                    <div 
                      className={`absolute right-4 bottom-2 font-serif text-7xl md:text-8xl select-none pointer-events-none transition-all duration-700 font-extralight ${
                        isActive ? 'text-gold/[0.04] translate-y-0' : 'text-white/[0.01] translate-y-3'
                      }`}
                    >
                      {work.number}
                    </div>

                    <div className="flex items-center justify-between gap-4 relative z-10">
                      <div className="flex items-center gap-3">
                        <span className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                          isActive ? 'bg-gold' : 'bg-white/20 group-hover:bg-white/50'
                        }`} />
                        <span className="font-mono text-[9px] tracking-[0.2em] text-white/40 uppercase">
                          {work.category}
                        </span>
                      </div>
                      <span className="font-mono text-[9px] text-white/30">{work.year}</span>
                    </div>

                    <div className="mt-4 relative z-10">
                      <h4 className={`font-serif text-lg md:text-xl font-light transition-colors duration-300 ${
                        isActive ? 'text-gold' : 'text-white group-hover:text-white/90'
                      }`}>
                        {work.title}
                      </h4>
                      {work.title_ar && (
                        <p className="font-serif text-xs text-white/40 mt-1" dir="rtl">
                          {work.title_ar}
                        </p>
                      )}
                    </div>

                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* BOTTOM METADATA CLAPPERBOARD / MASTER SLATE */}
        <div className="mt-12 border border-white/5 bg-[#080808]/60 backdrop-blur-md p-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-gold via-white/20 to-gold/40" />
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6 text-center md:text-left">
            
            <div className="flex flex-col gap-1 border-r border-white/5 pr-4 last:border-none">
              <span className="font-mono text-[8px] tracking-[0.3em] text-white/30 uppercase">PROD CAMERA</span>
              <span className="font-mono text-[10px] text-white uppercase tracking-wider font-bold">
                {activeWork.specs.cam}
              </span>
            </div>

            <div className="flex flex-col gap-1 border-r border-white/5 pr-4 last:border-none">
              <span className="font-mono text-[8px] tracking-[0.3em] text-white/30 uppercase">CINE LENS</span>
              <span className="font-mono text-[10px] text-white uppercase tracking-wider font-bold">
                {activeWork.specs.lens}
              </span>
            </div>

            <div className="flex flex-col gap-1 border-r border-white/5 pr-4 last:border-none">
              <span className="font-mono text-[8px] tracking-[0.3em] text-white/30 uppercase">SHUTTER ANGLE</span>
              <span className="font-mono text-[10px] text-white uppercase tracking-wider font-bold">
                {activeWork.specs.shutter}
              </span>
            </div>

            <div className="flex flex-col gap-1 border-r border-white/5 pr-4 last:border-none">
              <span className="font-mono text-[8px] tracking-[0.3em] text-white/30 uppercase">APERTURE T-STOP</span>
              <span className="font-mono text-[10px] text-white uppercase tracking-wider font-bold">
                {activeWork.specs.fStop}
              </span>
            </div>

            <div className="flex flex-col gap-1 border-r border-white/5 pr-4 last:border-none">
              <span className="font-mono text-[8px] tracking-[0.3em] text-white/30 uppercase">PROJECT LUT</span>
              <span className="font-mono text-[10px] text-gold uppercase tracking-wider font-bold">
                {activeWork.specs.lut}
              </span>
            </div>

            <div className="flex flex-col gap-1 border-r border-white/5 pr-4 last:border-none">
              <span className="font-mono text-[8px] tracking-[0.3em] text-white/30 uppercase">PROJECT FPS</span>
              <span className="font-mono text-[10px] text-white uppercase tracking-wider font-bold">
                {activeWork.specs.fps}
              </span>
            </div>

            <div className="flex flex-col gap-1 pr-4">
              <span className="font-mono text-[8px] tracking-[0.3em] text-white/30 uppercase">CODEC WRAPPER</span>
              <span className="font-mono text-[10px] text-white uppercase tracking-wider font-bold">
                {activeWork.specs.codec}
              </span>
            </div>

          </div>

          {/* Clapperboard Slats Grid */}
          <div className="mt-8 pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-white/40 font-mono text-[8px] tracking-[0.2em] uppercase">
              <Layers className="w-3.5 h-3.5 text-gold" />
              <span>ACTIVE PROFILE STATE INJECTED</span>
            </div>

            <div className="flex items-center gap-4 text-white/30 font-mono text-[8px] tracking-[0.2em]">
              <span className="flex items-center gap-1.5">
                <Video className="w-3.5 h-3.5 text-gold" />
                <span>SCENE: 0{activeWork.number}</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-gold" />
                <span>ROLL: {activeWork.year.split('–')[0]}</span>
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
