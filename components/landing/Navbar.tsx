'use strict';
'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/lib/LanguageContext';
import { Menu, X, Globe } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { toggleLocale, locale, isRtl } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on path changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: isRtl ? 'من أنا' : 'Bio', href: '/bio' },
    { name: isRtl ? 'شركاء النجاح' : 'Clients', href: '/clients' },
    { name: isRtl ? 'معرض الفيديو' : 'Videos', href: '/videos' },
    { name: isRtl ? 'معرض الصور' : 'Images', href: '/images' },
    { name: isRtl ? 'معرض التصاميم' : 'Designs', href: '/designs' },
    { name: isRtl ? 'اتصل بي' : 'Contact', href: '/contact' },
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-background/90 backdrop-blur-lg border-b border-[var(--border-tone)] py-3 shadow-[0_8px_32px_rgba(0,0,0,0.12)]' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Branding/Logo */}
        <Link href="/" className="group flex flex-col focus:outline-none">
          <span className="font-serif text-lg md:text-xl tracking-[0.2em] text-foreground transition-all duration-300 group-hover:text-gold uppercase font-medium">
            Momen S.
          </span>
          <span className="font-mono text-[8px] md:text-[9px] tracking-[0.4em] text-gold uppercase -mt-0.5 pl-0.5 group-hover:text-foreground transition-colors duration-300">
            Al-Qrinawi
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className={`hidden md:flex items-center space-x-7 font-mono text-[9px] tracking-[0.25em] uppercase text-foreground/75 ${isRtl ? 'space-x-reverse' : ''}`}>
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`hover:text-gold transition-all duration-300 cursor-pointer relative py-1 ${
                  isActive ? 'text-gold font-semibold' : 'text-foreground/70'
                }`}
              >
                <span>{link.name}</span>
                {isActive && (
                  <motion.span 
                    layoutId="activeDot"
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-gold"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action Button & Language Switcher */}
        <div className="flex items-center gap-3">
          {/* Language Toggle Button */}
          <button
            onClick={toggleLocale}
            className="flex items-center gap-1.5 font-mono text-[9px] tracking-widest text-gold hover:text-white border border-gold/25 hover:border-gold px-3 py-1.5 bg-background/50 hover:bg-gold/5 transition-all duration-300 cursor-pointer rounded-none"
            title={locale === 'en' ? 'تحويل للغة العربية' : 'Switch to English'}
          >
            <Globe className="w-3 h-3 text-gold" />
            <span>{locale === 'en' ? 'AR' : 'EN'}</span>
          </button>

          {/* Hire Me CTA (Hidden on small mobile) */}
          <Link
            href="/contact"
            className="hidden sm:inline-block font-mono text-[9.5px] tracking-widest text-background bg-gold hover:bg-transparent hover:text-gold transition-all duration-300 px-4.5 py-1.5 uppercase font-bold border border-gold rounded-none"
          >
            {isRtl ? 'وظفني' : 'Hire Me'}
          </Link>

          {/* Hamburger Mobile Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 border border-gold/15 hover:border-gold text-gold hover:text-white transition-colors duration-300 cursor-pointer md:hidden rounded-none"
          >
            {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-full left-0 w-full bg-background/98 backdrop-blur-xl border-b border-[var(--border-tone)] overflow-hidden z-40 md:hidden shadow-xl"
          >
            <div className="px-6 py-8 flex flex-col gap-6 text-center select-none">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`font-mono text-[11px] tracking-[0.25em] uppercase py-2 border-b border-white/5 transition-all duration-300 ${
                      isActive ? 'text-gold font-bold bg-gold/5' : 'text-foreground/70 hover:text-gold'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              
              {/* Hire Me Button inside Mobile menu */}
              <Link
                href="/contact"
                className="font-mono text-[11px] tracking-widest text-background bg-gold py-3.5 uppercase font-bold border border-gold rounded-none mt-2 select-none"
              >
                {isRtl ? 'وظفني الآن' : 'Hire Me Now'}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
