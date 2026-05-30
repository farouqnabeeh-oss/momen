'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../landing/Navbar';
import Footer from '../landing/Footer';
import { ShieldCheck, MessageSquare, Briefcase, Award, CheckCircle, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';

interface ClientItem {
  company: string;
  company_ar?: string;
  scope: string;
  scope_ar?: string;
  achievement: string;
  testimonial: string;
  reviewer: string;
  avatar_url?: string;
}

const clientsList: ClientItem[] = [
  {
    company: 'Al Jazeera Mubasher',
    company_ar: 'الجزيرة مباشر',
    scope: 'Conflict Zone Photojournalism & Videography',
    scope_ar: 'التغطية الصحفية الميدانية والمصورة لمناطق الصراع',
    achievement: '100+ Live Broadcast Hours & Special Reports',
    testimonial: 'Momen exhibited outstanding bravery and professional camera management during high-stakes conflict coverage. His footage is sharp, narrative-driven, and highly ethical.',
    reviewer: 'Senior Producer, Al Jazeera Field Bureau'
  },
  {
    company: 'World Health Organization (WHO)',
    company_ar: 'منظمة الصحة العالمية',
    scope: 'Humanitarian Medical Aid Documentary Production',
    scope_ar: 'إنتاج الأفلام الوثائقية للمساعدات الطبية والإنسانية',
    achievement: '3 Documentary Chapters on Hospital Infrastructures',
    testimonial: 'Under extremely difficult conditions, Momen was able to document our medical relief efforts with visual grace and respect for the patients. An exceptional documentary filmmaker.',
    reviewer: 'WHO Media Communications Coordinator'
  },
  {
    company: 'Al-Manara Media Company',
    company_ar: 'شركة المنارة للإعلام',
    scope: 'Commercial Promos & Broad Scale Field Video Production',
    scope_ar: 'الإنتاج المرئي والإعلانات لصالح المنارات الإعلامية',
    achievement: 'Lead Editor for multiple viral video projects in 2024',
    testimonial: 'Momen’s speed, narrative structure, and video styling in post-production gave our broadcast channels a powerful visual edge.',
    reviewer: 'Executive Director, Al-Manara'
  },
  {
    company: 'Cinta Gaza Malaysia',
    company_ar: 'جمعية سينتا غزة ماليزيا',
    scope: 'Charity Aid Campaigns & Campaign Promos',
    scope_ar: 'تصوير وإخراج الحملات الإعلامية لجمعيات الإغاثة والتعمير',
    achievement: '5 Highly Successful Online Fundraiser Promo Packages',
    testimonial: 'A great storyteller. Momen doesn\'t just capture videos; he crafts visual emotional bridges that helped connect donors directly with our relief works on the ground.',
    reviewer: 'Campaign Lead Director'
  },
  {
    company: 'The Islamic University of Gaza',
    company_ar: 'الجامعة الإسلامية بغزة',
    scope: 'Institutional Promos & Academic Portfolios',
    scope_ar: 'الأفلام الوثائقية والترويجية للمؤسسات والجامعات',
    achievement: '2 Institutional Promo Films & Event Coverage Packages',
    testimonial: 'Professional, punctual, and highly creative. Momen successfully documented our institutional milestones and campus culture with premium quality.',
    reviewer: 'Public Relations Office'
  }
];

export default function ClientsPage() {
  const [clients, setClients] = useState<ClientItem[]>(clientsList);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const { data, error } = await supabase
          .from('testimonials')
          .select('*')
          .order('display_order', { ascending: true });
        
        if (data && data.length > 0 && !error) {
          setClients(data.map((item: any) => ({
            company: item.company || '',
            company_ar: item.company_ar || '',
            scope: item.scope || item.scope_en || '',
            scope_ar: item.scope_ar || '',
            achievement: item.achievement || '',
            testimonial: item.testimonial || item.text || '',
            reviewer: item.reviewer || item.name || '',
            avatar_url: item.avatar_url || ''
          })));
        }
      } catch (err) {
        console.error("Failed to fetch clients, falling back:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchClients();
  }, []);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background text-foreground pt-32 pb-24 px-6 md:px-12 relative overflow-hidden">
        
        {/* Ambient Backlight */}
        <div className="absolute top-1/3 left-1/3 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[150px] pointer-events-none opacity-40" />

        <div className="max-w-6xl mx-auto relative z-10">

          {/* PAGE HEADER */}
          <div className="border-b border-[var(--border-tone)] pb-16 mb-20">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-[1px] bg-gold" />
              <span className="font-mono text-[9px] tracking-[0.4em] text-gold uppercase">GLOBAL TRUST</span>
            </div>
            <h1 className="font-serif text-5xl md:text-8xl font-light tracking-wide uppercase leading-none mb-6">
              Media Partners
            </h1>
            <p className="font-mono text-[10px] sm:text-xs tracking-[0.3em] text-foreground/40 uppercase">
              Trusted by international media organizations & humanitarian networks
            </p>
          </div>

          {/* Loading state indicator */}
          {isLoading && (
            <div className="flex flex-col items-center justify-center gap-4 py-24 select-none">
              <Loader2 className="w-8 h-8 animate-spin text-gold" />
              <span className="font-mono text-[10px] tracking-widest text-gold uppercase animate-pulse">
                RETRIEVING CLIENT ARCHIVES...
              </span>
            </div>
          )}

          {/* CARDS LIST WITH GOLD OVERLAYS */}
          {!isLoading && (
            <div className="flex flex-col gap-12 mb-24">
              {clients.map((client, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="group border border-[var(--border-tone)] bg-dark-gray/20 backdrop-blur-md p-8 md:p-12 hover:border-gold/30 transition-all duration-500 relative"
                >
                  {/* Visual corners */}
                  <div className="absolute top-0 left-0 w-3 h-[1px] bg-gold group-hover:w-8 transition-all duration-500" />
                  <div className="absolute top-0 left-0 h-3 w-[1px] bg-gold group-hover:h-8 transition-all duration-500" />
                  <div className="absolute bottom-0 right-0 w-3 h-[1px] bg-gold/30" />
                  <div className="absolute bottom-0 right-0 h-3 w-[1px] bg-gold/30" />

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    
                    {/* Left Column: Organization Details */}
                    <div className="lg:col-span-5">
                      <span className="font-mono text-[8px] tracking-[0.3em] text-gold uppercase mb-2 block">
                        PARTNER DIRECTORY • 0{i + 1}
                      </span>
                      
                      {client.avatar_url && (
                        <div className="w-16 h-16 rounded-full overflow-hidden border border-gold/25 mb-4 bg-dark-gray flex items-center justify-center">
                          <img src={client.avatar_url} alt={client.company} className="w-full h-full object-cover" />
                        </div>
                      )}

                      <h2 className="font-serif text-2xl md:text-3xl text-foreground group-hover:text-gold transition-colors duration-500 font-light">
                        {client.company}
                      </h2>
                      {client.company_ar && (
                        <p className="font-serif text-base text-foreground/40 font-light mt-1.5" dir="rtl">
                          {client.company_ar}
                        </p>
                      )}

                      <div className="mt-8 flex flex-col gap-4 font-mono text-[9px] tracking-wider text-foreground/50">
                        {client.scope && (
                          <div className="flex items-center gap-3">
                            <Briefcase className="w-3.5 h-3.5 text-gold/60 shrink-0" />
                            <span>SCOPE: <strong className="text-foreground/80">{client.scope}</strong></span>
                          </div>
                        )}
                        {client.achievement && (
                          <div className="flex items-center gap-3">
                            <Award className="w-3.5 h-3.5 text-gold/60 shrink-0" />
                            <span>RECORD: <strong className="text-foreground/80">{client.achievement}</strong></span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Right Column: Narrative Testimonial */}
                    <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-[var(--border-tone)] pt-6 lg:pt-0 lg:pl-10">
                      <MessageSquare className="w-6 h-6 text-gold/40 mb-4" />
                      <p className="font-serif text-base sm:text-lg italic text-foreground/80 leading-relaxed font-light">
                        "{client.testimonial}"
                      </p>
                      <div className="mt-6 flex items-center gap-3">
                        <span className="w-6 h-[1px] bg-gold" />
                        <span className="font-mono text-[9px] tracking-[0.25em] text-gold uppercase">
                          {client.reviewer}
                        </span>
                      </div>
                    </div>

                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* CHARTER OF CONDUCT */}
          <div className="border border-[var(--border-tone)] bg-dark-gray/30 backdrop-blur-md p-10 md:p-14 text-center max-w-3xl mx-auto flex flex-col items-center gap-6 relative">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-gold/5 via-gold/30 to-gold/5" />
            
            <ShieldCheck className="w-12 h-12 text-gold" />
            <h3 className="font-serif text-2xl md:text-3xl font-light text-foreground tracking-wide">
              Journalistic Integrity & Safety Standards
            </h3>
            <p className="font-sans text-foreground/60 text-sm leading-relaxed max-w-xl font-light">
              Operating inside complex media landscapes requires complete compliance with international press rules, respect for visual ethics, and safety procedures. We maintain high standards in footage handling, metadata logging, and source protection.
            </p>
            
            <div className="flex flex-wrap justify-center gap-6 mt-4 font-mono text-[8px] tracking-[0.25em] text-foreground/40 uppercase">
              <span className="flex items-center gap-2">
                <CheckCircle className="w-3 h-3 text-gold" />
                <span>ACCURACY VERIFIED</span>
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle className="w-3 h-3 text-gold" />
                <span>SECURE ARCHIVES</span>
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle className="w-3 h-3 text-gold" />
                <span>PRESS CONVENTIONS</span>
              </span>
            </div>
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
