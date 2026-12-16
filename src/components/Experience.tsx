import { experience } from '@/data/experience'
import { EmptyState, Reveal, SectionHeading } from './ui'

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="exp-title" className="section">
      <SectionHeading id="exp-title" eyebrow="Career" title="Professional Experience" />
      {experience.length === 0 ? (
        <Reveal>
          <EmptyState>
            Add your roles in <code className="font-mono text-accent-soft">src/data/experience.ts</code> to build the timeline.
          </EmptyState>
        </Reveal>
      ) : (
        <ol className="relative ml-3 space-y-10 border-l border-white/10 pl-8 sm:ml-4 sm:pl-10">
          {experience.map((e, i) => (
            <li key={`${e.company}-${i}`} className="relative">
              <span className="absolute -left-[2.55rem] top-2 h-4 w-4 rounded-full border-2 border-accent bg-ink-950 shadow-[0_0_14px_#7c5cff] sm:-left-[3.05rem]" />
              <Reveal>
                <article className="glass rounded-2xl p-6 transition duration-300 hover:border-accent/40">
                  <p className="font-mono text-xs text-accent-soft">{e.duration}</p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-white">{e.title}</h3>
                  <p className="text-slate-400">{e.company}{e.location ? ` · ${e.location}` : ''}</p>
                  <div className="mt-5 grid gap-6 md:grid-cols-2">
                    {e.responsibilities.length > 0 && (
                      <div>
                        <h4 className="mb-2 text-sm font-semibold text-white">Responsibilities</h4>
                        <ul className="space-y-1.5 text-sm text-slate-400">{e.responsibilities.map((r) => <li key={r}>• {r}</li>)}</ul>
                      </div>
                    )}
                    {e.achievements.length > 0 && (
                      <div>
                        <h4 className="mb-2 text-sm font-semibold text-white">Key achievements</h4>
                        <ul className="space-y-1.5 text-sm text-slate-400">{e.achievements.map((r) => <li key={r}>★ {r}</li>)}</ul>
                      </div>
                    )}
                  </div>
                  {e.technologies.length > 0 && (
                    <ul className="mt-5 flex flex-wrap gap-2">{e.technologies.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
                  )}
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}
