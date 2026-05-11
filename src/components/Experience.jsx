import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const jobs = [
  {
    company: 'Quantum Labs',
    role: 'Senior Frontend Engineer',
    period: '2022 — Present',
    desc: 'Led migration of a legacy Angular app to React, improving performance by 60%. Architected a real-time collaborative editing system used by 200K+ users daily.',
    tags: ['React', 'TypeScript', 'WebSockets', 'Redis'],
    accent: '#00F5FF',
  },
  {
    company: 'Stellar Inc.',
    role: 'Full Stack Developer',
    period: '2020 — 2022',
    desc: 'Built and maintained microservices powering a fintech platform processing $2M+ daily. Designed an event-driven architecture with Kafka.',
    tags: ['Node.js', 'Python', 'Kafka', 'AWS'],
    accent: '#BFFF00',
  },
  {
    company: 'Void Studio',
    role: 'Frontend Developer',
    period: '2019 — 2020',
    desc: 'Created interactive 3D product configurators for luxury e-commerce brands using Three.js and WebGL, increasing conversion by 34%.',
    tags: ['Vue.js', 'Three.js', 'WebGL', 'GSAP'],
    accent: '#A78BFA',
  },
  {
    company: 'Pixel Agency',
    role: 'Junior Developer',
    period: '2018 — 2019',
    desc: 'Developed responsive websites and landing pages for 20+ clients. Introduced component-based workflow reducing development time by 40%.',
    tags: ['HTML/CSS', 'JavaScript', 'WordPress'],
    accent: '#F59E0B',
  },
]

export default function Experience() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-5%' })

  return (
    <section id="experience" ref={ref} className="py-36 relative">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center gap-4 mb-20">
          <span className="sec-label">04 / Experience</span>
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, rgba(0,245,255,0.3), transparent)' }} />
        </div>

        <div className="grid lg:grid-cols-[1fr_1.6fr] gap-16 items-start">

          {/* Left: heading */}
          <div className="lg:sticky lg:top-32">
            <motion.h2
              initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="sec-title mb-6">
              Where I've<br /><span className="neon-l">built things.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-sm leading-relaxed"
              style={{ color: 'var(--muted)', fontWeight: 300, maxWidth: '32ch' }}>
              A track record of shipping production software at companies ranging from agencies to funded startups.
            </motion.p>
          </div>

          {/* Right: timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-4 top-4 bottom-4 w-px"
              style={{ background: 'linear-gradient(to bottom, var(--cyan), var(--lime) 70%, transparent)' }} />

            <div className="space-y-8">
              {jobs.map((job, i) => (
                <motion.div
                  key={job.company}
                  initial={{ opacity: 0, x: 40 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.72, delay: i * 0.13 }}
                  className="relative pl-14"
                >
                  {/* Timeline node */}
                  <div className="absolute left-0 top-4 w-8 h-8 rounded-full flex items-center justify-center"
                    style={{
                      background: 'var(--bg-3)',
                      border: `1px solid ${job.accent}`,
                      boxShadow: `0 0 18px ${job.accent}28`,
                    }}>
                    <div className="w-2 h-2 rounded-full" style={{ background: job.accent }} />
                  </div>

                  <div className="glass-card rounded-2xl p-6">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                      <div>
                        <h3 className="font-syne font-bold text-lg leading-tight" style={{ color: 'var(--text)' }}>
                          {job.role}
                        </h3>
                        <div className="font-mono text-sm mt-0.5" style={{ color: job.accent }}>
                          {job.company}
                        </div>
                      </div>
                      <span className="font-mono text-[0.65rem] shrink-0 px-3 py-1 rounded-full self-start"
                        style={{
                          border: `1px solid ${job.accent}28`,
                          color: 'var(--muted)',
                          background: `${job.accent}08`,
                        }}>
                        {job.period}
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--muted)', fontWeight: 300 }}>
                      {job.desc}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {job.tags.map((t) => (
                        <span key={t} className="font-mono text-[0.65rem] px-2 py-0.5 rounded"
                          style={{ color: 'var(--faint)', border: '1px solid rgba(255,255,255,0.07)' }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
