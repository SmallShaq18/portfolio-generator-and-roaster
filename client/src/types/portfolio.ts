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
    name: 'Alex Johnson',
    role: 'Full-Stack Developer',
    about: 'Passionate about building elegant solutions to complex problems. Experienced in modern web technologies and cloud infrastructure.'
  },
  skills: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS', 'PostgreSQL', 'AWS'],
  projects: [
    {
      id: '1',
      title: 'E-Commerce Platform',
      description: 'Built a scalable e-commerce platform with real-time inventory management and payment processing.',
      link: 'https://github.com/alexjohnson/ecommerce'
    },
    {
      id: '2',
      title: 'Task Management App',
      description: 'Collaborative task management tool with real-time updates and team analytics.',
      link: 'https://github.com/alexjohnson/taskapp'
    }
  ],
  socials: [
    { platform: 'GitHub', url: 'https://github.com/alexjohnson' },
    { platform: 'LinkedIn', url: 'https://linkedin.com/in/alexjohnson' },
    { platform: 'Twitter', url: 'https://twitter.com/alexjohnson' }
  ]
};

export const defaultAppState: AppState = {
  data: defaultPortfolioData,
  selectedTemplate: 'minimal',
  theme: 'light'
};
