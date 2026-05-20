import { createClient } from '@/lib/supabaseServer';
import SectionRenderer from '@/components/sections/SectionRenderer';
import ThemeEngine from '@/components/ThemeEngine';

// Import High-Fidelity Static Page Fallbacks
import BioPage from '@/components/pages/BioPage';
import ClientsPage from '@/components/pages/ClientsPage';
import VideosPage from '@/components/pages/VideosPage';
import ImagesPage from '@/components/pages/ImagesPage';
import DesignsPage from '@/components/pages/DesignsPage';
import ContactPage from '@/components/pages/ContactPage';

export const revalidate = 60; // ISR cache

interface DynamicPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function DynamicPage({ params }: DynamicPageProps) {
  const { slug } = await params;
  const supabase = await createClient();

  // 1. Fetch the page configuration
  const { data: page, error: pageError } = await supabase
    .from('pages')
    .select('*, theme:themes(*)')
    .eq('slug', slug)
    .single();

  if (pageError || !page) {
    // Intercept standard slugs and render highly polished premium static fallbacks
    switch (slug) {
      case 'bio':
        return <BioPage />;
      case 'clients':
        return <ClientsPage />;
      case 'videos':
      case 'videography':
      case 'drone-pilot':
        return <VideosPage />;
      case 'images':
      case 'photography':
        return <ImagesPage />;
      case 'designs':
      case 'social-media-design':
      case 'web-design':
        return <DesignsPage />;
      case 'contact':
        return <ContactPage />;
    }

    // Instead of throwing a 404, we show a beautiful elegant placeholder 
    // telling the user they need to create the page in the dashboard.
    return (
      <main className="min-h-screen bg-[#050505] w-full flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {/* Background ambient light */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full filter blur-[150px] pointer-events-none" />
        
        <div className="relative z-10 flex flex-col items-center text-center max-w-2xl border border-white/5 bg-black/40 backdrop-blur-md p-12">
          <div className="w-16 h-16 border border-gold/20 rounded-full flex items-center justify-center mb-8 bg-gold/5">
            <span className="text-gold font-mono text-xl">/</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-serif text-white tracking-widest uppercase mb-4">
            Page Not Found
          </h1>
          <p className="text-white/50 font-sans tracking-wide leading-relaxed mb-10 text-sm md:text-base font-light">
            The page <strong className="text-gold">"{slug}"</strong> has not been created yet. <br/>
            Please go to the Admin Dashboard {'>'} Page Builder to create this page and add your content.
          </p>
          <a href="/admin/dashboard" className="px-8 py-3 bg-white hover:bg-gold text-black font-mono text-[10px] uppercase tracking-[0.25em] transition-all duration-300 font-bold">
            Go To Dashboard
          </a>
        </div>
      </main>
    );
  }

  // 2. Fetch all sections associated with this page
  const { data: sections, error: sectionsError } = await supabase
    .from('sections')
    .select('*')
    .eq('page_id', page.id)
    .order('display_order', { ascending: true });

  if (sectionsError) {
    console.error('Error fetching sections:', sectionsError);
  }

  // 3. Render the page dynamically
  return (
    <main className="min-h-screen bg-black w-full flex flex-col">
      <ThemeEngine theme={page.theme} />
      {/* If there are no sections yet, show a subtle placeholder for the admin */}
      {(!sections || sections.length === 0) && (
        <div className="flex-1 flex items-center justify-center pt-32 pb-16">
          <p className="text-zinc-600 font-mono text-sm uppercase tracking-widest">
            This page is empty. Add sections via Dashboard.
          </p>
        </div>
      )}
      <SectionRenderer sections={sections || []} />
    </main>
  );
}
