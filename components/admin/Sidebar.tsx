'use strict';
'use client';

import React from 'react';
import { User, Briefcase, Award, Wrench, GraduationCap, LogOut, Mail, Layers, Layout, Film, Camera, Palette, Users, Database, X } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/lib/LanguageContext';

interface SidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ activeSection, setActiveSection, isOpen, onClose }: SidebarProps) {
  const router = useRouter();
  const { t, isRtl, toggleLocale, locale } = useLanguage();

  const menuItems = [
    { id: 'profile', name: t('admin.tab.profile'), icon: <User className="w-4 h-4" /> },
    { id: 'experiences', name: t('admin.tab.experiences'), icon: <Briefcase className="w-4 h-4" /> },
    { id: 'pages', name: isRtl ? 'باني الصفحات' : 'Page Builder', icon: <Layout className="w-4 h-4" /> },
    { id: 'skills', name: t('admin.tab.skills'), icon: <Award className="w-4 h-4" /> },
    { id: 'gear', name: t('admin.tab.gear'), icon: <Wrench className="w-4 h-4" /> },
    { id: 'education', name: t('admin.tab.education'), icon: <GraduationCap className="w-4 h-4" /> },
    { id: 'sections', name: isRtl ? 'ترتيب السكاشن' : 'Homepage Sections', icon: <Layers className="w-4 h-4" /> },
    { id: 'featured_works', name: isRtl ? 'الأعمال المميزة' : 'Featured Works', icon: <Film className="w-4 h-4" /> },
    { id: 'messages', name: t('admin.tab.messages'), icon: <Mail className="w-4 h-4" /> },
    { id: 'videos', name: isRtl ? 'الفيديوهات' : 'Videos', icon: <Film className="w-4 h-4" /> },
    { id: 'images', name: isRtl ? 'الصور' : 'Images', icon: <Camera className="w-4 h-4" /> },
    { id: 'designs', name: isRtl ? 'التصاميم' : 'Designs', icon: <Palette className="w-4 h-4" /> },
    { id: 'clients', name: isRtl ? 'العملاء والشهادات' : 'Clients', icon: <Users className="w-4 h-4" /> },
  ];

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      router.push('/admin/login');
      router.refresh();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const handleItemClick = (id: string) => {
    setActiveSection(id);
    // Close sidebar automatically on mobile after picking a section
    onClose();
  };

  return (
    <>
      {/* Semi-transparent Backdrop overlay for mobile screens */}
      {isOpen && (
        <div 
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden transition-opacity duration-300"
        />
      )}

      <aside 
        className={`w-64 bg-dark-gray/95 flex flex-col justify-between h-screen fixed top-0 z-50 pt-8 pb-6 px-4 transition-transform duration-300 ease-in-out md:translate-x-0 ${
          isOpen
            ? 'translate-x-0'
            : isRtl 
              ? 'translate-x-full' 
              : '-translate-x-full'
        } ${
          isRtl 
            ? 'right-0 border-l border-gold/10' 
            : 'left-0 border-r border-gold/10'
        }`}
      >
        <div className={`flex flex-col gap-6 ${isRtl ? 'text-right' : 'text-left'}`}>
          {/* Admin Branding & Close Button */}
          <div className="flex items-center justify-between px-3">
            <div>
              <span className="font-serif text-[15px] sm:text-base tracking-[0.1em] text-foreground block uppercase font-medium">
                {isRtl ? 'مؤمن القريناوي' : 'M. Al-Qrinawi'}
              </span>
              <span className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase block -mt-1 font-semibold">
                {isRtl ? 'لوحة التحكم' : 'Control Panel'}
              </span>
            </div>

            {/* Mobile Close Button */}
            <button
              onClick={onClose}
              className="p-1.5 border border-gold/10 hover:border-gold/30 text-foreground/60 hover:text-gold transition-colors md:hidden cursor-pointer rounded-none"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className={`px-3 flex items-center justify-between gap-2 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
            <div className="flex items-center gap-1.5 shrink-0">
              {/* Database setup icon */}
              <button
                onClick={() => handleItemClick('setup')}
                title={isRtl ? 'إعدادات النظام المتقدمة' : 'Advanced System Setup'}
                className={`p-1.5 border transition-colors cursor-pointer rounded-none ${
                  activeSection === 'setup'
                    ? 'border-gold text-gold bg-gold/5'
                    : 'border-gold/10 text-gold/60 hover:text-gold hover:border-gold/30'
                }`}
              >
                <Database className="w-3 h-3" />
              </button>

              {/* Lang Switcher */}
              <button
                onClick={toggleLocale}
                className="font-mono text-[9px] text-gold hover:text-foreground transition-colors border border-gold/20 hover:border-gold px-2 py-1 bg-background/50 cursor-pointer"
              >
                {locale === 'en' ? 'AR' : 'EN'}
              </button>
            </div>
          </div>

          {/* Navigation Menu */}
          <nav className="flex flex-col gap-1 overflow-y-auto max-h-[60vh] pr-1 scrollbar-thin">
            {menuItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item.id)}
                  className={`flex items-center gap-3.5 px-4 py-3 text-[11px] font-mono tracking-widest uppercase transition-all duration-300 relative rounded-none ${
                    isRtl ? 'flex-row-reverse text-right' : 'flex-row text-left'
                  } ${
                    isActive
                      ? 'text-gold bg-gold/5 font-semibold'
                      : 'text-foreground/60 hover:text-foreground hover:bg-white/5'
                  }`}
                >
                  {/* Active Indicator Vertical line */}
                  {isActive && (
                    <span className={`absolute inset-y-0 w-[2px] bg-gold ${isRtl ? 'right-0' : 'left-0'}`} />
                  )}
                  {item.icon}
                  <span>{item.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Logout Row */}
        <div className="border-t border-gold/10 pt-4">
          <button
            onClick={handleLogout}
            className={`flex items-center gap-3.5 px-4 py-3 text-[11px] font-mono tracking-widest uppercase text-red-500/80 hover:text-red-400 hover:bg-red-950/10 transition-all duration-300 w-full rounded-none ${
              isRtl ? 'flex-row-reverse text-right' : 'flex-row text-left'
            }`}
          >
            <LogOut className="w-4 h-4" />
            <span>{t('admin.logout')}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
