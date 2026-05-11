import { motion } from 'framer-motion'

const links = [
  { label: 'GitHub',   href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'Twitter',  href: '#' },
  { label: 'Dribbble', href: '#' },
]

export default function Footer() {
  return (
    <footer className="py-12 relative" style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}>
      {/* Subtle top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px"
        style={{ background: 'linear-gradient(to right, transparent, var(--cyan), transparent)' }} />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
            className="font-syne font-extrabold text-xl neon-c">
            AC<span style={{ color: 'var(--lime)' }}>.</span>
          </a>

          <p className="font-mono text-[0.65rem] tracking-widest text-center" style={{ color: 'var(--faint)' }}>
            Designed & Built by Alex Chen — {new Date().getFullYear()}
          </p>

          <div className="flex gap-7">
            {links.map((l) => (
              <a key={l.label} href={l.href}
                className="font-mono text-[0.65rem] tracking-[0.15em] uppercase h-line transition-colors duration-200"
                style={{ color: 'var(--faint)' }}
                onMouseEnter={(e) => (e.target.style.color = 'var(--cyan)')}
                onMouseLeave={(e) => (e.target.style.color = 'var(--faint)')}>
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
