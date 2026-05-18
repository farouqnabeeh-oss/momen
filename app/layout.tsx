import type { Metadata } from "next";
import { Cormorant_Garamond, Space_Grotesk, DM_Mono } from "next/font/google";
import { LanguageProvider } from "@/lib/LanguageContext";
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${spaceGrotesk.variable} ${dmMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground relative selection:bg-gold selection:text-background">
        {/* Cinematic Film Grain Overlay */}
        <div className="film-grain" aria-hidden="true" />
        
        {/* Main Content */}
        <LanguageProvider>
          <div className="flex-1 flex flex-col relative z-10">
            {children}
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
