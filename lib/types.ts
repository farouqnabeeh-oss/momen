export interface Profile {
  id: string;
  name: string;
  title: string;
  bio: string;
  email: string;
  phone: string;
  location: string;
  instagram: string;
  updated_at: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  year: string;
  display_order: number;
  created_at: string;
}

export interface Skill {
  id: string;
  name: string;
  display_order: number;
}

export interface Gear {
  id: string;
  category: 'camera' | 'lens' | 'other';
  name: string;
  display_order: number;
}

export interface Education {
  id: string;
  institution: string;
  field: string;
  year_start: string;
  year_end: string;
  display_order: number;
}
