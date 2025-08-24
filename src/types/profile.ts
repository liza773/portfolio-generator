// src/types/profile.ts

export interface Service {
  title: string;
  description: string;
}

export interface Project {
  title: string;
  image?: string;
  description: string;
}

export interface Testimonial {
  name?: string;
  quote: string;
}

export interface ProfileData {
  id: string;
  template: 'A' | 'B';   // template type
  hero: { name: string; title: string; tagline?: string; image?: string };
  about: { bio: string; email: string; phone?: string; location?: string };
  skills: string[];
  services: Service[];
  portfolio: Project[];
  testimonials?: Testimonial[];
  blog?: { title: string; summary?: string };
  contact: { message?: string; email?: string; phone?: string };
  role?: string; // for filtering in list
}
