export interface Message {
  role: "user" | "model";
  content: string;
  timestamp: Date;
}

export interface Service {
  id: string;
  title: string;
  icon: string; // lucide-react icon name
  shortDesc: string;
  longDesc: string;
  benefits: string[];
  process: string[];
  category: "construction" | "management" | "maintenance";
}

export interface Project {
  id: string;
  title: string;
  category: "Residential" | "Commercial" | "Renovation" | "Property Maintenance";
  desc: string;
  beforeImg: string;
  afterImg: string;
  location: string;
  completedYear: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  stars: number;
  text: string;
  projectType: string;
}

export interface Inquiry {
  name: string;
  email: string;
  phone: string;
  service: string;
  details: string;
  address: string;
}
