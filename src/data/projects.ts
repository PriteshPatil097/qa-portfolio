import type { Project } from './types'

/**
 * ADD YOUR PROJECTS HERE: the grid, filters, search and detail modal update automatically.
 *
 * Template (copy, paste, fill in):
 *
 * {
 *   id: 'unique-slug',
 *   name: 'Project name',
 *   description: 'One or two sentences.',
 *   category: 'Web Automation Testing', // one of PROJECT_CATEGORIES in ./types.ts
 *   technologies: ['Playwright', 'TypeScript'],
 *   responsibilities: ['What you did', 'Another contribution'],
 *   image: '/projects/my-project.webp',  // optional (file in /public/projects)
 *   githubUrl: 'https://github.com/...', // optional: button only shows when set
 *   liveUrl: 'https://...',              // optional
 * },
 */
export const projects: Project[] = []
