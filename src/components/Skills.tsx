import { skillCategories } from '@/data/skills'
import { Reveal, SectionHeading } from './ui'

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section">
      <SectionHeading id="skills-title" eyebrow="Toolbox" title="Skills & Technologies" subtitle="The frameworks, languages and platforms I use to test and ship quality software." />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((cat, i) => (
          <Reveal key={cat.name} delay={(i % 3) * 0.08}>
            <article
              className="glass group relative h-full overflow-hidden rounded-2xl p-6 transition duration-300 hover:-translate-y-1"
              style={{ ['--c' as string]: cat.accent }}
            >
              <div className="absolute inset-x-0 top-0 h-px opacity-60 transition group-hover:opacity-100" style={{ background: `linear-gradient(90deg, transparent, ${cat.accent}, transparent)` }} />
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl font-mono text-sm font-semibold" style={{ background: `${cat.accent}22`, color: cat.accent }}>
                  {cat.name.slice(0, 2).toUpperCase()}
                </span>
                <h3 className="font-display text-lg font-semibold text-white">{cat.name}</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {cat.skills.map((s) => (
                  <li key={s} className="chip transition hover:scale-105 hover:border-[var(--c)] hover:text-white">
                    {s}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
