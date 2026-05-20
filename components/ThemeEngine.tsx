'use client';

import React, { useEffect } from 'react';
import { Theme } from '@/lib/types';

interface ThemeEngineProps {
  theme?: Theme;
}

export default function ThemeEngine({ theme }: ThemeEngineProps) {
  useEffect(() => {
    if (!theme || !theme.config_json) return;

    const { 
      bg_color, 
      text_color, 
      accent_color, 
      font_primary, 
      font_secondary 
    } = theme.config_json;

    const root = document.documentElement;

    if (bg_color) {
      root.style.setProperty('--bg-color', bg_color);
      // Fallback for tailwind classes using direct hex if needed
      document.body.style.backgroundColor = bg_color;
    }
    
    if (text_color) {
      root.style.setProperty('--text-color', text_color);
      document.body.style.color = text_color;
    }
    
    if (accent_color) {
      root.style.setProperty('--gold', accent_color);
      root.style.setProperty('--gold-hover', accent_color);
    }
    
    // Primary font (Serif usually)
    if (font_primary) {
      root.style.setProperty('--font-serif', `"${font_primary}", serif`);
    }

    // Secondary font (Sans usually)
    if (font_secondary) {
      root.style.setProperty('--font-sans', `"${font_secondary}", sans-serif`);
    }

    // Cleanup on unmount or theme change
    return () => {
      root.style.removeProperty('--bg-color');
      root.style.removeProperty('--text-color');
      root.style.removeProperty('--font-serif');
      root.style.removeProperty('--font-sans');
      // We don't remove --gold because it might break the default site look if not replaced
    };
  }, [theme]);

  // Optional: Return a film grain overlay if enabled in theme
  if (theme?.config_json?.film_grain) {
    return (
      <div className="pointer-events-none fixed inset-0 z-50 h-full w-full opacity-20 mix-blend-overlay"
           style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}>
      </div>
    );
  }

  return null;
}
