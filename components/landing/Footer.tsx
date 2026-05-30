'use strict';
'use client';

import React from 'react';
import { Film } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-[var(--border-tone)] py-12 px-6 relative overflow-hidden select-none">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        
        {/* Left Branding */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <span className="font-serif text-lg tracking-[0.15em] text-foreground uppercase font-medium">
            Momen S. Al-Qrinawi
          </span>
          <span className="font-mono text-[9px] tracking-[0.25em] text-gold uppercase -mt-0.5 pl-0.5">
            Filmmaker & Video Editor
          </span>
        </div>

        {/* Center Aesthetic cinematic tagline */}
        <div className="flex items-center space-x-2.5 text-foreground/40 font-mono text-[9px] tracking-[0.25em] uppercase select-none">
          <Film className="w-3.5 h-3.5 text-gold/40 animate-pulse" />
          <span>Frames That Speak / Cut That Inspires</span>
        </div>

        {/* Right Info: Copyright & Palestine badge */}
        <div className="flex flex-col items-center md:items-end text-center md:text-right font-sans text-xs font-light text-foreground/50 gap-1.5">
          <span>
            © {currentYear} All rights reserved. Handcrafted in Gaza, Palestine.
          </span>
          <a 
            href="/admin/dashboard"
            className="flex items-center gap-1.5 font-mono text-[8px] tracking-widest text-gold uppercase border border-gold/15 px-2.5 py-0.5 bg-dark-gray/25 hover:border-gold/50 hover:bg-gold/5 transition-all duration-300 cursor-pointer select-none"
            title="Admin Control Gateway"
          >
            <span className="w-1.5 h-1.5 bg-red-600 rounded-full animate-ping" />
            <span>Palestine</span>
          </a>
        </div>

      </div>
    </footer>
  );
}
