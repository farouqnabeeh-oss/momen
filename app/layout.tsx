import type { Metadata } from "next";
import { Cormorant_Garamond, Space_Grotesk, DM_Mono } from "next/font/google";
import { LanguageProvider } from "@/lib/LanguageContext";
import LenisProvider from "@/components/LenisProvider";
import { createClient } from "@/lib/supabaseServer";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Momen S. Al-Qrinawi | Filmmaker & Video Editor",
  description: "Explore the cinematic portfolio of Momen S. Al-Qrinawi, an elite Palestinian filmmaker and video editor. Documenting humanitarian efforts, conflict zones, and cultural stories across Gaza.",
  keywords: ["Momen Al-Qrinawi", "Filmmaker Gaza", "Video Editor Palestine", "Al Jazeera Videographer", "Cinematography portfolio"],
  authors: [{ name: "Momen S. Al-Qrinawi" }],
  openGraph: {
    title: "Momen S. Al-Qrinawi | Filmmaker & Video Editor",
    description: "Cinematic portfolio of Momen S. Al-Qrinawi. Explore video editing, camera operations, and documentary filmmaking work.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Momen S. Al-Qrinawi | Filmmaker & Video Editor",
    description: "Cinematic portfolio of Momen S. Al-Qrinawi.",
  },
};

// Compute perceived luminance from hex color (0=dark, 1=bright)
function getHexLuminance(hex: string): number {
  try {
    const clean = hex.replace('#', '');
    const r = parseInt(clean.substring(0, 2), 16) / 255;
    const g = parseInt(clean.substring(2, 4), 16) / 255;
    const b = parseInt(clean.substring(4, 6), 16) / 255;
    const toLinear = (c: number) => c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
  } catch {
    return 0;
  }
}

function adjustHexBrightness(hex: string, percent: number): string {
  try {
    const num = parseInt(hex.replace("#", ""), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) + amt;
    const G = (num >> 8 & 0x00FF) + amt;
    const B = (num & 0x0000FF) + amt;
    return "#" + (0x1000000 + (R < 255 ? R < 0 ? 0 : R : 255) * 0x10000 + (G < 255 ? G < 0 ? 0 : G : 255) * 0x100 + (B < 255 ? B < 0 ? 0 : B : 255)).toString(16).slice(1);
  } catch {
    return '#b39459';
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let profile: any = null;
  try {
    const supabase = await createClient();
    const { data } = await supabase.from("profile").select("*").limit(1).maybeSingle();
    profile = data;
  } catch (e) {
    console.error("Failed to fetch profile settings in RootLayout:", e);
  }

  const currentBg   = profile?.color_bg    || '#FAF8F5';
  const currentFg   = profile?.color_fg    || '#1A1614';
  const currentGold = profile?.color_gold  || '#8E7544';
  const fontHeading = profile?.font_heading || 'Cormorant Garamond';
  const fontBody    = profile?.font_body    || 'Space Grotesk';

  const currentGoldHover = adjustHexBrightness(currentGold, -10);
  const luminance = getHexLuminance(currentBg);
  const isLightMode = luminance > 0.4;

  // Derive adaptive greyscale palette based on bg luminance
  const darkGray  = isLightMode ? adjustHexBrightness(currentBg, -8)  : '#121212';
  const midGray   = isLightMode ? adjustHexBrightness(currentBg, -14) : '#1a1a1a';
  const lightGray = isLightMode ? adjustHexBrightness(currentBg, -22) : '#2a2a2a';

  const borderTone   = isLightMode ? 'rgba(0,0,0,0.10)' : 'rgba(255,255,255,0.06)';
  const surfaceTone  = isLightMode ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.02)';
  const scrollTrack  = isLightMode ? adjustHexBrightness(currentBg, -12) : '#0a0a0a';

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${spaceGrotesk.variable} ${dmMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <style id="dynamic-theme-fonts" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: `
          @import url('https://fonts.googleapis.com/css2?family=${fontHeading.replace(/ /g, "+")}:ital,wght@0,300..700;1,300..700&family=${fontBody.replace(/ /g, "+")}:ital,wght@0,300..700;1,300..700&display=swap');
          
          :root {
            --background: ${currentBg} !important;
            --foreground: ${currentFg} !important;
            --gold: ${currentGold} !important;
            --gold-hover: ${currentGoldHover} !important;
            --dark-gray: ${darkGray} !important;
            --mid-gray: ${midGray} !important;
            --light-gray: ${lightGray} !important;
            --border-tone: ${borderTone} !important;
            --surface-tone: ${surfaceTone} !important;
            --is-light: ${isLightMode ? '1' : '0'};
            --font-serif: "${fontHeading}", var(--font-cormorant), serif !important;
            --font-sans: "${fontBody}", var(--font-space), sans-serif !important;
          }
          
          body {
            background-color: ${currentBg} !important;
            color: ${currentFg} !important;
            font-family: "${fontBody}", var(--font-space), sans-serif !important;
          }
          
          h1, h2, h3, h4, h5, h6, .font-serif {
            font-family: "${fontHeading}", var(--font-cormorant), serif !important;
          }

          ::-webkit-scrollbar-track { background: ${scrollTrack}; }
          ::-webkit-scrollbar-thumb { background: ${currentGold}; border-radius: 4px; }
          ::-webkit-scrollbar-thumb:hover { background: ${currentGoldHover}; }
          ::selection { background-color: ${currentGold}; color: ${currentBg}; }
        `}} />
      </head>
      <body className="min-h-screen flex flex-col font-sans bg-background text-foreground relative selection:bg-gold selection:text-background">
        {/* Cinematic Film Grain Overlay */}
        <div className="film-grain" aria-hidden="true" />
        
        <LanguageProvider>
          <LenisProvider>
            <div className="flex-1 flex flex-col relative z-10">
              {children}
            </div>
          </LenisProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
