import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabaseServer';
import SectionRenderer from '@/components/sections/SectionRenderer';
import ThemeEngine from '@/components/ThemeEngine';

export const revalidate = 60; // ISR cache

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const routePath = `/projects/${slug}`;

  const supabase = await createClient();

  // 1. Fetch page configuration
  const { data: page, error: pageError } = await supabase
    .from('pages')
    .select('*, theme:themes(*)')
    .eq('route_path', routePath)
    .single();

  if (pageError || !page || !page.is_published) {
    return notFound();
  }

  // 2. Fetch sections
  const { data: sections, error: sectionsError } = await supabase
    .from('sections')
    .select('*')
    .eq('page_id', page.id)
    .order('display_order', { ascending: true });

  if (sectionsError) {
    console.error('Error fetching sections:', sectionsError);
  }

  return (
    <main className="min-h-screen bg-black w-full flex flex-col">
      <ThemeEngine theme={page.theme} />
      <SectionRenderer sections={sections || []} />
    </main>
  );
}
