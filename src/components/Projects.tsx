import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'
import { projects } from '@/data/projects'
import { PROJECT_CATEGORIES, type Project } from '@/data/types'
import { ArrowIcon, EmptyState, GithubIcon, Reveal, SectionHeading } from './ui'

const hues: Record<string, string> = {
  'Web Automation Testing': 'from-violet-600/60 to-cyan-500/40',
  'API Automation': 'from-pink-600/60 to-violet-500/40',
  'Banking & FinTech Testing': 'from-emerald-600/60 to-cyan-500/40',
  'AI & Chatbot Testing': 'from-rose-600/60 to-amber-500/40',
  'Voice AI Testing': 'from-sky-600/60 to-fuchsia-500/40',
  'End-to-End Testing': 'from-amber-600/60 to-pink-500/40',
}

function Banner({ project, className = '' }: { project: Project; className?: string }) {
  return project.image ? (
    <img src={project.image} alt={`${project.name} banner`} loading="lazy" decoding="async" width={640} height={360} className={`aspect-video w-full object-cover ${className}`} />
  ) : (
    <div className={`flex aspect-video w-full items-center justify-center bg-gradient-to-br ${hues[project.category]} ${className}`} aria-hidden="true">
      <span className="font-display text-5xl font-bold text-white/70">{project.name.slice(0, 2).toUpperCase()}</span>
    </div>
  )
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -8 }}
      className="glass group flex h-full flex-col overflow-hidden rounded-2xl transition-shadow duration-300 hover:border-accent/40 hover:shadow-2xl hover:shadow-accent/20"
    >
      <div className="overflow-hidden">
        <Banner project={project} className="transition duration-500 group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <span className="mb-2 font-mono text-[11px] uppercase tracking-wider text-accent-soft">{project.category}</span>
        <h3 className="font-display text-lg font-semibold text-white">{project.name}</h3>
        <p className="mt-2 line-clamp-3 text-sm text-slate-400">{project.description}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((t) => (
            <li key={t} className="chip">{t}</li>
          ))}
          {project.technologies.length > 4 && <li className="chip">+{project.technologies.length - 4}</li>}
        </ul>
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <button onClick={onOpen} className="inline-flex items-center gap-2 text-sm font-medium text-white transition hover:gap-3 hover:text-accent-soft">
            View Details <ArrowIcon />
          </button>
          <div className="flex gap-3 text-sm">
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} on GitHub`} className="text-slate-400 hover:text-white">
                <GithubIcon />
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white">
                Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  )
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
      prev?.focus()
    }
  }, [onClose])

  return (
    <motion.div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-white/10 bg-ink-900 sm:rounded-3xl"
      >
        <button ref={closeRef} onClick={onClose} aria-label="Close details" className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur hover:bg-black/70">
          ✕
        </button>
        <Banner project={project} />
        <div className="space-y-6 p-6 sm:p-8">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-accent-soft">{project.category}</span>
            <h3 id="modal-title" className="mt-1 font-display text-2xl font-semibold text-white">{project.name}</h3>
            <p className="mt-3 text-slate-400">{project.description}</p>
          </div>
          {project.responsibilities.length > 0 && (
            <div>
              <h4 className="mb-3 font-display text-sm font-semibold uppercase tracking-wider text-white">Key responsibilities & contributions</h4>
              <ul className="space-y-2 text-sm text-slate-300">
                {project.responsibilities.map((r) => (
                  <li key={r} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-cyan" />{r}</li>
                ))}
              </ul>
            </div>
          )}
          <div>
            <h4 className="mb-3 font-display text-sm font-semibold uppercase tracking-wider text-white">Technologies</h4>
            <ul className="flex flex-wrap gap-2">{project.technologies.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
          </div>
          {(project.githubUrl || project.liveUrl) && (
            <div className="flex flex-wrap gap-3">
              {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost"><GithubIcon /> GitHub</a>}
              {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">Live Demo <ArrowIcon /></a>}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const [category, setCategory] = useState<string>('All')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<Project | null>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return projects.filter(
      (p) =>
        (category === 'All' || p.category === category) &&
        (!q || [p.name, p.description, p.category, ...p.technologies].join(' ').toLowerCase().includes(q)),
    )
  }, [category, query])

  const tabs = ['All', ...PROJECT_CATEGORIES]

  return (
    <section id="projects" aria-labelledby="projects-title" className="section">
      <SectionHeading id="projects-title" eyebrow="Selected work" title="Projects" subtitle="Test automation frameworks and quality engineering work across web, API, fintech and AI." />

      {projects.length === 0 ? (
        <Reveal>
          <EmptyState>
            No projects added yet. Add entries to <code className="font-mono text-accent-soft">src/data/projects.ts</code> and they will appear here with filtering, search and detail views.
          </EmptyState>
        </Reveal>
      ) : (
        <>
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
              {tabs.map((t) => (
                <button
                  key={t}
                  onClick={() => setCategory(t)}
                  aria-pressed={category === t}
                  className={`rounded-full border px-4 py-2 text-sm transition ${category === t ? 'border-transparent bg-gradient-to-r from-accent to-accent-cyan text-white' : 'border-white/10 bg-white/5 text-slate-400 hover:text-white'}`}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="relative w-full lg:w-72">
              <label htmlFor="project-search" className="sr-only">Search projects</label>
              <input
                id="project-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects or tools…"
                className="glass w-full rounded-full px-5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-accent/60 focus:outline-none"
              />
            </div>
          </div>

          <p className="sr-only" role="status">{filtered.length} projects shown</p>
          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((p) => (
                <ProjectCard key={p.id} project={p} onOpen={() => setSelected(p)} />
              ))}
            </AnimatePresence>
          </motion.div>
          {filtered.length === 0 && <EmptyState>No projects match your search.</EmptyState>}
        </>
      )}

      <AnimatePresence>{selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
    </section>
  )
}
