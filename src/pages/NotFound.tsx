import { useTransitions } from '@/lib/motion'
import { Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import { Monogram } from '@/components/ui/Logo'

export default function NotFound() {
  const transitions = useTransitions()
  return (
    <section className="wrap missing">
      <div>
        <p className="eyebrow">Error 404</p>
        <h1 className="section-title">
          Page <em>missing.</em>
        </h1>
        <Link viewTransition={transitions} to="/" className="text-link">
          <ArrowLeft size={18} /> Back home
        </Link>
      </div>
      <Monogram />
    </section>
  )
}
