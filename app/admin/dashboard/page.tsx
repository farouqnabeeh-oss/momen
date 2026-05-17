'use strict';
'use client';

import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/admin/Sidebar';
import CrudTable from '@/components/admin/CrudTable';
import Modal from '@/components/admin/Modal';
import ConfirmDialog from '@/components/admin/ConfirmDialog';
import { Loader2, Plus, RefreshCw, Save, Trash, UserCheck } from 'lucide-react';
import { Profile, Experience, Skill, Gear, Education } from '@/lib/types';

export default function DashboardPage() {
  const router = useRouter();
  const [activeSection, setActiveSection] = useState('profile');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Database lists
  const [profile, setProfile] = useState<Profile | null>(null);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [gear, setGear] = useState<Gear[]>([]);
  const [education, setEducation] = useState<Education[]>([]);

  // Modals state
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [formMode, setFormMode] = useState<'add' | 'edit'>('add');
  const [selectedItem, setSelectedItem] = useState<any | null>(null);

  // Form Fields
  // Profile Form Fields
  const [profileForm, setProfileForm] = useState({
    name: '',
    title: '',
    bio: '',
    email: '',
    phone: '',
    location: '',
    instagram: '',
  });

  // Experience Form Fields
  const [experienceForm, setExperienceForm] = useState({
    company: '',
    role: '',
    year: '',
    display_order: 0,
  });

  // Skills Form Fields
  const [skillForm, setSkillForm] = useState({
    name: '',
    display_order: 0,
  });

  // Gear Form Fields
  const [gearForm, setGearForm] = useState({
    category: 'camera' as 'camera' | 'lens' | 'other',
    name: '',
    display_order: 0,
  });

  // Education Form Fields
  const [educationForm, setEducationForm] = useState({
    institution: '',
    field: '',
    year_start: '',
    year_end: '',
    display_order: 0,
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
          title: profData.title || '',
          bio: profData.bio || '',
          email: profData.email || '',
          phone: profData.phone || '',
          location: profData.location || '',
          instagram: profData.instagram || '',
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

    } catch (err: any) {
      setError(err?.message || 'Failed to fetch database tables. Ensure tables exist in Supabase.');
    } finally {
      setIsLoading(false);
    }
  };

  // Helper: Trigger ISR Revalidation
  const triggerRevalidation = async () => {
    try {
      const secret = process.env.NEXT_PUBLIC_REVALIDATE_SECRET || 'secret';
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
      setSuccess('Profile updated successfully! Triggering live page refresh...');
      await triggerRevalidation();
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
    setExperienceForm({ company: '', role: '', year: '', display_order: experiences.length + 1 });
    setSkillForm({ name: '', display_order: skills.length + 1 });
    setGearForm({ category: 'camera', name: '', display_order: gear.length + 1 });
    setEducationForm({ institution: '', field: '', year_start: '', year_end: '', display_order: education.length + 1 });
    
    setIsFormModalOpen(true);
  };

  const handleEditClick = (item: any) => {
    setFormMode('edit');
    setSelectedItem(item);

    if (activeSection === 'experiences') {
      setExperienceForm({
        company: item.company || '',
        role: item.role || '',
        year: item.year || '',
        display_order: item.display_order ?? 0,
      });
    } else if (activeSection === 'skills') {
      setSkillForm({
        name: item.name || '',
        display_order: item.display_order ?? 0,
      });
    } else if (activeSection === 'gear') {
      setGearForm({
        category: item.category || 'camera',
        name: item.name || '',
        display_order: item.display_order ?? 0,
      });
    } else if (activeSection === 'education') {
      setEducationForm({
        institution: item.institution || '',
        field: item.field || '',
        year_start: item.year_start || '',
        year_end: item.year_end || '',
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
      const table = activeSection;

      let payload: any = {};
      if (activeSection === 'experiences') payload = experienceForm;
      else if (activeSection === 'skills') payload = skillForm;
      else if (activeSection === 'gear') payload = gearForm;
      else if (activeSection === 'education') payload = educationForm;

      if (formMode === 'add') {
        result = await supabase.from(table).insert([payload]).select();
      } else {
        result = await supabase.from(table).update(payload).eq('id', selectedItem.id).select();
      }

      if (result.error) throw result.error;

      setIsFormModalOpen(false);
      setSuccess(`${activeSection === 'experiences' ? 'Experience' : activeSection.slice(0, -1)} ${formMode === 'add' ? 'created' : 'updated'} successfully!`);
      
      // Refresh local states
      await fetchData();
      await triggerRevalidation();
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
      setSuccess('Item deleted successfully!');
      
      await fetchData();
      await triggerRevalidation();
    } catch (err: any) {
      setError(err?.message || 'Failed to delete record.');
    } finally {
      setIsSaving(false);
      setSelectedItem(null);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      {/* Sidebar Navigation */}
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />

      {/* Main Admin Content Wrapper */}
      <main className="flex-1 ml-64 p-8 md:p-12 min-h-screen relative z-10 flex flex-col gap-8">
        
        {/* Top Header Row */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-gold/10 pb-6">
          <div>
            <h1 className="font-serif text-3xl md:text-4xl text-foreground font-light tracking-wide uppercase">
              Admin Control Center
            </h1>
            <span className="font-mono text-[9px] tracking-[0.3em] text-gold uppercase mt-1">
              Synchronized Live / ISR Engine
            </span>
          </div>

          <button
            onClick={fetchData}
            disabled={isLoading}
            className="self-start sm:self-auto flex items-center gap-2 border border-gold/20 hover:border-gold px-4 py-2 text-xs font-mono tracking-widest text-gold hover:bg-gold/5 transition-all duration-300 disabled:opacity-40"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Sync DB</span>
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
          <div className="flex-grow flex flex-col justify-center items-center gap-4 py-24">
            <Loader2 className="w-8 h-8 animate-spin text-gold" />
            <span className="font-mono text-[10px] tracking-widest text-gold uppercase animate-pulse">
              Authenticating Credentials...
            </span>
          </div>
        ) : (
          <div className="flex flex-col gap-8">
            
            {/* PROFILE SECTION */}
            {activeSection === 'profile' && (
              <form onSubmit={handleProfileSubmit} className="bg-dark-gray/40 border border-gold/10 p-6 md:p-8 flex flex-col gap-6">
                <div>
                  <h2 className="font-serif text-2xl text-foreground font-light tracking-wide">
                    Personal Profile Details
                  </h2>
                  <p className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase mt-1">
                    Manage core biographical information and direct links
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">Full Name</label>
                    <input
                      type="text"
                      required
                      value={profileForm.name}
                      onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                      className="bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs tracking-wide text-foreground rounded-none outline-none transition-colors"
                    />
                  </div>

                  {/* Title Input */}
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">Display Title</label>
                    <input
                      type="text"
                      required
                      value={profileForm.title}
                      onChange={(e) => setProfileForm({ ...profileForm, title: e.target.value })}
                      className="bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs tracking-wide text-foreground rounded-none outline-none transition-colors"
                    />
                  </div>

                  {/* Bio TextArea */}
                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">Professional Biography</label>
                    <textarea
                      rows={5}
                      required
                      value={profileForm.bio}
                      onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                      className="bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs tracking-wide text-foreground rounded-none outline-none transition-colors resize-none"
                    />
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">Email Address</label>
                    <input
                      type="email"
                      required
                      value={profileForm.email}
                      onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                      className="bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs tracking-wide text-foreground rounded-none outline-none transition-colors"
                    />
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">Phone / Contact</label>
                    <input
                      type="text"
                      required
                      value={profileForm.phone}
                      onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                      className="bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs tracking-wide text-foreground rounded-none outline-none transition-colors"
                    />
                  </div>

                  {/* Location */}
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">Location Address</label>
                    <input
                      type="text"
                      required
                      value={profileForm.location}
                      onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })}
                      className="bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs tracking-wide text-foreground rounded-none outline-none transition-colors"
                    />
                  </div>

                  {/* Instagram */}
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase">Instagram Handle</label>
                    <input
                      type="text"
                      required
                      value={profileForm.instagram}
                      onChange={(e) => setProfileForm({ ...profileForm, instagram: e.target.value })}
                      className="bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs tracking-wide text-foreground rounded-none outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Save Button Row */}
                <div className="border-t border-gold/10 pt-6 flex justify-end">
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="flex items-center gap-2 bg-gold hover:bg-gold-hover text-background font-mono text-[11px] tracking-widest uppercase font-bold px-6 py-3.5 transition-colors border border-gold disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    {isSaving ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Save className="w-4 h-4" />
                    )}
                    <span>Save Changes</span>
                  </button>
                </div>
              </form>
            )}

            {/* EXPERIENCES SECTION */}
            {activeSection === 'experiences' && (
              <CrudTable
                title="Professional Experience"
                columns={[
                  { key: 'company', header: 'Company Name' },
                  { key: 'role', header: 'Role Description' },
                  { key: 'year', header: 'Year / Period' },
                  {
                    key: 'display_order',
                    header: 'Order',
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
                title="Key Competencies"
                columns={[
                  { key: 'name', header: 'Skill Tag Name' },
                  {
                    key: 'display_order',
                    header: 'Sorting Order',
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
                title="Cinema Gear & Equipment"
                columns={[
                  { key: 'name', header: 'Item Model Name' },
                  {
                    key: 'category',
                    header: 'Category',
                    render: (row) => (
                      <span className="font-mono text-[9px] tracking-wider border border-gold/20 px-2.5 py-1 text-gold uppercase">
                        {row.category}
                      </span>
                    ),
                  },
                  {
                    key: 'display_order',
                    header: 'Order',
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
                title="Academic Credentials"
                columns={[
                  { key: 'institution', header: 'Institution' },
                  { key: 'field', header: 'Field of Study' },
                  {
                    key: 'years',
                    header: 'Years',
                    render: (row) => (
                      <span>
                        {row.year_start} – {row.year_end || 'Present'}
                      </span>
                    ),
                  },
                  {
                    key: 'display_order',
                    header: 'Order',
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

          </div>
        )}
      </main>

      {/* FORM MODAL FORM */}
      <Modal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        title={formMode === 'add' ? `Add New Entry` : `Edit Existing Record`}
      >
        <form onSubmit={handleCrudSubmit} className="flex flex-col gap-5">
          
          {/* EXPERIENCES FORM FIELDS */}
          {activeSection === 'experiences' && (
            <>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">Company Name</label>
                <input
                  type="text"
                  required
                  value={experienceForm.company}
                  onChange={(e) => setExperienceForm({ ...experienceForm, company: e.target.value })}
                  placeholder="e.g. Al Jazeera"
                  className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none"
                />
              </div>
              
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">Role Description</label>
                <input
                  type="text"
                  required
                  value={experienceForm.role}
                  onChange={(e) => setExperienceForm({ ...experienceForm, role: e.target.value })}
                  placeholder="e.g. Lead Videographer"
                  className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">Year Badge</label>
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
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">Order Index</label>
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
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">Skill Tag Name</label>
                <input
                  type="text"
                  required
                  value={skillForm.name}
                  onChange={(e) => setSkillForm({ ...skillForm, name: e.target.value })}
                  placeholder="e.g. Adobe Premiere Pro"
                  className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">Order Index</label>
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
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">Category</label>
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

              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">Model Name</label>
                <input
                  type="text"
                  required
                  value={gearForm.name}
                  onChange={(e) => setGearForm({ ...gearForm, name: e.target.value })}
                  placeholder="e.g. Canon EOS C300"
                  className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">Order Index</label>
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
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">Academic Institution</label>
                <input
                  type="text"
                  required
                  value={educationForm.institution}
                  onChange={(e) => setEducationForm({ ...educationForm, institution: e.target.value })}
                  placeholder="e.g. Palestine University"
                  className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">Field of Study</label>
                <input
                  type="text"
                  required
                  value={educationForm.field}
                  onChange={(e) => setEducationForm({ ...educationForm, field: e.target.value })}
                  placeholder="e.g. Bachelor of Arts in Multimedia"
                  className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">Year Start</label>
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
                  <label className="font-mono text-[9px] tracking-widest text-gold uppercase">Year End</label>
                  <input
                    type="text"
                    value={educationForm.year_end}
                    onChange={(e) => setEducationForm({ ...educationForm, year_end: e.target.value })}
                    placeholder="e.g. 2021 (or blank)"
                    className="w-full bg-background border border-gold/15 focus:border-gold px-4 py-3 text-xs text-foreground outline-none transition-colors rounded-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] tracking-widest text-gold uppercase">Order Index</label>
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

          {/* Action Row */}
          <div className="border-t border-gold/10 pt-4 flex gap-4 mt-2">
            <button
              type="button"
              onClick={() => setIsFormModalOpen(false)}
              className="flex-1 bg-transparent hover:bg-white/5 border border-gold/20 hover:border-gold font-mono text-[10px] tracking-widest uppercase py-3.5 transition-colors duration-300 rounded-none text-foreground/80 hover:text-foreground"
            >
              Cancel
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
              <span>Save Record</span>
            </button>
          </div>
        </form>
      </Modal>

      {/* CONFIRM DELETE DIALOG */}
      <ConfirmDialog
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleDeleteConfirm}
        title="Confirm Record Deletion"
        message={`Are you completely sure you want to permanently delete this item from the "${activeSection}" table? This action is immediate and cannot be undone.`}
      />
    </div>
  );
}
