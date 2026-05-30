'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Navbar from '../landing/Navbar';
import Footer from '../landing/Footer';
import { Camera, Calendar, MapPin, Award, Shield, FileText } from 'lucide-react';

const experiences = [
  {
    company: 'Al-Manara Media Company',
    company_ar: 'شركة المنارة للإعلام',
    role: 'Lead Videographer & Editor',
    role_ar: 'مصور ومحرر فيديو ميداني رئيسي',
    year: '2024',
    desc: 'Covered operations, field reporting support, and fast-paced cinematic editing under extreme situations during the 2024 war.',
    desc_ar: 'تغطية الأحداث الميدانية، دعم التقارير الإخبارية، والمونتاج السينمائي السريع تحت ظروف الحرب الصعبة لعام 2024.'
  },
  {
    company: 'Al Jazeera Mubasher',
    company_ar: 'الجزيرة مباشر',
    role: 'Field Conflict Videographer',
    role_ar: 'مصور صحفي ميداني',
    year: '2023',
    desc: 'Captured critical live and high-quality conflict zone footage. Collaborated with global journalists for digital and television broadcast.',
    desc_ar: 'توثيق لقطات حية وعالية الجودة من مناطق النزاع، والتعاون مع الصحفيين لتغطية البث التلفزيوني والرقمي للجزيرة.'
  },
  {
    company: 'World Health Organization (WHO)',
    company_ar: 'منظمة الصحة العالمية',
    role: 'Documentary Filmmaker',
    role_ar: 'مصور وثائقي ميداني للجهود الطبية',
    year: '2023',
    desc: 'Filmed humanitarian medical relief operations in active conflict zones, capturing the impact of health infrastructure damage.',
    desc_ar: 'توثيق عمليات الإغاثة الطبية والإنسانية في الميدان لتسليط الضوء على الأزمة الصحية وتأثير الحرب على المدنيين.'
  },
  {
    company: 'The Islamic University of Gaza',
    company_ar: 'الجامعة الإسلامية بغزة',
    role: 'Institutional Filmmaker',
    role_ar: 'صانع أفلام ومصور الجامعة الرسمي',
    year: '2023',
    desc: 'Produced promotional documentaries and covered key events and research breakthroughs for institutional media portals.',
    desc_ar: 'إنتاج الأفلام الترويجية والأكاديمية وتغطية الفعاليات والمؤتمرات الرسمية لبوابة الجامعة الإعلامية.'
  },
  {
    company: 'Cinta Gaza Malaysia',
    company_ar: 'جمعية سينتا غزة ماليزيا',
    role: 'Humanitarian Photographer & Documentarian',
    role_ar: 'موثق ومصور ميداني إنساني',
    year: '2023',
    desc: 'Prepared narrative storyboards and directed promotional campaign videos showcasing shelter and food relief initiatives.',
    desc_ar: 'إعداد سيناريوهات القصص وتصوير وإخراج المواد المرئية للحملات الإغاثية ومشاريع إعادة الإعمار.'
  }
];

const gearItems = [
  { category: 'Cine Cameras', items: ['Canon R6 Mirrorless', 'Canon 5D Mark IV DSLR', 'DJI Mavic Pro Drone'] },
  { category: 'Lenses Suite', items: ['Canon 16–35mm f/2.8 L', 'Canon 24–105mm f/4 L', 'Canon 70–200mm f/2.8 L II', 'Sigma Art 24mm f/1.4', 'Sigma Art 50mm f/1.4', 'Sigma Art 85mm f/1.4'] },
  { category: 'Stabilizers & Audio', items: ['DJI Ronin RS2 Pro Gimbal', 'DJI Ronin S Standard', 'Rode Wireless GO II Mic Suite', 'Sennheiser Shotgun Mics'] }
];

export default function BioPage() {
  const displayPhoto = 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=600&auto=format&fit=crop';
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background text-foreground pt-32 pb-24 px-6 md:px-12 relative overflow-hidden">
        
        {/* Aesthetic Background Lighting */}
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[150px] pointer-events-none opacity-50" />
        <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-gold/3 rounded-full blur-[120px] pointer-events-none opacity-30" />
        
        <div className="max-w-6xl mx-auto relative z-10">
          
          {/* PAGE HEADER */}
          <div className="border-b border-[var(--border-tone)] pb-16 mb-20">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-[1px] bg-gold" />
              <span className="font-mono text-[9px] tracking-[0.4em] text-gold uppercase">JOURNAL & STORY</span>
            </div>
            <h1 className="font-serif text-5xl md:text-8xl font-light tracking-wide uppercase leading-none mb-6">
              Editorial Biography
            </h1>
            <p className="font-mono text-[10px] sm:text-xs tracking-[0.3em] text-foreground/40 uppercase">
              Momen S. Al-Qrinawi • Documenting History Through The Lens
            </p>
          </div>

          {/* EDITORIAL TWO-COLUMN LAYOUT */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 mb-32">
            
            {/* LEFT SIDE: In-Depth Narrative */}
            <div className="lg:col-span-7 flex flex-col gap-10">
              <h2 className="font-serif text-3xl md:text-4xl font-light text-foreground leading-tight">
                "Every frame is a testimony to resilience. The camera doesn't just record; it gives a voice to those standing firm in the face of history."
              </h2>
              
              <div className="w-16 h-[1px] bg-gold/40" />

              <div className="flex flex-col gap-6 font-sans text-foreground/75 leading-relaxed text-sm md:text-base font-light tracking-wide">
                <p>
                  Graduated with an advanced Multimedia degree from Palestine Technical College in 2019, Momen S. Al-Qrinawi has forged a prestigious career in video production, field photojournalism, and post-production editing. He has built a solid reputation capturing human stories and covering critical events.
                </p>
                <p>
                  His professional portfolio spans high-stakes conflict coverage with <strong className="text-foreground">Al Jazeera Mubasher</strong>, medical relief documentaries with the <strong className="text-foreground">World Health Organization (WHO)</strong>, and prominent humanitarian visual campaigns with <strong className="text-foreground">Cinta Gaza Malaysia</strong>.
                </p>
                <p>
                  Using modern equipment and cinematic narrative styles, Momen is committed to producing work that inspires empathy and captures history. Currently based in Gaza, Palestine, Momen continues to document the human landscape with artistic integrity and cinematic rigor.
                </p>
              </div>

              {/* Quote Block */}
              <div className="border border-[var(--border-tone)] bg-dark-gray/30 backdrop-blur-sm p-8 relative overflow-hidden mt-6">
                <div className="absolute top-0 left-0 w-[2px] h-full bg-gold" />
                <p className="font-serif text-lg italic text-foreground/90 leading-relaxed">
                  "Documenting the truth in conflict zones requires not just technical skill, but strict commitment to factual accuracy, respect for local customs, and complete professional dedication."
                </p>
                <span className="font-mono text-[8px] tracking-[0.25em] text-gold uppercase mt-4 block">
                  — DIRECTIVE ON JOURNALISTIC ETHICS
                </span>
              </div>
            </div>

            {/* RIGHT SIDE: Viewfinder Frame & Coordinates Shelf */}
            <div className="lg:col-span-5 flex flex-col gap-10">
              
              {/* Frame Container */}
              <div className="border border-[var(--border-tone)] bg-dark-gray p-4 relative shadow-[0_20px_40px_rgba(0,0,0,0.05)]">
                {/* Viewfinder Overlay notches */}
                <div className="absolute inset-6 border border-foreground/[0.04] z-20 pointer-events-none p-3 flex flex-col justify-between">
                  <div className="flex justify-between">
                    <div className="w-3.5 h-3.5 border-t border-l border-foreground/30" />
                    <div className="w-3.5 h-3.5 border-t border-r border-foreground/30" />
                  </div>
                  <div className="flex justify-between">
                    <div className="w-3.5 h-3.5 border-b border-l border-foreground/30" />
                    <div className="w-3.5 h-3.5 border-b border-r border-foreground/30" />
                  </div>
                </div>

                <div className="aspect-[4/5] overflow-hidden bg-background border border-[var(--border-tone)]">
                  <img 
                    src={displayPhoto} 
                    alt="Momen S. Al-Qrinawi Portrait" 
                    className="w-full h-full object-cover grayscale opacity-75 hover:grayscale-0 hover:scale-105 transition-all duration-[1.2s] ease-[0.16, 1, 0.3, 1]"
                  />
                </div>
              </div>

              {/* Technical Specifications Board */}
              <div className="border border-[var(--border-tone)] bg-dark-gray/60 backdrop-blur-md p-8 relative">
                <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-gold/30" />
                <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-gold/30" />
                
                <h3 className="font-mono text-[9px] tracking-[0.3em] text-foreground/50 mb-6 uppercase">SLATE FILE INFO</h3>
                
                <div className="flex flex-col gap-4 font-mono text-[10px] text-foreground/60">
                  <div className="flex justify-between border-b border-[var(--border-tone)] pb-2">
                    <span>ROLE</span>
                    <strong className="text-foreground font-normal">DIRECTOR OF PHOTOGRAPHY</strong>
                  </div>
                  <div className="flex justify-between border-b border-[var(--border-tone)] pb-2">
                    <span>CREDENTIAL</span>
                    <strong className="text-foreground font-normal">MULTIMEDIA DEGREE (PTC)</strong>
                  </div>
                  <div className="flex justify-between border-b border-[var(--border-tone)] pb-2">
                    <span>GPS FOCUS</span>
                    <strong className="text-gold font-normal">GAZA, PALESTINE</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>STATUS</span>
                    <strong className="text-emerald-500 font-normal">ACTIVE FIELD AGENT</strong>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* TIMELINE SECTION */}
          <div className="mb-32">
            <div className="flex items-center gap-3 mb-16">
              <span className="w-8 h-[1px] bg-gold" />
              <span className="font-mono text-[9px] tracking-[0.4em] text-gold uppercase">HISTORY & MILESTONES</span>
            </div>

            <div className="relative border-l border-[var(--border-tone)] pl-8 md:pl-16 ml-4 flex flex-col gap-12">
              {experiences.map((exp, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.1 }}
                  className="relative group"
                >
                  {/* Timeline bullet dial */}
                  <div className="absolute -left-[39px] md:-left-[71px] top-1 w-[15px] h-[15px] rounded-full border-2 border-gold bg-background group-hover:bg-gold transition-colors duration-500 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-background rounded-full" />
                  </div>
                  
                  <div className="border border-[var(--border-tone)] bg-dark-gray/30 p-8 hover:border-gold/20 transition-all duration-500 relative">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Calendar className="w-3.5 h-3.5 text-gold" />
                          <span className="font-mono text-[10px] tracking-widest text-gold font-bold">{exp.year}</span>
                        </div>
                        <h3 className="font-serif text-xl sm:text-2xl text-foreground font-light group-hover:text-gold transition-colors duration-300">
                          {exp.role}
                        </h3>
                        <p className="font-sans text-xs sm:text-sm text-foreground/50 leading-relaxed font-light mt-3 max-w-xl">
                          {exp.desc}
                        </p>
                      </div>

                      <div className="md:text-right flex flex-col items-start md:items-end">
                        <span className="font-serif text-base text-foreground/75 font-light">{exp.company}</span>
                        <span className="font-serif text-xs text-foreground/45 mt-1" dir="rtl">{exp.company_ar}</span>
                      </div>

                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* EQUIPMENT SHELF SECTION */}
          <div>
            <div className="flex items-center gap-3 mb-16">
              <span className="w-8 h-[1px] bg-gold" />
              <span className="font-mono text-[9px] tracking-[0.4em] text-gold uppercase">EQUIPMENT & CINEMATIC RIGS</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {gearItems.map((gear, i) => (
                <div key={i} className="border border-[var(--border-tone)] bg-dark-gray/30 backdrop-blur-sm p-8 hover:border-gold/10 transition-all duration-300 relative">
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-foreground/5" />
                  
                  <div className="flex items-center gap-3 border-b border-[var(--border-tone)] pb-4 mb-6">
                    <Camera className="w-4 h-4 text-gold" />
                    <h3 className="font-serif text-lg tracking-wider font-light text-foreground">{gear.category}</h3>
                  </div>
                  
                  <ul className="flex flex-col gap-4 font-mono text-[10px] tracking-wider text-foreground/50">
                    {gear.items.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2.5">
                        <span className="w-1.5 h-1.5 bg-gold rounded-full" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
