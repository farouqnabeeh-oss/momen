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
  font_heading?: string;
  font_body?: string;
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
  bg_color?: string;
  bg_image_url?: string;
  text_color?: string;
  font_family?: string;
}

// ==========================================
// PAGE BUILDER TYPES
// ==========================================

export interface Theme {
  id: string;
  name: string;
  config_json: Record<string, any>;
  created_at?: string;
}

export interface Page {
  id: string;
  slug: string;
  route_path: string;
  title: string;
  theme_id?: string;
  is_published: boolean;
  seo_metadata?: Record<string, any>;
  created_at?: string;
  updated_at?: string;
  // relations
  theme?: Theme;
  sections?: BuilderSection[];
}

export interface BuilderSection {
  id: string;
  page_id: string;
  type: string;
  display_order: number;
  config_json: Record<string, any>;
  content_json: Record<string, any>;
  created_at?: string;
  updated_at?: string;
}

export interface Media {
  id: string;
  file_name: string;
  file_url: string;
  file_type: string;
  alt_text?: string;
  metadata?: Record<string, any>;
  created_at?: string;
}

// ==========================================
// PORTFOLIO CONTENT TYPES
// ==========================================

export interface VideoItem {
  id: string;
  title: string;
  title_ar?: string;
  category: string;
  youtube_id: string;
  image_url?: string;
  duration?: string;
  aspect?: string;
  camera?: string;
  lens?: string;
  f_stop?: string;
  shutter?: string;
  display_order: number;
}

export interface PhotoItem {
  id: string;
  title: string;
  title_ar?: string;
  category: string;
  image_url: string;
  camera?: string;
  lens?: string;
  exposure?: string;
  date?: string;
  display_order: number;
}

export interface DesignItem {
  id: string;
  title: string;
  title_ar?: string;
  category: string;
  image_url: string;
  software?: string;
  client?: string;
  year?: string;
  display_order: number;
}

export interface TestimonialItem {
  id: string;
  company: string;
  company_ar?: string;
  scope?: string;
  scope_ar?: string;
  achievement?: string;
  testimonial: string;
  reviewer: string;
  avatar_url?: string;
  display_order: number;
}
