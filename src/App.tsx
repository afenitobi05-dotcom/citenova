import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'

import { Footer } from './components/Footer'
import { ToastProvider } from './components/Overlay'
import { SiteProvider } from './lib/store'
import { About } from './pages/About'
import { Admin } from './pages/Admin'
import { Auth } from './pages/Auth'
import { Checkout } from './pages/Checkout'
import { Cite } from './pages/Cite'
import { Collaboration } from './pages/Collaboration'
import { Contact } from './pages/Contact'
import { Dashboard } from './pages/Dashboard'
import { Editorial } from './pages/Editorial'
import { Home } from './pages/Home'
import { Privacy, Terms } from './pages/Legal'
import { NotFound } from './pages/NotFound'
import { Publication } from './pages/Publication'
import { Publications } from './pages/Publications'
import { Services } from './pages/Services'
import { Submit } from './pages/Submit'

/** Scroll to the top on a new page, or to the #hash target when there is one. */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
      return
    }
    const t = window.setTimeout(() => {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 420)
    return () => window.clearTimeout(t)
  }, [pathname, hash])
  return null
}

function Pages() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        id="main"
        key={location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1"
      >
        <Routes location={location}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="publications" element={<Publications />} />
          <Route path="publications/:slug" element={<Publication />} />
          <Route path="collaboration" element={<Collaboration />} />
          <Route path="contact" element={<Contact />} />
          <Route path="submit" element={<Submit />} />
          <Route path="cite" element={<Cite />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="login" element={<Auth mode="login" />} />
          <Route path="register" element={<Auth mode="register" />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="editorial" element={<Editorial />} />
          <Route path="admin" element={<Admin />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  )
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <SiteProvider>
          <ToastProvider>
            <ScrollManager />
            <a href="#main" className="sr-only z-[100] rounded-full bg-ink px-5 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
              Skip to content
            </a>
            <div id="top" className="flex min-h-svh flex-col">
              <Pages />
              <Footer />
            </div>
          </ToastProvider>
        </SiteProvider>
      </BrowserRouter>
    </MotionConfig>
  )
}
