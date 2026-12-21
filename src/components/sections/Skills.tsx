import { reveal } from '@/lib/motion'
import { useState } from 'react'
import { techStack, techCategories, type TechCategory } from '@/data/tech'

export default function Skills() {
  const [changed, setChanged] = useState(false)
  const [category, select] = useState<TechCategory | 'all'>('frontend')
  const list = techStack.filter((t) => category === 'all' || t.category === category)
  const [focus, setFocus] = useState(techStack[0])
  return (
    <section className="paper" id="skills">
      <div className="wrap toolkit" ref={reveal}>
        <h2 className="eyebrow">Toolkit</h2>
        <div>
          <div className="disciplines" role="group" aria-label="Filter tools">
            {techCategories.map((c) => (
              <button
                key={c.id}
                aria-pressed={category === c.id}
                onClick={() => {
                  if (category === c.id) return
                  setChanged(true)
                  select(c.id)
                  setFocus(techStack.find((t) => c.id === 'all' || t.category === c.id)!)
                }}
              >
                {c.id === 'other' ? 'Hardware & scripting' : c.label}
              </button>
            ))}
          </div>
          <div
            className={changed ? 'tools changed' : 'tools'}
            key={category}
            role="group"
            aria-label="Tool descriptions"
          >
            {list.map((t) => (
              <button
                key={t.id}
                onMouseEnter={() => setFocus(t)}
                onFocus={() => setFocus(t)}
                onClick={() => setFocus(t)}
                aria-pressed={focus.id === t.id}
              >
                {t.name}
              </button>
            ))}
          </div>
          <div className="use-note" aria-live="polite">
            <focus.icon key={focus.id} aria-hidden />
            <p>
              <strong>{focus.name}</strong> &nbsp; {focus.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
