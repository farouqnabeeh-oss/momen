'use strict';
'use client';

import React from 'react';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-background border-t border-gold/10 relative overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        {/* Left Side */}
        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-[9px] md:text-[10px] tracking-[0.25em] text-foreground/50 uppercase">
            © {currentYear} Momen S. Al-Qrinawi. All Rights Reserved
            <Link href="/admin/login" className="text-foreground/30 hover:text-gold transition-colors duration-500 cursor-default select-none inline-block ml-[2px]">.</Link>
          </span>
          <span className="font-mono text-[9px] tracking-[0.2em] text-gold/40 uppercase">
            Handcrafted with Pride / Palestine
          </span>
        </div>

        {/* Center/Right tagline */}
        <p className="font-serif italic text-gold text-lg md:text-xl font-light tracking-wide">
          "Capturing truth through the cinematic lens."
        </p>
      </div>
    </footer>
  );
}
