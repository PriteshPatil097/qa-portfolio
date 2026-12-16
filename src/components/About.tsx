import { profile, statsConfig } from '@/data/profile'
import { projects } from '@/data/projects'
import { skillCategories } from '@/data/skills'
import { CountUp, Reveal } from './ui'

const techCount = new Set(skillCategories.flatMap((c) => c.skills)).size
const years = statsConfig.careerStartYear ? Math.max(1, new Date().getFullYear() - statsConfig.careerStartYear) : null
const projectCount = statsConfig.projectsCompletedOverride ?? (projects.length || null)

const stats = [
  { label: 'Years of Experience', value: years, suffix: '+' },
  { label: 'Projects Completed', value: projectCount, suffix: projectCount ? '+' : '' },
  { label: 'Automation Frameworks Built', value: statsConfig.automationFrameworksBuilt, suffix: '' },
  { label: 'Skills & Tools', value: techCount, suffix: '' },
].filter((s): s is { label: string; value: number; suffix: string } => s.value !== null && s.value > 0)

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <Reveal className="mb-12 max-w-2xl">
        <h2 id="about-title" className="font-display text-3xl font-semibold text-white sm:text-4xl">About me</h2>
      </Reveal>
      <div className="grid gap-10 lg:grid-cols-2">
        <Reveal className="space-y-5 text-base leading-relaxed text-slate-400">
          {profile.about.map((p, i) => <p key={i}>{p}</p>)}
          <div className="glass rounded-2xl p-5">
            <p className="mb-2 font-mono text-xs uppercase tracking-wider text-accent-soft">Education</p>
            <h3 className="font-display text-lg font-semibold text-white">{profile.education.degree}</h3>
            <p className="mt-1">{profile.education.institution} · {profile.education.location}</p>
            <p className="mt-1 text-sm">{profile.education.duration}</p>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 gap-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="glass h-full rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/40">
                <div className="font-display text-4xl font-bold gradient-text">
                  <CountUp to={s.value} suffix={s.suffix} />
                </div>
                <p className="mt-2 text-sm text-slate-400">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
