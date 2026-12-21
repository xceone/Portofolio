import { ArrowDown, Download } from 'lucide-react'
import { profile } from '@/data/profile'
import { useNow } from '@/lib/hooks'
import { scrollToSection } from '@/lib/scroll'
import HeroScene from './HeroScene'
import './hero.css'

export function LocalTime() {
  const now = useNow(15000)
  const time = new Intl.DateTimeFormat('en-GB', {
    timeZone: profile.location.timezone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(now)
  const [h, m] = time.split(':').map(Number)
  return (
    <span className="local-time">
      <svg viewBox="0 0 24 24" width="20" stroke="currentColor" fill="none" strokeWidth="1.5" aria-hidden>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 12V6" transform={`rotate(${m * 6} 12 12)`} />
        <path d="M12 12V8" transform={`rotate(${h * 30 + m / 2} 12 12)`} />
      </svg>
      {profile.location.country}
      <span>{time} WIB</span>
    </span>
  )
}

export default function Hero() {
  return (
    <section id="home">
      <div className="wrap opening">
        <div className="hero-copy">
          <p className="availability">
            <span />
            {profile.available ? 'Available for work' : 'Currently booked'}
          </p>
          <h1>
            <span>Creative</span>
            <br />
            <em>Developer.</em>
          </h1>
          <p className="intro">
            I’m {profile.name}, a computer science student in Indonesia. I build websites, design game worlds and make
            interactive 3D objects.
          </p>
          <div className="hero-actions">
            <button className="action" onClick={() => scrollToSection('projects')}>
              View work <ArrowDown size={19} />
            </button>
            <a className="text-link" href={profile.cvUrl} download="Clarisa-CV.pdf">
              Download CV <Download size={16} />
            </a>
          </div>
        </div>
        <HeroScene />
        <LocalTime />
      </div>
    </section>
  )
}
