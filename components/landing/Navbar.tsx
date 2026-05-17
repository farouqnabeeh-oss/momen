'use strict';
'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [lang, setLang] = useState<'EN' | 'AR'>('EN');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Work', href: '#work' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Gear', href: '#gear' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-background/80 backdrop-blur-md border-b border-gold/10 py-4 shadow-[0_4px_30px_rgba(0,0,0,0.5)]' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="group flex flex-col">
          <span className="font-serif text-xl md:text-2xl tracking-[0.15em] text-foreground transition-all duration-300 group-hover:text-gold uppercase font-medium">
            Momen S.
          </span>
          <span className="font-mono text-[9px] md:text-[10px] tracking-[0.3em] text-gold uppercase -mt-1 pl-0.5 group-hover:text-foreground transition-colors duration-300">
            Al-Qrinawi
          </span>
        </a>

        {/* Center Nav Links */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative text-[11px] md:text-[12px] tracking-[0.2em] font-mono uppercase text-foreground/70 hover:text-gold transition-colors duration-300 py-1 group"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Language Toggle / Action Right */}
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setLang(lang === 'EN' ? 'AR' : 'EN')}
            className="font-mono text-xs text-foreground/60 hover:text-gold transition-colors duration-300 tracking-widest flex items-center gap-1.5 border border-gold/20 hover:border-gold/50 px-3 py-1.5 rounded-none bg-dark-gray/30"
          >
            <span>{lang}</span>
            <span className="text-[9px] opacity-40">|</span>
            <span className="text-[10px] font-serif italic text-gold">{lang === 'EN' ? 'العربية' : 'EN'}</span>
          </button>
          
          <a
            href="#contact"
            className="hidden sm:inline-block font-mono text-[11px] tracking-widest text-background bg-gold hover:bg-gold-hover transition-all duration-300 px-5 py-2 uppercase font-medium border border-gold"
          >
            Hire Me
          </a>
        </div>
      </div>
    </motion.header>
  );
}
