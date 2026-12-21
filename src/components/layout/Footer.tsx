import { useTransitions } from '@/lib/motion'
import { ArrowUp } from 'lucide-react'
import { Link } from 'react-router'
import { profile, navLinks } from '@/data/profile'
import { useSectionNavigator, scrollToSection } from '@/lib/scroll'
import { Monogram } from '@/components/ui/Logo'
export default function Footer() {
  const transitions = useTransitions()
  const go = useSectionNavigator()
  return (
    <footer>
      <div className="wrap">
        <button onClick={() => go('home')} className="signature">
          <Monogram />© {new Date().getFullYear()} {profile.name}
        </button>
        <nav aria-label="Footer">
          {navLinks.slice(1).map((l) => (
            <button key={l.id} onClick={() => go(l.id)}>
              {l.label}
            </button>
          ))}
          <Link viewTransition={transitions} to="/design-system">
            Design system
          </Link>
        </nav>
        <button onClick={() => scrollToSection('home')}>
          Back to top <ArrowUp size={16} />
        </button>
      </div>
    </footer>
  )
}
