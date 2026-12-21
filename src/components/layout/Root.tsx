import { MotionConfig } from 'motion/react'
import { usePageMotion } from '@/lib/motion'
import { Outlet, ScrollRestoration } from 'react-router'
import Navbar from './Navbar'
import Footer from './Footer'

export default function Root() {
  usePageMotion()
  return (
    <MotionConfig reducedMotion="user">
      <button className="skip" onClick={() => document.getElementById('main')?.focus()}>
        Skip to content
      </button>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </MotionConfig>
  )
}
