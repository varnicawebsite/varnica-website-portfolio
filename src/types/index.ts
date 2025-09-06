export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl: string;
  featured?: boolean;
}

export interface Skill {
  name: string;
  level: number;
  icon: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}