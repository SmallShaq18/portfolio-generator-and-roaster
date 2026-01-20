// frontend/src/types/portfolio.ts

export interface Bio {
  name: string;
  role: string;
  about: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  link?: string;
}

export interface SocialLink {
  platform: string;
  url: string;
}

export interface PortfolioData {
  bio: Bio;
  skills: string[];
  projects: Project[];
  socials: SocialLink[];
  template?: string;
  theme?: string;
}

export type Template = 'minimal' | 'modern' | 'creative';
export type Theme = 'light' | 'dark';

export interface AppState {
  data: PortfolioData;
  selectedTemplate: Template;
  theme: Theme;
}

export const defaultPortfolioData: PortfolioData = {
  bio: {
    name: 'John Doe',
    role: 'Frontend Developer',
    about: 'Passionate about building elegant solutions to complex problems. Experienced in modern web technologies and cloud infrastructure.'
  },
  skills: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
  projects: [
    {
      id: '1',
      title: 'E-Commerce Platform',
      description: 'Built a scalable e-commerce platform with real-time inventory management and payment processing.',
      link: 'https://github.com/johndoe/ecommerce'
    },
    {
      id: '2',
      title: 'Task Management App',
      description: 'Collaborative task management tool with real-time updates and team analytics.',
      link: 'https://github.com/johndoe/taskapp'
    }
  ],
  socials: [
    { platform: 'GitHub', url: 'https://github.com/johndoe' },
    { platform: 'LinkedIn', url: 'https://linkedin.com/in/johndoe' },
    { platform: 'Twitter', url: 'https://x.com/johndoe' }
  ]
};

export const defaultAppState: AppState = {
  data: defaultPortfolioData,
  selectedTemplate: 'minimal',
  theme: 'light'
};
