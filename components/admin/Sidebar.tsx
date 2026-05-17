'use strict';
'use client';

import React from 'react';
import { User, Briefcase, Award, Wrench, GraduationCap, LogOut } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

interface SidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function Sidebar({ activeSection, setActiveSection }: SidebarProps) {
  const router = useRouter();

  const menuItems = [
    { id: 'profile', name: 'Profile', icon: <User className="w-4 h-4" /> },
    { id: 'experiences', name: 'Experience', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'skills', name: 'Skills', icon: <Award className="w-4 h-4" /> },
    { id: 'gear', name: 'Gear', icon: <Wrench className="w-4 h-4" /> },
    { id: 'education', name: 'Education', icon: <GraduationCap className="w-4 h-4" /> },
  ];

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      // Force page refresh and push to login
      router.push('/admin/login');
      router.refresh();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <aside className="w-64 bg-dark-gray/90 border-r border-gold/10 flex flex-col justify-between h-screen fixed top-0 left-0 z-30 pt-8 pb-6 px-4">
      <div className="flex flex-col gap-8">
        {/* Admin Branding */}
        <div className="px-3">
          <span className="font-serif text-lg tracking-[0.15em] text-foreground block uppercase font-medium">
            Momen Al-Qrinawi
          </span>
          <span className="font-mono text-[9px] tracking-[0.25em] text-gold uppercase block -mt-1 font-semibold">
            Control Panel
          </span>
        </div>

        {/* Navigation Menu */}
        <nav className="flex flex-col gap-1">
          {menuItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`flex items-center gap-3.5 px-4 py-3.5 text-xs font-mono tracking-widest uppercase transition-all duration-300 relative rounded-none ${
                  isActive
                    ? 'text-gold bg-gold/5 font-semibold'
                    : 'text-foreground/60 hover:text-foreground hover:bg-white/5'
                }`}
              >
                {/* Active Indicator Vertical line */}
                {isActive && (
                  <span className="absolute left-0 inset-y-0 w-[2px] bg-gold" />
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
          className="flex items-center gap-3.5 px-4 py-3.5 text-xs font-mono tracking-widest uppercase text-red-500/80 hover:text-red-400 hover:bg-red-950/10 transition-all duration-300 w-full rounded-none"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
