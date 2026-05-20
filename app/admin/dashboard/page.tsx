'use strict';
'use client';

import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/admin/Sidebar';
import CrudTable from '@/components/admin/CrudTable';
import Modal from '@/components/admin/Modal';
import ConfirmDialog from '@/components/admin/ConfirmDialog';
import PageBuilder from '@/components/admin/PageBuilder';
import { Loader2, Plus, RefreshCw, Save, Trash, Eye, Calendar, Mail, User, Info, Upload, Film, Camera, Palette, Users as UsersIcon, Database, Type, Copy, CheckCircle2 } from 'lucide-react';
import { Profile, Experience, Skill, Gear, Education, Message, Section, VideoItem, PhotoItem, DesignItem, TestimonialItem } from '@/lib/types';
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
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [photos, setPhotos] = useState<PhotoItem[]>([]);
  const [designItems, setDesignItems] = useState<DesignItem[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [sqlCopied, setSqlCopied] = useState(false);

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
    font_heading: 'Cormorant Garamond',
    font_body: 'Space Grotesk',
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
    bg_color: '',
    bg_image_url: '',
    text_color: '',
    font_family: '',
  });

  const [videoForm, setVideoForm] = useState({
    title: '', title_ar: '', category: 'war' as string,
    youtube_id: '', image_url: '', duration: '', aspect: '16:9 widescreen',
    camera: '', lens: '', f_stop: '', shutter: '', display_order: 0,
  });

  const [photoForm, setPhotoForm] = useState({
    title: '', title_ar: '', category: 'journalism' as string,
    image_url: '', camera: '', lens: '', exposure: '', date: '', display_order: 0,
  });

  const [designForm, setDesignForm] = useState({
    title: '', title_ar: '', category: 'social' as string,
    image_url: '', software: '', client: '', year: '', display_order: 0,
  });

  const [testimonialForm, setTestimonialForm] = useState({
    company: '', company_ar: '', scope: '', scope_ar: '',
    achievement: '', testimonial: '', reviewer: '', avatar_url: '', display_order: 0,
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
          font_heading: profData.font_heading || 'Cormorant Garamond',
          font_body: profData.font_body || 'Space Grotesk',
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

      // 8. Fetch Videos (graceful - table may not exist)
      try {
        const { data: vidData } = await supabase.from('portfolio_videos').select('*').order('display_order', { ascending: true });
        if (vidData) setVideos(vidData);
      } catch {}

      // 9. Fetch Images
      try {
        const { data: imgData } = await supabase.from('portfolio_images').select('*').order('display_order', { ascending: true });
        if (imgData) setPhotos(imgData);
      } catch {}

      // 10. Fetch Designs
      try {
        const { data: desData } = await supabase.from('portfolio_designs').select('*').order('display_order', { ascending: true });
        if (desData) setDesignItems(desData);
      } catch {}

      // 11. Fetch Testimonials
      try {
        const { data: testData } = await supabase.from('testimonials').select('*').order('display_order', { ascending: true });
        if (testData) setTestimonials(testData);
      } catch {}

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
    setVideoForm({ title: '', title_ar: '', category: 'war', youtube_id: '', image_url: '', duration: '', aspect: '16:9 widescreen', camera: '', lens: '', f_stop: '', shutter: '', display_order: videos.length + 1 });
    setPhotoForm({ title: '', title_ar: '', category: 'journalism', image_url: '', camera: '', lens: '', exposure: '', date: '', display_order: photos.length + 1 });
    setDesignForm({ title: '', title_ar: '', category: 'social', image_url: '', software: '', client: '', year: '', display_order: designItems.length + 1 });
    setTestimonialForm({ company: '', company_ar: '', scope: '', scope_ar: '', achievement: '', testimonial: '', reviewer: '', avatar_url: '', display_order: testimonials.length + 1 });
    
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
        bg_color: item.bg_color || '',
        bg_image_url: item.bg_image_url || '',
        text_color: item.text_color || '',
        font_family: item.font_family || '',
      });
    } else if (activeSection === 'videos') {
      setVideoForm({
        title: item.title || '',
        title_ar: item.title_ar || '',
        category: item.category || 'war',
        youtube_id: item.youtube_id || item.youtubeId || '',
        image_url: item.image_url || item.image || '',
        duration: item.duration || '',
        aspect: item.aspect || '16:9 widescreen',
        camera: item.camera || item.cam || '',
        lens: item.lens || '',
        f_stop: item.f_stop || item.fStop || '',
        shutter: item.shutter || '',
        display_order: item.display_order ?? 0,
      });
    } else if (activeSection === 'images') {
      setPhotoForm({
        title: item.title || '',
        title_ar: item.title_ar || '',
        category: item.category || 'journalism',
        image_url: item.image_url || item.url || '',
        camera: item.camera || item.cam || '',
        lens: item.lens || '',
        exposure: item.exposure || '',
        date: item.date || '',
        display_order: item.display_order ?? 0,
      });
    } else if (activeSection === 'designs') {
      setDesignForm({
        title: item.title || '',
        title_ar: item.title_ar || '',
        category: item.category || 'social',
        image_url: item.image_url || item.url || '',
        software: item.software || '',
        client: item.client || '',
        year: item.year || '',
        display_order: item.display_order ?? 0,
      });
    } else if (activeSection === 'clients') {
      setTestimonialForm({
        company: item.company || '',
        company_ar: item.company_ar || '',
        scope: item.scope || '',
        scope_ar: item.scope_ar || '',
        achievement: item.achievement || '',
        testimonial: item.testimonial || '',
        reviewer: item.reviewer || '',
        avatar_url: item.avatar_url || '',
        display_order: item.display_order ?? 0,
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
      let table = activeSection;
      if (activeSection === 'videos') table = 'portfolio_videos';
      else if (activeSection === 'images') table = 'portfolio_images';
      else if (activeSection === 'designs') table = 'portfolio_designs';
      else if (activeSection === 'clients') table = 'testimonials';

      let payload: any = {};
      if (activeSection === 'experiences') payload = experienceForm;
      else if (activeSection === 'skills') payload = skillForm;
      else if (activeSection === 'gear') payload = gearForm;
      else if (activeSection === 'education') payload = educationForm;
      else if (activeSection === 'sections') payload = sectionForm;
      else if (activeSection === 'videos') payload = videoForm;
      else if (activeSection === 'images') payload = photoForm;
      else if (activeSection === 'designs') payload = designForm;
      else if (activeSection === 'clients') payload = testimonialForm;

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
      let userMessage = err?.message || 'Failed to complete database entry.';
      const msgStr = String(userMessage).toLowerCase();
      if (msgStr.includes("could not find the table") || msgStr.includes("relation") && msgStr.includes("does not exist")) {
        userMessage = isRtl 
          ? `عذراً! يبدو أن جدول قاعدة البيانات المخصص لهذا القسم غير موجود في Supabase. يرجى الضغط على أيقونة قاعدة البيانات (أعلى شريط الروابط الجانبي) لنسخ كود SQL وتشغيله في محرّر Supabase لإنشاء جميع الجداول الإضافية بضغطة واحدة!`
          : `Error: The database table is missing from your Supabase instance. Please click the tiny Database icon in the sidebar header to copy the complete SQL migration script, then paste and run it inside your Supabase SQL Editor to initialize all tables!`;
      }
      setError(userMessage);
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
      let table = activeSection;
      if (activeSection === 'videos') table = 'portfolio_videos';
      else if (activeSection === 'images') table = 'portfolio_images';
      else if (activeSection === 'designs') table = 'portfolio_designs';
      else if (activeSection === 'clients') table = 'testimonials';

      const { error: delErr } = await supabase.from(table).delete().eq('id', selectedItem.id);

      if (delErr) throw delErr;

      setIsDeleteOpen(false);
      setSuccess(t('admin.success.delete'));
      
      await fetchData();
      await triggerRevalidation();

      // Auto dismiss success alert
      setTimeout(() => setSuccess(null), 4000);
    } catch (err: any) {
      let userMessage = err?.message || 'Failed to delete record.';
      const msgStr = String(userMessage).toLowerCase();
      if (msgStr.includes("could not find the table") || msgStr.includes("relation") && msgStr.includes("does not exist")) {
        userMessage = isRtl 
          ? `فشل الحذف: جدول قاعدة البيانات غير موجود في Supabase. يرجى تشغيل كود الـ SQL من أيقونة قاعدة البيانات بالعلية الجانبية أولاً.`
          : `Delete Failed: The database table does not exist. Please run the SQL migration script from the database icon in the sidebar header first.`;
      }
      setError(userMessage);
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
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, field: 'profile' | 'experience' | 'video' | 'photo' | 'design' | 'testimonial' | 'section') => {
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
      } else if (field === 'video') {
        setVideoForm(prev => ({ ...prev, image_url: publicUrl }));
      } else if (field === 'photo') {
        setPhotoForm(prev => ({ ...prev, image_url: publicUrl }));
      } else if (field === 'design') {
        setDesignForm(prev => ({ ...prev, image_url: publicUrl }));
      } else if (field === 'testimonial') {
        setTestimonialForm(prev => ({ ...prev, avatar_url: publicUrl }));
      } else if (field === 'section') {
        setSectionForm(prev => ({ ...prev, bg_image_url: publicUrl }));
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

  const sqlMigration = `-- =============================================
-- PORTFOLIO CONTENT TABLES MIGRATION
-- Run this in Supabase SQL Editor
-- =============================================

-- Portfolio Videos Table
CREATE TABLE IF NOT EXISTS portfolio_videos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  title_ar TEXT,
  category TEXT DEFAULT 'war',
  youtube_id TEXT NOT NULL,
  image_url TEXT,
  duration TEXT,
  aspect TEXT DEFAULT '16:9 widescreen',
  camera TEXT,
  lens TEXT,
  f_stop TEXT,
  shutter TEXT,
  display_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Portfolio Images Table
CREATE TABLE IF NOT EXISTS portfolio_images (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  title_ar TEXT,
  category TEXT DEFAULT 'journalism',
  image_url TEXT NOT NULL,
  camera TEXT,
  lens TEXT,
  exposure TEXT,
  date TEXT,
  display_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Portfolio Designs Table
CREATE TABLE IF NOT EXISTS portfolio_designs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  title_ar TEXT,
  category TEXT DEFAULT 'social',
  image_url TEXT NOT NULL,
  software TEXT,
  client TEXT,
  year TEXT,
  display_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Testimonials / Clients Table
CREATE TABLE IF NOT EXISTS testimonials (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  company TEXT NOT NULL,
  company_ar TEXT,
  scope TEXT,
  scope_ar TEXT,
  achievement TEXT,
  testimonial TEXT NOT NULL,
  reviewer TEXT NOT NULL,
  avatar_url TEXT,
  display_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Add font columns to profile (if not exist)
ALTER TABLE profile ADD COLUMN IF NOT EXISTS font_heading TEXT DEFAULT 'Cormorant Garamond';
ALTER TABLE profile ADD COLUMN IF NOT EXISTS font_body TEXT DEFAULT 'Space Grotesk';

-- Add style columns to sections (if not exist)
ALTER TABLE sections ADD COLUMN IF NOT EXISTS bg_color TEXT;
ALTER TABLE sections ADD COLUMN IF NOT EXISTS bg_image_url TEXT;
ALTER TABLE sections ADD COLUMN IF NOT EXISTS text_color TEXT;
ALTER TABLE sections ADD COLUMN IF NOT EXISTS font_family TEXT;

-- Enable RLS on all new tables
ALTER TABLE portfolio_videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE portfolio_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE portfolio_designs ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

-- Public read policies
CREATE POLICY "Public read videos" ON portfolio_videos FOR SELECT USING (true);
CREATE POLICY "Public read images" ON portfolio_images FOR SELECT USING (true);
CREATE POLICY "Public read designs" ON portfolio_designs FOR SELECT USING (true);
CREATE POLICY "Public read testimonials" ON testimonials FOR SELECT USING (true);

-- Auth write policies
CREATE POLICY "Auth write videos" ON portfolio_videos FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Auth write images" ON portfolio_images FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Auth write designs" ON portfolio_designs FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Auth write testimonials" ON testimonials FOR ALL USING (auth.role() = 'authenticated');
`;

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
            
            {/* PAGE BUILDER SECTION */}
            {activeSection === 'pages' && (
              <PageBuilder />
            )}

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

                  {/* Font Family Settings */}
                  <div className="md:col-span-4 border-t border-gold/10 pt-6 mt-4">
                    <h3 className="font-serif text-lg text-foreground font-light tracking-wide uppercase">
                      {isRtl ? 'إعدادات الخطوط المخصصة' : 'Custom Typography Settings'}
                    </h3>
                    <p className="font-mono text-[8px] tracking-widest text-gold uppercase mt-1">
                      {isRtl ? 'اختر خطوط العناوين والنصوص المناسبة للموقع' : 'Choose heading and body fonts for the entire website'}
                    </p>
                  </div>

                  {/* Heading Font */}
                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">
                      {isRtl ? 'خط العناوين (Heading Font)' : 'Heading Font Family'}
                    </label>
                    <select
                      value={profileForm.font_heading || 'Cormorant Garamond'}
                      onChange={(e) => setProfileForm({ ...profileForm, font_heading: e.target.value })}
                      className="bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none w-full"
                    >
                      <option value="Cormorant Garamond">Cormorant Garamond (Elegant Serif)</option>
                      <option value="Playfair Display">Playfair Display (Classic Serif)</option>
                      <option value="Libre Baskerville">Libre Baskerville (Traditional)</option>
                      <option value="Cinzel">Cinzel (Regal Display)</option>
                      <option value="EB Garamond">EB Garamond (Old-Style)</option>
                      <option value="Lora">Lora (Contemporary Serif)</option>
                    </select>
                  </div>

                  {/* Body Font */}
                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">
                      {isRtl ? 'خط النصوص (Body Font)' : 'Body Font Family'}
                    </label>
                    <select
                      value={profileForm.font_body || 'Space Grotesk'}
                      onChange={(e) => setProfileForm({ ...profileForm, font_body: e.target.value })}
                      className="bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none w-full"
                    >
                      <option value="Space Grotesk">Space Grotesk (Modern Sans)</option>
                      <option value="Inter">Inter (Clean & Versatile)</option>
                      <option value="Roboto">Roboto (Google Standard)</option>
                      <option value="Open Sans">Open Sans (Friendly)</option>
                      <option value="Outfit">Outfit (Geometric)</option>
                      <option value="DM Sans">DM Sans (Sleek)</option>
                    </select>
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

            {/* VIDEOS SECTION */}
            {activeSection === 'videos' && (
              <CrudTable
                title={isRtl ? 'الفيديوهات السينمائية' : 'Cinematic Videos'}
                columns={[
                  { key: locale === 'ar' ? 'title_ar' : 'title', header: isRtl ? 'عنوان الفيديو' : 'Video Title' },
                  { key: 'category', header: isRtl ? 'التصنيف' : 'Category', render: (row) => (<span className="font-mono text-[9px] tracking-wider border border-gold/20 px-2.5 py-1 text-gold uppercase">{row.category}</span>) },
                  { key: 'youtube_id', header: 'YouTube ID', render: (row) => (<span className="font-mono text-[10px] text-foreground/75">{row.youtube_id}</span>) },
                  { key: 'display_order', header: isRtl ? 'الترتيب' : 'Order', render: (row) => (<span className="font-mono text-[10px] bg-gold/10 text-gold px-2.5 py-1 font-semibold">{row.display_order}</span>) },
                ]}
                data={videos}
                onAdd={handleAddClick}
                onEdit={handleEditClick}
                onDelete={handleDeleteClick}
              />
            )}

            {/* IMAGES SECTION */}
            {activeSection === 'images' && (
              <CrudTable
                title={isRtl ? 'معرض الصور الفوتوغرافية' : 'Photo Gallery'}
                columns={[
                  { key: locale === 'ar' ? 'title_ar' : 'title', header: isRtl ? 'عنوان الصورة' : 'Photo Title' },
                  { key: 'category', header: isRtl ? 'التصنيف' : 'Category', render: (row) => (<span className="font-mono text-[9px] tracking-wider border border-gold/20 px-2.5 py-1 text-gold uppercase">{row.category}</span>) },
                  { key: 'display_order', header: isRtl ? 'الترتيب' : 'Order', render: (row) => (<span className="font-mono text-[10px] bg-gold/10 text-gold px-2.5 py-1 font-semibold">{row.display_order}</span>) },
                ]}
                data={photos}
                onAdd={handleAddClick}
                onEdit={handleEditClick}
                onDelete={handleDeleteClick}
              />
            )}

            {/* DESIGNS SECTION */}
            {activeSection === 'designs' && (
              <CrudTable
                title={isRtl ? 'تصاميم السوشيال ميديا ومواقع الويب' : 'Social & Web Designs'}
                columns={[
                  { key: locale === 'ar' ? 'title_ar' : 'title', header: isRtl ? 'عنوان التصميم' : 'Design Title' },
                  { key: 'category', header: isRtl ? 'التصنيف' : 'Category', render: (row) => (<span className="font-mono text-[9px] tracking-wider border border-gold/20 px-2.5 py-1 text-gold uppercase">{row.category}</span>) },
                  { key: 'client', header: isRtl ? 'العميل' : 'Client' },
                  { key: 'display_order', header: isRtl ? 'الترتيب' : 'Order', render: (row) => (<span className="font-mono text-[10px] bg-gold/10 text-gold px-2.5 py-1 font-semibold">{row.display_order}</span>) },
                ]}
                data={designItems}
                onAdd={handleAddClick}
                onEdit={handleEditClick}
                onDelete={handleDeleteClick}
              />
            )}

            {/* CLIENTS / TESTIMONIALS SECTION */}
            {activeSection === 'clients' && (
              <CrudTable
                title={isRtl ? 'آراء العملاء والشهادات' : 'Client Testimonials'}
                columns={[
                  { key: locale === 'ar' ? 'company_ar' : 'company', header: isRtl ? 'الجهة / الشركة' : 'Organization' },
                  { key: locale === 'ar' ? 'scope_ar' : 'scope', header: isRtl ? 'نطاق العمل' : 'Work Scope' },
                  { key: 'reviewer', header: isRtl ? 'المقيّم' : 'Reviewer' },
                  { key: 'display_order', header: isRtl ? 'الترتيب' : 'Order', render: (row) => (<span className="font-mono text-[10px] bg-gold/10 text-gold px-2.5 py-1 font-semibold">{row.display_order}</span>) },
                ]}
                data={testimonials}
                onAdd={handleAddClick}
                onEdit={handleEditClick}
                onDelete={handleDeleteClick}
              />
            )}

            {/* SYSTEM SETUP SECTION */}
            {activeSection === 'setup' && (
              <div className="bg-dark-gray/40 border border-gold/10 p-6 md:p-8 flex flex-col gap-8 relative select-none text-left rtl:text-right">
                <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-gold/30" />
                <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-gold/30" />
                <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-gold/30" />
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-gold/30" />

                <div>
                  <h2 className="font-serif text-2xl text-foreground font-light tracking-wide uppercase">
                    {isRtl ? 'إعداد قاعدة البيانات والنظام' : 'Database & System Setup'}
                  </h2>
                  <p className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase mt-1">
                    {isRtl ? 'أنشئ الجداول المطلوبة في قاعدة بيانات Supabase' : 'Create the required tables in your Supabase database'}
                  </p>
                </div>

                {/* DB Connection Indicator */}
                <div className="flex items-center gap-3 bg-background/50 border border-gold/10 p-4">
                  <div className={`w-2.5 h-2.5 rounded-full ${profile ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`} />
                  <span className="font-mono text-[10px] tracking-wider text-foreground/80">
                    {profile
                      ? (isRtl ? 'متصل بقاعدة البيانات بنجاح — الجداول الأساسية نشطة' : 'Connected to Supabase — Core tables active')
                      : (isRtl ? 'غير متصل — يرجى التحقق من ملف .env.local' : 'Disconnected — Check your .env.local configuration')}
                  </span>
                </div>

                {/* SQL Block */}
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between flex-row-reverse rtl:flex-row">
                    <button
                      onClick={() => { navigator.clipboard.writeText(sqlMigration); setSqlCopied(true); setTimeout(() => setSqlCopied(false), 3000); }}
                      className="flex items-center gap-1.5 border border-gold/20 hover:border-gold px-3 py-1.5 text-xs font-mono tracking-widest text-gold hover:bg-gold/5 transition-colors cursor-pointer"
                    >
                      {sqlCopied ? <CheckCircle2 className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      <span>{sqlCopied ? (isRtl ? 'تم النسخ!' : 'Copied!') : (isRtl ? 'نسخ كود SQL' : 'Copy SQL')}</span>
                    </button>
                    <span className="font-mono text-[9px] tracking-widest text-gold uppercase">
                      {isRtl ? 'كود SQL لإنشاء الجداول الإضافية وتحديث الجداول الحالية' : 'SQL Migration — Portfolio Content Tables'}
                    </span>
                  </div>
                  <pre className="bg-[#0b0b0b] border border-gold/10 p-6 text-[10px] leading-relaxed text-emerald-400/90 font-mono overflow-x-auto max-h-[400px] overflow-y-auto whitespace-pre text-left" style={{ direction: 'ltr' }}>
                    {sqlMigration}
                  </pre>
                </div>

                {/* Storage Setup Info */}
                <div className="bg-background/50 border border-gold/10 p-5 flex flex-col gap-3">
                  <span className="font-mono text-[9px] tracking-widest text-gold uppercase">
                    {isRtl ? 'إعدادات مستودع التخزين' : 'Storage Bucket Configuration'}
                  </span>
                  <p className="font-sans text-xs text-foreground/70 leading-relaxed">
                    {isRtl
                      ? 'تأكد من إنشاء مستودع تخزين عام (Public Bucket) باسم "portfolio" في لوحة تحكم Supabase → Storage. هذا المستودع مطلوب لرفع الصور والملفات من لوحة التحكم.'
                      : 'Ensure you have created a Public Storage Bucket named "portfolio" in your Supabase Dashboard → Storage. This bucket is required for all media uploads from this control panel.'}
                  </p>
                </div>
              </div>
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

              {/* Section Background Color */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">
                  {isRtl ? 'لون خلفية القسم' : 'Section Background Color'}
                </label>
                <div className="flex gap-2">
                  <input type="color" value={sectionForm.bg_color || '#050505'} onChange={(e) => setSectionForm({ ...sectionForm, bg_color: e.target.value })} className="w-12 h-10 bg-background border border-gold/15 outline-none p-1 cursor-pointer" />
                  <input type="text" value={sectionForm.bg_color} onChange={(e) => setSectionForm({ ...sectionForm, bg_color: e.target.value })} placeholder="#050505" className="flex-1 bg-background border border-gold/15 focus:border-gold px-4 py-2.5 text-xs text-foreground outline-none transition-colors rounded-none font-mono" />
                </div>
              </div>

              {/* Section Text Color */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">
                  {isRtl ? 'لون نص القسم' : 'Section Text Color'}
                </label>
                <div className="flex gap-2">
                  <input type="color" value={sectionForm.text_color || '#f0ece4'} onChange={(e) => setSectionForm({ ...sectionForm, text_color: e.target.value })} className="w-12 h-10 bg-background border border-gold/15 outline-none p-1 cursor-pointer" />
                  <input type="text" value={sectionForm.text_color} onChange={(e) => setSectionForm({ ...sectionForm, text_color: e.target.value })} placeholder="#f0ece4" className="flex-1 bg-background border border-gold/15 focus:border-gold px-4 py-2.5 text-xs text-foreground outline-none transition-colors rounded-none font-mono" />
                </div>
              </div>

              {/* Section Background Image */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">
                  {isRtl ? 'صورة خلفية القسم' : 'Section Background Image'}
                </label>
                <div className="flex gap-3">
                  <input type="text" value={sectionForm.bg_image_url} onChange={(e) => setSectionForm({ ...sectionForm, bg_image_url: e.target.value })} placeholder="https://images.unsplash.com/..." className="flex-1 bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none font-mono text-left" style={{ direction: 'ltr' }} />
                  <label className="border border-gold/25 hover:border-gold px-4 py-3 text-xs font-mono tracking-widest text-gold hover:bg-gold/5 transition-colors cursor-pointer select-none flex items-center justify-center gap-1.5 shrink-0">
                    {isUploading === 'section' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                    <span>{isRtl ? 'رفع صورة' : 'Upload'}</span>
                    <input type="file" accept="image/*" className="hidden" disabled={isUploading !== null} onChange={(e) => handleImageUpload(e, 'section')} />
                  </label>
                </div>
              </div>

              {/* Section Font Override */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">
                  {isRtl ? 'نوع خط القسم' : 'Section Font Override'}
                </label>
                <select value={sectionForm.font_family} onChange={(e) => setSectionForm({ ...sectionForm, font_family: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none">
                  <option value="">{isRtl ? 'استخدام الإعداد الافتراضي' : 'Use Default'}</option>
                  <option value="Cormorant Garamond">Cormorant Garamond</option>
                  <option value="Playfair Display">Playfair Display</option>
                  <option value="Inter">Inter</option>
                  <option value="Roboto">Roboto</option>
                  <option value="Space Grotesk">Space Grotesk</option>
                  <option value="Cinzel">Cinzel</option>
                </select>
              </div>
            </>
          )}

          {/* VIDEOS FORM FIELDS */}
          {activeSection === 'videos' && (
            <>
              {/* Title (English) */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'عنوان الفيديو (إنجليزي)' : 'Video Title (English)'}</label>
                <input type="text" required value={videoForm.title} onChange={(e) => setVideoForm({ ...videoForm, title: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
              </div>

              {/* Title (Arabic) */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'عنوان الفيديو (عربي)' : 'Video Title (Arabic)'}</label>
                <input type="text" required value={videoForm.title_ar} onChange={(e) => setVideoForm({ ...videoForm, title_ar: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none text-right" dir="rtl" />
              </div>

              {/* Category */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'التصنيف' : 'Category'}</label>
                <select value={videoForm.category} onChange={(e) => setVideoForm({ ...videoForm, category: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none">
                  <option value="war">War & Conflict (الحرب والنزاعات)</option>
                  <option value="humanitarian">Humanitarian & Relief (العمل الإنساني)</option>
                  <option value="promo">Promotional & Creative (الترويجي والإبداعي)</option>
                </select>
              </div>

              {/* YouTube ID */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'معرف يوتيوب (YouTube ID)' : 'YouTube ID'}</label>
                <input type="text" required value={videoForm.youtube_id} onChange={(e) => setVideoForm({ ...videoForm, youtube_id: e.target.value })} placeholder="e.g. 5xSle_b1xS0" className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none font-mono text-left" style={{ direction: 'ltr' }} />
              </div>

              {/* Image Thumbnail */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'رابط الصورة المصغرة' : 'Thumbnail Image URL'}</label>
                <div className="flex gap-3">
                  <input type="text" value={videoForm.image_url} onChange={(e) => setVideoForm({ ...videoForm, image_url: e.target.value })} className="flex-1 bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none font-mono text-left" style={{ direction: 'ltr' }} />
                  <label className="border border-gold/25 hover:border-gold px-4 py-3 text-xs font-mono tracking-widest text-gold hover:bg-gold/5 transition-colors cursor-pointer select-none flex items-center justify-center gap-1.5 shrink-0">
                    {isUploading === 'video' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                    <span>{isRtl ? 'رفع صورة' : 'Upload'}</span>
                    <input type="file" accept="image/*" className="hidden" disabled={isUploading !== null} onChange={(e) => handleImageUpload(e, 'video')} />
                  </label>
                </div>
              </div>

              {/* Duration & Aspect Ratio */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'مدة الفيديو' : 'Duration'}</label>
                  <input type="text" value={videoForm.duration} onChange={(e) => setVideoForm({ ...videoForm, duration: e.target.value })} placeholder="e.g. 2:45" className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'نسبة الارتفاع' : 'Aspect Ratio'}</label>
                  <select value={videoForm.aspect} onChange={(e) => setVideoForm({ ...videoForm, aspect: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none">
                    <option value="16:9 widescreen">16:9 widescreen</option>
                    <option value="9:16 vertical">9:16 vertical</option>
                    <option value="4:3 classic">4:3 classic</option>
                    <option value="2.39:1 anamorphic">2.39:1 anamorphic</option>
                  </select>
                </div>
              </div>

              {/* Camera & Lens Settings */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'الكاميرا' : 'Camera'}</label>
                  <input type="text" value={videoForm.camera} onChange={(e) => setVideoForm({ ...videoForm, camera: e.target.value })} placeholder="e.g. Red Komodo" className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'العدسة' : 'Lens'}</label>
                  <input type="text" value={videoForm.lens} onChange={(e) => setVideoForm({ ...videoForm, lens: e.target.value })} placeholder="e.g. 50mm f/1.2" className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
                </div>
              </div>

              {/* Aperture & Shutter */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'فتحة العدسة' : 'Aperture (f-stop)'}</label>
                  <input type="text" value={videoForm.f_stop} onChange={(e) => setVideoForm({ ...videoForm, f_stop: e.target.value })} placeholder="e.g. f/2.8" className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'سرعة الغالق' : 'Shutter Speed'}</label>
                  <input type="text" value={videoForm.shutter} onChange={(e) => setVideoForm({ ...videoForm, shutter: e.target.value })} placeholder="e.g. 1/50" className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
                </div>
              </div>

              {/* Sort Order */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.order')}</label>
                <input type="number" required value={videoForm.display_order} onChange={(e) => setVideoForm({ ...videoForm, display_order: parseInt(e.target.value) || 0 })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
              </div>
            </>
          )}

          {/* IMAGES FORM FIELDS */}
          {activeSection === 'images' && (
            <>
              {/* Title (English) */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'عنوان الصورة (إنجليزي)' : 'Photo Title (English)'}</label>
                <input type="text" required value={photoForm.title} onChange={(e) => setPhotoForm({ ...photoForm, title: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
              </div>

              {/* Title (Arabic) */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'عنوان الصورة (عربي)' : 'Photo Title (Arabic)'}</label>
                <input type="text" required value={photoForm.title_ar} onChange={(e) => setPhotoForm({ ...photoForm, title_ar: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none text-right" dir="rtl" />
              </div>

              {/* Category */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'التصنيف' : 'Category'}</label>
                <select value={photoForm.category} onChange={(e) => setPhotoForm({ ...photoForm, category: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none">
                  <option value="journalism">Photojournalism (الصحافة المصورة)</option>
                  <option value="stories">Visual Stories (قصص بصرية)</option>
                  <option value="portraits">Portraits (بورتريه)</option>
                  <option value="life">Daily Life (الحياة اليومية)</option>
                </select>
              </div>

              {/* Photo URL */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'رابط الصورة' : 'Photo Image URL'}</label>
                <div className="flex gap-3">
                  <input type="text" required value={photoForm.image_url} onChange={(e) => setPhotoForm({ ...photoForm, image_url: e.target.value })} className="flex-1 bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none font-mono text-left" style={{ direction: 'ltr' }} />
                  <label className="border border-gold/25 hover:border-gold px-4 py-3 text-xs font-mono tracking-widest text-gold hover:bg-gold/5 transition-colors cursor-pointer select-none flex items-center justify-center gap-1.5 shrink-0">
                    {isUploading === 'photo' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                    <span>{isRtl ? 'رفع صورة' : 'Upload'}</span>
                    <input type="file" accept="image/*" className="hidden" disabled={isUploading !== null} onChange={(e) => handleImageUpload(e, 'photo')} />
                  </label>
                </div>
              </div>

              {/* Camera & Lens Settings */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'الكاميرا' : 'Camera'}</label>
                  <input type="text" value={photoForm.camera} onChange={(e) => setPhotoForm({ ...photoForm, camera: e.target.value })} placeholder="e.g. Canon R6" className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'العدسة' : 'Lens'}</label>
                  <input type="text" value={photoForm.lens} onChange={(e) => setPhotoForm({ ...photoForm, lens: e.target.value })} placeholder="e.g. 24-70mm" className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
                </div>
              </div>

              {/* Exposure & Date */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'بيانات التعريض' : 'Exposure Info'}</label>
                  <input type="text" value={photoForm.exposure} onChange={(e) => setPhotoForm({ ...photoForm, exposure: e.target.value })} placeholder="e.g. 1/800s f/4 ISO 200" className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'تاريخ الالتقاط' : 'Date Taken'}</label>
                  <input type="text" value={photoForm.date} onChange={(e) => setPhotoForm({ ...photoForm, date: e.target.value })} placeholder="e.g. Oct 2023" className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
                </div>
              </div>

              {/* Sort Order */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.order')}</label>
                <input type="number" required value={photoForm.display_order} onChange={(e) => setPhotoForm({ ...photoForm, display_order: parseInt(e.target.value) || 0 })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
              </div>
            </>
          )}

          {/* DESIGNS FORM FIELDS */}
          {activeSection === 'designs' && (
            <>
              {/* Title (English) */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'عنوان التصميم (إنجليزي)' : 'Design Title (English)'}</label>
                <input type="text" required value={designForm.title} onChange={(e) => setDesignForm({ ...designForm, title: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
              </div>

              {/* Title (Arabic) */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'عنوان التصميم (عربي)' : 'Design Title (Arabic)'}</label>
                <input type="text" required value={designForm.title_ar} onChange={(e) => setDesignForm({ ...designForm, title_ar: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none text-right" dir="rtl" />
              </div>

              {/* Category */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'التصنيف' : 'Category'}</label>
                <select value={designForm.category} onChange={(e) => setDesignForm({ ...designForm, category: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none">
                  <option value="social">Social Media Design (تصاميم السوشيال ميديا)</option>
                  <option value="web">Web & UI Design (تصميم الويب والواجهات)</option>
                  <option value="brand">Brand Identity & Logo (الهوية البصرية والشعارات)</option>
                </select>
              </div>

              {/* Image URL */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'رابط الصورة' : 'Design Image URL'}</label>
                <div className="flex gap-3">
                  <input type="text" required value={designForm.image_url} onChange={(e) => setDesignForm({ ...designForm, image_url: e.target.value })} className="flex-1 bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none font-mono text-left" style={{ direction: 'ltr' }} />
                  <label className="border border-gold/25 hover:border-gold px-4 py-3 text-xs font-mono tracking-widest text-gold hover:bg-gold/5 transition-colors cursor-pointer select-none flex items-center justify-center gap-1.5 shrink-0">
                    {isUploading === 'design' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                    <span>{isRtl ? 'رفع صورة' : 'Upload'}</span>
                    <input type="file" accept="image/*" className="hidden" disabled={isUploading !== null} onChange={(e) => handleImageUpload(e, 'design')} />
                  </label>
                </div>
              </div>

              {/* Software & Client */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'البرمجيات المستخدمة' : 'Software Used'}</label>
                  <input type="text" value={designForm.software} onChange={(e) => setDesignForm({ ...designForm, software: e.target.value })} placeholder="e.g. Photoshop, Illustrator" className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'اسم العميل' : 'Client Name'}</label>
                  <input type="text" value={designForm.client} onChange={(e) => setDesignForm({ ...designForm, client: e.target.value })} placeholder="e.g. WHO" className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
                </div>
              </div>

              {/* Year & Order */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'السنة' : 'Year'}</label>
                  <input type="text" value={designForm.year} onChange={(e) => setDesignForm({ ...designForm, year: e.target.value })} placeholder="e.g. 2024" className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.order')}</label>
                  <input type="number" required value={designForm.display_order} onChange={(e) => setDesignForm({ ...designForm, display_order: parseInt(e.target.value) || 0 })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
                </div>
              </div>
            </>
          )}

          {/* CLIENTS & TESTIMONIALS FORM FIELDS */}
          {activeSection === 'clients' && (
            <>
              {/* Organization/Company (English) */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'اسم المؤسسة/الشركة (إنجليزي)' : 'Organization/Company (English)'}</label>
                <input type="text" required value={testimonialForm.company} onChange={(e) => setTestimonialForm({ ...testimonialForm, company: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
              </div>

              {/* Organization/Company (Arabic) */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'اسم المؤسسة/الشركة (عربي)' : 'Organization/Company (Arabic)'}</label>
                <input type="text" required value={testimonialForm.company_ar} onChange={(e) => setTestimonialForm({ ...testimonialForm, company_ar: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none text-right" dir="rtl" />
              </div>

              {/* Scope of Work (English) */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'نطاق العمل المشترك (إنجليزي)' : 'Scope of Work (English)'}</label>
                <input type="text" value={testimonialForm.scope} onChange={(e) => setTestimonialForm({ ...testimonialForm, scope: e.target.value })} placeholder="e.g. Video Production & Editing" className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
              </div>

              {/* Scope of Work (Arabic) */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'نطاق العمل المشترك (عربي)' : 'Scope of Work (Arabic)'}</label>
                <input type="text" value={testimonialForm.scope_ar} onChange={(e) => setTestimonialForm({ ...testimonialForm, scope_ar: e.target.value })} placeholder="مثال: إنتاج ومونتاج الفيديو" className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none text-right" dir="rtl" />
              </div>

              {/* Achievement / Stat */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'الإنجاز / الإحصائية الرئيسية' : 'Key Achievement / Stat'}</label>
                <input type="text" value={testimonialForm.achievement} onChange={(e) => setTestimonialForm({ ...testimonialForm, achievement: e.target.value })} placeholder="e.g. 50+ Campaign Videos, 10M+ Views" className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
              </div>

              {/* Testimonial Quote */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'نص التوصية / الشهادة' : 'Testimonial Quote'}</label>
                <textarea required rows={4} value={testimonialForm.testimonial} onChange={(e) => setTestimonialForm({ ...testimonialForm, testimonial: e.target.value })} placeholder={isRtl ? 'أدخل نص شهادة العميل هنا...' : 'Enter client quote here...'} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none resize-y" />
              </div>

              {/* Reviewer Name */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'اسم المقيّم / المسؤول' : 'Reviewer Name'}</label>
                <input type="text" required value={testimonialForm.reviewer} onChange={(e) => setTestimonialForm({ ...testimonialForm, reviewer: e.target.value })} placeholder="e.g. John Doe, Communications Officer" className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
              </div>

              {/* Avatar Image URL */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'صورة المقيّم الشخصية / الشعار' : 'Avatar or Logo Image URL'}</label>
                <div className="flex gap-3">
                  <input type="text" value={testimonialForm.avatar_url} onChange={(e) => setTestimonialForm({ ...testimonialForm, avatar_url: e.target.value })} className="flex-1 bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none font-mono text-left" style={{ direction: 'ltr' }} />
                  <label className="border border-gold/25 hover:border-gold px-4 py-3 text-xs font-mono tracking-widest text-gold hover:bg-gold/5 transition-colors cursor-pointer select-none flex items-center justify-center gap-1.5 shrink-0">
                    {isUploading === 'testimonial' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                    <span>{isRtl ? 'رفع صورة' : 'Upload'}</span>
                    <input type="file" accept="image/*" className="hidden" disabled={isUploading !== null} onChange={(e) => handleImageUpload(e, 'testimonial')} />
                  </label>
                </div>
              </div>

              {/* Sort Order */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.order')}</label>
                <input type="number" required value={testimonialForm.display_order} onChange={(e) => setTestimonialForm({ ...testimonialForm, display_order: parseInt(e.target.value) || 0 })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
              </div>
            </>
          )}

          {/* Action Row */}
          <div className="sticky bottom-0 bg-dark-gray border-t border-gold/20 pt-4 pb-1 flex gap-4 mt-4 z-20">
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
