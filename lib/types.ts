export interface Profile {
  id: string;
  name: string;
  name_ar?: string;
  title: string;
  title_ar?: string;
  bio: string;
  bio_ar?: string;
  email: string;
  phone: string;
  location: string;
  location_ar?: string;
  instagram: string;
  photo_url?: string;
  color_gold?: string;
  color_bg?: string;
  color_fg?: string;
  updated_at: string;
}

export interface Experience {
  id: string;
  company: string;
  company_ar?: string;
  role: string;
  role_ar?: string;
  year: string;
  image_url?: string;
  display_order: number;
  created_at: string;
}

export interface Skill {
  id: string;
  name: string;
  name_ar?: string;
  display_order: number;
}

export interface Gear {
  id: string;
  category: 'camera' | 'lens' | 'other';
  name: string;
  name_ar?: string;
  display_order: number;
}

export interface Education {
  id: string;
  institution: string;
  institution_ar?: string;
  field: string;
  field_ar?: string;
  year_start: string;
  year_end: string;
  display_order: number;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  created_at: string;
}

export interface Section {
  id: string;
  name: string;
  name_ar?: string;
  display_order: number;
  is_visible: boolean;
}

