import { useRef, useState } from 'react'
import { motion, useInView, useMotionValue, useTransform, useSpring } from 'framer-motion'

const projects = [
  {
    id: 1, title: 'Nebula Dashboard',
    desc: 'Real-time analytics platform with 3D data visualisations and AI-powered insights for enterprise clients.',
    tags: ['React', 'Three.js', 'Node.js', 'PostgreSQL'],
    accent: '#00F5FF', github: '#', live: '#',
  },
  {
    id: 2, title: 'Phantom Commerce',
    desc: 'High-performance e-commerce platform with custom cart engine, Stripe processing, and inventory management.',
    tags: ['Next.js', 'TypeScript', 'Stripe', 'Redis'],
    accent: '#BFFF00', github: '#', live: '#',
  },
  {
    id: 3, title: 'Synth Social',
    desc: 'Social platform for musicians with real-time collaboration tools, audio visualisation, and AI mixing.',
    tags: ['React', 'WebAudio API', 'Python', 'WebSockets'],
    accent: '#FF6B6B', github: '#', live: '#',
  },
  {
    id: 4, title: 'Orbit CMS',
    desc: 'Headless CMS with visual drag-and-drop editor, multi-locale support, and real-time preview.',
    tags: ['Vue.js', 'GraphQL', 'MongoDB', 'Docker'],
    accent: '#A78BFA', github: '#', live: '#',
  },
  {
    id: 5, title: 'Void AI',
    desc: 'Open-source CLI tool for AI-assisted code review and refactoring with support for 12+ languages.',
    tags: ['Python', 'OpenAI API', 'CLI', 'AST'],
    accent: '#F59E0B', github: '#', live: null,
  },
  {
    id: 6, title: 'Pulse Metrics',
    desc: 'Privacy-first web analytics — no tracking scripts, GDPR compliant, sub-millisecond query latency.',
    tags: ['Svelte', 'Go', 'ClickHouse', 'Kubernetes'],
    accent: '#34D399', github: '#', live: '#',
  },
]

const filters = ['All', 'React', 'Next.js', 'Python', 'TypeScript']

function TiltCard({ project, index, inView }) {
  const cardRef = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rX = useSpring(useTransform(y, [-100, 100], [8, -8]),  { stiffness: 280, damping: 28 })
  const rY = useSpring(useTransform(x, [-100, 100], [-8, 8]),  { stiffness: 280, damping: 28 })

  const onMove = (e) => {
    if (!cardRef.current) return
    const r = cardRef.current.getBoundingClientRect()
    x.set(e.clientX - (r.left + r.width  / 2))
    y.set(e.clientY - (r.top  + r.height / 2))
  }
  const onLeave = () => { x.set(0); y.set(0) }

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 55 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.72, delay: index * 0.09 }}
      style={{ perspective: 900 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <motion.div
        style={{ rotateX: rX, rotateY: rY, transformStyle: 'preserve-3d' }}
        className="glass-card rounded-2xl overflow-hidden h-full group cursor-pointer"
      >
        {/* Preview area */}
        <div className="relative h-44 overflow-hidden"
          style={{ background: `linear-gradient(135deg, ${project.accent}12, rgba(7,7,15,0.95) 55%, ${project.accent}07)` }}>
          {/* Big index number */}
          <span className="absolute inset-0 flex items-center justify-center font-syne font-black text-[6rem] select-none opacity-[0.07]"
            style={{ color: project.accent }}>
            {String(project.id).padStart(2, '0')}
          </span>

          {/* Scanlines */}
          <div className="absolute inset-0 opacity-[0.18]"
            style={{ background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.12) 2px, rgba(0,0,0,0.12) 4px)' }} />

          {/* Hover action buttons */}
          <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ background: `${project.accent}14` }}>
            {project.github && (
              <a href={project.github} onClick={(e) => e.stopPropagation()}
                className="font-mono text-xs tracking-wider uppercase px-4 py-2 rounded border transition-all duration-200"
                style={{ borderColor: project.accent, color: project.accent }}>
                GitHub ↗
              </a>
            )}
            {project.live && (
              <a href={project.live} onClick={(e) => e.stopPropagation()}
                className="font-mono text-xs tracking-wider uppercase px-4 py-2 rounded transition-all duration-200"
                style={{ background: project.accent, color: 'var(--bg)' }}>
                Live ↗
              </a>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="font-syne font-bold text-lg mb-2" style={{ color: 'var(--text)' }}>
            {project.title}
          </h3>
          <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--muted)', fontWeight: 300 }}>
            {project.desc}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((t) => (
              <span key={t} className="font-mono text-[0.65rem] px-2 py-0.5 rounded"
                style={{ background: `${project.accent}10`, color: project.accent, border: `1px solid ${project.accent}28` }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-5%' })
  const [active, setActive] = useState('All')

  const filtered = active === 'All'
    ? projects
    : projects.filter((p) => p.tags.some((t) => t.includes(active)))

  return (
    <section id="projects" ref={ref} className="py-36 relative">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center gap-4 mb-20">
          <span className="sec-label">03 / Projects</span>
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, rgba(0,245,255,0.3), transparent)' }} />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-8 mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="sec-title">
            Selected<br /><span className="neon-c">work.</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className="font-mono text-[0.68rem] tracking-wider uppercase px-4 py-1.5 rounded-full border transition-all duration-220"
                style={{
                  borderColor: active === f ? 'var(--cyan)' : 'rgba(255,255,255,0.1)',
                  color: active === f ? 'var(--bg)' : 'var(--muted)',
                  background: active === f ? 'var(--cyan)' : 'transparent',
                }}>
                {f}
              </button>
            ))}
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((p, i) => (
            <TiltCard key={p.id} project={p} index={i} inView={inView} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.85 }}
          className="text-center mt-16">
          <a href="https://github.com" className="btn-c"><span>All Projects on GitHub ↗</span></a>
        </motion.div>
      </div>
    </section>
  )
}
