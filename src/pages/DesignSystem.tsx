import { reveal, useTransitions } from '@/lib/motion'
import { Link } from 'react-router'
import { ArrowLeft, ArrowDown, ArrowUpRight } from 'lucide-react'
import { Monogram } from '@/components/ui/Logo'
import { ThemeToggle } from '@/components/layout/Navbar'
import { useState } from 'react'
import { useTheme } from '@/components/theme/ThemeProvider'
import Modal from '@/components/ui/Modal'
import Desk from '@/components/about/Desk'
import './system.css'

const inks = [
  ['Ink', '#111114'],
  ['Paper', '#F4F3EE'],
  ['Lilac', '#C0AAFF'],
  ['Pencil', '#39393E'],
]
export default function DesignSystem() {
  const transitions = useTransitions()
  const { theme } = useTheme()
  const [open, setOpen] = useState(false)
  return (
    <div className="wrap system">
      <Link viewTransition={transitions} to="/" className="text-link">
        <ArrowLeft size={18} /> Home
      </Link>
      <h1 className="section-title">
        Design <em>system</em>
      </h1>
      <section ref={reveal}>
        <h2>Mark</h2>
        <div className="specimen">
          <Monogram />
          <p>
            The trefoil starts on the desk as a line drawing. The same curve becomes the site mark and the spine of the
            3D sculpture.
          </p>
        </div>
      </section>
      <section ref={reveal}>
        <h2>Palette</h2>
        <div className="inks">
          {inks.map(([name, hex]) => (
            <div key={hex}>
              <div style={{ background: hex }} />
              {name} <span>{hex}</span>
            </div>
          ))}
        </div>
      </section>
      <section ref={reveal}>
        <h2>Type</h2>
        <div className="font-study">
          <p>DM Sans</p>
          <p>
            <em>Instrument Serif Italic</em>
          </p>
          <p>DM Sans carries the headings and the reading text. The italic adds a second voice to short phrases.</p>
        </div>
      </section>
      <section ref={reveal}>
        <h2>Interaction</h2>
        <div className="examples">
          <button onClick={() => setOpen(true)} className="action">
            View drawing <ArrowUpRight size={18} />
          </button>
          <Link viewTransition={transitions} to="/" state={{ scrollTo: 'projects' }} className="text-link">
            Selected work <ArrowDown size={16} />
          </Link>
          <div className="theme-demo">
            <ThemeToggle /> {theme === 'dark' ? 'Dark' : 'Light'} mode
          </div>
        </div>
      </section>
      <Modal open={open} onClose={() => setOpen(false)} title="Desk study">
        <div className="paper study">
          <Desk />
        </div>
      </Modal>
    </div>
  )
}
