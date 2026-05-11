import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const traits = [
  'Problem Solver', 'Performance Optimizer',
  'Team Collaborator', 'Continuous Learner',
  'Detail Oriented', 'Open Source Advocate',
]

export default function About() {
  const ref   = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-8%' })

  const fadeUp = (delay = 0) => ({
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] } },
  })

  return (
    <section id="about" ref={ref} className="py-36 relative">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section label */}
        <div className="flex items-center gap-4 mb-20">
          <span className="sec-label">01 / About</span>
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, rgba(0,245,255,0.3), transparent)' }} />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* ── Left: visual card ── */}
          <motion.div
            variants={fadeUp(0)} initial="hidden" animate={inView ? 'show' : 'hidden'}
            className="relative"
          >
            <div className="relative max-w-sm mx-auto">
              {/* Glow halo */}
              <div className="absolute -inset-6 rounded-3xl opacity-15 blur-2xl"
                style={{ background: 'linear-gradient(135deg, var(--cyan), var(--lime))' }} />

              {/* Card */}
              <div className="relative grad-border glass-card rounded-2xl overflow-hidden aspect-[3/4]"
                style={{ background: 'linear-gradient(160deg, rgba(0,245,255,0.04) 0%, rgba(7,7,15,0.96) 40%, rgba(191,255,0,0.03) 100%)' }}>

                {/* Scanlines */}
                <div className="absolute inset-0 pointer-events-none opacity-20"
                  style={{ background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,245,255,0.04) 2px, rgba(0,245,255,0.04) 4px)' }} />

                {/* Avatar placeholder */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-5">
                  <div className="w-28 h-28 rounded-full flex items-center justify-center font-syne font-black text-4xl"
                    style={{
                      background: 'linear-gradient(135deg, var(--cyan), var(--lime))',
                      color: 'var(--bg)',
                      boxShadow: '0 0 50px rgba(0,245,255,0.35)',
                    }}>
                    AC
                  </div>
                  <div className="font-syne font-bold text-xl" style={{ color: 'var(--text)' }}>Alex Chen</div>
                  <div className="font-mono text-xs tracking-widest" style={{ color: 'var(--faint)' }}>
                    Replace with your photo
                  </div>
                </div>

                {/* Corner decorations */}
                <div className="absolute top-4 left-4 w-6 h-6 border-t border-l" style={{ borderColor: 'var(--cyan)' }} />
                <div className="absolute top-4 right-4 w-6 h-6 border-t border-r" style={{ borderColor: 'var(--lime)' }} />
                <div className="absolute bottom-4 left-4 w-6 h-6 border-b border-l" style={{ borderColor: 'var(--lime)' }} />
                <div className="absolute bottom-4 right-4 w-6 h-6 border-b border-r" style={{ borderColor: 'var(--cyan)' }} />
              </div>

              {/* Floating badges */}
              <motion.div animate={{ y: [-5, 5, -5] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-8 top-1/4 glass-card rounded-xl px-4 py-3 z-10">
                <div className="font-mono text-[0.65rem]" style={{ color: 'var(--faint)' }}>Based in</div>
                <div className="font-syne font-bold text-sm" style={{ color: 'var(--cyan)' }}>San Francisco</div>
              </motion.div>

              <motion.div animate={{ y: [5, -5, 5] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
                className="absolute -left-8 bottom-1/4 glass-card rounded-xl px-4 py-3 z-10">
                <div className="font-mono text-[0.65rem]" style={{ color: 'var(--faint)' }}>Status</div>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'var(--lime)' }} />
                  <span className="font-syne font-bold text-sm neon-l">Open to work</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* ── Right: copy ── */}
          <div>
            <motion.h2
              variants={fadeUp(0.1)} initial="hidden" animate={inView ? 'show' : 'hidden'}
              className="sec-title mb-6">
              Crafting digital<br />
              <span className="neon-c">experiences</span><br />
              that matter.
            </motion.h2>

            <motion.p
              variants={fadeUp(0.2)} initial="hidden" animate={inView ? 'show' : 'hidden'}
              className="text-[1.02rem] leading-loose mb-6"
              style={{ color: 'var(--muted)', fontWeight: 300 }}>
              I'm a Full Stack Developer with 5+ years of experience building scalable web
              applications and immersive user interfaces. I'm passionate about the intersection
              of technology and creativity.
            </motion.p>

            <motion.p
              variants={fadeUp(0.3)} initial="hidden" animate={inView ? 'show' : 'hidden'}
              className="text-[1.02rem] leading-loose mb-10"
              style={{ color: 'var(--muted)', fontWeight: 300 }}>
              When I'm not coding, you'll find me exploring generative art, contributing to open
              source, or hiking in the mountains. I believe great software should feel like
              magic —&nbsp;
              <span style={{ color: 'var(--text)' }}>powerful yet effortless</span>.
            </motion.p>

            <motion.div
              variants={fadeUp(0.4)} initial="hidden" animate={inView ? 'show' : 'hidden'}
              className="grid grid-cols-2 gap-y-3 gap-x-6">
              {traits.map((t) => (
                <div key={t} className="flex items-center gap-2.5 font-mono text-xs" style={{ color: 'var(--muted)' }}>
                  <span style={{ color: 'var(--lime)' }}>▸</span>
                  {t}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
