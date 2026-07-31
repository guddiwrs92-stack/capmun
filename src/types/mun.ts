export type RegistrationType = 'delegate' | 'press' | 'school';

export interface Committee {
  id: string;
  code: string;
  name: string;
  shortName: string;
  icon: string;
  agenda: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  seats: number;
  description: string;
  background: string;
  mandate: string;
  countryMatrixCount: number;
  executiveBoard: {
    chair: string;
    viceChair: string;
    director: string;
  };
  sampleCountries: string[];
}

export interface SecretariatMember {
  id: string;
  name: string;
  role: string;
  category: 'secretariat' | 'executive' | 'organising';
  bio: string;
  image: string;
  email?: string;
  linkedin?: string;
}

export interface ScheduleItem {
  time: string;
  title: string;
  description: string;
  location?: string;
}

export interface DaySchedule {
  day: string;
  date: string;
  events: ScheduleItem[];
}

export interface ResourceItem {
  id: string;
  title: string;
  description: string;
  category: string;
  fileSize?: string;
  type: 'pdf' | 'doc' | 'link';
  downloadUrl?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'CONFERENCE' | 'COMMITTEES' | 'DELEGATES' | 'CEREMONY' | 'BEHIND THE SCENES';
  imageUrl: string;
  caption: string;
}

export interface Sponsor {
  id: string;
  name: string;
  tier: 'title' | 'gold' | 'silver' | 'associate';
  logoText: string;
  website?: string;
  confirmed: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export interface ConferenceConfig {
  eventTitle: string;
  shortName: string;
  schoolName: string;
  tagline: string;
  city: string;
  state: string;
  country: string;
  
  // Placeholders
  date: string;
  venue: string;
  registrationFee: string;
  email: string;
  phone: string;
  instagramHandle: string;
  secretaryGeneralName: string;
  
  // Timings & Modes
  targetCountdownDate: string; // ISO date string
  isComingSoonMode: boolean;
  
  // Stats
  stats: {
    delegates: string;
    schools: string;
    committees: string;
    countries: string;
  };

  deadlines: {
    earlyBird: string;
    regular: string;
    final: string;
  };

  paymentMethods: string[];
}
