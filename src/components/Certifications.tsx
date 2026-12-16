import { certifications } from '@/data/certifications'
import { EmptyState, Reveal, SectionHeading } from './ui'

export default function Certifications() {
  return (
    <section id="certifications" aria-labelledby="cert-title" className="section">
      <SectionHeading id="cert-title" eyebrow="Credentials" title="Certifications & Achievements" />
      {certifications.length === 0 ? (
        <Reveal>
          <EmptyState>
            Add certifications, training and achievements in <code className="font-mono text-accent-soft">src/data/certifications.ts</code>.
          </EmptyState>
        </Reveal>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c, i) => (
            <Reveal key={c.title} delay={(i % 3) * 0.08}>
              <article className="glass h-full rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/40">
                <span className="chip">{c.type}</span>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">{c.title}</h3>
                <p className="mt-1 text-sm text-slate-400">{c.issuer}{c.date ? ` · ${c.date}` : ''}</p>
                {c.url && (
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm text-accent-soft hover:text-white">
                    View credential →
                  </a>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  )
}
