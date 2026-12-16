import { profile } from '@/data/profile'
import { GithubIcon, LinkedinIcon, Reveal, SectionHeading } from './ui'

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <SectionHeading id="contact-title" eyebrow="Contact" title="Contact details" />
      <Reveal>
        <div className="glass max-w-3xl rounded-2xl p-6 sm:p-8">
          <dl className="grid gap-6 sm:grid-cols-2">
            {profile.email && (
              <div>
                <dt className="mb-2 font-mono text-xs uppercase tracking-wider text-accent-soft">Email</dt>
                <dd><a href={`mailto:${profile.email}`} className="break-all text-slate-200 hover:text-white">{profile.email}</a></dd>
              </div>
            )}
            {profile.phone && (
              <div>
                <dt className="mb-2 font-mono text-xs uppercase tracking-wider text-accent-soft">Phone</dt>
                <dd><a href={`tel:${profile.phone}`} className="text-slate-200 hover:text-white">{profile.phone}</a></dd>
              </div>
            )}
            {profile.linkedin && (
              <div>
                <dt className="mb-2 font-mono text-xs uppercase tracking-wider text-accent-soft">LinkedIn</dt>
                <dd><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-slate-200 hover:text-white"><LinkedinIcon /> View LinkedIn profile</a></dd>
              </div>
            )}
            {profile.github && (
              <div>
                <dt className="mb-2 font-mono text-xs uppercase tracking-wider text-accent-soft">GitHub</dt>
                <dd><a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-slate-200 hover:text-white"><GithubIcon /> View GitHub profile</a></dd>
              </div>
            )}
          </dl>
        </div>
      </Reveal>
    </section>
  )
}
