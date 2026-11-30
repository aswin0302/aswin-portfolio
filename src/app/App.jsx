import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { Route, Routes, useLocation } from 'react-router'
import { Navbar } from '../components/layout/Navbar'
import { SmoothScroll } from '../components/layout/SmoothScroll'
import { Cursor } from '../components/ui/Cursor'
import { EASE } from '../lib/motion'
import CaseStudy from '../pages/CaseStudy'
import Home from '../pages/Home'
import NotFound from '../pages/NotFound'

export default function App() {
  const location = useLocation()

  return (
    // reducedMotion="user": transform animations are skipped for people who
    // ask their OS for reduced motion; opacity fades remain.
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Navbar />
        <Cursor />

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/work/:slug" element={<CaseStudy />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </SmoothScroll>
    </MotionConfig>
  )
}
