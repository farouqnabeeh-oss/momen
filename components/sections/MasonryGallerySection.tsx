'use client';

import React, { useRef } from 'react';
import { BuilderSection } from '@/lib/types';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface MasonryGallerySectionProps {
  section: BuilderSection;
}

export default function MasonryGallerySection({ section }: MasonryGallerySectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { content_json } = section;
  const images: string[] = content_json?.images || [];
  const title = content_json?.title || 'Gallery';

  useGSAP(() => {
    if (!containerRef.current) return;

    const cards = gsap.utils.toArray('.gallery-card', containerRef.current);
    if (cards.length === 0) return;

    gsap.fromTo(cards, 
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-24 bg-[#0a0a0a] border-t border-zinc-900">
      <div className="container mx-auto px-6">
        <h3 className="text-3xl font-serif text-[#f0ece4] mb-12 text-center">
          {title}
        </h3>
        
        {images.length > 0 ? (
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {images.map((src, i) => (
              <div key={i} className="gallery-card break-inside-avoid relative group overflow-hidden rounded-md opacity-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={src} 
                  alt={`Gallery image ${i + 1}`} 
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-[#c8a96e] border border-[#c8a96e] px-4 py-2 text-sm uppercase tracking-widest font-mono">
                    View
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center text-zinc-600 py-12 border border-dashed border-zinc-800">
            No images in gallery.
          </div>
        )}
      </div>
    </section>
  );
}
