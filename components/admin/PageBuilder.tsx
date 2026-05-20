'use strict';
'use client';

import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Page } from '@/lib/types';
import { Loader2, Plus, Layout, Save, Settings, Trash2, Edit2, CheckCircle2, AlertCircle } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';
import Modal from './Modal';

export default function PageBuilder() {
  const { t, isRtl } = useLanguage();
  const [pages, setPages] = useState<Page[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formMode, setFormMode] = useState<'add' | 'edit'>('add');
  const [selectedPage, setSelectedPage] = useState<Page | null>(null);
  
  const [pageForm, setPageForm] = useState({
    title: '',
    slug: '',
    route_path: '',
    is_published: false
  });

  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    fetchPages();
  }, []);

  const fetchPages = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase.from('pages').select('*').order('created_at', { ascending: false });
      if (!error && data) {
        setPages(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddClick = () => {
    setPageForm({ title: '', slug: '', route_path: '', is_published: false });
    setFormMode('add');
    setError(null);
    setIsModalOpen(true);
  };

  const handleEditClick = (page: Page) => {
    setSelectedPage(page);
    setPageForm({
      title: page.title || '',
      slug: page.slug || '',
      route_path: page.route_path || '',
      is_published: page.is_published || false
    });
    setFormMode('edit');
    setError(null);
    setIsModalOpen(true);
  };

  const handleTitleChange = (title: string) => {
    const slug = title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\u0600-\u06FF\s-]/g, '') // Keep alphanumeric + Arabic
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
    
    setPageForm(prev => ({
      ...prev,
      title,
      slug: prev.slug === '' || prev.slug === prev.title.toLowerCase().trim().replace(/\s+/g, '-') ? slug : prev.slug,
      route_path: prev.route_path === '' || prev.route_path === `/${prev.title.toLowerCase().trim().replace(/\s+/g, '-')}` ? `/${slug}` : prev.route_path
    }));
  };

  const handlePageSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setError(null);
    setSuccess(null);

    try {
      let result;
      if (formMode === 'add') {
        result = await supabase.from('pages').insert([pageForm]).select();
      } else {
        result = await supabase.from('pages').update(pageForm).eq('id', selectedPage?.id).select();
      }

      if (result.error) throw result.error;

      setIsModalOpen(false);
      setSuccess(isRtl ? 'تم حفظ الصفحة بنجاح!' : 'Page saved successfully!');
      fetchPages();
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: any) {
      let userMsg = err?.message || 'Failed to save page.';
      const msgStr = String(userMsg).toLowerCase();
      if (msgStr.includes("could not find the table") || msgStr.includes("relation") && msgStr.includes("does not exist")) {
        userMsg = isRtl
          ? 'خطأ: جدول الصفحات (pages) غير متوفر في قاعدة بياناتك. يرجى الضغط على أيقونة قاعدة البيانات (أعلى الشريط الجانبي) لنسخ كود SQL وتشغيله في لوحة تحكم Supabase أولاً!'
          : 'Error: The "pages" table is not found in your database. Please click the tiny Database icon in the sidebar header to copy and run the SQL migration script in your Supabase SQL Editor first!';
      }
      setError(userMsg);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeletePage = async (page: Page) => {
    if (!confirm(isRtl ? `هل أنت متأكد من رغبتك في حذف صفحة "${page.title}"؟` : `Are you sure you want to delete "${page.title}"?`)) return;

    setError(null);
    setSuccess(null);
    try {
      const { error } = await supabase.from('pages').delete().eq('id', page.id);
      if (error) throw error;

      setSuccess(isRtl ? 'تم حذف الصفحة بنجاح!' : 'Page deleted successfully!');
      fetchPages();
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: any) {
      let userMsg = err?.message || 'Failed to delete page.';
      const msgStr = String(userMsg).toLowerCase();
      if (msgStr.includes("could not find the table")) {
        userMsg = isRtl 
          ? 'خطأ بقاعدة البيانات: جدول الصفحات غير متوفر. يرجى تهيئة الجداول أولاً.' 
          : 'Database Error: The pages table does not exist. Please initialize the tables first.';
      }
      setError(userMsg);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="w-6 h-6 animate-spin text-gold" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Notifications */}
      {success && (
        <div className="bg-emerald-950/20 border border-emerald-500/30 text-emerald-400 p-4 text-xs font-mono uppercase tracking-widest flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{success}</span>
        </div>
      )}

      {error && (
        <div className="bg-red-950/20 border border-red-500/30 text-red-400 p-4 text-xs font-mono uppercase tracking-widest flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="flex justify-between items-center bg-dark-gray/40 border border-gold/10 p-6">
        <div>
          <h2 className="font-serif text-2xl text-foreground font-light tracking-wide">
            {isRtl ? 'باني الصفحات السينمائية' : 'Cinematic Page Builder'}
          </h2>
          <p className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase mt-1">
            {isRtl ? 'إدارة الصفحات والمقاطع' : 'Manage dynamic pages and sections'}
          </p>
        </div>
        <button 
          onClick={handleAddClick}
          className="flex items-center gap-2 border border-gold hover:bg-gold hover:text-black px-4 py-2 text-xs font-mono text-gold transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{isRtl ? 'صفحة جديدة' : 'New Page'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pages.map((page) => (
          <div key={page.id} className="border border-gold/20 bg-dark-gray/20 p-6 flex flex-col gap-4 relative group hover:border-gold/50 transition-all duration-300">
            {/* Tech notch lines */}
            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-gold/20 group-hover:border-gold/40 transition-colors" />
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-gold/20 group-hover:border-gold/40 transition-colors" />
            
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-3">
                <Layout className="w-5 h-5 text-gold" />
                <h3 className="font-serif text-xl text-foreground font-light tracking-wide">{page.title}</h3>
              </div>
              <div className="flex gap-1.5 opacity-60 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={() => handleEditClick(page)}
                  title={isRtl ? 'تعديل بيانات الصفحة' : 'Edit Page Meta'}
                  className="p-1.5 border border-gold/15 text-gold hover:bg-gold/5 hover:border-gold transition-colors cursor-pointer"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button 
                  onClick={() => handleDeletePage(page)}
                  title={isRtl ? 'حذف الصفحة' : 'Delete Page'}
                  className="p-1.5 border border-red-500/25 text-red-400 hover:bg-red-950/20 hover:border-red-500 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-1 mt-1">
              <div className="font-mono text-[10px] tracking-wider text-gold uppercase">{isRtl ? 'المسار البرمجي:' : 'Route Path:'}</div>
              <div className="font-mono text-xs text-zinc-400 bg-background/50 border border-gold/5 px-2.5 py-1.5 select-all overflow-x-auto whitespace-nowrap scrollbar-thin">
                {page.route_path}
              </div>
            </div>

            <div className="flex justify-between items-center mt-3 pt-3 border-t border-gold/10">
              <span className={`text-[9px] uppercase tracking-widest px-2.5 py-1 border font-mono font-semibold ${page.is_published ? 'border-emerald-500/30 text-emerald-400 bg-emerald-950/5' : 'border-zinc-500/30 text-zinc-400 bg-zinc-900/5'}`}>
                {page.is_published ? (isRtl ? 'منشورة' : 'Published') : (isRtl ? 'مسودة' : 'Draft')}
              </span>
              <button 
                onClick={() => alert(isRtl ? 'سيكون محرر المقاطع المتقدم متوفر بمجرد تهيئة جداول الـ Page Builder بقاعدة البيانات!' : 'Visual layout editor will be activated as soon as Page Builder SQL migrations are run.')}
                className="text-gold hover:text-white border border-gold/20 hover:border-gold bg-transparent hover:bg-gold/5 px-3 py-1.5 text-[9px] uppercase tracking-widest font-mono transition-colors cursor-pointer"
              >
                {isRtl ? 'تعديل التصميم' : 'Edit Layout'}
              </button>
            </div>
          </div>
        ))}

        {pages.length === 0 && (
          <div className="col-span-full py-16 text-center text-zinc-500 border border-dashed border-gold/15 bg-dark-gray/10 flex flex-col items-center gap-3">
            <Layout className="w-8 h-8 text-gold/30" />
            <span className="font-mono text-[10px] tracking-widest text-gold/60 uppercase">
              {isRtl ? 'لم يتم العثور على صفحات. ابدأ بإنشاء واحدة!' : 'No pages found. Create one to get started!'}
            </span>
          </div>
        )}
      </div>

      {/* CREATE / EDIT PAGE MODAL */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={formMode === 'add' ? (isRtl ? 'إنشاء صفحة جديدة' : 'Create New Page') : (isRtl ? 'تعديل بيانات الصفحة' : 'Edit Page Meta')}
      >
        <form onSubmit={handlePageSubmit} className="flex flex-col gap-5 text-left rtl:text-right">
          {error && (
            <div className="bg-red-950/20 border border-red-500/30 text-red-400 p-3 text-xs font-mono tracking-wide flex items-center gap-2">
              <AlertCircle className="w-4.5 h-4.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Title */}
          <div className="flex flex-col gap-1.5">
            <label className="font-mono text-[9px] tracking-widest text-gold uppercase">
              {isRtl ? 'عنوان الصفحة (مثال: من أنا)' : 'Page Title (e.g. About Me)'}
            </label>
            <input 
              type="text" 
              required 
              placeholder={isRtl ? 'أدخل عنوان الصفحة...' : 'Enter page title...'}
              value={pageForm.title} 
              onChange={(e) => handleTitleChange(e.target.value)} 
              className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" 
            />
          </div>

          {/* Slug */}
          <div className="flex flex-col gap-1.5">
            <label className="font-mono text-[9px] tracking-widest text-gold uppercase">
              {isRtl ? 'المُعرّف (Slug)' : 'Page Slug (URL Identifier)'}
            </label>
            <input 
              type="text" 
              required 
              placeholder={isRtl ? 'about-me' : 'about-me'}
              value={pageForm.slug} 
              onChange={(e) => setPageForm({ ...pageForm, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') })} 
              className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none font-mono text-left" 
              style={{ direction: 'ltr' }}
            />
          </div>

          {/* Route Path */}
          <div className="flex flex-col gap-1.5">
            <label className="font-mono text-[9px] tracking-widest text-gold uppercase">
              {isRtl ? 'مسار الرابط الإلكتروني (Route Path)' : 'Route Path (URL Address)'}
            </label>
            <input 
              type="text" 
              required 
              placeholder={isRtl ? '/about-me' : '/about-me'}
              value={pageForm.route_path} 
              onChange={(e) => setPageForm({ ...pageForm, route_path: e.target.value })} 
              className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none font-mono text-left" 
              style={{ direction: 'ltr' }}
            />
          </div>

          {/* Is Published Toggle */}
          <div className="flex items-center gap-3 py-2 border-y border-gold/10">
            <input 
              type="checkbox" 
              id="is_published_checkbox" 
              checked={pageForm.is_published} 
              onChange={(e) => setPageForm({ ...pageForm, is_published: e.target.checked })} 
              className="w-4 h-4 accent-gold bg-background border border-gold/15 rounded-none cursor-pointer" 
            />
            <label htmlFor="is_published_checkbox" className="font-mono text-[10px] tracking-widest text-gold uppercase cursor-pointer select-none">
              {isRtl ? 'تفعيل ونشر الصفحة فوراً؟' : 'Publish Page Immediately?'}
            </label>
          </div>

          {/* Action Row */}
          <div className="sticky bottom-0 bg-dark-gray border-t border-gold/25 pt-4 pb-1 flex gap-4 mt-2 z-20">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="flex-1 bg-transparent hover:bg-white/5 border border-gold/20 hover:border-gold font-mono text-[10px] tracking-widest uppercase py-3.5 transition-colors duration-300 rounded-none text-foreground/80 hover:text-foreground cursor-pointer"
            >
              {isRtl ? 'إلغاء' : 'Cancel'}
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="flex-1 bg-gold hover:bg-gold-hover disabled:bg-gold/40 disabled:cursor-not-allowed text-background font-mono text-[10px] tracking-widest uppercase font-bold py-3.5 transition-colors duration-300 rounded-none border border-gold flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSaving ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Save className="w-3.5 h-3.5" />
              )}
              <span>{isRtl ? 'حفظ الصفحة' : 'Save Page'}</span>
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
