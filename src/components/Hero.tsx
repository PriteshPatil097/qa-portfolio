import { motion } from 'framer-motion'
import { profile } from '@/data/profile'
import Background from './Background'
import { ArrowIcon, GithubIcon, LinkedinIcon } from './ui'

const initials = profile.name
  .split(' ')
  .map((w) => w[0])
  .join('')
  .slice(0, 2)
  .toUpperCase()

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-16">
      <Background />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs text-accent-soft">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> Quality engineering, automated
          </p>
          <h1 className="font-display text-4xl font-bold leading-tight text-white sm:text-6xl">
            Hi, I'm <span className="gradient-text">{profile.name}</span>
          </h1>
          <p className="mt-3 font-display text-xl text-slate-200 sm:text-2xl">{profile.title}</p>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">{profile.tagline}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#experience" className="btn-primary">
              View My Experience <ArrowIcon />
            </a>
            {profile.resumeUrl ? (
              <a href={profile.resumeUrl} download className="btn-ghost">
                Download Resume
              </a>
            ) : (
              <button type="button" disabled title="Add your resume URL in src/data/profile.ts" className="btn-ghost cursor-not-allowed opacity-50">
                Download Resume
              </button>
            )}
            <a href="#contact" className="btn-ghost">
              Contact Me
            </a>
          </div>

          <div className="mt-8 flex gap-3">
            {profile.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="glass rounded-full p-3 text-slate-300 transition hover:-translate-y-1 hover:text-white">
                <LinkedinIcon />
              </a>
            )}
            {profile.github && (
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="glass rounded-full p-3 text-slate-300 transition hover:-translate-y-1 hover:text-white">
                <GithubIcon />
              </a>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mx-auto w-64 sm:w-80"
        >
          <div className="relative animate-float">
            <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-br from-accent via-accent-cyan to-accent-pink opacity-60 blur-xl" />
            <div className="glass relative flex aspect-square items-center justify-center overflow-hidden rounded-[2rem] p-1.5">
              {profile.profileImage ? (
                <img src={profile.profileImage} alt={`Portrait of ${profile.name}`} width={320} height={320} fetchPriority="high" className="h-full w-full rounded-[1.6rem] object-cover" />
              ) : (
                <div className="flex h-full w-full items-center justify-center rounded-[1.6rem] bg-gradient-to-br from-ink-700 to-ink-900 font-display text-7xl font-bold">
                  <span className="gradient-text">{initials}</span>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
