'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Aperture, Video, Layers, Calendar, ChevronRight } from 'lucide-react';
import { FeaturedWork } from '@/lib/types';

// ── Fallback static works (used when DB is empty or unavailable) ──────────────
const FALLBACK_WORKS: FeaturedWork[] = [
  {
    id: '1',
    number: '01',
    category: 'War Coverage — Documentary',
    category_ar: 'تغطية الحرب — فيلم وثائقي',
    title: 'Gaza Frontlines: Shadows of Resolute',
    title_ar: 'خطوط غزة الأمامية: ظلال الصمود',
    year: '2023–2024',
    href: '/videos',
    image_url: 'https://images.unsplash.com/photo-1587569106208-d20a3dd911d7?q=80&w=1600&auto=format&fit=crop',
    spec_cam: 'RED Komodo 6K', spec_lens: 'Sigma Cine 24mm T1.5',
    spec_shutter: '1/48s', spec_fstop: 'T2.0',
    spec_lut: 'KODAK 2383 FILM LOOK', spec_fps: '24 fps', spec_codec: 'ProRes 422 HQ',
    display_order: 1,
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
    image_url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1600&auto=format&fit=crop',
    spec_cam: 'Canon EOS R5 C', spec_lens: 'RF 50mm f/1.2 L USM',
    spec_shutter: '1/50s', spec_fstop: 'f/1.8',
    spec_lut: 'WHO TEAL & ORANGE', spec_fps: '23.976 fps', spec_codec: 'Cinema RAW Light',
    display_order: 2,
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
    image_url: 'https://images.unsplash.com/photo-1533604101037-92040441ab3a?q=80&w=1600&auto=format&fit=crop',
    spec_cam: 'Sony A7R V', spec_lens: 'FE 85mm f/1.4 GM',
    spec_shutter: '1/250s', spec_fstop: 'f/1.4',
    spec_lut: 'PORTRA 400 EMULATION', spec_fps: 'STATIC STILL', spec_codec: '14-BIT RAW ARW',
    display_order: 3,
  },
];

interface Props {
  works?: FeaturedWork[];
}

export default function HomeFeatured({ works }: Props) {
  const displayWorks = (works && works.length > 0) ? works : FALLBACK_WORKS;
  const [activeIndex, setActiveIndex] = useState(0);
  const activeWork = displayWorks[activeIndex];

  return (
    <section className="py-32 px-6 md:px-12 bg-background relative border-b border-[var(--border-tone)] overflow-hidden">

      {/* Background grid lines */}
      <div className="absolute inset-0 grid grid-cols-4 gap-0 pointer-events-none opacity-[0.03]">
        <div className="border-r border-foreground h-full" />
        <div className="border-r border-foreground h-full" />
        <div className="border-r border-foreground h-full" />
        <div className="border-r border-foreground h-full" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-[1px] bg-gold" />
              <span className="font-mono text-[9px] tracking-[0.4em] text-gold uppercase">Selected Archives</span>
            </div>
            <h2 className="font-serif text-4xl md:text-6xl text-foreground font-light tracking-wide uppercase leading-none">
              Featured Work
            </h2>
          </div>

          <Link
            href="/videos"
            className="group inline-flex items-center gap-4 font-mono text-[10px] tracking-[0.3em] uppercase text-foreground/50 hover:text-gold transition-colors duration-500"
          >
            <span>Browse Vault</span>
            <span className="w-10 h-10 border border-[var(--border-tone)] rounded-full flex items-center justify-center group-hover:border-gold group-hover:bg-gold/5 transition-all duration-500 text-xs">
              <ChevronRight className="w-4 h-4 text-foreground/60 group-hover:text-gold transition-colors" />
            </span>
          </Link>
        </div>

        {/* MAIN LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">

          {/* LEFT: Active Project Image */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="relative w-full aspect-[16/10] sm:aspect-[21/9] lg:aspect-[16/10] overflow-hidden border border-[var(--border-tone)] bg-dark-gray">

              {/* Camera Reticles */}
              <div className="absolute inset-0 z-20 pointer-events-none p-6 flex flex-col justify-between">
                <div className="flex justify-between">
                  <div className="w-4 h-4 border-t border-l border-gold/30" />
                  <div className="w-4 h-4 border-t border-r border-gold/30" />
                </div>
                <div className="self-center w-6 h-6 border border-dashed border-foreground/15 rounded-full flex items-center justify-center">
                  <div className="w-1 h-1 bg-gold/40 rounded-full" />
                </div>
                <div className="flex justify-between">
                  <div className="w-4 h-4 border-b border-l border-gold/30" />
                  <div className="w-4 h-4 border-b border-r border-gold/30" />
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.img
                  key={activeWork.id}
                  src={activeWork.image_url}
                  alt={activeWork.title}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 0.75, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 w-full h-full object-cover grayscale"
                />
              </AnimatePresence>

              <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />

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
                  className="w-10 h-10 rounded-full border border-white/20 bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:border-gold hover:text-gold transition-all duration-300"
                >
                  <span className="text-xs">↗</span>
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT: Project List */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-3">
              {displayWorks.map((work, index) => {
                const isActive = activeIndex === index;
                return (
                  <div
                    key={work.id}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => setActiveIndex(index)}
                    className={`group relative border p-6 transition-all duration-500 cursor-pointer flex flex-col justify-between ${
                      isActive
                        ? 'bg-dark-gray border-gold/40 shadow-[0_0_30px_rgba(200,169,110,0.04)]'
                        : 'bg-transparent border-[var(--border-tone)] hover:border-foreground/20'
                    }`}
                  >
                    <div className={`absolute right-4 bottom-2 font-serif text-7xl md:text-8xl select-none pointer-events-none transition-all duration-700 font-extralight ${
                      isActive ? 'text-gold/[0.06] translate-y-0' : 'text-foreground/[0.02] translate-y-3'
                    }`}>
                      {work.number || String(index + 1).padStart(2, '0')}
                    </div>

                    <div className="flex items-center justify-between gap-4 relative z-10">
                      <div className="flex items-center gap-3">
                        <span className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                          isActive ? 'bg-gold' : 'bg-foreground/20 group-hover:bg-foreground/50'
                        }`} />
                        <span className="font-mono text-[9px] tracking-[0.2em] text-foreground/40 uppercase">
                          {work.category}
                        </span>
                      </div>
                      <span className="font-mono text-[9px] text-foreground/30">{work.year}</span>
                    </div>

                    <div className="mt-4 relative z-10">
                      <h4 className={`font-serif text-lg md:text-xl font-light transition-colors duration-300 ${
                        isActive ? 'text-gold' : 'text-foreground group-hover:text-foreground/90'
                      }`}>
                        {work.title}
                      </h4>
                      {work.title_ar && (
                        <p className="font-serif text-xs text-foreground/40 mt-1" dir="rtl">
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

        {/* BOTTOM CLAPPERBOARD */}
        <div className="mt-12 border border-[var(--border-tone)] bg-dark-gray/60 backdrop-blur-md p-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-gold via-foreground/20 to-gold/40" />

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6 text-center md:text-left">
            {[
              { label: 'PROD CAMERA',    value: activeWork.spec_cam,     gold: false },
              { label: 'CINE LENS',      value: activeWork.spec_lens,    gold: false },
              { label: 'SHUTTER ANGLE',  value: activeWork.spec_shutter, gold: false },
              { label: 'APERTURE T-STOP',value: activeWork.spec_fstop,   gold: false },
              { label: 'PROJECT LUT',    value: activeWork.spec_lut,     gold: true  },
              { label: 'PROJECT FPS',    value: activeWork.spec_fps,     gold: false },
              { label: 'CODEC WRAPPER',  value: activeWork.spec_codec,   gold: false },
            ].map((item, i) => (
              <div key={i} className="flex flex-col gap-1 border-r border-[var(--border-tone)] pr-4 last:border-none">
                <span className="font-mono text-[8px] tracking-[0.3em] text-foreground/30 uppercase">{item.label}</span>
                <span className={`font-mono text-[10px] uppercase tracking-wider font-bold ${item.gold ? 'text-gold' : 'text-foreground'}`}>
                  {item.value || '—'}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-4 border-t border-[var(--border-tone)] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-foreground/40 font-mono text-[8px] tracking-[0.2em] uppercase">
              <Layers className="w-3.5 h-3.5 text-gold" />
              <span>ACTIVE PROFILE STATE INJECTED</span>
            </div>
            <div className="flex items-center gap-4 text-foreground/30 font-mono text-[8px] tracking-[0.2em]">
              <span className="flex items-center gap-1.5">
                <Video className="w-3.5 h-3.5 text-gold" />
                <span>SCENE: {(activeWork.number || String(activeIndex + 1).padStart(2, '0'))}</span>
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
