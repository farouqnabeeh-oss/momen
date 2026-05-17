'use strict';
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

interface ContactProps {
  email: string;
  phone: string;
  location: string;
  instagram: string;
}

export default function Contact({ email, phone, location, instagram }: ContactProps) {
  const contactDetails = [
    {
      label: 'Direct Line',
      value: phone,
      href: `tel:${phone.replace(/\s+/g, '')}`,
      icon: <Phone className="w-4 h-4 text-gold/60" />,
    },
    {
      label: 'Location',
      value: location,
      href: null,
      icon: <MapPin className="w-4 h-4 text-gold/60" />,
    },
    {
      label: 'Instagram',
      value: instagram,
      href: `https://instagram.com/${instagram.replace('@', '')}`,
      icon: (
        <svg
          className="w-4 h-4 text-gold/60"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ),
    },
  ];

  return (
    <section id="contact" className="py-28 md:py-36 bg-background border-t border-gold/10 relative overflow-hidden select-none">
      {/* Background Projector Light Effect */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-[700px] h-[350px] bg-gold/5 rounded-full filter blur-[130px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
        
        {/* Section Header */}
        <span className="font-mono text-[10px] md:text-[11px] tracking-[0.35em] text-gold uppercase block mb-4">
          COLLABORATION / HIRE
        </span>
        <h2 className="font-serif text-4xl md:text-8xl tracking-tight leading-none text-foreground font-light mb-20 select-none">
          Let’s Frame Something <span className="italic text-gold block sm:inline">Exceptional</span>
        </h2>

        {/* Large Centered Email Link */}
        <div className="mb-24">
          <span className="font-mono text-[9px] md:text-[10px] tracking-[0.4em] text-gold/50 uppercase block mb-4">
            Send an Inquiry
          </span>
          <a
            href={`mailto:${email}`}
            data-cursor="EMAIL"
            className="group inline-flex items-center justify-center gap-2.5 font-serif text-2xl sm:text-5xl md:text-[64px] text-foreground hover:text-gold tracking-tight transition-colors duration-500 relative py-1"
          >
            <span className="underline decoration-gold/20 group-hover:decoration-gold transition-colors duration-500 break-all px-2 tracking-tight">
              {email}
            </span>
            <ArrowUpRight className="w-6 h-6 md:w-8 md:h-8 text-gold/30 group-hover:text-gold transition-all duration-500 transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </div>

        {/* Bottom Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-12 border-t border-gold/15 max-w-4xl mx-auto">
          {contactDetails.map((detail, idx) => {
            const Content = () => (
              <div className="bg-dark-gray/25 hover:bg-dark-gray/45 border border-gold/10 hover:border-gold/30 p-6 md:p-8 transition-all duration-500 flex flex-col items-center group relative overflow-hidden">
                {/* Tech blueprint corner ticks */}
                <div className="absolute top-0 left-0 w-[4px] h-[4px] border-t border-l border-gold/40 group-hover:border-gold" />
                <div className="absolute top-0 right-0 w-[4px] h-[4px] border-t border-r border-gold/40 group-hover:border-gold" />
                <div className="absolute bottom-0 left-0 w-[4px] h-[4px] border-b border-l border-gold/40 group-hover:border-gold" />
                <div className="absolute bottom-0 right-0 w-[4px] h-[4px] border-b border-r border-gold/40 group-hover:border-gold" />

                <div className="p-3 border border-gold/15 group-hover:border-gold/40 bg-dark-gray/60 mb-4 transition-all duration-500 flex items-center justify-center">
                  {detail.icon}
                </div>
                <span className="font-mono text-[9px] tracking-[0.3em] text-gold/50 uppercase mb-2">
                  {detail.label}
                </span>
                <span className="font-sans text-[13px] text-foreground/80 group-hover:text-foreground font-light tracking-wide transition-colors">
                  {detail.value}
                </span>
              </div>
            );

            if (detail.href) {
              const cursorText = detail.label === 'Instagram' ? 'INSTA' : 'CALL';
              return (
                <a
                  key={idx}
                  href={detail.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor={cursorText}
                  className="block"
                >
                  <Content />
                </a>
              );
            }

            return <div key={idx}><Content /></div>;
          })}
        </div>
      </div>
    </section>
  );
}
