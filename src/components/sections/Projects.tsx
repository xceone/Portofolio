import './work.css'
import { useState } from 'react'
import { ArrowUpRight, ChevronDown, LayoutGrid, List } from 'lucide-react'
import { reveal, useTransitions } from '@/lib/motion'
import { NavLink } from 'react-router'
import { projects, categoryLabel, projectCategories, type ProjectCategory } from '@/data/projects'

function readView() {
  try {
    return sessionStorage.getItem('work-view') === 'index'
  } catch {
    return false
  }
}
function readCategory() {
  try {
    return projectCategories.find((c) => c.id === sessionStorage.getItem('work-category'))?.id ?? 'all'
  } catch {
    return 'all'
  }
}

export default function Projects() {
  const transitions = useTransitions()
  const [changed, setChanged] = useState(false)
  const [index, setIndex] = useState(readView)
  const [filter, setFilter] = useState<ProjectCategory | 'all'>(readCategory)
  const visible = filter === 'all' ? projects : projects.filter((p) => p.categories.includes(filter))
  const select = (value: typeof filter) => {
    setChanged(true)
    setFilter(value)
    try {
      sessionStorage.setItem('work-category', value)
    } catch {}
  }
  function view(state: boolean) {
    if (state === index) return
    setChanged(true)
    setIndex(state)
    try {
      sessionStorage.setItem('work-view', state ? 'index' : 'gallery')
    } catch {}
  }
  return (
    <section id="projects" className="wrap work">
      <div className="work-title" ref={reveal}>
        <h2 className="section-title">
          Selected <em>work</em>
        </h2>
        <div className="work-options">
          <label className="picker">
            <span>{filter === 'all' ? 'All disciplines' : categoryLabel[filter]}</span>
            <ChevronDown size={16} />
            <select
              value={filter}
              onChange={(e) => select(e.target.value as typeof filter)}
              aria-label="Filter projects by discipline"
            >
              {projectCategories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.id === 'all' ? 'All disciplines' : c.label}
                </option>
              ))}
            </select>
          </label>
          <div role="group" aria-label="Project layout">
            <button aria-label="Gallery view" title="Gallery view" onClick={() => view(false)} aria-pressed={!index}>
              <LayoutGrid size={20} strokeWidth={1.65} />
            </button>
            <button aria-label="Index view" title="Index view" onClick={() => view(true)} aria-pressed={index}>
              <List size={23} strokeWidth={1.65} />
            </button>
          </div>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {visible.length} projects shown
      </p>
      <div className={changed ? 'collection changed' : 'collection'} key={filter + index}>
        {visible.map((p, i) => {
          const layout = index || i >= 3 ? 'entry' : i === 0 ? 'feature' : i === 1 ? 'secondary-work' : 'third-work'
          return (
            <NavLink
              viewTransition={transitions}
              ref={reveal}
              key={p.slug}
              to={'/projects/' + p.slug}
              className={'work-link ' + layout + ' ' + p.slug}
            >
              <div className="cover">
                <img src={p.image} alt={p.imageAlt} loading="lazy" />
              </div>
              <div className="work-description">
                <h3>{p.title}</h3>
                <p>{p.categories.map((x) => categoryLabel[x]).join(' / ')}</p>
                <ArrowUpRight strokeWidth={1.45} aria-hidden />
              </div>
            </NavLink>
          )
        })}
      </div>
    </section>
  )
}
