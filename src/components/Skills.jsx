import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const categories = [
  {
    label: 'Frontend',
    color: '#00F5FF',
    items: [
      { name: 'React / Next.js',   pct: 95 },
      { name: 'TypeScript',        pct: 90 },
      { name: 'Three.js / R3F',    pct: 80 },
      { name: 'CSS / Tailwind',    pct: 93 },
    ],
  },
  {
    label: 'Backend',
    color: '#BFFF00',
    items: [
      { name: 'Node.js / Express', pct: 88 },
      { name: 'Python / FastAPI',  pct: 82 },
      { name: 'PostgreSQL',        pct: 85 },
      { name: 'GraphQL',           pct: 78 },
    ],
  },
  {
    label: 'Tools & DevOps',
    color: '#FF6B6B',
    items: [
      { name: 'Git / GitHub',      pct: 94 },
      { name: 'Docker / K8s',      pct: 75 },
      { name: 'AWS / GCP',         pct: 70 },
      { name: 'Figma / Design',    pct: 86 },
    ],
  },
]

const badges = [
  'React', 'Vue', 'Next.js', 'TypeScript', 'Node.js', 'Python',
  'Three.js', 'Framer Motion', 'PostgreSQL', 'MongoDB', 'Redis',
  'Docker', 'AWS', 'GraphQL', 'REST APIs', 'Git', 'Figma', 'Tailwind CSS',
]

function Bar({ name, pct, color, delay, inView }) {
  return (
    <div className="mb-5 last:mb-0">
      <div className="flex justify-between mb-1.5">
        <span className="font-mono text-xs" style={{ color: 'var(--text)' }}>{name}</span>
        <span className="font-mono text-xs" style={{ color }}>{pct}%</span>
      </div>
      <div className="h-px rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}60, ${color})` }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${pct}%` } : { width: 0 }}
          transition={{ duration: 1.3, delay, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-8%' })

  return (
    <section id="skills" ref={ref} className="py-36 relative">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center gap-4 mb-20">
          <span className="sec-label">02 / Skills</span>
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, rgba(0,245,255,0.3), transparent)' }} />
        </div>

        <div className="grid lg:grid-cols-[1fr_2fr] gap-16 mb-20">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="sec-title mb-4">
              Tools of the<br /><span className="neon-l">trade.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-sm leading-relaxed"
              style={{ color: 'var(--muted)', fontWeight: 300, maxWidth: '32ch' }}>
              A curated stack built from years of hands-on experience with modern web technologies.
            </motion.p>
          </div>

          {/* Skill bars */}
          <div className="grid md:grid-cols-3 gap-6">
            {categories.map((cat, ci) => (
              <motion.div
                key={cat.label}
                initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: ci * 0.14 }}
                className="glass-card rounded-2xl p-6"
              >
                <div className="flex items-center gap-2.5 mb-6">
                  <div className="w-2 h-2 rounded-full"
                    style={{ background: cat.color, boxShadow: `0 0 8px ${cat.color}` }} />
                  <h3 className="font-syne font-bold text-[0.75rem] tracking-widest uppercase"
                    style={{ color: cat.color }}>
                    {cat.label}
                  </h3>
                </div>
                {cat.items.map((item, si) => (
                  <Bar key={item.name} {...item} color={cat.color}
                    delay={ci * 0.14 + si * 0.1 + 0.35} inView={inView} />
                ))}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Tech badge cloud */}
        <motion.div
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap gap-2.5"
        >
          {badges.map((badge, i) => (
            <motion.span
              key={badge}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.65 + i * 0.04, duration: 0.4 }}
              whileHover={{ scale: 1.08, borderColor: 'rgba(0,245,255,0.55)', color: 'var(--cyan)', background: 'rgba(0,245,255,0.07)' }}
              className="font-mono text-xs px-3 py-1.5 rounded-full cursor-default select-none transition-colors"
              style={{
                border: '1px solid rgba(0,245,255,0.13)',
                color: 'var(--muted)',
                background: 'rgba(0,245,255,0.025)',
              }}
            >
              {badge}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
