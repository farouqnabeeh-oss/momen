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
import { Loader2, Plus, RefreshCw, Save, Trash, Eye, Calendar, Mail, User, Info, Upload, Film, Camera, Palette, Users as UsersIcon, Database, Type, Copy, CheckCircle2, Menu } from 'lucide-react';
import { Profile, Experience, Skill, Gear, Education, Message, Section, VideoItem, PhotoItem, DesignItem, TestimonialItem, FeaturedWork } from '@/lib/types';
import { useLanguage } from '@/lib/LanguageContext';

export default function DashboardPage() {
  const router = useRouter();
  const { t, isRtl, locale } = useLanguage();
  
  const [activeSection, setActiveSection] = useState('profile');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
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
  const [featuredWorks, setFeaturedWorks] = useState<FeaturedWork[]>([]);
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
    hero_bg_url: '',
    hero_fg_url: '',
    hero_bg_opacity: 0.20,
    color_gold: '#8E7544',
    color_bg: '#FAF8F5',
    color_fg: '#1A1614',
    font_heading: 'Cormorant Garamond',
    font_body: 'Space Grotesk',
  });

  const [experienceForm, setExperienceForm] = useState({
    company: '',
    company_ar: '',
    role: '',
    role_ar: '',
    year: '',
    image_url: '',
    display_order: 0,
  });

  const [skillForm, setSkillForm] = useState({
    name: '',
    name_ar: '',
    display_order: 0,
  });

  const [gearForm, setGearForm] = useState({
    category: 'camera' as 'camera' | 'lens' | 'other',
    name: '',
    name_ar: '',
    display_order: 0,
  });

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

  const [featuredWorkForm, setFeaturedWorkForm] = useState({
    number: '',
    category: '',
    category_ar: '',
    title: '',
    title_ar: '',
    year: '',
    href: '/videos',
    image_url: '',
    spec_cam: '',
    spec_lens: '',
    spec_shutter: '',
    spec_fstop: '',
    spec_lut: '',
    spec_fps: '',
    spec_codec: '',
    display_order: 0,
    is_visible: true,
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
          hero_bg_url: profData.hero_bg_url || '',
          hero_fg_url: profData.hero_fg_url || '',
          hero_bg_opacity: profData.hero_bg_opacity !== undefined ? Number(profData.hero_bg_opacity) : 0.20,
          color_gold: profData.color_gold || '#8E7544',
          color_bg: profData.color_bg || '#FAF8F5',
          color_fg: profData.color_fg || '#1A1614',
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

      // 8. Fetch Featured Works
      try {
        const { data: featData } = await supabase.from('featured_works').select('*').order('display_order', { ascending: true });
        if (featData) setFeaturedWorks(featData);
      } catch {}

      // 9. Fetch Videos
      try {
        const { data: vidData } = await supabase.from('portfolio_videos').select('*').order('display_order', { ascending: true });
        if (vidData) setVideos(vidData);
      } catch {}

      // 10. Fetch Images
      try {
        const { data: imgData } = await supabase.from('portfolio_images').select('*').order('display_order', { ascending: true });
        if (imgData) setPhotos(imgData);
      } catch {}

      // 11. Fetch Designs
      try {
        const { data: desData } = await supabase.from('portfolio_designs').select('*').order('display_order', { ascending: true });
        if (desData) setDesignItems(desData);
      } catch {}

      // 12. Fetch Testimonials
      try {
        const { data: clData } = await supabase.from('testimonials').select('*').order('display_order', { ascending: true });
        if (clData) setTestimonials(clData);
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
      await fetch(`/api/revalidate?secret=${secret}`, { method: 'POST' });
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
    setFeaturedWorkForm({ number: '', category: '', category_ar: '', title: '', title_ar: '', year: '', href: '/videos', image_url: '', spec_cam: '', spec_lens: '', spec_shutter: '', spec_fstop: '', spec_lut: '', spec_fps: '', spec_codec: '', display_order: featuredWorks.length + 1, is_visible: true });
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
    } else if (activeSection === 'featured_works') {
      setFeaturedWorkForm({
        number: item.number || '',
        category: item.category || '',
        category_ar: item.category_ar || '',
        title: item.title || '',
        title_ar: item.title_ar || '',
        year: item.year || '',
        href: item.href || '/videos',
        image_url: item.image_url || '',
        spec_cam: item.spec_cam || '',
        spec_lens: item.spec_lens || '',
        spec_shutter: item.spec_shutter || '',
        spec_fstop: item.spec_fstop || '',
        spec_lut: item.spec_lut || '',
        spec_fps: item.spec_fps || '',
        spec_codec: item.spec_codec || '',
        display_order: item.display_order ?? 0,
        is_visible: item.is_visible ?? true,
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
      else if (activeSection === 'featured_works') table = 'featured_works';

      let payload: any = {};
      if (activeSection === 'experiences') payload = experienceForm;
      else if (activeSection === 'skills') payload = skillForm;
      else if (activeSection === 'gear') payload = gearForm;
      else if (activeSection === 'education') payload = educationForm;
      else if (activeSection === 'sections') payload = sectionForm;
      else if (activeSection === 'featured_works') payload = featuredWorkForm;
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
      
      await fetchData();
      await triggerRevalidation();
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
      else if (activeSection === 'featured_works') table = 'featured_works';

      const { error: delErr } = await supabase.from(table).delete().eq('id', selectedItem.id);

      if (delErr) throw delErr;

      setIsDeleteOpen(false);
      setSuccess(t('admin.success.delete'));
      
      await fetchData();
      await triggerRevalidation();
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
      setTimeout(() => setSuccess(null), 4000);
    } catch (err: any) {
      setError(err?.message || 'Failed to delete message.');
    } finally {
      setIsSaving(false);
    }
  };

  // Secure client-side upload handler to Supabase Storage bucket 'portfolio'
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, field: 'profile' | 'experience' | 'video' | 'photo' | 'design' | 'testimonial' | 'section' | 'featured_work' | 'hero_bg' | 'hero_fg') => {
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

      const { error: uploadError } = await supabase.storage
        .from('portfolio')
        .upload(filePath, file, { cacheControl: '3600', upsert: false });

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

      const { data } = supabase.storage.from('portfolio').getPublicUrl(filePath);
      const publicUrl = data.publicUrl;

      if (field === 'profile') {
        setProfileForm(prev => ({ ...prev, photo_url: publicUrl }));
      } else if (field === 'hero_bg') {
        setProfileForm(prev => ({ ...prev, hero_bg_url: publicUrl }));
      } else if (field === 'hero_fg') {
        setProfileForm(prev => ({ ...prev, hero_fg_url: publicUrl }));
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
      } else if (field === 'featured_work') {
        setFeaturedWorkForm(prev => ({ ...prev, image_url: publicUrl }));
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
-- PORTFOLIO CONTENT TABLES MIGRATION V3
-- Run this in Supabase SQL Editor
-- =============================================

-- Featured Works Table
CREATE TABLE IF NOT EXISTS featured_works (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  number TEXT,
  category TEXT NOT NULL,
  category_ar TEXT,
  title TEXT NOT NULL,
  title_ar TEXT,
  year TEXT NOT NULL,
  href TEXT NOT NULL DEFAULT '/videos',
  image_url TEXT NOT NULL,
  spec_cam TEXT,
  spec_lens TEXT,
  spec_shutter TEXT,
  spec_fstop TEXT,
  spec_lut TEXT,
  spec_fps TEXT,
  spec_codec TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_visible BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS
ALTER TABLE featured_works ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public read to featured_works" ON featured_works;
DROP POLICY IF EXISTS "Allow authenticated edit to featured_works" ON featured_works;
CREATE POLICY "Allow public read to featured_works" ON featured_works FOR SELECT USING (true);
CREATE POLICY "Allow authenticated edit to featured_works" ON featured_works FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

-- Profile independent Hero parameters
ALTER TABLE profile ADD COLUMN IF NOT EXISTS hero_bg_url TEXT;
ALTER TABLE profile ADD COLUMN IF NOT EXISTS hero_fg_url TEXT;
ALTER TABLE profile ADD COLUMN IF NOT EXISTS hero_bg_opacity NUMERIC DEFAULT 0.20;

-- Custom styling colors and fonts
ALTER TABLE profile ADD COLUMN IF NOT EXISTS color_gold TEXT DEFAULT '#8E7544';
ALTER TABLE profile ADD COLUMN IF NOT EXISTS color_bg TEXT DEFAULT '#FAF8F5';
ALTER TABLE profile ADD COLUMN IF NOT EXISTS color_fg TEXT DEFAULT '#1A1614';
ALTER TABLE profile ADD COLUMN IF NOT EXISTS font_heading TEXT DEFAULT 'Cormorant Garamond';
ALTER TABLE profile ADD COLUMN IF NOT EXISTS font_body TEXT DEFAULT 'Space Grotesk';

-- Seed default styling values for the existing profile
UPDATE profile 
SET 
  color_gold = COALESCE(color_gold, '#8E7544'),
  color_bg = COALESCE(color_bg, '#FAF8F5'),
  color_fg = COALESCE(color_fg, '#1A1614'),
  font_heading = COALESCE(font_heading, 'Cormorant Garamond'),
  font_body = COALESCE(font_body, 'Space Grotesk')
WHERE id = (SELECT id FROM profile LIMIT 1);
`;

  return (
    <div className={`min-h-screen bg-background text-foreground flex flex-col md:flex-row ${isRtl ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
      
      {/* Mobile Top Header Bar with Hamburger Menu Toggle */}
      <header className="flex md:hidden items-center justify-between px-6 py-4 bg-dark-gray/95 border-b border-gold/10 fixed top-0 w-full z-40 select-none">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 border border-gold/15 hover:border-gold/30 text-gold hover:bg-gold/5 transition-colors cursor-pointer rounded-none"
          >
            <Menu className="w-5 h-5" />
          </button>
          <span className="font-serif text-sm tracking-widest text-foreground font-semibold uppercase">
            {isRtl ? 'لوحة التحكم' : 'Control Panel'}
          </span>
        </div>
        <span className="font-mono text-[9px] tracking-widest bg-gold/10 text-gold px-2.5 py-1 uppercase font-semibold">
          {isRtl ? 'المشرف' : 'Admin'}
        </span>
      </header>

      {/* Sidebar Navigation */}
      <Sidebar 
        activeSection={activeSection} 
        setActiveSection={setActiveSection} 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main Panel Content Area */}
      <div className={`flex-grow min-h-screen pt-24 md:pt-12 pb-24 px-6 md:px-12 transition-all duration-300 ${
        isRtl ? 'md:pr-72 md:pl-12' : 'md:pl-72 md:pr-12'
      }`}>
        
        {/* Error notifications */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/25 p-4 text-red-500 font-sans text-xs tracking-wide font-light text-center mb-6">
            {error}
          </div>
        )}
        {success && (
          <div className="bg-gold/10 border border-gold/25 p-4 text-gold font-sans text-xs tracking-wide font-light text-center mb-6">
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
                    <input type="text" required value={profileForm.name} onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })} className="bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs tracking-wide text-foreground rounded-none outline-none transition-colors" />
                  </div>

                  {/* Name Input (Arabic) */}
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">{t('admin.field.name.ar')}</label>
                    <input type="text" required value={profileForm.name_ar} onChange={(e) => setProfileForm({ ...profileForm, name_ar: e.target.value })} className="bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs tracking-wide text-foreground rounded-none outline-none transition-colors text-right" dir="rtl" />
                  </div>

                  {/* Title Input (English) */}
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">{t('admin.field.title.en')}</label>
                    <input type="text" required value={profileForm.title} onChange={(e) => setProfileForm({ ...profileForm, title: e.target.value })} className="bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs tracking-wide text-foreground rounded-none outline-none transition-colors" />
                  </div>

                  {/* Title Input (Arabic) */}
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">{t('admin.field.title.ar')}</label>
                    <input type="text" required value={profileForm.title_ar} onChange={(e) => setProfileForm({ ...profileForm, title_ar: e.target.value })} className="bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs tracking-wide text-foreground rounded-none outline-none transition-colors text-right" dir="rtl" />
                  </div>

                  {/* Bio TextArea (English) */}
                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">{t('admin.field.bio.en')}</label>
                    <textarea rows={4} required value={profileForm.bio} onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })} className="bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs tracking-wide text-foreground rounded-none outline-none transition-colors resize-none" />
                  </div>

                  {/* Bio TextArea (Arabic) */}
                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">{t('admin.field.bio.ar')}</label>
                    <textarea rows={4} required value={profileForm.bio_ar} onChange={(e) => setProfileForm({ ...profileForm, bio_ar: e.target.value })} className="bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs tracking-wide text-foreground rounded-none outline-none transition-colors resize-none text-right" dir="rtl" />
                  </div>

                  {/* Location Address (English) */}
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">{t('admin.field.location.en')}</label>
                    <input type="text" required value={profileForm.location} onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })} className="bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs tracking-wide text-foreground rounded-none outline-none transition-colors" />
                  </div>

                  {/* Location Address (Arabic) */}
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">{t('admin.field.location.ar')}</label>
                    <input type="text" required value={profileForm.location_ar} onChange={(e) => setProfileForm({ ...profileForm, location_ar: e.target.value })} className="bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs tracking-wide text-foreground rounded-none outline-none transition-colors text-right" dir="rtl" />
                  </div>

                  {/* Personal Photo Link */}
                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">{t('admin.field.photo')}</label>
                    <div className="flex gap-3">
                      <input type="text" required value={profileForm.photo_url} onChange={(e) => setProfileForm({ ...profileForm, photo_url: e.target.value })} className="flex-1 bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs tracking-wide text-foreground rounded-none outline-none transition-colors font-mono" placeholder="https://images.unsplash.com/... or /images/..." />
                      <label className="border border-gold/25 hover:border-gold px-4 py-3 text-xs font-mono tracking-widest text-gold hover:bg-gold/5 transition-colors cursor-pointer select-none flex items-center justify-center gap-1.5 shrink-0">
                        {isUploading === 'profile' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
                        <span>{isRtl ? 'رفع ملف' : 'Upload Image'}</span>
                        <input type="file" accept="image/*" className="hidden" disabled={isUploading !== null} onChange={(e) => handleImageUpload(e, 'profile')} />
                      </label>
                    </div>
                  </div>

                  {/* Hero Background Image */}
                  <div className="flex flex-col gap-2 md:col-span-2 border-t border-gold/10 pt-6 mt-4">
                    <h3 className="font-serif text-base text-foreground font-light tracking-wide uppercase">
                      {isRtl ? 'صور البانر الرئيسي للواجهة (Hero Section Images)' : 'Hero Banner Image Controls'}
                    </h3>
                    <p className="font-mono text-[8px] tracking-widest text-gold uppercase mt-1">
                      {isRtl ? 'تحكم بصورة الخلفية والواجهة بشكل منفصل لجمالية سينمائية' : 'Configure backgrounds and foregrounds independently for cinematic appeal'}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">
                      {isRtl ? 'صورة الخلفية الرئيسية' : 'Hero Background Backdrop Image'}
                    </label>
                    <div className="flex gap-3">
                      <input type="text" value={profileForm.hero_bg_url} onChange={(e) => setProfileForm({ ...profileForm, hero_bg_url: e.target.value })} className="flex-1 bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs tracking-wide text-foreground rounded-none outline-none transition-colors font-mono" placeholder="https://images.unsplash.com/... or /images/..." />
                      <label className="border border-gold/25 hover:border-gold px-4 py-3 text-xs font-mono tracking-widest text-gold hover:bg-gold/5 transition-colors cursor-pointer select-none flex items-center justify-center gap-1.5 shrink-0">
                        {isUploading === 'hero_bg' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
                        <span>{isRtl ? 'رفع ملف' : 'Upload'}</span>
                        <input type="file" accept="image/*" className="hidden" disabled={isUploading !== null} onChange={(e) => handleImageUpload(e, 'hero_bg')} />
                      </label>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">
                      {isRtl ? 'صورة المربع ومحدد المنظر (Right LCD Box)' : 'Viewfinder LCD Screen Image (Right Box)'}
                    </label>
                    <div className="flex gap-3">
                      <input type="text" value={profileForm.hero_fg_url} onChange={(e) => setProfileForm({ ...profileForm, hero_fg_url: e.target.value })} className="flex-1 bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs tracking-wide text-foreground rounded-none outline-none transition-colors font-mono" placeholder="https://images.unsplash.com/... or /images/..." />
                      <label className="border border-gold/25 hover:border-gold px-4 py-3 text-xs font-mono tracking-widest text-gold hover:bg-gold/5 transition-colors cursor-pointer select-none flex items-center justify-center gap-1.5 shrink-0">
                        {isUploading === 'hero_fg' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
                        <span>{isRtl ? 'رفع ملف' : 'Upload'}</span>
                        <input type="file" accept="image/*" className="hidden" disabled={isUploading !== null} onChange={(e) => handleImageUpload(e, 'hero_fg')} />
                      </label>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase flex justify-between">
                      <span>{isRtl ? 'شفافية صورة الخلفية' : 'Hero Background Backdrop Opacity'}</span>
                      <span>{(Number(profileForm.hero_bg_opacity ?? 0.20) * 100).toFixed(0)}%</span>
                    </label>
                    <div className="flex items-center gap-4 bg-background/50 border border-gold/10 p-4">
                      <input type="range" min="0.05" max="1.0" step="0.05" value={profileForm.hero_bg_opacity ?? 0.20} onChange={(e) => setProfileForm({ ...profileForm, hero_bg_opacity: parseFloat(e.target.value) || 0.20 })} className="flex-grow accent-gold cursor-pointer" />
                      <input type="number" min="0.05" max="1.0" step="0.05" value={profileForm.hero_bg_opacity ?? 0.20} onChange={(e) => setProfileForm({ ...profileForm, hero_bg_opacity: parseFloat(e.target.value) || 0.20 })} className="w-20 bg-background border border-gold/15 px-3 py-2 text-xs font-mono text-foreground" />
                    </div>
                  </div>

                  {/* Email, Phone */}
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">{t('admin.field.email')}</label>
                    <input type="email" required value={profileForm.email} onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })} className="bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs tracking-wide text-foreground rounded-none outline-none transition-colors font-mono" />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">{t('admin.field.phone')}</label>
                    <input type="text" required value={profileForm.phone} onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })} className="bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs tracking-wide text-foreground rounded-none outline-none transition-colors font-mono" />
                  </div>

                  {/* Instagram */}
                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">{t('admin.field.instagram')}</label>
                    <input type="text" required value={profileForm.instagram} onChange={(e) => setProfileForm({ ...profileForm, instagram: e.target.value })} className="bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs tracking-wide text-foreground rounded-none outline-none transition-colors font-mono" />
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
                      <input type="color" value={profileForm.color_gold || '#8E7544'} onChange={(e) => setProfileForm({ ...profileForm, color_gold: e.target.value })} className="w-12 h-10 bg-background border border-gold/15 focus:border-gold outline-none p-1 cursor-pointer" />
                      <input type="text" value={profileForm.color_gold || '#8E7544'} onChange={(e) => setProfileForm({ ...profileForm, color_gold: e.target.value })} className="flex-1 bg-background border border-gold/15 focus:border-gold px-4 py-2.5 text-xs text-foreground outline-none transition-colors rounded-none font-mono" placeholder="#8E7544" />
                    </div>
                  </div>

                  {/* Theme Background Color Picker */}
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">
                      {isRtl ? 'لون خلفية الموقع (Background)' : 'Site Background Color'}
                    </label>
                    <div className="flex gap-2">
                      <input type="color" value={profileForm.color_bg || '#FAF8F5'} onChange={(e) => setProfileForm({ ...profileForm, color_bg: e.target.value })} className="w-12 h-10 bg-background border border-gold/15 focus:border-gold outline-none p-1 cursor-pointer" />
                      <input type="text" value={profileForm.color_bg || '#FAF8F5'} onChange={(e) => setProfileForm({ ...profileForm, color_bg: e.target.value })} className="flex-1 bg-background border border-gold/15 focus:border-gold px-4 py-2.5 text-xs text-foreground outline-none transition-colors rounded-none font-mono" placeholder="#FAF8F5" />
                    </div>
                  </div>

                  {/* Theme Foreground Color Picker */}
                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">
                      {isRtl ? 'لون الخط والنصوص الرئيسية (Text Color)' : 'Primary Text Color'}
                    </label>
                    <div className="flex gap-2">
                      <input type="color" value={profileForm.color_fg || '#1A1614'} onChange={(e) => setProfileForm({ ...profileForm, color_fg: e.target.value })} className="w-12 h-10 bg-background border border-gold/15 focus:border-gold outline-none p-1 cursor-pointer" />
                      <input type="text" value={profileForm.color_fg || '#1A1614'} onChange={(e) => setProfileForm({ ...profileForm, color_fg: e.target.value })} className="flex-1 bg-background border border-gold/15 focus:border-gold px-4 py-2.5 text-xs text-foreground outline-none transition-colors rounded-none font-mono" placeholder="#1A1614" />
                    </div>
                  </div>

                  {/* Typography Font Settings */}
                  <div className="md:col-span-4 border-t border-gold/10 pt-6 mt-4">
                    <h3 className="font-serif text-lg text-foreground font-light tracking-wide uppercase">
                      {isRtl ? 'إعدادات الخطوط المخصصة' : 'Custom Typography Settings'}
                    </h3>
                  </div>

                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">{isRtl ? 'خط العناوين (Heading Font)' : 'Heading Font Family'}</label>
                    <select value={profileForm.font_heading || 'Cormorant Garamond'} onChange={(e) => setProfileForm({ ...profileForm, font_heading: e.target.value })} className="bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none w-full">
                      <option value="Cormorant Garamond">Cormorant Garamond (Elegant Serif)</option>
                      <option value="Playfair Display">Playfair Display (Classic Serif)</option>
                      <option value="Libre Baskerville">Libre Baskerville (Traditional)</option>
                      <option value="Cinzel">Cinzel (Regal Display)</option>
                      <option value="EB Garamond">EB Garamond (Old-Style)</option>
                      <option value="Lora">Lora (Contemporary Serif)</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">{isRtl ? 'خط النصوص (Body Font)' : 'Body Font Family'}</label>
                    <select value={profileForm.font_body || 'Space Grotesk'} onChange={(e) => setProfileForm({ ...profileForm, font_body: e.target.value })} className="bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none w-full">
                      <option value="Space Grotesk">Space Grotesk (Modern Sans)</option>
                      <option value="Inter">Inter (Clean & Versatile)</option>
                      <option value="Roboto">Roboto (Google Standard)</option>
                      <option value="Outfit">Outfit (Geometric)</option>
                      <option value="DM Sans">DM Sans (Sleek)</option>
                    </select>
                  </div>
                </div>

                <div className="border-t border-gold/10 pt-6 flex justify-end">
                  <button type="submit" disabled={isSaving} className="flex items-center gap-2 bg-gold hover:bg-gold-hover text-background font-mono text-[11px] tracking-widest uppercase font-bold px-6 py-3.5 transition-colors border border-gold disabled:opacity-40 disabled:cursor-not-allowed select-none rounded-none">
                    {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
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
                  { key: 'display_order', header: isRtl ? 'الترتيب' : 'Order', render: (row) => (<span className="font-mono text-[10px] bg-gold/10 text-gold px-2.5 py-1 font-semibold">{row.display_order}</span>) },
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
                  { key: 'display_order', header: isRtl ? 'الترتيب' : 'Sorting Order', render: (row) => (<span className="font-mono text-[10px] bg-gold/10 text-gold px-2.5 py-1 font-semibold">{row.display_order}</span>) },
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
                  { key: 'category', header: isRtl ? 'الفئة' : 'Category', render: (row) => (<span className="font-mono text-[9px] tracking-wider border border-gold/20 px-2.5 py-1 text-gold uppercase">{row.category}</span>) },
                  { key: 'display_order', header: isRtl ? 'الترتيب' : 'Order', render: (row) => (<span className="font-mono text-[10px] bg-gold/10 text-gold px-2.5 py-1 font-semibold">{row.display_order}</span>) },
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
                  { key: 'years', header: isRtl ? 'السنوات' : 'Years', render: (row) => (<span>{row.year_start} – {row.year_end || (isRtl ? 'الآن' : 'Present')}</span>) },
                  { key: 'display_order', header: isRtl ? 'الترتيب' : 'Order', render: (row) => (<span className="font-mono text-[10px] bg-gold/10 text-gold px-2.5 py-1 font-semibold">{row.display_order}</span>) },
                ]}
                data={education}
                onAdd={handleAddClick}
                onEdit={handleEditClick}
                onDelete={handleDeleteClick}
              />
            )}

            {/* HOMEPAGE SECTIONS LAYOUT */}
            {activeSection === 'sections' && (
              <CrudTable
                title={isRtl ? 'ترتيب وتفعيل أقسام الصفحة الرئيسية' : 'Homepage Sections Layout'}
                columns={[
                  { key: locale === 'ar' ? 'name_ar' : 'name', header: isRtl ? 'القسم' : 'Section Name' },
                  { key: 'is_visible', header: isRtl ? 'حالة التفعيل والظهور' : 'Is Visible', render: (row) => (<span className={`font-mono text-[9px] px-2.5 py-1 font-semibold uppercase ${row.is_visible ? 'bg-gold/10 text-gold border border-gold/25' : 'bg-red-500/10 text-red-500 border border-red-500/25'}`}>{row.is_visible ? (isRtl ? 'نشط وظاهر' : 'VISIBLE') : (isRtl ? 'معطل ومخفي' : 'HIDDEN')}</span>) },
                  { key: 'display_order', header: isRtl ? 'الترتيب' : 'Sorting Order', render: (row) => (<span className="font-mono text-[10px] bg-gold/10 text-gold px-2.5 py-1 font-semibold">{row.display_order}</span>) },
                ]}
                data={sections}
                onEdit={handleEditClick}
              />
            )}

            {/* FEATURED WORKS SHOWCASE */}
            {activeSection === 'featured_works' && (
              <CrudTable
                title={isRtl ? 'إدارة الأعمال المميزة والمعروضة' : 'Featured Works Showcase'}
                columns={[
                  { key: locale === 'ar' ? 'title_ar' : 'title', header: isRtl ? 'العنوان' : 'Project Title' },
                  { key: locale === 'ar' ? 'category_ar' : 'category', header: isRtl ? 'التصنيف' : 'Category' },
                  { key: 'year', header: isRtl ? 'العام' : 'Year / Period' },
                  { key: 'display_order', header: isRtl ? 'الترتيب' : 'Order', render: (row) => (<span className="font-mono text-[10px] bg-gold/10 text-gold px-2.5 py-1 font-semibold">{row.display_order}</span>) },
                ]}
                data={featuredWorks}
                onAdd={handleAddClick}
                onEdit={handleEditClick}
                onDelete={handleDeleteClick}
              />
            )}

            {/* INBOX MESSAGES */}
            {activeSection === 'messages' && (
              <div className="bg-dark-gray/40 border border-gold/10 p-6 md:p-8 flex flex-col gap-6 relative">
                <div>
                  <h2 className="font-serif text-2xl text-foreground font-light tracking-wide">{isRtl ? 'صندوق الوارد والرسائل' : 'Encrypted Contact Messages'}</h2>
                  <p className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase mt-1">{isRtl ? 'استعراض وقراءة استمارات الاتصال المرسلة للموقع' : 'View direct transmission messages submitted via contact forms'}</p>
                </div>

                {messages.length === 0 ? (
                  <div className="p-8 border border-dashed border-gold/15 text-center text-foreground/40 font-mono text-xs uppercase">{isRtl ? 'لا توجد رسائل واردة حالياً' : 'Inbox is empty'}</div>
                ) : (
                  <div className="flex flex-col gap-4">
                    {messages.map((msg) => (
                      <div key={msg.id} className="border border-gold/10 p-5 hover:border-gold/30 transition-all flex justify-between items-start gap-4">
                        <div className="flex-1 flex flex-col gap-2">
                          <span className="font-mono text-[8px] text-gold tracking-widest uppercase">{new Date(msg.created_at).toLocaleString()}</span>
                          <h3 className="font-serif text-base text-foreground font-medium">{msg.subject || (isRtl ? 'لا يوجد عنوان' : 'No Subject')}</h3>
                          <p className="font-mono text-[10px] text-foreground/50">{isRtl ? 'من:' : 'From:'} <span className="text-foreground">{msg.name}</span> ({msg.email})</p>
                        </div>
                        <div className="flex gap-2">
                          <button onClick={() => handleViewMessage(msg)} className="p-2 border border-gold/25 hover:border-gold text-gold hover:bg-gold/5 transition-colors cursor-pointer"><Eye className="w-4 h-4" /></button>
                          <button onClick={() => handleDeleteMessage(msg.id)} className="p-2 border border-red-500/25 hover:border-red-500 text-red-500 hover:bg-red-500/5 transition-colors cursor-pointer"><Trash className="w-4 h-4" /></button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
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
                title={isRtl ? 'المشغولات والتصاميم الفنية' : 'Graphic Designs'}
                columns={[
                  { key: locale === 'ar' ? 'title_ar' : 'title', header: isRtl ? 'عنوان التصميم' : 'Design Title' },
                  { key: 'category', header: isRtl ? 'التصنيف' : 'Category', render: (row) => (<span className="font-mono text-[9px] tracking-wider border border-gold/20 px-2.5 py-1 text-gold uppercase">{row.category}</span>) },
                  { key: 'display_order', header: isRtl ? 'الترتيب' : 'Order', render: (row) => (<span className="font-mono text-[10px] bg-gold/10 text-gold px-2.5 py-1 font-semibold">{row.display_order}</span>) },
                ]}
                data={designItems}
                onAdd={handleAddClick}
                onEdit={handleEditClick}
                onDelete={handleDeleteClick}
              />
            )}

            {/* CLIENTS SECTION */}
            {activeSection === 'clients' && (
              <CrudTable
                title={isRtl ? 'العملاء والشركاء' : 'Clients & Partners'}
                columns={[
                  { key: locale === 'ar' ? 'company_ar' : 'company', header: isRtl ? 'اسم الشريك' : 'Partner Company' },
                  { key: 'reviewer', header: isRtl ? 'الشخص الموصي' : 'Reviewer Name' },
                  { key: 'display_order', header: isRtl ? 'الترتيب' : 'Order', render: (row) => (<span className="font-mono text-[10px] bg-gold/10 text-gold px-2.5 py-1 font-semibold">{row.display_order}</span>) },
                ]}
                data={testimonials}
                onAdd={handleAddClick}
                onEdit={handleEditClick}
                onDelete={handleDeleteClick}
              />
            )}

            {/* SETUP SECTION */}
            {activeSection === 'setup' && (
              <div className="bg-dark-gray/40 border border-gold/10 p-6 md:p-8 flex flex-col gap-6 relative">
                <div>
                  <h2 className="font-serif text-2xl text-foreground font-light tracking-wide">{isRtl ? 'إعدادات النظام وهجرات قواعد البيانات' : 'Advanced System Setup'}</h2>
                  <p className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase mt-1">{isRtl ? 'تهيئة الجداول الإضافية وهيكل قاعدة بيانات Supabase' : 'Initialize missing database structures and SQL schemas'}</p>
                </div>
                
                <div className="flex flex-col gap-4 font-sans text-xs text-foreground/75 leading-relaxed font-light">
                  <p>{isRtl ? 'إذا لم تكن قد أنشأت جداول الأعمال المميزة والبانر الرئيسي بعد، يمكنك نسخ كود الهجرة التالي وتشغيله في محرر SQL (SQL Editor) الخاص بـ Supabase مباشرة:' : 'If you have not run the latest migration for Featured Works or independent Hero images, copy the SQL migration script below and execute it inside your Supabase console SQL Editor:'}</p>
                  
                  <div className="relative font-mono text-[10px] bg-black text-emerald-400 p-6 border border-gold/15 overflow-x-auto max-h-[300px] select-all">
                    <pre>{sqlMigration}</pre>
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(sqlMigration);
                        setSqlCopied(true);
                        setTimeout(() => setSqlCopied(false), 3000);
                      }}
                      className="absolute top-4 right-4 bg-gold text-black font-mono text-[8px] font-bold px-3 py-1.5 uppercase hover:bg-white transition-colors cursor-pointer flex items-center gap-1"
                    >
                      {sqlCopied ? <CheckCircle2 className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      <span>{sqlCopied ? (isRtl ? 'تم النسخ' : 'COPIED') : (isRtl ? 'نسخ الكود' : 'COPY SQL')}</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>
        )}
      </div>

      {/* ─── ADD/EDIT DATA FORM MODAL ─── */}
      <Modal isOpen={isFormModalOpen} onClose={() => setIsFormModalOpen(false)} title={formMode === 'add' ? (isRtl ? 'إضافة سجل جديد' : 'Create New Entry') : (isRtl ? 'تعديل السجل الحالي' : 'Modify Record')}>
        <form onSubmit={handleCrudSubmit} className="flex flex-col gap-6 max-h-[75vh] overflow-y-auto px-1 py-2">
          
          {/* EXPERIENCES FORM FIELDS */}
          {activeSection === 'experiences' && (
            <>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.company.en')}</label>
                <input type="text" required value={experienceForm.company} onChange={(e) => setExperienceForm({ ...experienceForm, company: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.company.ar')}</label>
                <input type="text" required value={experienceForm.company_ar} onChange={(e) => setExperienceForm({ ...experienceForm, company_ar: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none text-right" dir="rtl" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.role.en')}</label>
                <input type="text" required value={experienceForm.role} onChange={(e) => setExperienceForm({ ...experienceForm, role: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.role.ar')}</label>
                <input type="text" required value={experienceForm.role_ar} onChange={(e) => setExperienceForm({ ...experienceForm, role_ar: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none text-right" dir="rtl" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.image')}</label>
                <div className="flex gap-3">
                  <input type="text" value={experienceForm.image_url} onChange={(e) => setExperienceForm({ ...experienceForm, image_url: e.target.value })} className="flex-1 bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none font-mono" />
                  <label className="border border-gold/25 hover:border-gold px-4 py-3 text-xs font-mono tracking-widest text-gold hover:bg-gold/5 transition-colors cursor-pointer select-none flex items-center justify-center gap-1.5 shrink-0">
                    {isUploading === 'experience' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
                    <span>{isRtl ? 'رفع' : 'Upload'}</span>
                    <input type="file" accept="image/*" className="hidden" disabled={isUploading !== null} onChange={(e) => handleImageUpload(e, 'experience')} />
                  </label>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.year')}</label>
                  <input type="text" required value={experienceForm.year} onChange={(e) => setExperienceForm({ ...experienceForm, year: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.order')}</label>
                  <input type="number" required value={experienceForm.display_order} onChange={(e) => setExperienceForm({ ...experienceForm, display_order: parseInt(e.target.value) || 0 })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
                </div>
              </div>
            </>
          )}

          {/* SKILLS FORM FIELDS */}
          {activeSection === 'skills' && (
            <>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.skill.en')}</label>
                <input type="text" required value={skillForm.name} onChange={(e) => setSkillForm({ ...skillForm, name: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.skill.ar')}</label>
                <input type="text" required value={skillForm.name_ar} onChange={(e) => setSkillForm({ ...skillForm, name_ar: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none text-right" dir="rtl" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.order')}</label>
                <input type="number" required value={skillForm.display_order} onChange={(e) => setSkillForm({ ...skillForm, display_order: parseInt(e.target.value) || 0 })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
              </div>
            </>
          )}

          {/* GEAR FORM FIELDS */}
          {activeSection === 'gear' && (
            <>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.gear.category')}</label>
                <select value={gearForm.category} onChange={(e) => setGearForm({ ...gearForm, category: e.target.value as any })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none">
                  <option value="camera">Camera Rig</option>
                  <option value="lens">Lens Optics</option>
                  <option value="other">Stabilizer & Audio</option>
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.gear.name.en')}</label>
                <input type="text" required value={gearForm.name} onChange={(e) => setGearForm({ ...gearForm, name: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.gear.name.ar')}</label>
                <input type="text" required value={gearForm.name_ar} onChange={(e) => setGearForm({ ...gearForm, name_ar: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none text-right" dir="rtl" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.order')}</label>
                <input type="number" required value={gearForm.display_order} onChange={(e) => setGearForm({ ...gearForm, display_order: parseInt(e.target.value) || 0 })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
              </div>
            </>
          )}

          {/* EDUCATION FORM FIELDS */}
          {activeSection === 'education' && (
            <>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.education.en')}</label>
                <input type="text" required value={educationForm.institution} onChange={(e) => setEducationForm({ ...educationForm, institution: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.education.ar')}</label>
                <input type="text" required value={educationForm.institution_ar} onChange={(e) => setEducationForm({ ...educationForm, institution_ar: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none text-right" dir="rtl" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.degree.en')}</label>
                <input type="text" required value={educationForm.field} onChange={(e) => setEducationForm({ ...educationForm, field: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.degree.ar')}</label>
                <input type="text" required value={educationForm.field_ar} onChange={(e) => setEducationForm({ ...educationForm, field_ar: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none text-right" dir="rtl" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">Start Year</label>
                  <input type="text" required value={educationForm.year_start} onChange={(e) => setEducationForm({ ...educationForm, year_start: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">End Year</label>
                  <input type="text" value={educationForm.year_end} onChange={(e) => setEducationForm({ ...educationForm, year_end: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.order')}</label>
                <input type="number" required value={educationForm.display_order} onChange={(e) => setEducationForm({ ...educationForm, display_order: parseInt(e.target.value) || 0 })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
              </div>
            </>
          )}

          {/* HOMEPAGE SECTIONS LAYOUT EDIT */}
          {activeSection === 'sections' && (
            <>
              <div className="flex flex-col gap-1.5 opacity-60">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">Section Identifier</label>
                <input type="text" disabled value={sectionForm.name} className="w-full bg-background border border-gold/15 px-4 py-3 text-xs text-foreground/75 cursor-not-allowed outline-none rounded-none" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.order')}</label>
                <input type="number" required value={sectionForm.display_order} onChange={(e) => setSectionForm({ ...sectionForm, display_order: parseInt(e.target.value) || 0 })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
              </div>
              <div className="flex items-center gap-3 bg-dark-gray/25 border border-gold/10 p-4 mt-2">
                <input type="checkbox" id="is_visible" checked={sectionForm.is_visible} onChange={(e) => setSectionForm({ ...sectionForm, is_visible: e.target.checked })} className="w-4 h-4 accent-gold cursor-pointer" />
                <label htmlFor="is_visible" className="font-sans text-xs text-foreground/90 cursor-pointer select-none uppercase tracking-wider font-light">{t('admin.field.section.visible')}</label>
              </div>
            </>
          )}

          {/* FEATURED WORKS FORM FIELDS */}
          {activeSection === 'featured_works' && (
            <>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'تصنيف العمل (إنجليزي)' : 'Category (English)'}</label>
                <input type="text" required value={featuredWorkForm.category} onChange={(e) => setFeaturedWorkForm({ ...featuredWorkForm, category: e.target.value })} placeholder="e.g. War Coverage — Documentary" className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'تصنيف العمل (عربي)' : 'Category (Arabic)'}</label>
                <input type="text" required value={featuredWorkForm.category_ar} onChange={(e) => setFeaturedWorkForm({ ...featuredWorkForm, category_ar: e.target.value })} placeholder="مثال: تغطية الحرب — فيلم وثائقي" className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none text-right" dir="rtl" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'عنوان المشروع (إنجليزي)' : 'Project Title (English)'}</label>
                <input type="text" required value={featuredWorkForm.title} onChange={(e) => setFeaturedWorkForm({ ...featuredWorkForm, title: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'عنوان المشروع (عربي)' : 'Project Title (Arabic)'}</label>
                <input type="text" required value={featuredWorkForm.title_ar} onChange={(e) => setFeaturedWorkForm({ ...featuredWorkForm, title_ar: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none text-right" dir="rtl" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'صورة المشروع' : 'Project Image URL'}</label>
                <div className="flex gap-3">
                  <input type="text" required value={featuredWorkForm.image_url} onChange={(e) => setFeaturedWorkForm({ ...featuredWorkForm, image_url: e.target.value })} className="flex-1 bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none font-mono text-left" style={{ direction: 'ltr' }} />
                  <label className="border border-gold/25 hover:border-gold px-4 py-3 text-xs font-mono tracking-widest text-gold hover:bg-gold/5 transition-colors cursor-pointer select-none flex items-center justify-center gap-1.5 shrink-0">
                    {isUploading === 'featured_work' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                    <span>{isRtl ? 'رفع صورة' : 'Upload'}</span>
                    <input type="file" accept="image/*" className="hidden" disabled={isUploading !== null} onChange={(e) => handleImageUpload(e, 'featured_work')} />
                  </label>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'رقم المشروع (رقمين)' : 'Project Number'}</label>
                  <input type="text" value={featuredWorkForm.number} onChange={(e) => setFeaturedWorkForm({ ...featuredWorkForm, number: e.target.value })} placeholder="e.g. 01" className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'العام / الفترة' : 'Year / Period'}</label>
                  <input type="text" required value={featuredWorkForm.year} onChange={(e) => setFeaturedWorkForm({ ...featuredWorkForm, year: e.target.value })} placeholder="e.g. 2023–2024" className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'رابط الصفحة (href)' : 'Redirect Link (href)'}</label>
                <input type="text" required value={featuredWorkForm.href} onChange={(e) => setFeaturedWorkForm({ ...featuredWorkForm, href: e.target.value })} placeholder="e.g. /videos or /images" className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none font-mono" />
              </div>
              <div className="border-t border-gold/10 pt-4 mt-2">
                <label className="font-mono text-[8px] tracking-widest text-gold uppercase block mb-3">Cinematic Clapperboard Telemetry (Specs)</label>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[8px] text-foreground/60 uppercase">Camera Model</label>
                    <input type="text" value={featuredWorkForm.spec_cam} onChange={(e) => setFeaturedWorkForm({ ...featuredWorkForm, spec_cam: e.target.value })} placeholder="e.g. RED Komodo 6K" className="bg-background border border-gold/15 focus:border-gold px-4 py-2.5 text-xs text-foreground outline-none transition-colors rounded-none" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[8px] text-foreground/60 uppercase">Lens Suite</label>
                    <input type="text" value={featuredWorkForm.spec_lens} onChange={(e) => setFeaturedWorkForm({ ...featuredWorkForm, spec_lens: e.target.value })} placeholder="e.g. Sigma Cine 24mm T1.5" className="bg-background border border-gold/15 focus:border-gold px-4 py-2.5 text-xs text-foreground outline-none transition-colors rounded-none" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[8px] text-foreground/60 uppercase">Shutter Angle</label>
                    <input type="text" value={featuredWorkForm.spec_shutter} onChange={(e) => setFeaturedWorkForm({ ...featuredWorkForm, spec_shutter: e.target.value })} placeholder="e.g. 1/48s" className="bg-background border border-gold/15 focus:border-gold px-4 py-2.5 text-xs text-foreground outline-none transition-colors rounded-none" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[8px] text-foreground/60 uppercase">Aperture (f-stop / T-stop)</label>
                    <input type="text" value={featuredWorkForm.spec_fstop} onChange={(e) => setFeaturedWorkForm({ ...featuredWorkForm, spec_fstop: e.target.value })} placeholder="e.g. T2.0" className="bg-background border border-gold/15 focus:border-gold px-4 py-2.5 text-xs text-foreground outline-none transition-colors rounded-none" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[8px] text-foreground/60 uppercase">Project LUT Look</label>
                    <input type="text" value={featuredWorkForm.spec_lut} onChange={(e) => setFeaturedWorkForm({ ...featuredWorkForm, spec_lut: e.target.value })} placeholder="e.g. KODAK 2383" className="bg-background border border-gold/15 focus:border-gold px-4 py-2.5 text-xs text-foreground outline-none transition-colors rounded-none" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[8px] text-foreground/60 uppercase">Capture FPS</label>
                    <input type="text" value={featuredWorkForm.spec_fps} onChange={(e) => setFeaturedWorkForm({ ...featuredWorkForm, spec_fps: e.target.value })} placeholder="e.g. 24 fps" className="bg-background border border-gold/15 focus:border-gold px-4 py-2.5 text-xs text-foreground outline-none transition-colors rounded-none" />
                  </div>
                  <div className="flex flex-col gap-1.5 md:col-span-2">
                    <label className="font-mono text-[8px] text-foreground/60 uppercase">Codec Wrapper</label>
                    <input type="text" value={featuredWorkForm.spec_codec} onChange={(e) => setFeaturedWorkForm({ ...featuredWorkForm, spec_codec: e.target.value })} placeholder="e.g. ProRes 422 HQ" className="bg-background border border-gold/15 focus:border-gold px-4 py-2.5 text-xs text-foreground outline-none transition-colors rounded-none" />
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-2">
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.order')}</label>
                  <input type="number" required value={featuredWorkForm.display_order} onChange={(e) => setFeaturedWorkForm({ ...featuredWorkForm, display_order: parseInt(e.target.value) || 0 })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
                </div>
                <div className="flex items-center gap-3 bg-dark-gray/25 border border-gold/10 p-3 mt-4">
                  <input type="checkbox" id="fw_visible" checked={featuredWorkForm.is_visible} onChange={(e) => setFeaturedWorkForm({ ...featuredWorkForm, is_visible: e.target.checked })} className="w-4 h-4 accent-gold cursor-pointer" />
                  <label htmlFor="fw_visible" className="font-sans text-xs text-foreground/90 cursor-pointer select-none uppercase tracking-wider font-light">{t('admin.field.section.visible')}</label>
                </div>
              </div>
            </>
          )}

          {/* VIDEOS FORM FIELDS */}
          {activeSection === 'videos' && (
            <>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'عنوان الفيديو (إنجليزي)' : 'Video Title (English)'}</label>
                <input type="text" required value={videoForm.title} onChange={(e) => setVideoForm({ ...videoForm, title: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'عنوان الفيديو (عربي)' : 'Video Title (Arabic)'}</label>
                <input type="text" required value={videoForm.title_ar} onChange={(e) => setVideoForm({ ...videoForm, title_ar: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none text-right" dir="rtl" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'التصنيف' : 'Category'}</label>
                <select value={videoForm.category} onChange={(e) => setVideoForm({ ...videoForm, category: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none">
                  <option value="war">War & Conflict (الحرب والنزاعات)</option>
                  <option value="humanitarian">Humanitarian & Relief (العمل الإنساني)</option>
                  <option value="promo">Promotional & Creative (الترويجي والإبداعي)</option>
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'معرف يوتيوب (YouTube ID)' : 'YouTube ID'}</label>
                <input type="text" required value={videoForm.youtube_id} onChange={(e) => setVideoForm({ ...videoForm, youtube_id: e.target.value })} placeholder="e.g. 5xSle_b1xS0" className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none font-mono text-left" style={{ direction: 'ltr' }} />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'رابط الصورة المصغرة' : 'Thumbnail Image URL'}</label>
                <div className="flex gap-3">
                  <input type="text" value={videoForm.image_url} onChange={(e) => setVideoForm({ ...videoForm, image_url: e.target.value })} className="flex-1 bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none font-mono text-left" style={{ direction: 'ltr' }} />
                  <label className="border border-gold/25 hover:border-gold px-4 py-3 text-xs font-mono tracking-widest text-gold hover:bg-gold/5 transition-colors cursor-pointer select-none flex items-center justify-center gap-1.5 shrink-0">
                    {isUploading === 'video' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                    <span>{isRtl ? 'رفع' : 'Upload'}</span>
                    <input type="file" accept="image/*" className="hidden" disabled={isUploading !== null} onChange={(e) => handleImageUpload(e, 'video')} />
                  </label>
                </div>
              </div>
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
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'فتحة العدسة' : 'Aperture'}</label>
                  <input type="text" value={videoForm.f_stop} onChange={(e) => setVideoForm({ ...videoForm, f_stop: e.target.value })} placeholder="e.g. f/2.8" className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'سرعة الغالق' : 'Shutter'}</label>
                  <input type="text" value={videoForm.shutter} onChange={(e) => setVideoForm({ ...videoForm, shutter: e.target.value })} placeholder="e.g. 1/50" className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.order')}</label>
                <input type="number" required value={videoForm.display_order} onChange={(e) => setVideoForm({ ...videoForm, display_order: parseInt(e.target.value) || 0 })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
              </div>
            </>
          )}

          {/* IMAGES FORM FIELDS */}
          {activeSection === 'images' && (
            <>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'عنوان الصورة (إنجليزي)' : 'Photo Title (English)'}</label>
                <input type="text" required value={photoForm.title} onChange={(e) => setPhotoForm({ ...photoForm, title: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'عنوان الصورة (عربي)' : 'Photo Title (Arabic)'}</label>
                <input type="text" required value={photoForm.title_ar} onChange={(e) => setPhotoForm({ ...photoForm, title_ar: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none text-right" dir="rtl" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'التصنيف' : 'Category'}</label>
                <select value={photoForm.category} onChange={(e) => setPhotoForm({ ...photoForm, category: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none">
                  <option value="journalism">War Journalism (الصحافة الميدانية)</option>
                  <option value="stories">Human Stories (القصص الإنسانية)</option>
                  <option value="portraits">Street Portraits (البورتريه الشارعي)</option>
                  <option value="life">Daily Life (الحياة اليومية)</option>
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'رابط الصورة' : 'Photo Image URL'}</label>
                <div className="flex gap-3">
                  <input type="text" required value={photoForm.image_url} onChange={(e) => setPhotoForm({ ...photoForm, image_url: e.target.value })} className="flex-1 bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none font-mono text-left" style={{ direction: 'ltr' }} />
                  <label className="border border-gold/25 hover:border-gold px-4 py-3 text-xs font-mono tracking-widest text-gold hover:bg-gold/5 transition-colors cursor-pointer select-none flex items-center justify-center gap-1.5 shrink-0">
                    {isUploading === 'photo' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                    <span>{isRtl ? 'رفع' : 'Upload'}</span>
                    <input type="file" accept="image/*" className="hidden" disabled={isUploading !== null} onChange={(e) => handleImageUpload(e, 'photo')} />
                  </label>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">Camera Model</label>
                  <input type="text" value={photoForm.camera} onChange={(e) => setPhotoForm({ ...photoForm, camera: e.target.value })} placeholder="e.g. Sony A7R V" className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">Lens Optics</label>
                  <input type="text" value={photoForm.lens} onChange={(e) => setPhotoForm({ ...photoForm, lens: e.target.value })} placeholder="e.g. FE 85mm" className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">EXIF Exposure</label>
                  <input type="text" value={photoForm.exposure} onChange={(e) => setPhotoForm({ ...photoForm, exposure: e.target.value })} placeholder="e.g. 1/250s • f/1.4" className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">Date Captured</label>
                  <input type="text" value={photoForm.date} onChange={(e) => setPhotoForm({ ...photoForm, date: e.target.value })} placeholder="e.g. OCT 2024" className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.order')}</label>
                <input type="number" required value={photoForm.display_order} onChange={(e) => setPhotoForm({ ...photoForm, display_order: parseInt(e.target.value) || 0 })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
              </div>
            </>
          )}

          {/* DESIGNS FORM FIELDS */}
          {activeSection === 'designs' && (
            <>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'عنوان التصميم (إنجليزي)' : 'Design Title (English)'}</label>
                <input type="text" required value={designForm.title} onChange={(e) => setDesignForm({ ...designForm, title: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'عنوان التصميم (عربي)' : 'Design Title (Arabic)'}</label>
                <input type="text" required value={designForm.title_ar} onChange={(e) => setDesignForm({ ...designForm, title_ar: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none text-right" dir="rtl" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'التصنيف' : 'Category'}</label>
                <select value={designForm.category} onChange={(e) => setDesignForm({ ...designForm, category: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none">
                  <option value="social">Social Media Design (منشورات التواصل)</option>
                  <option value="web">Web Design & Code (تصاميم الويب البرمجية)</option>
                  <option value="brand">Branding Concept (الهويات البصرية)</option>
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{isRtl ? 'صورة التصميم' : 'Design Image URL'}</label>
                <div className="flex gap-3">
                  <input type="text" required value={designForm.image_url} onChange={(e) => setDesignForm({ ...designForm, image_url: e.target.value })} className="flex-1 bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none font-mono text-left" style={{ direction: 'ltr' }} />
                  <label className="border border-gold/25 hover:border-gold px-4 py-3 text-xs font-mono tracking-widest text-gold hover:bg-gold/5 transition-colors cursor-pointer select-none flex items-center justify-center gap-1.5 shrink-0">
                    {isUploading === 'design' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                    <span>{isRtl ? 'رفع' : 'Upload'}</span>
                    <input type="file" accept="image/*" className="hidden" disabled={isUploading !== null} onChange={(e) => handleImageUpload(e, 'design')} />
                  </label>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="flex flex-col gap-1.5 col-span-2">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">Software Used</label>
                  <input type="text" value={designForm.software} onChange={(e) => setDesignForm({ ...designForm, software: e.target.value })} placeholder="e.g. Figma • Next.js" className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">Year</label>
                  <input type="text" value={designForm.year} onChange={(e) => setDesignForm({ ...designForm, year: e.target.value })} placeholder="2024" className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none font-mono" />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">Client Name</label>
                <input type="text" value={designForm.client} onChange={(e) => setDesignForm({ ...designForm, client: e.target.value })} placeholder="e.g. World Health Organization" className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.order')}</label>
                <input type="number" required value={designForm.display_order} onChange={(e) => setDesignForm({ ...designForm, display_order: parseInt(e.target.value) || 0 })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
              </div>
            </>
          )}

          {/* CLIENTS FORM FIELDS */}
          {activeSection === 'clients' && (
            <>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">Company Name (English)</label>
                <input type="text" required value={testimonialForm.company} onChange={(e) => setTestimonialForm({ ...testimonialForm, company: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">Company Name (Arabic)</label>
                <input type="text" required value={testimonialForm.company_ar} onChange={(e) => setTestimonialForm({ ...testimonialForm, company_ar: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none text-right" dir="rtl" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">Reviewer Name / Title</label>
                <input type="text" required value={testimonialForm.reviewer} onChange={(e) => setTestimonialForm({ ...testimonialForm, reviewer: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">Scope of Work (English)</label>
                <input type="text" required value={testimonialForm.scope} onChange={(e) => setTestimonialForm({ ...testimonialForm, scope: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">Scope of Work (Arabic)</label>
                <input type="text" required value={testimonialForm.scope_ar} onChange={(e) => setTestimonialForm({ ...testimonialForm, scope_ar: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none text-right" dir="rtl" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">Record / Achievement</label>
                <input type="text" value={testimonialForm.achievement} onChange={(e) => setTestimonialForm({ ...testimonialForm, achievement: e.target.value })} placeholder="e.g. 100+ Live Broadcast Hours" className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">Testimonial Content</label>
                <textarea rows={4} required value={testimonialForm.testimonial} onChange={(e) => setTestimonialForm({ ...testimonialForm, testimonial: e.target.value })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none resize-none" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">Reviewer Avatar Photo</label>
                <div className="flex gap-3">
                  <input type="text" value={testimonialForm.avatar_url} onChange={(e) => setTestimonialForm({ ...testimonialForm, avatar_url: e.target.value })} className="flex-1 bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none font-mono text-left" style={{ direction: 'ltr' }} />
                  <label className="border border-gold/25 hover:border-gold px-4 py-3 text-xs font-mono tracking-widest text-gold hover:bg-gold/5 transition-colors cursor-pointer select-none flex items-center justify-center gap-1.5 shrink-0">
                    {isUploading === 'testimonial' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                    <span>{isRtl ? 'رفع' : 'Upload'}</span>
                    <input type="file" accept="image/*" className="hidden" disabled={isUploading !== null} onChange={(e) => handleImageUpload(e, 'testimonial')} />
                  </label>
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">{t('admin.field.order')}</label>
                <input type="number" required value={testimonialForm.display_order} onChange={(e) => setTestimonialForm({ ...testimonialForm, display_order: parseInt(e.target.value) || 0 })} className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none" />
              </div>
            </>
          )}

          {/* Form Actions Footer */}
          <div className="border-t border-gold/10 pt-4 flex justify-end gap-3 mt-4">
            <button type="button" onClick={() => setIsFormModalOpen(false)} className="px-6 py-3 border border-gold/15 hover:border-gold text-foreground/60 hover:text-foreground font-mono text-[10px] tracking-widest uppercase transition-colors rounded-none cursor-pointer">{t('admin.cancel')}</button>
            <button type="submit" disabled={isSaving} className="px-6 py-3 bg-gold hover:bg-gold-hover text-background font-mono text-[10px] tracking-widest uppercase font-bold transition-colors disabled:opacity-40 disabled:cursor-not-allowed rounded-none cursor-pointer flex items-center gap-1.5">
              {isSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
              <span>{t('admin.save')}</span>
            </button>
          </div>

        </form>
      </Modal>

      {/* ─── CONFIRM DELETE DIALOG ─── */}
      <ConfirmDialog isOpen={isDeleteOpen} onClose={() => setIsDeleteOpen(false)} onConfirm={handleDeleteConfirm} title={t('admin.confirm.delete')} message={isRtl ? 'هل أنت متأكد تماماً من رغبتك في حذف هذا السجل نهائياً من قاعدة البيانات؟ لا يمكن التراجع عن هذا الإجراء.' : 'Are you completely sure you want to permanently delete this record from the database? This action is irreversible.'} confirmText={t('admin.delete')} cancelText={t('admin.cancel')} isSaving={isSaving} />

      {/* ─── MESSAGE VIEWER MODAL ─── */}
      <Modal isOpen={isViewMessageOpen} onClose={() => setIsViewMessageOpen(false)} title={isRtl ? 'استعراض تفاصيل الرسالة' : 'View Message Details'}>
        {selectedMessage && (
          <div className="flex flex-col gap-6 font-sans py-2 text-left rtl:text-right">
            <div className="border-b border-gold/10 pb-4">
              <span className="font-mono text-[8px] text-gold tracking-widest uppercase block mb-1">{new Date(selectedMessage.created_at).toLocaleString()}</span>
              <h3 className="font-serif text-2xl text-foreground font-light">{selectedMessage.subject || (isRtl ? 'لا يوجد عنوان' : 'No Subject')}</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-4 font-mono text-[10px] tracking-wider text-foreground/60">
              <div className="flex flex-col gap-0.5">
                <span>SENDER NAME</span>
                <strong className="text-foreground font-normal">{selectedMessage.name}</strong>
              </div>
              <div className="flex flex-col gap-0.5">
                <span>SECURE EMAIL</span>
                <strong className="text-foreground font-normal">{selectedMessage.email}</strong>
              </div>
            </div>

            <div className="bg-dark-gray/30 border border-gold/10 p-6 font-sans text-sm text-foreground/90 leading-relaxed font-light whitespace-pre-wrap">
              {selectedMessage.message}
            </div>

            <div className="flex justify-end pt-4 border-t border-gold/10">
              <button onClick={() => setIsViewMessageOpen(false)} className="px-6 py-3 border border-gold/25 text-gold hover:bg-gold/5 font-mono text-[10px] tracking-widest uppercase rounded-none cursor-pointer">{isRtl ? 'إغلاق النافذة' : 'Close View'}</button>
            </div>
          </div>
        )}
      </Modal>

    </div>
  );
}
