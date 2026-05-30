'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../landing/Navbar';
import Footer from '../landing/Footer';
import { PenTool, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';

interface DesignItem {
  id: string | number;
  title: string;
  title_ar: string;
  category: 'social' | 'web' | 'brand';
  categoryLabel: string;
  url: string;
  software: string;
  client: string;
  year: string;
}

const designsList: DesignItem[] = [
  {
    id: 1,
    title: 'WHO Campaign Grid Templates',
    title_ar: 'قوالب وشبكات حملة منظمة الصحة العالمية',
    category: 'social',
    categoryLabel: 'Social Media',
    url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
    software: 'Adobe Photoshop • Illustrator',
    client: 'World Health Organization',
    year: '2023'
  },
  {
    id: 2,
    title: 'Cinta Gaza Campaign Infographics',
    title_ar: 'الإنفوجرافيك البصري: جمعية سينتا غزة',
    category: 'social',
    categoryLabel: 'Social Media',
    url: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=800&auto=format&fit=crop',
    software: 'Adobe InDesign • Illustrator',
    client: 'Cinta Gaza Malaysia',
    year: '2023'
  },
  {
    id: 3,
    title: 'Al-Manara Broadcast Branding Concept',
    title_ar: 'الهوية البصرية والموشن جرافيك: شركة المنارة',
    category: 'brand',
    categoryLabel: 'Branding Systems',
    url: 'https://images.unsplash.com/photo-1634973357973-f2ed255753e1?q=80&w=800&auto=format&fit=crop',
    software: 'Adobe Illustrator • After Effects',
    client: 'Al-Manara Media',
    year: '2024'
  },
  {
    id: 4,
    title: 'Filmmaker Digital Showroom & Portal',
    title_ar: 'تصميم وبرمجة المعرض الرقمي الشخصي',
    category: 'web',
    categoryLabel: 'Web Dev & Design',
    url: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800&auto=format&fit=crop',
    software: 'Figma • Next.js • Tailwind',
    client: 'Momen S. Al-Qrinawi (Self)',
    year: '2024'
  },
  {
    id: 5,
    title: 'Conflict Zone Archive Dashboard Mockup',
    title_ar: 'نموذج لوحة معلومات وأرشيف مناطق النزاع',
    category: 'web',
    categoryLabel: 'Web Dev & Design',
    url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
    software: 'Figma • React • Tailwind',
    client: 'Al Jazeera Mubasher Bureau',
    year: '2023'
  }
];

export default function DesignsPage() {
  const [filter, setFilter] = useState<'all' | 'social' | 'web' | 'brand'>('all');
  
  const [designs, setDesigns] = useState<DesignItem[]>(designsList);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDesigns = async () => {
      try {
        const { data, error } = await supabase
          .from('portfolio_designs')
          .select('*')
          .order('display_order', { ascending: true });
        
        if (data && data.length > 0 && !error) {
          setDesigns(data.map((item: any, idx: number) => ({
            id: item.id || idx,
            title: item.title || '',
            title_ar: item.title_ar || '',
            category: item.category || 'social',
            categoryLabel: item.category === 'social' ? 'Social Media' : item.category === 'web' ? 'Web Dev & Design' : 'Branding Systems',
            url: item.url || item.image_url || '',
            software: item.software || item.tools || 'Adobe Illustrator',
            client: item.client || '',
            year: item.year || '2024'
          })));
        }
      } catch (err) {
        console.error("Failed to fetch designs, falling back:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchDesigns();
  }, []);

  const filteredDesigns = filter === 'all' 
    ? designs 
    : designs.filter(d => d.category === filter);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background text-foreground pt-32 pb-24 px-6 md:px-12 relative overflow-hidden">
        
        {/* Backdrop Glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gold/3 rounded-full blur-[150px] pointer-events-none opacity-40" />

        <div className="max-w-6xl mx-auto relative z-10">

          {/* PAGE HEADER */}
          <div className="border-b border-[var(--border-tone)] pb-16 mb-16">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-[1px] bg-gold" />
              <span className="font-mono text-[9px] tracking-[0.4em] text-gold uppercase">DESIGN SHOWCASE</span>
            </div>
            <h1 className="font-serif text-5xl md:text-8xl font-light tracking-wide uppercase leading-none mb-6">
              Graphic Exhibits
            </h1>
            <p className="font-mono text-[10px] sm:text-xs tracking-[0.3em] text-foreground/40 uppercase">
              Explore custom social templates, editorial brochures, mockups, and front-end code bases
            </p>
          </div>

          {/* FILTER TABS */}
          <div className="flex flex-wrap gap-4 mb-16 border-b border-[var(--border-tone)] pb-8">
            {(['all', 'social', 'web', 'brand'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2.5 font-mono text-[9px] tracking-[0.25em] uppercase border transition-all duration-300 cursor-pointer ${
                  filter === cat 
                    ? 'border-gold text-gold bg-gold/5' 
                    : 'border-[var(--border-tone)] text-foreground/40 hover:text-foreground hover:border-foreground'
                }`}
              >
                {cat === 'all' ? 'All Works' : cat === 'social' ? 'Social Layouts' : cat === 'web' ? 'Web Dev & Design' : 'Branding'}
              </button>
            ))}
          </div>

          {/* Loading state indicator */}
          {isLoading && (
            <div className="flex flex-col items-center justify-center gap-4 py-24 select-none">
              <Loader2 className="w-8 h-8 animate-spin text-gold" />
              <span className="font-mono text-[10px] tracking-widest text-gold uppercase animate-pulse">
                RENDERING VECTOR SHAPES...
              </span>
            </div>
          )}

          {/* EXHIBIT GRID */}
          {!isLoading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-24">
              {filteredDesigns.map((design, i) => (
                <motion.div
                  key={design.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="group border border-[var(--border-tone)] bg-dark-gray/20 p-6 flex flex-col gap-6 relative overflow-hidden"
                >
                  {/* Tech Outlines */}
                  <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-gold/25 group-hover:border-gold transition-colors" />
                  <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-gold/25 group-hover:border-gold transition-colors" />

                  {/* Aspect 4:3 Image Container */}
                  <div className="aspect-[4/3] overflow-hidden bg-background border border-[var(--border-tone)] relative">
                    {/* Grid Lines HUD on Hover */}
                    <div className="absolute inset-0 z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-black/60 flex items-center justify-center">
                      <PenTool className="w-8 h-8 text-gold" />
                    </div>

                    <img
                      src={design.url}
                      alt={design.title}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 scale-100 group-hover:scale-103 transition-all duration-[1.2s] ease-[0.16, 1, 0.3, 1]"
                    />
                  </div>

                  {/* Info and Details */}
                  <div className="flex flex-col gap-2.5 mt-2">
                    <div className="flex justify-between items-center font-mono text-[7px] tracking-[0.25em] text-gold uppercase">
                      <span>{design.categoryLabel}</span>
                      <span className="text-foreground/40">{design.year}</span>
                    </div>
                    
                    <h3 className="font-serif text-xl font-light text-foreground group-hover:text-gold transition-colors duration-500">
                      {design.title}
                    </h3>
                    
                    {design.title_ar && (
                      <p className="font-serif text-sm text-foreground/45 mt-1" dir="rtl">
                        {design.title_ar}
                      </p>
                    )}
                    
                    {/* Metadata spec parameters */}
                    <div className="border-t border-[var(--border-tone)] pt-4 mt-3 flex flex-col gap-2 font-mono text-[8px] tracking-wider text-foreground/40 uppercase">
                      <div className="flex justify-between">
                        <span>CLIENT</span>
                        <strong className="text-foreground/70 font-normal">{design.client}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span>TOOLSTACK</span>
                        <strong className="text-gold font-normal">{design.software}</strong>
                      </div>
                    </div>
                  </div>

                </motion.div>
              ))}
            </div>
          )}

        </div>
      </main>
      <Footer />
    </>
  );
}
