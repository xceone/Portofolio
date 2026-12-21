import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { useLocation, useOutlet } from 'react-router'
import { easeOut } from '@/components/ui/Reveal'
import Navbar from './Navbar'
import Footer from './Footer'

export default function Root() {
  const location = useLocation()
  const outlet = useOutlet()

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only z-[90] rounded-full bg-fg px-4 py-2 text-sm text-bg focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <Navbar />
      <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo({ top: 0, behavior: 'instant' })}>
        <motion.main
          id="main"
          key={location.pathname}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.45, ease: easeOut }}
        >
          {outlet}
        </motion.main>
      </AnimatePresence>
      <Footer />
      <div className="noise" aria-hidden />
    </MotionConfig>
  )
}
