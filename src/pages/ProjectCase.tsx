import { ArrowLeft, ArrowRight, ArrowUpRight, Expand } from 'lucide-react'
import { reveal, useTransitions } from '@/lib/motion'
import { Link, useParams } from 'react-router'
import { useCallback, useEffect, useState } from 'react'
import { projects, categoryLabel, statusLabel, PLACEHOLDER_NOTE } from '@/data/projects'
import Modal from '@/components/ui/Modal'
import NotFound from './NotFound'
import './case.css'

const ready = (s: string) => s && !s.includes(PLACEHOLDER_NOTE) && !/^(Add |Live link and launch notes)/.test(s)

export default function ProjectCase() {
  const transitions = useTransitions()
  const { slug } = useParams()
  const i = projects.findIndex((p) => p.slug === slug)
  const project = projects[i]
  const [zoom, setZoom] = useState(false)
  const close = useCallback(() => setZoom(false), [])
  useEffect(() => {
    if (!project) return
    const title = document.title
    document.title = project.title + ' — Clarisa'
    return () => {
      document.title = title
    }
  }, [project])
  if (!project) return <NotFound />
  const cs = project.caseStudy
  const next = projects[(i + 1) % projects.length]
  return (
    <article className="case wrap">
      <div className="case-nav">
        <Link viewTransition={transitions} to="/" state={{ scrollTo: 'projects' }}>
          <ArrowLeft size={18} /> All work
        </Link>
        <span>{project.categories.map((c) => categoryLabel[c]).join(' / ')}</span>
      </div>
      <h1>{project.title}</h1>
      <p className="standfirst">{cs.overview}</p>
      <button className="case-image" onClick={() => setZoom(true)} aria-label={'Enlarge ' + project.title}>
        <img src={project.image} alt={project.imageAlt} />
        <span>
          <Expand size={22} />
        </span>
      </button>
      <div className="case-body" ref={reveal}>
        <aside>
          <h2>My role</h2>
          {cs.role.filter(ready).map((r) => (
            <p key={r}>{r}</p>
          ))}
          <h2>Tools &amp; methods</h2>
          <p>{project.tags.join(', ')}</p>
          {project.status !== 'tbc' && (
            <>
              <h2>Status</h2>
              <p>{statusLabel[project.status]}</p>
            </>
          )}
          {project.liveUrl && (
            <a className="text-link" href={project.liveUrl}>
              View project
              <ArrowUpRight />
            </a>
          )}
          {project.githubUrl && (
            <a className="text-link" href={project.githubUrl}>
              View code
              <ArrowUpRight />
            </a>
          )}
        </aside>
        <div className="case-notes">
          <h2>The brief</h2>
          <p>{cs.problem}</p>
          <p>{cs.solution}</p>
          <h2>Process</h2>
          <ol>
            {cs.process.map((step) => (
              <li ref={reveal} key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
          {cs.challenges.some(ready) && (
            <>
              <h2>Challenges</h2>
              {cs.challenges.filter(ready).map((s) => (
                <p key={s}>{s}</p>
              ))}
            </>
          )}
          {cs.lessons.some(ready) && (
            <>
              <h2>Lessons</h2>
              {cs.lessons.filter(ready).map((s) => (
                <p key={s}>{s}</p>
              ))}
            </>
          )}
          {ready(cs.result) && (
            <>
              <h2>Result</h2>
              <p>{cs.result}</p>
            </>
          )}
        </div>
      </div>
      <Link viewTransition={transitions} ref={reveal} className="next-case" to={'/projects/' + next.slug}>
        <span>
          Next project <ArrowRight size={18} />
        </span>
        <h2>{next.title}</h2>
        <img src={next.image} alt="" loading="lazy" />
      </Link>
      <Modal open={zoom} onClose={close} title={project.title}>
        <img className="viewer" src={project.image} alt={project.imageAlt} />
      </Modal>
    </article>
  )
}
