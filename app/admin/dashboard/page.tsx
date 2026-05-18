'use strict';
'use client';

import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/admin/Sidebar';
import CrudTable from '@/components/admin/CrudTable';
import Modal from '@/components/admin/Modal';
import ConfirmDialog from '@/components/admin/ConfirmDialog';
import { Loader2, Plus, RefreshCw, Save, Trash, Eye, Calendar, Mail, User, Info } from 'lucide-react';
import { Profile, Experience, Skill, Gear, Education, Message, Section } from '@/lib/types';
import { useLanguage } from '@/lib/LanguageContext';

export default function DashboardPage() {
  const router = useRouter();
  const { t, isRtl, locale } = useLanguage();
  
  const [activeSection, setActiveSection] = useState('profile');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Database lists
  const [profile, setProfile] = useState<Profile | null>(null);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [gear, setGear] = useState<Gear[]>([]);
  const [education, setEducation] = useState<Education[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [sections, setSections] = useState<Section[]>([]);

  // Modals state
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [formMode, setFormMode] = useState<'add' | 'edit'>('add');
  const [selectedItem, setSelectedItem] = useState<any | null>(null);
  
  // Message Viewer Modal State
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [isViewMessageOpen, setIsViewMessageOpen] = useState(false);

  // Form Fields
  // Profile Form Fields (Extended with photo & Arabic translations)
  const [profileForm, setProfileForm] = useState({
    name: '',
    name_ar: '',
    title: '',
    title_ar: '',
    bio: '',
    bio_ar: '',
    email: '',
    phone: '',
    location: '',
    location_ar: '',
    instagram: '',
    photo_url: '',
    color_gold: '#c8a96e',
    color_bg: '#0a0a0a',
    color_fg: '#f0ece4',
  });

  // Experience Form Fields (Extended with image & Arabic translations)
  const [experienceForm, setExperienceForm] = useState({
    company: '',
    company_ar: '',
    role: '',
    role_ar: '',
    year: '',
    image_url: '',
    display_order: 0,
  });

  // Skills Form Fields (Extended with Arabic translation)
  const [skillForm, setSkillForm] = useState({
    name: '',
    name_ar: '',
    display_order: 0,
  });

  // Gear Form Fields (Extended with Arabic translation)
  const [gearForm, setGearForm] = useState({
    category: 'camera' as 'camera' | 'lens' | 'other',
    name: '',
    name_ar: '',
    display_order: 0,
  });

  // Education Form Fields (Extended with Arabic translations)
  const [educationForm, setEducationForm] = useState({
    institution: '',
    institution_ar: '',
    field: '',
    field_ar: '',
    year_start: '',
    year_end: '',
    display_order: 0,
  });

  const [sectionForm, setSectionForm] = useState({
    name: '',
    name_ar: '',
    display_order: 0,
    is_visible: true,
  });

  // Check auth session
  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push('/admin/login');
        router.refresh();
      } else {
        fetchData();
      }
    };
    checkUser();
  }, [router]);

  // Fetch all tables from Supabase
  const fetchData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      // 1. Fetch Profile
      const { data: profData, error: profErr } = await supabase
        .from('profile')
        .select('*')
        .limit(1)
        .maybeSingle();
      
      if (profErr) throw profErr;
      
      if (profData) {
        setProfile(profData);
        setProfileForm({
          name: profData.name || '',
          name_ar: profData.name_ar || '',
          title: profData.title || '',
          title_ar: profData.title_ar || '',
          bio: profData.bio || '',
          bio_ar: profData.bio_ar || '',
          email: profData.email || '',
          phone: profData.phone || '',
          location: profData.location || '',
          location_ar: profData.location_ar || '',
          instagram: profData.instagram || '',
          photo_url: profData.photo_url || '',
          color_gold: profData.color_gold || '#c8a96e',
          color_bg: profData.color_bg || '#0a0a0a',
          color_fg: profData.color_fg || '#f0ece4',
        });
      }

      // 2. Fetch Experiences
      const { data: expData, error: expErr } = await supabase
        .from('experiences')
        .select('*')
        .order('display_order', { ascending: true });
      
      if (expErr) throw expErr;
      setExperiences(expData || []);

      // 3. Fetch Skills
      const { data: skillData, error: skillErr } = await supabase
        .from('skills')
        .select('*')
        .order('display_order', { ascending: true });
      
      if (skillErr) throw skillErr;
      setSkills(skillData || []);

      // 4. Fetch Gear
      const { data: gearData, error: gearErr } = await supabase
        .from('gear')
        .select('*')
        .order('display_order', { ascending: true });
      
      if (gearErr) throw gearErr;
      setGear(gearData || []);

      // 5. Fetch Education
      const { data: eduData, error: eduErr } = await supabase
        .from('education')
        .select('*')
        .order('display_order', { ascending: true });
      
      if (eduErr) throw eduErr;
      setEducation(eduData || []);

      // 6. Fetch Contact Messages
      const { data: msgData, error: msgErr } = await supabase
        .from('messages')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (msgErr) throw msgErr;
      setMessages(msgData || []);

      // 7. Fetch Sections Layout Order
      const { data: secData, error: secErr } = await supabase
        .from('sections')
        .select('*')
        .order('display_order', { ascending: true });
      
      if (secErr) throw secErr;
      setSections(secData || []);

    } catch (err: any) {
      setError(err?.message || 'Failed to fetch database tables. Ensure migrations have been run in Supabase.');
    } finally {
      setIsLoading(false);
    }
  };

  // Helper: Trigger ISR Revalidation
  const triggerRevalidation = async () => {
    try {
      const secret = 'momen_secret_revalidate_token_2026';
      await fetch(`/api/revalidate?secret=${secret}`, {
        method: 'POST',
      });
    } catch (err) {
      console.error('Revalidation request failed:', err);
    }
  };

  // Handle Profile Update
  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setError(null);
    setSuccess(null);

    try {
      let result;
      if (profile?.id) {
        // Update existing row
        result = await supabase
          .from('profile')
          .update({
            ...profileForm,
            updated_at: new Date().toISOString(),
          })
          .eq('id', profile.id)
          .select()
          .single();
      } else {
        // Insert new row
        result = await supabase
          .from('profile')
          .insert([profileForm])
          .select()
          .single();
      }

      if (result.error) throw result.error;

      setProfile(result.data);
      setSuccess(t('admin.success.save'));
      await triggerRevalidation();
      
      // Auto dismiss success alert
      setTimeout(() => setSuccess(null), 4000);
    } catch (err: any) {
      setError(err?.message || 'Failed to update profile data.');
    } finally {
      setIsSaving(false);
    }
  };

  // Open Form Modals
  const handleAddClick = () => {
    setFormMode('add');
    setSelectedItem(null);
    
    // Clear forms
    setExperienceForm({ company: '', company_ar: '', role: '', role_ar: '', year: '', image_url: '', display_order: experiences.length + 1 });
    setSkillForm({ name: '', name_ar: '', display_order: skills.length + 1 });
    setGearForm({ category: 'camera', name: '', name_ar: '', display_order: gear.length + 1 });
    setEducationForm({ institution: '', institution_ar: '', field: '', field_ar: '', year_start: '', year_end: '', display_order: education.length + 1 });
    
    setIsFormModalOpen(true);
  };

  const handleEditClick = (item: any) => {
    setFormMode('edit');
    setSelectedItem(item);

    if (activeSection === 'experiences') {
      setExperienceForm({
        company: item.company || '',
        company_ar: item.company_ar || '',
        role: item.role || '',
        role_ar: item.role_ar || '',
        year: item.year || '',
        image_url: item.image_url || '',
        display_order: item.display_order ?? 0,
      });
    } else if (activeSection === 'skills') {
      setSkillForm({
        name: item.name || '',
        name_ar: item.name_ar || '',
        display_order: item.display_order ?? 0,
      });
    } else if (activeSection === 'gear') {
      setGearForm({
        category: item.category || 'camera',
        name: item.name || '',
        name_ar: item.name_ar || '',
        display_order: item.display_order ?? 0,
      });
    } else if (activeSection === 'education') {
      setEducationForm({
        institution: item.institution || '',
        institution_ar: item.institution_ar || '',
        field: item.field || '',
        field_ar: item.field_ar || '',
        year_start: item.year_start || '',
        year_end: item.year_end || '',
        display_order: item.display_order ?? 0,
      });
    } else if (activeSection === 'sections') {
      setSectionForm({
        name: item.name || '',
        name_ar: item.name_ar || '',
        display_order: item.display_order ?? 0,
        is_visible: item.is_visible ?? true,
      });
    }

    setIsFormModalOpen(true);
  };

  const handleDeleteClick = (item: any) => {
    setSelectedItem(item);
    setIsDeleteOpen(true);
  };

  // CRUD Save handler
  const handleCrudSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setError(null);
    setSuccess(null);

    try {
      let result;
      const table = activeSection;

      let payload: any = {};
      if (activeSection === 'experiences') payload = experienceForm;
      else if (activeSection === 'skills') payload = skillForm;
      else if (activeSection === 'gear') payload = gearForm;
      else if (activeSection === 'education') payload = educationForm;
      else if (activeSection === 'sections') payload = sectionForm;

      if (formMode === 'add') {
        result = await supabase.from(table).insert([payload]).select();
      } else {
        result = await supabase.from(table).update(payload).eq('id', selectedItem.id).select();
      }

      if (result.error) throw result.error;

      setIsFormModalOpen(false);
      setSuccess(t('admin.success.save'));
      
      // Refresh local states
      await fetchData();
      await triggerRevalidation();

      // Auto dismiss success alert
      setTimeout(() => setSuccess(null), 4000);
    } catch (err: any) {
      setError(err?.message || 'Failed to complete database entry.');
    } finally {
      setIsSaving(false);
    }
  };

  // CRUD Delete handler
  const handleDeleteConfirm = async () => {
    setIsSaving(true);
    setError(null);
    setSuccess(null);

    try {
      const table = activeSection;
      const { error: delErr } = await supabase.from(table).delete().eq('id', selectedItem.id);

      if (delErr) throw delErr;

      setIsDeleteOpen(false);
      setSuccess(t('admin.success.delete'));
      
      await fetchData();
      await triggerRevalidation();

      // Auto dismiss success alert
      setTimeout(() => setSuccess(null), 4000);
    } catch (err: any) {
      setError(err?.message || 'Failed to delete record.');
    } finally {
      setIsSaving(false);
      setSelectedItem(null);
    }
  };

  // Inbox message viewer & delete handlers
  const handleViewMessage = (msg: Message) => {
    setSelectedMessage(msg);
    setIsViewMessageOpen(true);
  };

  const handleDeleteMessage = async (msgId: string) => {
    if (!confirm(t('admin.confirm.delete'))) return;

    setIsSaving(true);
    setError(null);
    setSuccess(null);
    try {
      const { error: delErr } = await supabase.from('messages').delete().eq('id', msgId);
      if (delErr) throw delErr;
      
      setSuccess(t('admin.success.delete'));
      await fetchData();

      // Auto dismiss success alert
      setTimeout(() => setSuccess(null), 4000);
    } catch (err: any) {
      setError(err?.message || 'Failed to delete message.');
    } finally {
      setIsSaving(false);
    }
  };

  // Secure client-side upload handler to Supabase Storage bucket 'portfolio'
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, field: 'profile' | 'experience') => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    
    setIsUploading(field);
    setError(null);
    setSuccess(null);

    try {
      const file = files[0];
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
      const filePath = `uploads/${fileName}`;

      // Upload file directly to portfolio bucket
      const { error: uploadError } = await supabase.storage
        .from('portfolio')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: false
        });

      if (uploadError) {
        if (uploadError.message.includes('Bucket not found') || uploadError.message.includes('does not exist')) {
          throw new Error(
            isRtl 
              ? 'مستودع تخزين الملفات "portfolio" غير موجود في حسابك على Supabase. يرجى إنشاء مستودع عام (Public Storage Bucket) باسم "portfolio" أولاً.'
              : 'Supabase Storage bucket "portfolio" was not found. Please create a public bucket named "portfolio" in your Supabase control panel.'
          );
        }
        throw uploadError;
      }

      // Retrieve public URL
      const { data } = supabase.storage
        .from('portfolio')
        .getPublicUrl(filePath);

      const publicUrl = data.publicUrl;

      if (field === 'profile') {
        setProfileForm(prev => ({ ...prev, photo_url: publicUrl }));
      } else if (field === 'experience') {
        setExperienceForm(prev => ({ ...prev, image_url: publicUrl }));
      }

      setSuccess(
        isRtl 
          ? 'تم رفع صورتك بنجاح وحفظ الرابط في الحقل!' 
          : 'Your image has been uploaded successfully and populated into the field!'
      );
      
      setTimeout(() => setSuccess(null), 4000);
    } catch (err: any) {
      setError(err?.message || 'Failed to upload image. Ensure public insert permissions exist for storage.objects.');
    } finally {
      setIsUploading(null);
    }
  };

  const currentGold = profileForm.color_gold || '#c8a96e';
  const currentBg = profileForm.color_bg || '#0a0a0a';
  const currentFg = profileForm.color_fg || '#f0ece4';

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="min-h-screen bg-background text-foreground flex">
      {/* Dynamic Theme Color Injection for Realtime Dashboard Visual Feedback */}
      <style dangerouslySetInnerHTML={{ __html: `
        :root {
          --gold: ${currentGold} !important;
          --gold-hover: ${currentGold} !important;
        }
      `}} />
      {/* Sidebar Navigation */}
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />

      {/* Main Admin Content Wrapper (Mirrored margins for LTR/RTL support) */}
      <main 
        className={`flex-1 p-8 md:p-12 min-h-screen relative z-10 flex flex-col gap-8 transition-all duration-300 ${
          isRtl ? 'mr-64 ml-0' : 'ml-64 mr-0'
        }`}
      >
        
        {/* Top Header Row */}
        <div className={`flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-gold/10 pb-6 text-left rtl:text-right rtl:flex-row-reverse`}>
          <div>
            <h1 className="font-serif text-3xl md:text-4xl text-foreground font-light tracking-wide uppercase">
              {t('admin.title')}
            </h1>
            <span className="font-mono text-[9px] tracking-[0.3em] text-gold uppercase mt-1 block">
              {t('admin.subtitle')}
            </span>
          </div>

          <button
            onClick={fetchData}
            disabled={isLoading}
            className="self-start sm:self-auto flex items-center gap-2 border border-gold/20 hover:border-gold px-4 py-2 text-xs font-mono tracking-widest text-gold hover:bg-gold/5 transition-all duration-300 disabled:opacity-40 select-none rounded-none"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            <span>{t('admin.sync')}</span>
          </button>
        </div>

        {/* Global Success / Error Alerts */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/25 p-4 text-red-500 font-sans text-xs tracking-wide font-light text-center">
            {error}
          </div>
        )}
        {success && (
          <div className="bg-gold/10 border border-gold/25 p-4 text-gold font-sans text-xs tracking-wide font-light text-center">
            {success}
          </div>
        )}

        {/* Dashboard Dynamic Sections */}
        {isLoading ? (
          <div className="flex-grow flex flex-col justify-center items-center gap-4 py-24 select-none">
            <Loader2 className="w-8 h-8 animate-spin text-gold" />
            <span className="font-mono text-[10px] tracking-widest text-gold uppercase animate-pulse">
              {isRtl ? 'جاري الاتصال والتحقق من التراخيص...' : 'AUTHENTICATING SECURE CONNECTION...'}
            </span>
          </div>
        ) : (
          <div className="flex flex-col gap-8 text-left rtl:text-right">
            
            {/* PROFILE SECTION */}
            {activeSection === 'profile' && (
              <form onSubmit={handleProfileSubmit} className="bg-dark-gray/40 border border-gold/10 p-6 md:p-8 flex flex-col gap-6 relative">
                {/* Tech tape corner notches */}
                <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-gold/30" />
                <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-gold/30" />
                <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-gold/30" />
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-gold/30" />

                <div>
                  <h2 className="font-serif text-2xl text-foreground font-light tracking-wide">
                    {isRtl ? 'تفاصيل الملف الشخصي الرئيسي' : 'Personal Profile Details'}
                  </h2>
                  <p className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase mt-1">
                    {isRtl ? 'إدارة معلومات سيرتك الذاتية المكتوبة وروابط الاتصال باللغتين' : 'Manage core biographical information and direct links in both languages'}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name Input (English) */}
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">{t('admin.field.name.en')}</label>
                    <input
                      type="text"
                      required
                      value={profileForm.name}
                      onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                      className="bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs tracking-wide text-foreground rounded-none outline-none transition-colors"
                    />
                  </div>

                  {/* Name Input (Arabic) */}
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">{t('admin.field.name.ar')}</label>
                    <input
                      type="text"
                      required
                      value={profileForm.name_ar}
                      onChange={(e) => setProfileForm({ ...profileForm, name_ar: e.target.value })}
                      className="bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs tracking-wide text-foreground rounded-none outline-none transition-colors text-right"
                      dir="rtl"
                    />
                  </div>

                  {/* Title Input (English) */}
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">{t('admin.field.title.en')}</label>
                    <input
                      type="text"
                      required
                      value={profileForm.title}
                      onChange={(e) => setProfileForm({ ...profileForm, title: e.target.value })}
                      className="bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs tracking-wide text-foreground rounded-none outline-none transition-colors"
                    />
                  </div>

                  {/* Title Input (Arabic) */}
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">{t('admin.field.title.ar')}</label>
                    <input
                      type="text"
                      required
                      value={profileForm.title_ar}
                      onChange={(e) => setProfileForm({ ...profileForm, title_ar: e.target.value })}
                      className="bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs tracking-wide text-foreground rounded-none outline-none transition-colors text-right"
                      dir="rtl"
                    />
                  </div>

                  {/* Bio TextArea (English) */}
                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">{t('admin.field.bio.en')}</label>
                    <textarea
                      rows={4}
                      required
                      value={profileForm.bio}
                      onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                      className="bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs tracking-wide text-foreground rounded-none outline-none transition-colors resize-none"
                    />
                  </div>

                  {/* Bio TextArea (Arabic) */}
                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">{t('admin.field.bio.ar')}</label>
                    <textarea
                      rows={4}
                      required
                      value={profileForm.bio_ar}
                      onChange={(e) => setProfileForm({ ...profileForm, bio_ar: e.target.value })}
                      className="bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs tracking-wide text-foreground rounded-none outline-none transition-colors resize-none text-right"
                      dir="rtl"
                    />
                  </div>

                  {/* Location Address (English) */}
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">{t('admin.field.location.en')}</label>
                    <input
                      type="text"
                      required
                      value={profileForm.location}
                      onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })}
                      className="bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs tracking-wide text-foreground rounded-none outline-none transition-colors"
                    />
                  </div>

                  {/* Location Address (Arabic) */}
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">{t('admin.field.location.ar')}</label>
                    <input
                      type="text"
                      required
                      value={profileForm.location_ar}
                      onChange={(e) => setProfileForm({ ...profileForm, location_ar: e.target.value })}
                      className="bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs tracking-wide text-foreground rounded-none outline-none transition-colors text-right"
                      dir="rtl"
                    />
                  </div>

                  {/* Personal Photo Link */}
                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">{t('admin.field.photo')}</label>
                    <div className="flex gap-3">
                      <input
                        type="text"
                        required
                        value={profileForm.photo_url}
                        onChange={(e) => setProfileForm({ ...profileForm, photo_url: e.target.value })}
                        className="flex-1 bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs tracking-wide text-foreground rounded-none outline-none transition-colors font-mono"
                        placeholder="https://images.unsplash.com/... or /images/..."
                      />
                      <label className="border border-gold/25 hover:border-gold px-4 py-3 text-xs font-mono tracking-widest text-gold hover:bg-gold/5 transition-colors cursor-pointer select-none flex items-center justify-center gap-1.5 shrink-0">
                        {isUploading === 'profile' ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Plus className="w-3.5 h-3.5" />
                        )}
                        <span>{isRtl ? 'رفع ملف' : 'Upload Image'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          disabled={isUploading !== null}
                          onChange={(e) => handleImageUpload(e, 'profile')}
                        />
                      </label>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">{t('admin.field.email')}</label>
                    <input
                      type="email"
                      required
                      value={profileForm.email}
                      onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                      className="bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs tracking-wide text-foreground rounded-none outline-none transition-colors font-mono"
                    />
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">{t('admin.field.phone')}</label>
                    <input
                      type="text"
                      required
                      value={profileForm.phone}
                      onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                      className="bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs tracking-wide text-foreground rounded-none outline-none transition-colors font-mono"
                    />
                  </div>

                  {/* Instagram */}
                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">{t('admin.field.instagram')}</label>
                    <input
                      type="text"
                      required
                      value={profileForm.instagram}
                      onChange={(e) => setProfileForm({ ...profileForm, instagram: e.target.value })}
                      className="bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs tracking-wide text-foreground rounded-none outline-none transition-colors font-mono"
                    />
                  </div>

                  {/* Theme Settings Title Banner */}
                  <div className="md:col-span-2 border-t border-gold/10 pt-6 mt-4">
                    <h3 className="font-serif text-lg text-foreground font-light tracking-wide uppercase">
                      {isRtl ? 'إعدادات الألوان المخصصة للموقع' : 'Custom Theme Styles'}
                    </h3>
                    <p className="font-mono text-[8px] tracking-widest text-gold uppercase mt-1">
                      {isRtl ? 'تحكم بالهوية البصرية والدرجات اللونية للموقع بالكامل' : 'Configure the complete visual palette of your portfolio'}
                    </p>
                  </div>

                  {/* Theme Gold Accent Color Picker */}
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">
                      {isRtl ? 'لون التمييز الرئيسي (Accent Color)' : 'Primary Accent Color (Gold)'}
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="color"
                        value={profileForm.color_gold || '#c8a96e'}
                        onChange={(e) => setProfileForm({ ...profileForm, color_gold: e.target.value })}
                        className="w-12 h-10 bg-background border border-gold/15 focus:border-gold outline-none p-1 cursor-pointer"
                      />
                      <input
                        type="text"
                        value={profileForm.color_gold || '#c8a96e'}
                        onChange={(e) => setProfileForm({ ...profileForm, color_gold: e.target.value })}
                        className="flex-1 bg-background border border-gold/15 focus:border-gold px-4 py-2.5 text-xs text-foreground outline-none transition-colors rounded-none font-mono"
                        placeholder="#c8a96e"
                      />
                    </div>
                  </div>

                  {/* Theme Background Color Picker */}
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">
                      {isRtl ? 'لون خلفية الموقع (Background)' : 'Site Background Color'}
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="color"
                        value={profileForm.color_bg || '#0a0a0a'}
                        onChange={(e) => setProfileForm({ ...profileForm, color_bg: e.target.value })}
                        className="w-12 h-10 bg-background border border-gold/15 focus:border-gold outline-none p-1 cursor-pointer"
                      />
                      <input
                        type="text"
                        value={profileForm.color_bg || '#0a0a0a'}
                        onChange={(e) => setProfileForm({ ...profileForm, color_bg: e.target.value })}
                        className="flex-1 bg-background border border-gold/15 focus:border-gold px-4 py-2.5 text-xs text-foreground outline-none transition-colors rounded-none font-mono"
                        placeholder="#0a0a0a"
                      />
                    </div>
                  </div>

                  {/* Theme Foreground Color Picker */}
                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">
                      {isRtl ? 'لون الخط والنصوص الرئيسية (Text Color)' : 'Primary Text Color'}
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="color"
                        value={profileForm.color_fg || '#f0ece4'}
                        onChange={(e) => setProfileForm({ ...profileForm, color_fg: e.target.value })}
                        className="w-12 h-10 bg-background border border-gold/15 focus:border-gold outline-none p-1 cursor-pointer"
                      />
                      <input
                        type="text"
                        value={profileForm.color_fg || '#f0ece4'}
                        onChange={(e) => setProfileForm({ ...profileForm, color_fg: e.target.value })}
                        className="flex-1 bg-background border border-gold/15 focus:border-gold px-4 py-2.5 text-xs text-foreground outline-none transition-colors rounded-none font-mono"
                        placeholder="#f0ece4"
                      />
                    </div>
                  </div>
                </div>

                {/* Save Button Row */}
                <div className="border-t border-gold/10 pt-6 flex justify-end">
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="flex items-center gap-2 bg-gold hover:bg-gold-hover text-background font-mono text-[11px] tracking-widest uppercase font-bold px-6 py-3.5 transition-colors border border-gold disabled:opacity-40 disabled:cursor-not-allowed select-none rounded-none"
                  >
                    {isSaving ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Save className="w-4 h-4" />
                    )}
                    <span>{t('admin.save')}</span>
                  </button>
                </div>
              </form>
            )}

            {/* EXPERIENCES SECTION */}
            {activeSection === 'experiences' && (
              <CrudTable
                title={t('admin.tab.experiences')}
                columns={[
                  { key: locale === 'ar' ? 'company_ar' : 'company', header: isRtl ? 'الشركة / الجهة' : 'Company Name' },
                  { key: locale === 'ar' ? 'role_ar' : 'role', header: isRtl ? 'وصف الدور' : 'Role Description' },
                  { key: 'year', header: isRtl ? 'السنة' : 'Year / Period' },
                  {
                    key: 'display_order',
                    header: isRtl ? 'الترتيب' : 'Order',
                    render: (row) => (
                      <span className="font-mono text-[10px] bg-gold/10 text-gold px-2.5 py-1 font-semibold">
                        {row.display_order}
                      </span>
                    ),
                  },
                ]}
                data={experiences}
                onAdd={handleAddClick}
                onEdit={handleEditClick}
                onDelete={handleDeleteClick}
              />
            )}

            {/* SKILLS SECTION */}
            {activeSection === 'skills' && (
              <CrudTable
                title={t('admin.tab.skills')}
                columns={[
                  { key: locale === 'ar' ? 'name_ar' : 'name', header: isRtl ? 'اسم المهارة' : 'Skill Tag Name' },
                  {
                    key: 'display_order',
                    header: isRtl ? 'الترتيب' : 'Sorting Order',
                    render: (row) => (
                      <span className="font-mono text-[10px] bg-gold/10 text-gold px-2.5 py-1 font-semibold">
                        {row.display_order}
                      </span>
                    ),
                  },
                ]}
                data={skills}
                onAdd={handleAddClick}
                onEdit={handleEditClick}
                onDelete={handleDeleteClick}
              />
            )}

            {/* GEAR SECTION */}
            {activeSection === 'gear' && (
              <CrudTable
                title={t('admin.tab.gear')}
                columns={[
                  { key: locale === 'ar' ? 'name_ar' : 'name', header: isRtl ? 'اسم الموديل' : 'Item Model Name' },
                  {
                    key: 'category',
                    header: isRtl ? 'الفئة' : 'Category',
                    render: (row) => (
                      <span className="font-mono text-[9px] tracking-wider border border-gold/20 px-2.5 py-1 text-gold uppercase">
                        {row.category}
                      </span>
                    ),
                  },
                  {
                    key: 'display_order',
                    header: isRtl ? 'الترتيب' : 'Order',
                    render: (row) => (
                      <span className="font-mono text-[10px] bg-gold/10 text-gold px-2.5 py-1 font-semibold">
                        {row.display_order}
                      </span>
                    ),
                  },
                ]}
                data={gear}
                onAdd={handleAddClick}
                onEdit={handleEditClick}
                onDelete={handleDeleteClick}
              />
            )}

            {/* EDUCATION SECTION */}
            {activeSection === 'education' && (
              <CrudTable
                title={t('admin.tab.education')}
                columns={[
                  { key: locale === 'ar' ? 'institution_ar' : 'institution', header: isRtl ? 'المؤسسة التعليمية' : 'Institution' },
                  { key: locale === 'ar' ? 'field_ar' : 'field', header: isRtl ? 'التخصص الدراسي' : 'Field of Study' },
                  {
                    key: 'years',
                    header: isRtl ? 'السنوات' : 'Years',
                    render: (row) => (
                      <span>
                        {row.year_start} – {row.year_end || (isRtl ? 'الآن' : 'Present')}
                      </span>
                    ),
                  },
                  {
                    key: 'display_order',
                    header: isRtl ? 'الترتيب' : 'Order',
                    render: (row) => (
                      <span className="font-mono text-[10px] bg-gold/10 text-gold px-2.5 py-1 font-semibold">
                        {row.display_order}
                      </span>
                    ),
                  },
                ]}
                data={education}
                onAdd={handleAddClick}
                onEdit={handleEditClick}
                onDelete={handleDeleteClick}
              />
            )}

            {/* MESSAGES INBOX SECTION */}
            {activeSection === 'messages' && (
              <div className="bg-dark-gray/30 border border-gold/10 p-6 md:p-8 flex flex-col gap-6 relative select-none">
                {/* Tech corner ticks */}
                <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-gold/30" />
                <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-gold/30" />
                <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-gold/30" />
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-gold/30" />

                <div className="flex justify-between items-center rtl:flex-row-reverse">
                  <div>
                    <h2 className="font-serif text-2xl text-foreground font-light tracking-wide">
                      {t('admin.tab.messages')}
                    </h2>
                    <p className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase mt-1">
                      {isRtl ? 'صندوق استقبال الرسائل من نموذج التواصل بالموقع الإلكتروني' : 'Mailbox inquiries received from the landing page contact form'}
                    </p>
                  </div>
                </div>

                <div className="overflow-x-auto w-full border border-gold/10">
                  <table className="w-full text-left rtl:text-right border-collapse">
                    <thead>
                      <tr className="border-b border-gold/15 bg-dark-gray/40 font-mono text-[10px] tracking-widest text-gold uppercase">
                        <th className="p-4 font-normal">{t('admin.msg.sender')}</th>
                        <th className="p-4 font-normal">{t('admin.msg.email')}</th>
                        <th className="p-4 font-normal">{t('admin.msg.subject')}</th>
                        <th className="p-4 font-normal">{t('admin.msg.date')}</th>
                        <th className="p-4 font-normal text-center">{t('admin.msg.actions')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gold/10 font-sans text-xs">
                      {messages.length > 0 ? (
                        messages.map((msg) => (
                          <tr key={msg.id} className="hover:bg-white/5 transition-all duration-300">
                            <td className="p-4 text-foreground font-medium">{msg.name}</td>
                            <td className="p-4 text-foreground/75 font-mono">{msg.email}</td>
                            <td className="p-4 text-foreground/80 truncate max-w-xs">{msg.subject || 'Direct Inquiry'}</td>
                            <td className="p-4 text-gold/60 font-mono">
                              {new Date(msg.created_at).toLocaleDateString(locale === 'ar' ? 'ar-EG' : 'en-US', {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric',
                              })}
                            </td>
                            <td className="p-4">
                              <div className="flex items-center justify-center gap-3">
                                <button
                                  onClick={() => handleViewMessage(msg)}
                                  className="p-2 border border-gold/20 hover:border-gold bg-dark-gray/50 hover:bg-gold/5 text-gold transition-colors rounded-none"
                                  title={t('admin.msg.view')}
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleDeleteMessage(msg.id)}
                                  className="p-2 border border-red-500/20 hover:border-red-500 bg-dark-gray/50 hover:bg-red-500/5 text-red-500 transition-colors rounded-none"
                                  title={t('admin.delete')}
                                >
                                  <Trash className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={5} className="p-8 text-center text-foreground/40 italic">
                            {t('admin.msg.empty')}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* SECTIONS LAYOUT SECTION */}
            {activeSection === 'sections' && (
              <CrudTable
                title={t('admin.tab.sections')}
                columns={[
                  { key: locale === 'ar' ? 'name_ar' : 'name', header: isRtl ? 'القسم' : 'Section Name' },
                  {
                    key: 'is_visible',
                    header: isRtl ? 'حالة التفعيل والظهور' : 'Is Visible',
                    render: (row) => (
                      <span className={`font-mono text-[9px] px-2.5 py-1 font-semibold uppercase ${
                        row.is_visible 
                          ? 'bg-gold/10 text-gold border border-gold/25' 
                          : 'bg-red-500/10 text-red-500 border border-red-500/25'
                      }`}>
                        {row.is_visible ? (isRtl ? 'نشط وظاهر' : 'VISIBLE') : (isRtl ? 'معطل ومخفي' : 'HIDDEN')}
                      </span>
                    ),
                  },
                  {
                    key: 'display_order',
                    header: isRtl ? 'الترتيب' : 'Sorting Order',
                    render: (row) => (
                      <span className="font-mono text-[10px] bg-gold/10 text-gold px-2.5 py-1 font-semibold">
                        {row.display_order}
                      </span>
                    ),
                  },
                ]}
                data={sections}
                onEdit={handleEditClick}
              />
            )}

          </div>
        )}
      </main>

      {/* VIEW MESSAGE MODAL DETAILS */}
      <Modal
        isOpen={isViewMessageOpen}
        onClose={() => setIsViewMessageOpen(false)}
        title={t('admin.msg.message')}
      >
        {selectedMessage && (
          <div className="flex flex-col gap-6 text-left rtl:text-right select-none font-sans text-xs">
            {/* Header info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-b border-gold/10 pb-5">
              <div className="flex items-start gap-3">
                <div className="p-2 border border-gold/15 bg-dark-gray/50 text-gold flex items-center justify-center mt-0.5">
                  <User className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="font-mono text-[8px] tracking-widest text-gold/50 uppercase">{t('admin.msg.sender')}</span>
                  <span className="text-foreground text-sm font-semibold mt-0.5">{selectedMessage.name}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 border border-gold/15 bg-dark-gray/50 text-gold flex items-center justify-center mt-0.5">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="font-mono text-[8px] tracking-widest text-gold/50 uppercase">{t('admin.msg.email')}</span>
                  <span className="text-foreground text-sm font-mono mt-0.5">{selectedMessage.email}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 border border-gold/15 bg-dark-gray/50 text-gold flex items-center justify-center mt-0.5">
                  <Info className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="font-mono text-[8px] tracking-widest text-gold/50 uppercase">{t('admin.msg.subject')}</span>
                  <span className="text-foreground text-sm font-medium mt-0.5">{selectedMessage.subject || 'Direct Inquiry'}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 border border-gold/15 bg-dark-gray/50 text-gold flex items-center justify-center mt-0.5">
                  <Calendar className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="font-mono text-[8px] tracking-widest text-gold/50 uppercase">{t('admin.msg.date')}</span>
                  <span className="text-foreground text-sm font-mono mt-0.5">
                    {new Date(selectedMessage.created_at).toLocaleString(locale === 'ar' ? 'ar-EG' : 'en-US')}
                  </span>
                </div>
              </div>
            </div>

            {/* Message Body */}
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[8px] tracking-widest text-gold/50 uppercase pl-0.5">{t('admin.msg.message')}</span>
              <div className="bg-background border border-gold/15 p-5 text-[13px] leading-relaxed text-foreground/90 whitespace-pre-wrap min-h-[120px] rounded-none">
                {selectedMessage.message}
              </div>
            </div>

            {/* Actions button */}
            <div className="border-t border-gold/10 pt-4 flex gap-4">
              <button
                type="button"
                onClick={() => {
                  setIsViewMessageOpen(false);
                  handleDeleteMessage(selectedMessage.id);
                }}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white font-mono text-[10px] tracking-widest uppercase py-3.5 transition-colors border border-red-500 rounded-none flex items-center justify-center gap-2"
              >
                <Trash className="w-3.5 h-3.5" />
                <span>{t('admin.delete.btn')}</span>
              </button>
              
              <button
                type="button"
                onClick={() => setIsViewMessageOpen(false)}
                className="flex-1 bg-transparent hover:bg-white/5 border border-gold/20 hover:border-gold font-mono text-[10px] tracking-widest uppercase py-3.5 transition-colors duration-300 rounded-none text-foreground"
              >
                {t('admin.cancel')}
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* FORM MODAL FORM */}
      <Modal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        title={formMode === 'add' ? t('admin.add') : t('admin.edit')}
      >
        <form onSubmit={handleCrudSubmit} className="flex flex-col gap-5 text-left rtl:text-right">
          
          {/* EXPERIENCES FORM FIELDS */}
          {activeSection === 'experiences' && (
            <>
              {/* Company (EN) */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.company.en')}</label>
                <input
                  type="text"
                  required
                  value={experienceForm.company}
                  onChange={(e) => setExperienceForm({ ...experienceForm, company: e.target.value })}
                  placeholder="e.g. Al Jazeera"
                  className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none"
                />
              </div>

              {/* Company (AR) */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.company.ar')}</label>
                <input
                  type="text"
                  required
                  value={experienceForm.company_ar}
                  onChange={(e) => setExperienceForm({ ...experienceForm, company_ar: e.target.value })}
                  placeholder="مثال: الجزيرة مباشر"
                  className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none text-right"
                  dir="rtl"
                />
              </div>
              
              {/* Role (EN) */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.role.en')}</label>
                <input
                  type="text"
                  required
                  value={experienceForm.role}
                  onChange={(e) => setExperienceForm({ ...experienceForm, role: e.target.value })}
                  placeholder="e.g. Lead Videographer"
                  className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none"
                />
              </div>

              {/* Role (AR) */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.role.ar')}</label>
                <input
                  type="text"
                  required
                  value={experienceForm.role_ar}
                  onChange={(e) => setExperienceForm({ ...experienceForm, role_ar: e.target.value })}
                  placeholder="مثال: مصور وثائقي ومحرر فيديو"
                  className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none text-right"
                  dir="rtl"
                />
              </div>

              {/* Image URL of the work */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.image')}</label>
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={experienceForm.image_url}
                    onChange={(e) => setExperienceForm({ ...experienceForm, image_url: e.target.value })}
                    placeholder="https://images.unsplash.com/... or /images/..."
                    className="flex-1 bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none font-mono"
                  />
                  <label className="border border-gold/25 hover:border-gold px-4 py-3 text-xs font-mono tracking-widest text-gold hover:bg-gold/5 transition-colors cursor-pointer select-none flex items-center justify-center gap-1.5 shrink-0">
                    {isUploading === 'experience' ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" />
                    )}
                    <span>{isRtl ? 'رفع ملف' : 'Upload Image'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      disabled={isUploading !== null}
                      onChange={(e) => handleImageUpload(e, 'experience')}
                    />
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.year')}</label>
                  <input
                    type="text"
                    required
                    value={experienceForm.year}
                    onChange={(e) => setExperienceForm({ ...experienceForm, year: e.target.value })}
                    placeholder="e.g. 2023"
                    className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.order')}</label>
                  <input
                    type="number"
                    required
                    value={experienceForm.display_order}
                    onChange={(e) => setExperienceForm({ ...experienceForm, display_order: parseInt(e.target.value) || 0 })}
                    className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none"
                  />
                </div>
              </div>
            </>
          )}

          {/* SKILLS FORM FIELDS */}
          {activeSection === 'skills' && (
            <>
              {/* Skill Tag (EN) */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.skill.en')}</label>
                <input
                  type="text"
                  required
                  value={skillForm.name}
                  onChange={(e) => setSkillForm({ ...skillForm, name: e.target.value })}
                  placeholder="e.g. Adobe Premiere Pro"
                  className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none"
                />
              </div>

              {/* Skill Tag (AR) */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.skill.ar')}</label>
                <input
                  type="text"
                  required
                  value={skillForm.name_ar}
                  onChange={(e) => setSkillForm({ ...skillForm, name_ar: e.target.value })}
                  placeholder="مثال: أدوبي بريمير برو"
                  className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none text-right"
                  dir="rtl"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.order')}</label>
                <input
                  type="number"
                  required
                  value={skillForm.display_order}
                  onChange={(e) => setSkillForm({ ...skillForm, display_order: parseInt(e.target.value) || 0 })}
                  className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none"
                />
              </div>
            </>
          )}

          {/* GEAR FORM FIELDS */}
          {activeSection === 'gear' && (
            <>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.gear.category')}</label>
                <select
                  value={gearForm.category}
                  onChange={(e) => setGearForm({ ...gearForm, category: e.target.value as any })}
                  className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none"
                >
                  <option value="camera">Camera Rig</option>
                  <option value="lens">Lens Optics</option>
                  <option value="other">Stabilizer & Audio</option>
                </select>
              </div>

              {/* Model Name (EN) */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.gear.name.en')}</label>
                <input
                  type="text"
                  required
                  value={gearForm.name}
                  onChange={(e) => setGearForm({ ...gearForm, name: e.target.value })}
                  placeholder="e.g. Canon EOS R6"
                  className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none"
                />
              </div>

              {/* Model Name (AR) */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.gear.name.ar')}</label>
                <input
                  type="text"
                  required
                  value={gearForm.name_ar}
                  onChange={(e) => setGearForm({ ...gearForm, name_ar: e.target.value })}
                  placeholder="مثال: كانون EOS R6"
                  className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none text-right"
                  dir="rtl"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.order')}</label>
                <input
                  type="number"
                  required
                  value={gearForm.display_order}
                  onChange={(e) => setGearForm({ ...gearForm, display_order: parseInt(e.target.value) || 0 })}
                  className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none"
                />
              </div>
            </>
          )}

          {/* EDUCATION FORM FIELDS */}
          {activeSection === 'education' && (
            <>
              {/* Institution (EN) */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.edu.institution.en')}</label>
                <input
                  type="text"
                  required
                  value={educationForm.institution}
                  onChange={(e) => setEducationForm({ ...educationForm, institution: e.target.value })}
                  placeholder="e.g. Palestine Technical College"
                  className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none"
                />
              </div>

              {/* Institution (AR) */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.edu.institution.ar')}</label>
                <input
                  type="text"
                  required
                  value={educationForm.institution_ar}
                  onChange={(e) => setEducationForm({ ...educationForm, institution_ar: e.target.value })}
                  placeholder="مثال: كلية فلسطين التقنية"
                  className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none text-right"
                  dir="rtl"
                />
              </div>

              {/* Field of study (EN) */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.edu.field.en')}</label>
                <input
                  type="text"
                  required
                  value={educationForm.field}
                  onChange={(e) => setEducationForm({ ...educationForm, field: e.target.value })}
                  placeholder="e.g. Associate Degree in Multimedia"
                  className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none"
                />
              </div>

              {/* Field of study (AR) */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.edu.field.ar')}</label>
                <input
                  type="text"
                  required
                  value={educationForm.field_ar}
                  onChange={(e) => setEducationForm({ ...educationForm, field_ar: e.target.value })}
                  placeholder="مثال: دبلوم الوسائط المتعددة وتكنولوجيا الإعلام"
                  className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none text-right"
                  dir="rtl"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.edu.start')}</label>
                  <input
                    type="text"
                    required
                    value={educationForm.year_start}
                    onChange={(e) => setEducationForm({ ...educationForm, year_start: e.target.value })}
                    placeholder="e.g. 2017"
                    className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.edu.end')}</label>
                  <input
                    type="text"
                    value={educationForm.year_end}
                    onChange={(e) => setEducationForm({ ...educationForm, year_end: e.target.value })}
                    placeholder="e.g. 2019 (or blank)"
                    className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.order')}</label>
                <input
                  type="number"
                  required
                  value={educationForm.display_order}
                  onChange={(e) => setEducationForm({ ...educationForm, display_order: parseInt(e.target.value) || 0 })}
                  className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none"
                />
              </div>
            </>
          )}

          {/* SECTIONS LAYOUT FORM FIELDS */}
          {activeSection === 'sections' && (
            <>
              {/* Section Name (English) - Read-only for protection */}
              <div className="flex flex-col gap-1.5 opacity-60">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">Section Identifier</label>
                <input
                  type="text"
                  disabled
                  value={sectionForm.name}
                  className="w-full bg-background border border-gold/15 px-4 py-3 text-xs text-foreground/75 cursor-not-allowed outline-none rounded-none"
                />
              </div>

              {/* Display Order Index */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.order')}</label>
                <input
                  type="number"
                  required
                  value={sectionForm.display_order}
                  onChange={(e) => setSectionForm({ ...sectionForm, display_order: parseInt(e.target.value) || 0 })}
                  className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none"
                />
              </div>

              {/* Visibility Toggle Checkbox */}
              <div className="flex items-center gap-3 bg-dark-gray/25 border border-gold/10 p-4 mt-2">
                <input
                  type="checkbox"
                  id="is_visible"
                  checked={sectionForm.is_visible}
                  onChange={(e) => setSectionForm({ ...sectionForm, is_visible: e.target.checked })}
                  className="w-4 h-4 accent-gold cursor-default outline-none rounded-none"
                />
                <label htmlFor="is_visible" className="font-sans text-xs text-foreground/90 cursor-default select-none uppercase tracking-wider font-light">
                  {t('admin.field.section.visible')}
                </label>
              </div>
            </>
          )}

          {/* Action Row */}
          <div className="border-t border-gold/10 pt-4 flex gap-4 mt-2">
            <button
              type="button"
              onClick={() => setIsFormModalOpen(false)}
              className="flex-1 bg-transparent hover:bg-white/5 border border-gold/20 hover:border-gold font-mono text-[10px] tracking-widest uppercase py-3.5 transition-colors duration-300 rounded-none text-foreground/80 hover:text-foreground"
            >
              {t('admin.cancel')}
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="flex-1 bg-gold hover:bg-gold-hover disabled:bg-gold/40 disabled:cursor-not-allowed text-background font-mono text-[10px] tracking-widest uppercase font-bold py-3.5 transition-colors duration-300 rounded-none border border-gold flex items-center justify-center gap-2"
            >
              {isSaving ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Save className="w-3.5 h-3.5" />
              )}
              <span>{t('admin.save')}</span>
            </button>
          </div>
        </form>
      </Modal>

      {/* CONFIRM DELETE DIALOG */}
      <ConfirmDialog
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleDeleteConfirm}
        title={t('admin.delete')}
        message={`${t('admin.confirm.delete')} ${t('admin.confirm.undone')}`}
      />
    </div>
  );
}
