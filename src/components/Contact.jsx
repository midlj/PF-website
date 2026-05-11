import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const socials = [
  { label: 'GitHub',   href: '#', glyph: 'GH' },
  { label: 'LinkedIn', href: '#', glyph: 'LI' },
  { label: 'Twitter',  href: '#', glyph: 'TW' },
  { label: 'Dribbble', href: '#', glyph: 'DR' },
]

const inputBase =
  'w-full bg-transparent font-mono text-sm py-3 px-0 outline-none transition-colors duration-300 ' +
  'placeholder:text-[var(--faint)] text-[var(--text)] border-b'

export default function Contact() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-8%' })
  const [form, setForm]   = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent]   = useState(false)
  const [focused, setFocused] = useState('')

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setForm({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSent(false), 4000)
  }

  const borderFor = (field) => {
    if (focused === field) return 'var(--cyan)'
    if (form[field])       return 'rgba(0,245,255,0.35)'
    return 'rgba(255,255,255,0.08)'
  }

  return (
    <section id="contact" ref={ref} className="py-36 relative">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center gap-4 mb-20">
          <span className="sec-label">05 / Contact</span>
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, rgba(0,245,255,0.3), transparent)' }} />
        </div>

        <div className="grid lg:grid-cols-2 gap-20">

          {/* ── Left ── */}
          <motion.div
            initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75 }}>
            <h2 className="sec-title mb-7">
              Let's build<br />something<br /><span className="neon-c">together.</span>
            </h2>
            <p className="text-[1.02rem] leading-loose mb-12" style={{ color: 'var(--muted)', fontWeight: 300 }}>
              I'm currently available for freelance projects and full-time roles.
              If you have an interesting project or opportunity, let's talk.
            </p>

            <div className="space-y-4 mb-12">
              {[
                { label: 'Email',        val: 'alex@example.com',         href: 'mailto:alex@example.com' },
                { label: 'Location',     val: 'San Francisco, CA',         href: null },
                { label: 'Availability', val: 'Open to opportunities',     href: null },
              ].map(({ label, val, href }) => (
                <div key={label} className="flex items-baseline gap-5">
                  <span className="font-mono text-[0.65rem] tracking-widest uppercase w-24 shrink-0" style={{ color: 'var(--faint)' }}>
                    {label}
                  </span>
                  {href
                    ? <a href={href} className="font-mono text-sm h-line" style={{ color: 'var(--cyan)' }}>{val}</a>
                    : <span className="font-mono text-sm" style={{ color: 'var(--text)' }}>{val}</span>
                  }
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              {socials.map((s) => (
                <a key={s.label} href={s.href} title={s.label}
                  className="w-12 h-12 flex items-center justify-center rounded-xl glass-card font-mono text-xs font-bold transition-all duration-250"
                  style={{ color: 'var(--muted)' }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--cyan)'; e.currentTarget.style.borderColor = 'rgba(0,245,255,0.35)' }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--muted)';  e.currentTarget.style.borderColor = '' }}>
                  {s.glyph}
                </a>
              ))}
            </div>
          </motion.div>

          {/* ── Right: form ── */}
          <motion.div
            initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.18 }}>
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="thanks"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  className="glass-card rounded-2xl p-12 flex flex-col items-center justify-center gap-5 text-center min-h-[440px]">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl mb-2"
                    style={{ background: 'rgba(0,245,255,0.1)', border: '1px solid rgba(0,245,255,0.3)' }}>
                    ✓
                  </div>
                  <h3 className="font-syne font-bold text-2xl neon-c">Message Sent!</h3>
                  <p style={{ color: 'var(--muted)' }}>I'll get back to you within 24 hours.</p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="glass-card rounded-2xl p-8 space-y-8">

                  <div className="grid grid-cols-2 gap-6">
                    {[
                      { id: 'name',  label: 'NAME',  type: 'text',  placeholder: 'John Doe' },
                      { id: 'email', label: 'EMAIL', type: 'email', placeholder: 'john@example.com' },
                    ].map(({ id, label, type, placeholder }) => (
                      <div key={id}>
                        <label className="font-mono text-[0.62rem] tracking-widest uppercase block mb-2.5" style={{ color: 'var(--faint)' }}>
                          {label}
                        </label>
                        <input
                          type={type} name={id} value={form[id]} required
                          placeholder={placeholder} onChange={handleChange}
                          onFocus={() => setFocused(id)} onBlur={() => setFocused('')}
                          className={inputBase}
                          style={{ borderBottomColor: borderFor(id) }}
                        />
                      </div>
                    ))}
                  </div>

                  <div>
                    <label className="font-mono text-[0.62rem] tracking-widest uppercase block mb-2.5" style={{ color: 'var(--faint)' }}>
                      SUBJECT
                    </label>
                    <input
                      type="text" name="subject" value={form.subject} required
                      placeholder="Project Inquiry" onChange={handleChange}
                      onFocus={() => setFocused('subject')} onBlur={() => setFocused('')}
                      className={inputBase}
                      style={{ borderBottomColor: borderFor('subject') }}
                    />
                  </div>

                  <div>
                    <label className="font-mono text-[0.62rem] tracking-widest uppercase block mb-2.5" style={{ color: 'var(--faint)' }}>
                      MESSAGE
                    </label>
                    <textarea
                      name="message" value={form.message} required rows={5}
                      placeholder="Tell me about your project…" onChange={handleChange}
                      onFocus={() => setFocused('message')} onBlur={() => setFocused('')}
                      className={inputBase + ' resize-none'}
                      style={{ borderBottomColor: borderFor('message') }}
                    />
                  </div>

                  <button type="submit" className="btn-c w-full text-center">
                    <span>Send Message →</span>
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
