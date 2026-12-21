import { ArrowUpRight, Download, Plus } from 'lucide-react'
import { Link } from 'react-router'
import { reveal, useTransitions } from '@/lib/motion'
import { journey, certificates, journeyTypeLabel } from '@/data/journey'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'

const milestones = journey.filter((j) => !j.placeholder)
const credentials = certificates.filter((c) => !c.title.includes('replace') && (c.credentialUrl || c.image))

export default function Journey() {
  const transitions = useTransitions()
  return (
    <section className="wrap history" id="experience">
      <div ref={reveal}>
        <h2 className="section-title">Experience</h2>
        <a className="text-link" href={profile.cvUrl} download="Clarisa-CV.pdf">
          Download CV <Download size={16} />
        </a>
      </div>
      <div className="history-notes">
        <div className="education" ref={reveal}>
          <p className="eyebrow">Education</p>
          <h3>{profile.education.degree}</h3>
          {!profile.education.school.includes('replace') && <p>{profile.education.school}</p>}
          {!profile.education.period.includes('XX') && <p>{profile.education.period}</p>}
          <p>
            My studies cover algorithms, databases and software engineering. I put those ideas to work in personal
            projects.
          </p>
        </div>
        <h3 className="eyebrow">Practice notes</h3>
        {milestones.map((item) => {
          const project = projects.find((p) => p.title === item.title || item.description.includes(p.title))
          return (
            <details ref={reveal} key={item.title} name="practice">
              <summary>
                {item.title}
                <Plus strokeWidth={1.3} />
              </summary>
              <div>
                <p>{item.description}</p>
                <p className="meta">
                  {[
                    item.date.includes('XX') ? '' : item.date,
                    item.org || journeyTypeLabel[item.type],
                    ...item.tech.filter((t) => !item.org.includes(t)),
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
                {project && (
                  <Link viewTransition={transitions} to={'/projects/' + project.slug} className="text-link">
                    View case study
                    <ArrowUpRight size={16} />
                  </Link>
                )}
              </div>
            </details>
          )
        })}
        {credentials.map((c) => (
          <a key={c.id} className="text-link" href={c.credentialUrl || c.image!}>
            {c.title} · {c.issuer}
            <ArrowUpRight size={16} />
          </a>
        ))}
      </div>
    </section>
  )
}
