'use strict';
'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Camera, Film, Send, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';

interface ContactProps {
  email: string;
  phone: string;
  location: string;
  instagram: string;
}

export default function Contact({ email, phone, location, instagram }: ContactProps) {
  // Input fields
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  // Action status states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<boolean | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitSuccess(null);
    setSubmitError(null);

    try {
      // Connects directly to the messages database table
      const { error } = await supabase
        .from('messages')
        .insert([
          {
            name: formData.name,
            email: formData.email,
            subject: formData.subject,
            message: formData.message,
          }
        ]);

      if (error) throw error;

      // Construct and trigger WhatsApp Click-to-Chat in a new tab for instant filmmaker-client connection
      const cleanPhone = phone.replace(/[^0-9]/g, '');
      const waText = encodeURIComponent(
        `🎬 *New Portfolio Inquiry* 🎬\n\n` +
        `• *From:* ${formData.name}\n` +
        `• *Email:* ${formData.email}\n` +
        `• *Subject:* ${formData.subject}\n\n` +
        `💬 *Message:* \n"${formData.message}"`
      );
      const whatsappUrl = `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${waText}`;
      
      if (typeof window !== 'undefined') {
        window.open(whatsappUrl, '_blank');
      }

      setSubmitSuccess(true);
      // Reset fields
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Auto clear banner
      setTimeout(() => setSubmitSuccess(null), 5000);
    } catch (err: any) {
      console.error('Failed to submit message to database:', err);
      setSubmitError('Failed to record inquiry. Please verify your connection or try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-background relative overflow-hidden px-6 select-none border-t border-gold/5">
      {/* Background spotlights */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(200,169,110,0.04)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <div className="flex items-center space-x-2 border border-gold/15 px-3 py-1 bg-dark-gray/30 mb-4">
            <Film className="w-3 h-3 text-gold animate-pulse" />
            <span className="font-mono text-[9px] tracking-[0.3em] text-gold uppercase">
              RESERVE A SESSION
            </span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl text-foreground font-light tracking-wide uppercase">
            Let's Make <span className="font-serif italic text-gold">Art</span>
          </h2>
          <p className="font-sans text-foreground/50 text-xs md:text-sm tracking-wide max-w-xl mt-3 font-light">
            Inquire for documentary projects, full-scale commercial edits, video shooting, or portfolio inquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start max-w-6xl mx-auto">
          
          {/* Left Column: Direct Contact Info Details */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <h3 className="font-serif text-2xl text-foreground font-light tracking-wide">
              Direct Channels
            </h3>
            
            <div className="flex flex-col gap-6 font-sans text-sm font-light">
              
              {/* Location */}
              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 border border-gold/15 bg-dark-gray/20 flex items-center justify-center text-gold group-hover:border-gold transition-colors duration-300">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-mono text-[9px] tracking-widest text-gold/60 uppercase block">Location</span>
                  <span className="text-foreground/80 group-hover:text-foreground transition-colors">{location}</span>
                </div>
              </div>

              {/* Email */}
              <a href={`mailto:${email}`} className="flex items-center gap-4 group cursor-pointer">
                <div className="w-10 h-10 border border-gold/15 bg-dark-gray/20 flex items-center justify-center text-gold group-hover:border-gold transition-colors duration-300">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-mono text-[9px] tracking-widest text-gold/60 uppercase block">Email Address</span>
                  <span className="text-foreground/80 group-hover:text-foreground transition-colors font-mono">{email}</span>
                </div>
              </a>

              {/* Phone */}
              <a href={`tel:${phone}`} className="flex items-center gap-4 group cursor-pointer">
                <div className="w-10 h-10 border border-gold/15 bg-dark-gray/20 flex items-center justify-center text-gold group-hover:border-gold transition-colors duration-300">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-mono text-[9px] tracking-widest text-gold/60 uppercase block">Phone / Mobile</span>
                  <span className="text-foreground/80 group-hover:text-foreground transition-colors font-mono">{phone}</span>
                </div>
              </a>

              {/* Instagram */}
              <a 
                href={`https://instagram.com/${instagram.replace('@', '')}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 group cursor-pointer"
              >
                <div className="w-10 h-10 border border-gold/15 bg-dark-gray/20 flex items-center justify-center text-gold group-hover:border-gold transition-colors duration-300">
                  <Camera className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-mono text-[9px] tracking-widest text-gold/60 uppercase block">Instagram Handle</span>
                  <span className="text-foreground/80 group-hover:text-foreground transition-colors font-mono">{instagram}</span>
                </div>
              </a>

            </div>

            {/* Quick Cinema telemetry decoration card */}
            <div className="mt-4 border border-gold/10 bg-dark-gray/10 p-5 relative overflow-hidden hidden lg:block">
              <div className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-gold/25" />
              <div className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l border-gold/25" />
              <span className="font-mono text-[9px] text-gold/60 tracking-[0.2em] uppercase block mb-1">
                OPERATIONAL TIMELINE
              </span>
              <p className="font-sans text-[12px] text-foreground/60 leading-relaxed font-light">
                Ready for commissioning. Documentaries, cinematic showreels, corporate narratives, and post-production consulting.
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Glassmorphic Contact Form */}
          <div className="lg:col-span-7 bg-dark-gray/20 border border-gold/10 p-6 md:p-8 relative">
            {/* Tech ticks */}
            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-gold/20" />
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-gold/20" />

            <h3 className="font-serif text-2xl text-foreground font-light tracking-wide mb-6">
              Write an Inquiry
            </h3>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-left font-sans text-xs">
              
              {/* Full Name & Email Input Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase pl-0.5">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alexander John"
                    suppressHydrationWarning
                    className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase pl-0.5">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. alex@example.com"
                    suppressHydrationWarning
                    className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none font-mono"
                  />
                </div>
              </div>

              {/* Subject Input */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase pl-0.5">Subject</label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g. Documentary Shoot Inquiry"
                  suppressHydrationWarning
                  className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none"
                />
              </div>

              {/* Message Input */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase pl-0.5">Message / Requirements</label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your scene board, estimated period, filming locations..."
                  suppressHydrationWarning
                  className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none resize-none"
                />
              </div>

              {/* Action Submit Button */}
              <div className="mt-2 flex flex-col gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gold hover:bg-gold-hover disabled:bg-gold/45 text-background font-mono text-[10px] tracking-[0.25em] uppercase font-bold py-4 transition-all duration-300 border border-gold hover:shadow-[0_0_20px_rgba(200,169,110,0.15)] flex items-center justify-center gap-2.5 rounded-none outline-none select-none cursor-default"
                >
                  {isSubmitting ? (
                    <Loader2 className="w-4 h-4 animate-spin text-background" />
                  ) : (
                    <Send className="w-3.5 h-3.5" />
                  )}
                  <span>Transmit Inquiry</span>
                </button>

                {/* Banner Status */}
                {submitSuccess && (
                  <div className="bg-gold/10 border border-gold/25 p-3 text-gold text-center tracking-wide font-light">
                    Message transmitted successfully! Momen will review and reply shortly.
                  </div>
                )}

                {submitError && (
                  <div className="bg-red-500/10 border border-red-500/25 p-3 text-red-500 text-center tracking-wide font-light">
                    {submitError}
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
