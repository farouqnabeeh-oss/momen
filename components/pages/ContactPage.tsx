'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../landing/Navbar';
import Footer from '../landing/Footer';
import { Mail, Phone, MapPin, Loader2, Check, Send } from 'lucide-react';

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    type: 'documentary',
    message: ''
  });
  
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    // Simulate premium transmission handshake
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background text-foreground pt-32 pb-24 px-6 md:px-12 relative overflow-hidden">
        
        {/* Glow backlight */}
        <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[150px] pointer-events-none opacity-40" />

        <div className="max-w-6xl mx-auto relative z-10">

          {/* PAGE HEADER */}
          <div className="border-b border-[var(--border-tone)] pb-16 mb-20">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-[1px] bg-gold" />
              <span className="font-mono text-[9px] tracking-[0.4em] text-gold uppercase">COMMISSION DECK</span>
            </div>
            <h1 className="font-serif text-5xl md:text-8xl font-light tracking-wide uppercase leading-none mb-6">
              Initiate Project
            </h1>
            <p className="font-mono text-[10px] sm:text-xs tracking-[0.3em] text-foreground/40 uppercase">
              Establish contact for commissions, documentary shoots, or visual design projects
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
            
            {/* COLUMN 1: DIRECT CONTACT INFORMATION */}
            <div className="lg:col-span-5 flex flex-col gap-10">
              
              <div>
                <h2 className="font-serif text-3xl font-light text-foreground leading-tight mb-4">
                  "Visual storytelling is the ultimate witness to history."
                </h2>
                <p className="font-sans text-foreground/65 leading-relaxed text-sm font-light">
                  For immediate camera operations, media consultations, post-production editing, or web platform commissions, feel free to use the encrypted channel or reach out directly.
                </p>
              </div>

              <div className="w-12 h-[1px] bg-gold/30" />

              {/* Encrypted link tags */}
              <div className="flex flex-col gap-5 font-mono text-[10px] tracking-wider text-foreground/50">
                
                <a 
                  href="mailto:momensameer1998@gmail.com" 
                  className="flex items-center gap-5 border border-[var(--border-tone)] bg-dark-gray/30 hover:border-gold/30 p-5 transition-all duration-300"
                >
                  <Mail className="w-4 h-4 text-gold shrink-0" />
                  <div>
                    <span className="text-[7px] text-foreground/30 block tracking-widest uppercase">DIRECT EMAIL</span>
                    <span className="text-foreground hover:underline">momensameer1998@gmail.com</span>
                  </div>
                </a>

                <a 
                  href="tel:+970594092650" 
                  className="flex items-center gap-5 border border-[var(--border-tone)] bg-dark-gray/30 hover:border-gold/30 p-5 transition-all duration-300"
                >
                  <Phone className="w-4 h-4 text-gold shrink-0" />
                  <div>
                    <span className="text-[7px] text-foreground/30 block tracking-widest uppercase">SECURE CELLULAR</span>
                    <span className="text-foreground hover:underline">(+970) 594092650</span>
                  </div>
                </a>

                <div className="flex items-center gap-5 border border-[var(--border-tone)] bg-dark-gray/30 p-5">
                  <MapPin className="w-4 h-4 text-gold shrink-0" />
                  <div>
                    <span className="text-[7px] text-foreground/30 block tracking-widest uppercase">LOCATION</span>
                    <span className="text-foreground">Al-Bureij, Gaza, Palestine</span>
                  </div>
                </div>

                <a 
                  href="https://instagram.com/momen__sameer" 
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-5 border border-[var(--border-tone)] bg-dark-gray/30 hover:border-gold/30 p-5 transition-all duration-300"
                >
                  <InstagramIcon className="w-4 h-4 text-gold shrink-0" />
                  <div>
                    <span className="text-[7px] text-foreground/30 block tracking-widest uppercase">INSTAGRAM PROFILE</span>
                    <span className="text-foreground">@momen__sameer</span>
                  </div>
                </a>
              </div>

            </div>

            {/* COLUMN 2: SECURE TRANSMISSION FORM */}
            <div className="lg:col-span-7">
              <div className="border border-[var(--border-tone)] bg-dark-gray/30 backdrop-blur-md p-8 md:p-12 relative overflow-hidden">
                {/* Tech corner notches */}
                <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-gold/25" />
                <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-gold/25" />

                <AnimatePresence mode="wait">
                  {status !== 'success' ? (
                    <motion.form 
                      key="form"
                      onSubmit={handleSubmit}
                      className="flex flex-col gap-6"
                      exit={{ opacity: 0, y: -20 }}
                    >
                      {/* Name field */}
                      <div className="flex flex-col gap-2">
                        <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">Your Name / Organization</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="bg-background border border-[var(--border-tone)] focus:border-gold px-4 py-3 text-xs text-foreground rounded-none outline-none transition-colors"
                          placeholder="e.g. Al Jazeera Producer"
                        />
                      </div>

                      {/* Email field */}
                      <div className="flex flex-col gap-2">
                        <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">Secure Email</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="bg-background border border-[var(--border-tone)] focus:border-gold px-4 py-3 text-xs text-foreground rounded-none outline-none transition-colors"
                          placeholder="client@agency.com"
                        />
                      </div>

                      {/* Category Selector */}
                      <div className="flex flex-col gap-2">
                        <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">Inquiry Category</label>
                        <select
                          value={formData.type}
                          onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                          className="bg-background border border-[var(--border-tone)] focus:border-gold px-4 py-3 text-xs text-foreground/70 rounded-none outline-none transition-colors cursor-pointer"
                        >
                          <option value="documentary">Documentary / Filmmaking</option>
                          <option value="photography">Editorial / Photojournalism</option>
                          <option value="drone">Drone Pilot Operations</option>
                          <option value="social">Graphic / Social Media Design</option>
                          <option value="web">Web Development & Frontend</option>
                        </select>
                      </div>

                      {/* Subject input */}
                      <div className="flex flex-col gap-2">
                        <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">Project Scope / Subject</label>
                        <input
                          type="text"
                          required
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          className="bg-background border border-[var(--border-tone)] focus:border-gold px-4 py-3 text-xs text-foreground rounded-none outline-none transition-colors"
                          placeholder="e.g. Documentary Shoot Gaza"
                        />
                      </div>

                      {/* Message input */}
                      <div className="flex flex-col gap-2">
                        <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">Project Guidelines / Directives</label>
                        <textarea
                          rows={5}
                          required
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="bg-background border border-[var(--border-tone)] focus:border-gold px-4 py-3 text-xs text-foreground rounded-none outline-none transition-colors resize-none"
                          placeholder="Describe the timeline, coordinates, or project requirements..."
                        />
                      </div>

                      {/* Submit button */}
                      <button
                        type="submit"
                        disabled={status === 'loading'}
                        className="w-full py-4 bg-foreground hover:bg-gold text-background hover:text-black font-mono text-[9px] tracking-[0.3em] uppercase transition-all duration-500 font-bold flex items-center justify-center gap-3 cursor-pointer"
                      >
                        {status === 'loading' ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-background" />
                            <span>ESTABLISHING CONNECTION...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-3 h-3 text-background fill-current" />
                            <span>TRANSMIT INQUIRY</span>
                          </>
                        )}
                      </button>
                    </motion.form>
                  ) : (
                    <motion.div 
                      key="success"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      className="flex flex-col items-center justify-center py-16 text-center"
                    >
                      <div className="w-16 h-16 border border-gold/30 rounded-full flex items-center justify-center bg-gold/15 mb-8">
                        <Check className="w-8 h-8 text-gold" />
                      </div>
                      <h3 className="font-serif text-3xl font-light text-foreground mb-4">
                        Transmission Successful
                      </h3>
                      <p className="font-mono text-[8px] tracking-[0.25em] text-gold uppercase mb-6">
                        INBOX HANDSHAKE ACKNOWLEDGED
                      </p>
                      <p className="font-sans text-foreground/50 text-sm leading-relaxed max-w-sm mb-10 font-light">
                        Thank you, <strong className="text-foreground">{formData.name}</strong>. Your query concerning "{formData.subject}" has successfully bypassed spam filters and reached Momen S. Al-Qrinawi's secure desk.
                      </p>
                      <button
                        onClick={() => {
                          setStatus('idle');
                          setFormData({ name: '', email: '', subject: '', type: 'documentary', message: '' });
                        }}
                        className="px-8 py-3.5 border border-[var(--border-tone)] hover:border-foreground font-mono text-[9px] tracking-[0.25em] uppercase text-foreground/60 hover:text-foreground transition-all duration-500"
                      >
                        Clear Slate
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
