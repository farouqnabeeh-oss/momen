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

  const currentBg = profile?.color_bg || '#0a0a0a';
  const currentFg = profile?.color_fg || '#f0ece4';
  const currentGold = profile?.color_gold || '#c8a96e';
  const fontHeading = profile?.font_heading || 'Cormorant Garamond';
  const fontBody = profile?.font_body || 'Space Grotesk';

  // Brightness adjust helper for gold hover
  const adjustColorBrightness = (hex: string, percent: number): string => {
    try {
      let num = parseInt(hex.replace("#", ""), 16),
          amt = Math.round(2.55 * percent),
          R = (num >> 16) + amt,
          G = (num >> 8 & 0x00FF) + amt,
          B = (num & 0x0000FF) + amt;
      return "#" + (0x1000000 + (R < 255 ? R < 0 ? 0 : R : 255) * 0x10000 + (G < 255 ? G < 0 ? 0 : G : 255) * 0x100 + (B < 255 ? B < 0 ? 0 : B : 255)).toString(16).slice(1);
    } catch {
      return '#b39459';
    }
  };
  const currentGoldHover = adjustColorBrightness(currentGold, -10);

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${spaceGrotesk.variable} ${dmMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Load Dynamic Selected Google Fonts */}
        <style id="dynamic-theme-fonts" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: `
          @import url('https://fonts.googleapis.com/css2?family=${fontHeading.replace(/ /g, "+")}:ital,wght@0,300..700;1,300..700&family=${fontBody.replace(/ /g, "+")}:ital,wght@0,300..700;1,300..700&display=swap');
          
          :root {
            --background: ${currentBg} !important;
            --foreground: ${currentFg} !important;
            --gold: ${currentGold} !important;
            --gold-hover: ${currentGoldHover} !important;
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
        `}} />
      </head>
      <body className="min-h-screen flex flex-col font-sans bg-background text-foreground relative selection:bg-gold selection:text-background">
        {/* Cinematic Film Grain Overlay */}
        <div className="film-grain" aria-hidden="true" />
        
        {/* Main Content */}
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
