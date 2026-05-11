import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact',    href: '#contact' },
]

function scrollTo(href) {
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-40"
    >
      <div className={`transition-all duration-500 ${scrolled ? 'glass border-b border-white/[0.05] py-3' : 'py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

          {/* Logo */}
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
            className="font-syne font-extrabold text-xl tracking-tight h-line"
            style={{ color: 'var(--cyan)' }}
          >
            AC<span style={{ color: 'var(--lime)' }}>.</span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-9">
            {links.map((l, i) => (
              <motion.a
                key={l.label}
                href={l.href}
                onClick={(e) => { e.preventDefault(); scrollTo(l.href) }}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 * i + 0.3, duration: 0.5 }}
                className="font-mono text-[0.68rem] tracking-[0.22em] uppercase h-line transition-colors duration-200"
                style={{ color: 'var(--muted)' }}
                onMouseEnter={(e) => (e.target.style.color = 'var(--cyan)')}
                onMouseLeave={(e) => (e.target.style.color = 'var(--muted)')}
              >
                {l.label}
              </motion.a>
            ))}
          </nav>

          {/* Hire Me CTA */}
          <motion.a
            href="#contact"
            onClick={(e) => { e.preventDefault(); scrollTo('#contact') }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="btn-c hidden md:inline-block"
          >
            <span>Hire Me</span>
          </motion.a>

          {/* Mobile hamburger */}
          <button
            className="md:hidden relative w-7 h-5 flex flex-col justify-between p-0 bg-transparent border-0 outline-none"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <motion.div className="w-full h-px origin-center" style={{ background: 'var(--cyan)' }}
              animate={menuOpen ? { rotate: 45, y: 10 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.28 }}
            />
            <motion.div className="h-px w-3/4" style={{ background: 'var(--cyan)' }}
              animate={menuOpen ? { opacity: 0, x: -8 } : { opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
            />
            <motion.div className="w-full h-px origin-center" style={{ background: 'var(--cyan)' }}
              animate={menuOpen ? { rotate: -45, y: -10 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.28 }}
            />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden glass border-b border-white/[0.05] overflow-hidden"
          >
            <nav className="flex flex-col px-6 py-5 gap-5">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={(e) => { e.preventDefault(); scrollTo(l.href); setMenuOpen(false) }}
                  className="font-mono text-sm tracking-[0.2em] uppercase py-1"
                  style={{ color: 'var(--muted)' }}
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); scrollTo('#contact'); setMenuOpen(false) }}
                className="btn-c text-center mt-1"
              >
                <span>Hire Me</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
