'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';

interface HomeAboutProps {
  bio: string;
  photo_url?: string;
}

export default function HomeAbout({ bio, photo_url }: HomeAboutProps) {
  const photo = photo_url || 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1200&auto=format&fit=crop';

  return (
    <section className="py-32 px-6 bg-background relative border-b border-[var(--border-tone)] overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-gold/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center relative z-10">

        {/* Column 1: Cinematic Viewfinder Portrait Frame (5 Cols) */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 relative"
        >
          {/* CAMERA VIEWFINDER OVERLAY WRAPPER */}
          <div className="relative border border-white/10 p-4 bg-black/40 backdrop-blur-sm">
            
            {/* Viewfinder Corner Focus Brackets */}
            <div className="absolute top-6 left-6 w-5 h-5 border-t-2 border-l-2 border-white/60" />
            <div className="absolute top-6 right-6 w-5 h-5 border-t-2 border-r-2 border-white/60" />
            <div className="absolute bottom-6 left-6 w-5 h-5 border-b-2 border-l-2 border-white/60" />
            <div className="absolute bottom-6 right-6 w-5 h-5 border-b-2 border-r-2 border-white/60" />

            {/* Top HUD Telemetry Info */}
            <div className="absolute top-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-6 font-mono text-[8px] tracking-[0.25em] text-white/50">
              <span className="flex items-center gap-1.5 text-red-500 font-bold animate-pulse">
                <span className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                REC
              </span>
              <span>24 fps</span>
              <span>ISO 400</span>
            </div>

            {/* Bottom HUD Telemetry Info */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-6 font-mono text-[8px] tracking-[0.25em] text-white/50">
              <span>F/2.8</span>
              <span>1/50</span>
              <span>4K UHD</span>
            </div>

            {/* Sub-frame around Image */}
            <div className="relative overflow-hidden aspect-[4/5] bg-zinc-950 border border-white/5">
              <img
                src={photo}
                alt="Momen S. Al-Qrinawi Viewfinder Still"
                className="w-full h-full object-cover grayscale transition-all duration-[2s] scale-100 group-hover:scale-105"
              />
              {/* Subtle film grain & dark tint overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />
            </div>

          </div>

          {/* Gaza Telemetry Metadata Tag under Viewfinder */}
          <div className="mt-4 flex justify-between items-center px-2 font-mono text-[8px] tracking-[0.25em] text-white/40 uppercase">
            <span>LOC: GAZA, PALESTINE</span>
            <span>GPS: 31.4175° N, 34.3531° E</span>
          </div>

        </motion.div>

        {/* Column 2: Luxurious Editorial Text Layout (7 Cols) */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col justify-center"
        >
          {/* Section Marker */}
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-[1px] bg-gold" />
            <span className="font-mono text-[9px] tracking-[0.4em] text-gold uppercase">Director Biography</span>
          </div>

          {/* Main Serif Statement */}
          <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-white font-light leading-tight mb-8">
            Documenting truth,<br />framing human resilience
          </h2>

          {/* Separator line */}
          <div className="w-16 h-[1px] bg-gold/30 mb-8" />

          {/* Dynamic Bio Paragraphs */}
          <p className="font-sans text-white/60 leading-relaxed text-sm md:text-base font-light mb-12 max-w-xl">
            {bio}
          </p>

          {/* Action Row */}
          <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
            <Link
              href="/bio"
              className="px-10 py-5 bg-white hover:bg-gold text-black font-mono text-[9px] tracking-[0.3em] uppercase transition-all duration-500 font-bold text-center"
            >
              Full Profile →
            </Link>
            <Link
              href="/contact"
              className="px-10 py-5 border border-white/10 hover:border-gold text-white/70 hover:text-gold font-mono text-[9px] tracking-[0.3em] uppercase transition-all duration-500 text-center"
            >
              Start Conversation
            </Link>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
