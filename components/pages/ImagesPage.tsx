'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../landing/Navbar';
import Footer from '../landing/Footer';
import { ZoomIn, X, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';

interface PhotoItem {
  id: string | number;
  title: string;
  title_ar: string;
  category: 'journalism' | 'stories' | 'portraits' | 'life';
  categoryLabel: string;
  url: string;
  cam: string;
  lens: string;
  exposure: string;
  date: string;
}

const photosList: PhotoItem[] = [
  {
    id: 1,
    title: 'Gaza Ruins: Resilience Rising',
    title_ar: 'أنقاض غزة: بزوغ الأمل والصمود',
    category: 'journalism',
    categoryLabel: 'War Journalism',
    url: 'https://images.unsplash.com/photo-1587569106208-d20a3dd911d7?q=80&w=1200&auto=format&fit=crop',
    cam: 'Sony A7R V',
    lens: 'FE 24-70mm f/2.8 GM II',
    exposure: '1/320s • f/4.0 • ISO 200',
    date: 'OCT 2024'
  },
  {
    id: 2,
    title: 'Eyes of Gaza: A Child’s Hope',
    title_ar: 'عيون من غزة: نظرة أمل طفولية',
    category: 'portraits',
    categoryLabel: 'Street Portraits',
    url: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop',
    cam: 'Sony A7R V',
    lens: 'FE 85mm f/1.4 GM',
    exposure: '1/250s • f/1.4 • ISO 100',
    date: 'AUG 2023'
  },
  {
    id: 3,
    title: 'Hospital Logistics: Medical Delivery',
    title_ar: 'الرعاية الإنسانية: تسليم المساعدات الطبية',
    category: 'stories',
    categoryLabel: 'Human Stories',
    url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop',
    cam: 'Canon R6',
    lens: 'RF 24-105mm f/4 L',
    exposure: '1/125s • f/4.0 • ISO 400',
    date: 'SEP 2023'
  },
  {
    id: 4,
    title: 'Sunset over the Gaza Coastline',
    title_ar: 'شروق وغروب غزة: تفاصيل ساحل البحر',
    category: 'life',
    categoryLabel: 'Daily Life',
    url: 'https://images.unsplash.com/photo-1533604101037-92040441ab3a?q=80&w=1200&auto=format&fit=crop',
    cam: 'Canon 5D Mark IV',
    lens: 'EF 16-35mm f/2.8 L III',
    exposure: '1/80s • f/8.0 • ISO 100',
    date: 'JUL 2023'
  },
  {
    id: 5,
    title: 'Street Gathering under Temporary Shelters',
    title_ar: 'الشارع الغزي: تجمعات تحت ظلال النزوح',
    category: 'life',
    categoryLabel: 'Daily Life',
    url: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1200&auto=format&fit=crop',
    cam: 'Sony A7R V',
    lens: 'FE 35mm f/1.4 GM',
    exposure: '1/500s • f/2.0 • ISO 200',
    date: 'NOV 2023'
  },
  {
    id: 6,
    title: 'Tending to the Wounded: Humanitarian Aid',
    title_ar: 'البلسم الشافي: رعاية إنسانية للطفولة',
    category: 'stories',
    categoryLabel: 'Human Stories',
    url: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=1200&auto=format&fit=crop',
    cam: 'Canon R6',
    lens: 'RF 50mm f/1.2 L',
    exposure: '1/160s • f/1.8 • ISO 800',
    date: 'DEC 2023'
  }
];

export default function ImagesPage() {
  const [filter, setFilter] = useState<'all' | 'journalism' | 'stories' | 'portraits' | 'life'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  
  const [photos, setPhotos] = useState<PhotoItem[]>(photosList);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPhotos = async () => {
      try {
        const { data, error } = await supabase
          .from('portfolio_images')
          .select('*')
          .order('display_order', { ascending: true });
        
        if (data && data.length > 0 && !error) {
          setPhotos(data.map((item: any, idx: number) => ({
            id: item.id || idx,
            title: item.title || '',
            title_ar: item.title_ar || '',
            category: item.category || 'journalism',
            categoryLabel: item.category === 'journalism' ? 'War Journalism' : item.category === 'stories' ? 'Human Stories' : item.category === 'portraits' ? 'Street Portraits' : 'Daily Life',
            url: item.url || item.image_url || '',
            cam: item.cam || item.camera || 'Sony A7R V',
            lens: item.lens || 'FE 24-70mm',
            exposure: item.exposure || '1/250s • f/2.8 • ISO 100',
            date: item.date || '2024'
          })));
        }
      } catch (err) {
        console.error("Failed to fetch live database images, falling back:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchPhotos();
  }, []);

  const filteredPhotos = filter === 'all' 
    ? photos 
    : photos.filter(p => p.category === filter);

  const handlePrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === 0 ? filteredPhotos.length - 1 : lightboxIndex - 1);
    }
  };

  const handleNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === filteredPhotos.length - 1 ? 0 : lightboxIndex + 1);
    }
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#040404] text-white pt-32 pb-24 px-6 md:px-12 relative overflow-hidden">
        
        {/* Glow backdrop */}
        <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-gold/3 rounded-full blur-[150px] pointer-events-none opacity-40" />

        <div className="max-w-6xl mx-auto relative z-10">

          {/* PAGE HEADER */}
          <div className="border-b border-white/5 pb-16 mb-16">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-[1px] bg-gold" />
              <span className="font-mono text-[9px] tracking-[0.4em] text-gold uppercase">FIELD ARCHIVE STILLS</span>
            </div>
            <h1 className="font-serif text-5xl md:text-8xl font-light tracking-wide uppercase leading-none mb-6">
              Photography Vault
            </h1>
            <p className="font-mono text-[10px] sm:text-xs tracking-[0.3em] text-white/40 uppercase">
              A curated anthology of documentary stills, conflict reporting, and human portraiture
            </p>
          </div>

          {/* FILTERING HEADER */}
          <div className="flex flex-wrap gap-4 mb-16 border-b border-white/5 pb-8">
            {(['all', 'journalism', 'stories', 'portraits', 'life'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2.5 font-mono text-[9px] tracking-[0.25em] uppercase border transition-all duration-300 cursor-pointer ${
                  filter === cat 
                    ? 'border-gold text-gold bg-gold/5' 
                    : 'border-white/10 text-white/40 hover:text-white hover:border-white'
                }`}
              >
                {cat === 'all' ? 'All Stills' : cat === 'journalism' ? 'War Journalism' : cat === 'stories' ? 'Human Stories' : cat === 'portraits' ? 'Portraits' : 'Daily Life'}
              </button>
            ))}
          </div>

          {/* Loading state indicator */}
          {isLoading && (
            <div className="flex flex-col items-center justify-center gap-4 py-24 select-none">
              <Loader2 className="w-8 h-8 animate-spin text-gold" />
              <span className="font-mono text-[10px] tracking-widest text-gold uppercase animate-pulse">
                DEVELOPING DIGITAL NEGATIVES...
              </span>
            </div>
          )}

          {/* FINE-ART GALLERY GRID */}
          {!isLoading && (
            <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8 mb-24">
              {filteredPhotos.map((photo, index) => (
                <motion.div
                  key={photo.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                  className="break-inside-avoid group border border-white/5 bg-[#080808]/40 p-5 flex flex-col gap-4 relative"
                >
                  {/* Image Container with Viewfinder Margins */}
                  <div 
                    onClick={() => setLightboxIndex(index)}
                    className="relative overflow-hidden cursor-pointer bg-zinc-950 border border-white/5 aspect-[3/2] md:aspect-auto"
                  >
                    {/* Zoom Overlay HUD */}
                    <div className="absolute inset-0 z-20 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                      <ZoomIn className="w-8 h-8 text-gold" />
                    </div>

                    {/* Corner notches */}
                    <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-white/40 z-10 pointer-events-none" />
                    <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-white/40 z-10 pointer-events-none" />
                    <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-white/40 z-10 pointer-events-none" />
                    <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-white/40 z-10 pointer-events-none" />

                    <img
                      src={photo.url}
                      alt={photo.title}
                      className="w-full h-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-[1.2s] ease-[0.16, 1, 0.3, 1] scale-100 group-hover:scale-103"
                    />
                  </div>

                  {/* Footer specs */}
                  <div className="flex flex-col gap-1.5 px-1">
                    <span className="font-mono text-[7px] tracking-[0.25em] text-gold uppercase">{photo.categoryLabel}</span>
                    <h3 className="font-serif text-lg font-light text-white group-hover:text-gold transition-colors duration-500">
                      {photo.title}
                    </h3>
                    {photo.title_ar && (
                      <p className="font-serif text-xs text-white/40 mt-0.5" dir="rtl">
                        {photo.title_ar}
                      </p>
                    )}
                    
                    <div className="border-t border-white/5 pt-3 mt-2 font-mono text-[7px] tracking-wider text-white/35 uppercase flex justify-between">
                      <span>{photo.cam}</span>
                      <span>{photo.date}</span>
                    </div>
                  </div>

                </motion.div>
              ))}
            </div>
          )}

        </div>
      </main>

      {/* DYNAMIC METADATA EXIF LIGHTBOX SLIDER (Overlay z-[999999]) */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            // Priority overlay index to stand on top of navigation
            className="fixed inset-0 z-[999999] bg-black/99 backdrop-blur-md flex flex-col justify-between p-6 select-none"
          >
            {/* Header HUD metadata */}
            <div className="flex justify-between items-center font-mono text-[8px] tracking-[0.25em] text-white/50 uppercase border-b border-white/10 pb-4">
              <span>STILL NO. {lightboxIndex + 1} OF {filteredPhotos.length}</span>
              <span className="hidden sm:inline text-gold">{filteredPhotos[lightboxIndex].exposure}</span>
              
              {/* High priority Close Trigger */}
              <button 
                onClick={() => setLightboxIndex(null)}
                className="text-white/50 hover:text-white border border-white/10 hover:border-gold rounded-full w-10 h-10 flex items-center justify-center bg-white/5 hover:bg-gold/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Viewport Slider */}
            <div className="flex-grow flex items-center justify-between gap-6 py-6 relative">
              
              <button 
                onClick={handlePrev}
                className="text-white/50 hover:text-white border border-white/10 hover:border-gold rounded-full w-12 h-12 flex items-center justify-center bg-white/5 hover:bg-gold/5 transition-colors z-20 shrink-0 cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Active Photo Frame with Viewfinder specs overlay */}
              <div className="relative max-w-4xl max-h-[70vh] flex flex-col items-center justify-center border border-white/10 p-2 bg-[#050505] shadow-2xl">
                <img
                  src={filteredPhotos[lightboxIndex].url}
                  alt={filteredPhotos[lightboxIndex].title}
                  className="max-w-full max-h-[65vh] object-contain border border-white/5"
                />
              </div>

              <button 
                onClick={handleNext}
                className="text-white/50 hover:text-white border border-white/10 hover:border-gold rounded-full w-12 h-12 flex items-center justify-center bg-white/5 hover:bg-gold/5 transition-colors z-20 shrink-0 cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

            </div>

            {/* Footer specs details block */}
            <div className="border-t border-white/10 pt-4 flex flex-col md:flex-row md:justify-between items-center gap-4 text-center md:text-left">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[8px] tracking-[0.25em] text-gold uppercase">
                  {filteredPhotos[lightboxIndex].categoryLabel} • {filteredPhotos[lightboxIndex].cam}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-light text-white leading-none">
                  {filteredPhotos[lightboxIndex].title}
                </h3>
              </div>
              
              <div className="md:text-right flex flex-col gap-1">
                {filteredPhotos[lightboxIndex].title_ar && (
                  <h4 className="font-serif text-xl text-white/50 font-light" dir="rtl">
                    {filteredPhotos[lightboxIndex].title_ar}
                  </h4>
                )}
                <span className="font-mono text-[7px] tracking-[0.2em] text-white/30 uppercase">
                  EXIF: {filteredPhotos[lightboxIndex].lens}
                </span>
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </>
  );
}
