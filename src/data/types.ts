export const PROJECT_CATEGORIES = [
  'Web Automation Testing',
  'API Automation',
  'Banking & FinTech Testing',
  'AI & Chatbot Testing',
  'Voice AI Testing',
  'End-to-End Testing',
] as const

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number]

export interface Project {
  id: string
  name: string
  description: string
  category: ProjectCategory
  technologies: string[]
  responsibilities: string[]
  /** Path under /public (e.g. "/projects/my-project.webp"). Optional: a gradient banner is used otherwise. */
  image?: string
  githubUrl?: string
  liveUrl?: string
}

export interface Experience {
  company: string
  location?: string
  title: string
  duration: string
  responsibilities: string[]
  achievements: string[]
  technologies: string[]
}

export interface Certification {
  title: string
  issuer: string
  date?: string
  type: 'Certification' | 'Training' | 'Achievement'
  url?: string
}

export interface SkillCategory {
  name: string
  accent: string
  skills: string[]
}
