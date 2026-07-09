export interface Program {
  id: string;
  title: string;
  description: string;
  iconName: string;
  colorTheme: 'sky' | 'yellow' | 'coral' | 'mint' | 'lavender' | 'pink';
  features: string[];
}

export interface Activity {
  id: string;
  title: string;
  description: string;
  iconName: string;
  bgColor: string;
}

export interface Testimonial {
  id: string;
  parentName: string;
  childName?: string;
  relation: string; // e.g. "Mother of Aarav"
  rating: number;
  text: string;
  avatarUrl: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'classroom' | 'creative' | 'play' | 'celebration';
  imageUrl: string;
  caption: string;
}

export interface AdmissionStep {
  step: number;
  title: string;
  description: string;
  iconName: string;
}

export interface LearningStep {
  step: number;
  title: string;
  description: string;
  iconName: string;
  color: string;
}
