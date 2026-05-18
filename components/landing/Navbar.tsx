'use strict';
'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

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

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center space-x-8 font-mono text-[10px] tracking-[0.25em] uppercase text-foreground/60">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-gold transition-colors duration-300 cursor-default relative py-1"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Button Right */}
        <div className="flex items-center">
          <a
            href="#contact"
            className="font-mono text-[11px] tracking-widest text-background bg-gold hover:bg-gold-hover transition-all duration-300 px-5 py-2 uppercase font-medium border border-gold"
          >
            Hire Me
          </a>
        </div>
      </div>
    </motion.header>
  );
}
