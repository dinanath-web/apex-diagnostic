export interface Test {
  id: string;
  name: string;
  code: string;
  category: string;
  price: number;
  originalPrice: number;
  duration: string; // e.g., "6 Hours" or "Same Day"
  preparation: string; // e.g., "Fasting required 8-10 hours"
  description: string;
  parameters: number; // number of parameters tested
}

export interface HealthPackage {
  id: string;
  name: string;
  tagline: string;
  category: 'wellness' | 'specialty' | 'senior' | 'women' | 'men';
  price: number;
  originalPrice: number;
  testsCount: number;
  duration: string; // e.g., "24 Hours"
  preparation: string;
  testsIncluded: string[];
  features: string[];
  isPopular?: boolean;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  bannerImage: string;
  benefits: string[];
  preparationTips: string[];
  duration: string;
}

export interface TeamMember {
  name: string;
  role: string;
  qualification: string;
  experience: string;
  image: string;
  specialty: string;
}

export interface Testimonial {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female';
  location: string;
  rating: number;
  review: string;
  testTaken: string;
  date: string;
  avatarUrl: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Laboratory' | 'Equipment' | 'Reception' | 'Testing Rooms' | 'Staff';
  imageUrl: string;
  description: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  category: 'Wellness' | 'Prevention' | 'Heart Health' | 'Diagnostics' | 'Nutrition' | 'Lifestyle';
  summary: string;
  content: string;
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  imageUrl: string;
  tags: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Booking & Reports' | 'Home Collection' | 'Preparations';
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  workingHours: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
  manager: string;
  mapsUrl?: string;
}
