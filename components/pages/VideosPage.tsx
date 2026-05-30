'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../landing/Navbar';
import Footer from '../landing/Footer';
import { Play, X, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';

interface VideoItem {
  id: string | number;
  title: string;
  title_ar: string;
  category: 'war' | 'humanitarian' | 'promo';
  categoryLabel: string;
  youtubeId: string;
  image: string;
  duration: string;
  aspect: string;
  cam: string;
  lens: string;
  fStop: string;
  shutter: string;
}

const videosList: VideoItem[] = [
  {
    id: '1',
    title: 'Gaza Frontlines: Documenting Resilience',
    title_ar: 'تغطية الحرب: توثيق الصمود الميداني',
    category: 'war',
    categoryLabel: 'War Coverage',
    youtubeId: 'd866a2xS-04',
    image: 'https://images.unsplash.com/photo-1587569106208-d20a3dd911d7?q=80&w=800&auto=format&fit=crop',
    duration: '04:12',
    aspect: '2.39:1 CinemaScope',
    cam: 'RED Komodo 6K',
    lens: 'Sigma Cine 24mm T1.5',
    fStop: 'T2.0',
    shutter: '1/48s'
  },
  {
    id: '2',
    title: 'World Health Organization: Hospital Crises',
    title_ar: 'الصحة العالمية: أزمات المشافي في غزة',
    category: 'humanitarian',
    categoryLabel: 'Humanitarian',
    youtubeId: '5rA9qT5dM_A',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=800&auto=format&fit=crop',
    duration: '06:45',
    aspect: '16:9 widescreen',
    cam: 'Canon R5 C',
    lens: 'RF 50mm f/1.2 L USM',
    fStop: 'f/1.8',
    shutter: '1/50s'
  },
  {
    id: '3',
    title: 'Cinta Gaza Malaysia: Rebuilding Hope Campaign',
    title_ar: 'سينتا غزة ماليزيا: حملة إعمار الأمل',
    category: 'humanitarian',
    categoryLabel: 'Humanitarian',
    youtubeId: 'd142E8_x-eU',
    image: 'https://images.unsplash.com/photo-1533604101037-92040441ab3a?q=80&w=800&auto=format&fit=crop',
    duration: '03:30',
    aspect: '2.39:1 CinemaScope',
    cam: 'Sony A7R V',
    lens: 'FE 85mm f/1.4 GM',
    fStop: 'f/1.4',
    shutter: '1/250s'
  },
  {
    id: '4',
    title: 'Islamic University: Institutional Heritage',
    title_ar: 'الجامعة الإسلامية: وثائقي الصرح الأكاديمي',
    category: 'promo',
    categoryLabel: 'Promo',
    youtubeId: 'yY7h30GzYd0',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800&auto=format&fit=crop',
    duration: '05:10',
    aspect: '16:9 widescreen',
    cam: 'Canon 5D Mark IV',
    lens: 'EF 24-70mm f/2.8 L',
    fStop: 'f/2.8',
    shutter: '1/100s'
  },
  {
    id: '5',
    title: 'Al-Manara Media: Post-Production Reel 2024',
    title_ar: 'شركة المنارة: مونتاج وحصاد الأعمال لعام 2024',
    category: 'promo',
    categoryLabel: 'Promo',
    youtubeId: 't49e2g3M_u0',
    image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=800&auto=format&fit=crop',
    duration: '02:15',
    aspect: '2.35:1 Anamorphic',
    cam: 'RED Komodo 6K',
    lens: 'Sigma Cine 50mm T1.5',
    fStop: 'T1.5',
    shutter: '1/48s'
  }
];

export default function VideosPage() {
  const [filter, setFilter] = useState<'all' | 'war' | 'humanitarian' | 'promo'>('all');
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  const [videos, setVideos] = useState<VideoItem[]>(videosList);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const { data, error } = await supabase
          .from('portfolio_videos')
          .select('*')
          .order('display_order', { ascending: true });
        
        if (data && data.length > 0 && !error) {
          setVideos(data.map((item: any, idx: number) => ({
            id: item.id || idx,
            title: item.title || '',
            title_ar: item.title_ar || '',
            category: item.category || 'war',
            categoryLabel: item.category === 'war' ? 'War Coverage' : item.category === 'humanitarian' ? 'Humanitarian' : 'Promo',
            youtubeId: item.youtube_id || item.youtubeId || '',
            image: item.image_url || item.image || '',
            duration: item.duration || '03:00',
            aspect: item.aspect || '16:9 widescreen',
            cam: item.cam || item.camera || 'RED Komodo 6K',
            lens: item.lens || 'Sigma Cine 24mm',
            fStop: item.f_stop || item.fStop || 'T2.0',
            shutter: item.shutter || '1/48s'
          })));
        }
      } catch (err) {
        console.error("Failed to fetch live database videos, falling back:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchVideos();
  }, []);

  const filteredVideos = filter === 'all' 
    ? videos 
    : videos.filter(v => v.category === filter);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background text-foreground pt-32 pb-24 px-6 md:px-12 relative overflow-hidden">
        
        {/* Glow backlight */}
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-gold/3 rounded-full blur-[150px] pointer-events-none opacity-40" />

        <div className="max-w-6xl mx-auto relative z-10">

          {/* PAGE HEADER */}
          <div className="border-b border-[var(--border-tone)] pb-16 mb-16">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-[1px] bg-gold" />
              <span className="font-mono text-[9px] tracking-[0.4em] text-gold uppercase">CINEMATIC PROJECTOR Vault</span>
            </div>
            <h1 className="font-serif text-5xl md:text-8xl font-light tracking-wide uppercase leading-none mb-6">
              Showreel Vault
            </h1>
            <p className="font-mono text-[10px] sm:text-xs tracking-[0.3em] text-foreground/40 uppercase">
              Explore the raw, high-impact documentary and promotional video archives
            </p>
          </div>

          {/* FILTER TABS */}
          <div className="flex flex-wrap gap-4 mb-16 border-b border-[var(--border-tone)] pb-8">
            {(['all', 'war', 'humanitarian', 'promo'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2.5 font-mono text-[9px] tracking-[0.25em] uppercase border transition-all duration-300 cursor-pointer ${
                  filter === cat 
                    ? 'border-gold text-gold bg-gold/5' 
                    : 'border-[var(--border-tone)] text-foreground/40 hover:text-foreground hover:border-foreground'
                }`}
              >
                {cat === 'all' ? 'All Footage' : cat === 'war' ? 'War Coverage' : cat === 'humanitarian' ? 'Humanitarian' : 'Promo'}
              </button>
            ))}
          </div>

          {/* Loading state indicator */}
          {isLoading && (
            <div className="flex flex-col items-center justify-center gap-4 py-24 select-none">
              <Loader2 className="w-8 h-8 animate-spin text-gold" />
              <span className="font-mono text-[10px] tracking-widest text-gold uppercase animate-pulse">
                PROJECTING ANALOG REELS...
              </span>
            </div>
          )}

          {/* THEATRICAL VIDEO GRID */}
          {!isLoading && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
              {filteredVideos.map((video, i) => (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 1, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex flex-col gap-6"
                >
                  {/* 21:9 Viewfinder Container */}
                  <div 
                    onClick={() => setActiveVideoId(video.youtubeId)}
                    className="aspect-[21/9] overflow-hidden bg-background border border-[var(--border-tone)] relative cursor-pointer group shadow-lg"
                  >
                    {/* Play HUD Overlay */}
                    <div className="absolute inset-0 z-20 bg-black/50 group-hover:bg-gold/5 transition-all duration-500 flex items-center justify-center">
                      <div className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center bg-black/65 group-hover:scale-110 group-hover:border-gold group-hover:bg-gold transition-all duration-500 text-white group-hover:text-black">
                        <Play className="w-4 h-4 fill-current pl-0.5" />
                      </div>
                    </div>

                    {/* Corner notches */}
                    <div className="absolute top-4 left-4 w-3.5 h-3.5 border-t border-l border-white/30" />
                    <div className="absolute top-4 right-4 w-3.5 h-3.5 border-t border-r border-white/30" />
                    <div className="absolute bottom-4 left-4 w-3.5 h-3.5 border-b border-l border-white/30" />
                    <div className="absolute bottom-4 right-4 w-3.5 h-3.5 border-b border-r border-white/30" />

                    {/* Main Widescreen Thumbnail Image */}
                    <img
                      src={video.image}
                      alt={video.title}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 scale-100 group-hover:scale-103 transition-all duration-[1s] ease-[0.16, 1, 0.3, 1]"
                    />

                    {/* Camera Telemetry Tag */}
                    <div className="absolute bottom-4 left-4 z-20 bg-black/60 backdrop-blur-sm border border-white/10 px-3 py-1 font-mono text-[7px] tracking-widest text-white/50 uppercase">
                      {video.aspect} • {video.cam}
                    </div>
                  </div>

                  {/* Info Metadata */}
                  <div className="flex flex-col gap-2 px-2">
                    <div className="flex justify-between items-center font-mono text-[8px] tracking-[0.2em] text-gold uppercase">
                      <span>{video.categoryLabel}</span>
                      <span className="text-foreground/40">{video.duration} MIN LENGTH</span>
                    </div>
                    
                    <h3 className="font-serif text-xl sm:text-2xl font-light text-foreground group-hover:text-gold transition-colors duration-500">
                      {video.title}
                    </h3>
                    
                    {video.title_ar && (
                      <p className="font-serif text-sm text-foreground/45 mt-1" dir="rtl">
                        {video.title_ar}
                      </p>
                    )}

                    {/* Detailed Specs HUD for this video */}
                    <div className="border-t border-[var(--border-tone)] pt-4 mt-3 grid grid-cols-3 gap-2 font-mono text-[7px] tracking-wider text-foreground/40 uppercase">
                      <div>LENS: <strong className="text-foreground/75">{video.lens}</strong></div>
                      <div>APERTURE: <strong className="text-foreground/75">{video.fStop}</strong></div>
                      <div>SHUTTER: <strong className="text-foreground/75">{video.shutter}</strong></div>
                    </div>
                  </div>

                </motion.div>
              ))}
            </div>
          )}

        </div>
      </main>

      {/* DYNAMIC THEATRICAL POPUP PLAYER MODAL */}
      <AnimatePresence>
        {activeVideoId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999999] bg-black/98 backdrop-blur-md flex items-center justify-center p-6"
          >
            <button 
              onClick={() => setActiveVideoId(null)}
              className="absolute top-8 right-8 z-[1000000] text-white/50 hover:text-white border border-white/10 rounded-full w-12 h-12 flex items-center justify-center bg-white/5 hover:bg-gold/10 hover:scale-105 transition-all duration-300 cursor-pointer shadow-[0_0_20px_rgba(0,0,0,0.8)]"
            >
              <X className="w-5 h-5" />
            </button>

            <motion.div 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="w-full max-w-5xl aspect-video border border-gold/30 shadow-[0_0_50px_rgba(200,169,110,0.15)] bg-black relative"
            >
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${activeVideoId}?autoplay=1`}
                title="Cinematic Showreel Player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </>
  );
}
