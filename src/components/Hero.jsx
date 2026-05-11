import { useRef, useState, useEffect, Suspense, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sphere, Stars } from '@react-three/drei'
import { motion } from 'framer-motion'

const ROLES = [
  'Full Stack Developer',
  'Creative Coder',
  '3D Enthusiast',
  'UI/UX Craftsman',
  'Open Source Builder',
]

function useTyping(words, typeMs = 75, deleteMs = 38, pauseMs = 2000) {
  const [text, setText]         = useState('')
  const [wordIdx, setWordIdx]   = useState(0)
  const [deleting, setDeleting] = useState(false)
  const [paused, setPaused]     = useState(false)

  useEffect(() => {
    const word = words[wordIdx]
    if (paused) {
      const t = setTimeout(() => { setPaused(false); setDeleting(true) }, pauseMs)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => {
      if (!deleting) {
        if (text.length < word.length) setText(word.slice(0, text.length + 1))
        else setPaused(true)
      } else {
        if (text.length > 0) setText(text.slice(0, -1))
        else { setDeleting(false); setWordIdx((i) => (i + 1) % words.length) }
      }
    }, deleting ? deleteMs : typeMs)
    return () => clearTimeout(t)
  }, [text, deleting, paused, wordIdx, words, typeMs, deleteMs, pauseMs])

  return text
}

/* ─── 3D Scene ─── */
function CrystalSphere() {
  const outerRef = useRef()
  const ringRef  = useRef()
  const ring2Ref = useRef()

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (outerRef.current) {
      outerRef.current.rotation.x = Math.sin(t * 0.28) * 0.22
      outerRef.current.rotation.y = t * 0.14
    }
    if (ringRef.current)  ringRef.current.rotation.z  = t * 0.3
    if (ring2Ref.current) ring2Ref.current.rotation.z = -t * 0.18
  })

  return (
    <group>
      {/* Wireframe icosahedron shell */}
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[1.85, 1]} />
        <meshBasicMaterial color="#00F5FF" wireframe transparent opacity={0.28} />
      </mesh>

      {/* Central distorted glowing sphere */}
      <Float speed={1.8} rotationIntensity={0.8} floatIntensity={1.2}>
        <Sphere args={[1.1, 64, 64]}>
          <MeshDistortMaterial
            color="#00C8E0"
            emissive="#006680"
            emissiveIntensity={0.7}
            roughness={0.05}
            metalness={0.9}
            distort={0.42}
            speed={2.2}
            transparent
            opacity={0.92}
          />
        </Sphere>
      </Float>

      {/* Orbit ring 1 */}
      <mesh ref={ringRef} rotation={[Math.PI / 2.2, 0.3, 0]}>
        <torusGeometry args={[2.2, 0.018, 16, 120]} />
        <meshBasicMaterial color="#BFFF00" transparent opacity={0.55} />
      </mesh>

      {/* Orbit ring 2 */}
      <mesh ref={ring2Ref} rotation={[Math.PI / 3, Math.PI / 5, 0]}>
        <torusGeometry args={[2.5, 0.012, 16, 120]} />
        <meshBasicMaterial color="#00F5FF" transparent opacity={0.28} />
      </mesh>
    </group>
  )
}

function Particles({ count = 220 }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3]     = (Math.random() - 0.5) * 14
      arr[i * 3 + 1] = (Math.random() - 0.5) * 14
      arr[i * 3 + 2] = (Math.random() - 0.5) * 14
    }
    return arr
  }, [count])

  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.elapsedTime * 0.016
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#00F5FF" size={0.045} sizeAttenuation transparent opacity={0.55} />
    </points>
  )
}

/* ─── Hero Section ─── */
export default function Hero() {
  const typed = useTyping(ROLES)

  const stagger = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.11, delayChildren: 0.4 } },
  }
  const up = {
    hidden: { opacity: 0, y: 36 },
    show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] } },
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center grid-bg overflow-hidden">

      {/* Ambient blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/4 left-[15%] w-[500px] h-[500px] rounded-full blur-[130px] opacity-[0.09]"
          style={{ background: 'var(--cyan)' }} />
        <div className="absolute bottom-1/4 right-[10%] w-[400px] h-[400px] rounded-full blur-[110px] opacity-[0.07]"
          style={{ background: 'var(--lime)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full py-28">
        <div className="grid lg:grid-cols-2 gap-10 items-center min-h-[78vh]">

          {/* ── Left: copy ── */}
          <motion.div variants={stagger} initial="hidden" animate="show" className="relative z-10">

            {/* Eyebrow */}
            <motion.div variants={up} className="flex items-center gap-3 mb-7">
              <div className="h-px w-12" style={{ background: 'var(--cyan)' }} />
              <span className="font-mono text-[0.68rem] tracking-[0.3em] uppercase" style={{ color: 'var(--cyan)' }}>
                Available for work
              </span>
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--lime)' }} />
            </motion.div>

            {/* Name */}
            <motion.h1 variants={up} className="font-syne font-black leading-none mb-5"
              style={{ fontSize: 'clamp(3.2rem, 8vw, 6.2rem)', letterSpacing: '-0.03em' }}>
              <span style={{ color: 'var(--text)' }}>Alex</span>
              <br />
              <span className="neon-c">Chen</span>
            </motion.h1>

            {/* Typed role */}
            <motion.div variants={up} className="flex items-center gap-2 mb-7 h-8">
              <span className="font-mono text-base" style={{ color: 'var(--faint)' }}>{'<'}</span>
              <span className="font-mono text-base" style={{ color: 'var(--lime)', minWidth: '22ch' }}>
                {typed}
                <span className="opacity-80" style={{ animation: 'pulse 0.9s step-end infinite' }}>|</span>
              </span>
              <span className="font-mono text-base" style={{ color: 'var(--faint)' }}>{'/>'}</span>
            </motion.div>

            {/* Description */}
            <motion.p variants={up} className="text-[1.05rem] leading-loose mb-10 max-w-[44ch]"
              style={{ color: 'var(--muted)', fontWeight: 300 }}>
              I craft immersive digital experiences at the intersection of&nbsp;
              <span style={{ color: 'var(--text)' }}>engineering</span> and&nbsp;
              <span style={{ color: 'var(--cyan)' }}>design</span>. Turning complex ideas into
              elegant, performant solutions.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={up} className="flex flex-wrap gap-4 mb-14">
              <a href="#projects" onClick={(e) => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="btn-c">
                <span>View Work</span>
              </a>
              <a href="#contact" onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="btn-l">
                Let's Talk
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div variants={up} className="flex gap-10">
              {[
                { v: '5+',  l: 'Years Exp.' },
                { v: '40+', l: 'Projects' },
                { v: '20+', l: 'Clients' },
              ].map(({ v, l }) => (
                <div key={l}>
                  <div className="font-syne font-black text-3xl neon-c">{v}</div>
                  <div className="font-mono text-[0.65rem] tracking-widest uppercase mt-1" style={{ color: 'var(--faint)' }}>{l}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Right: 3D ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.3, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-[480px] lg:h-[600px]"
          >
            {/* Radial glow */}
            <div className="absolute inset-0 rounded-full blur-[90px] opacity-20 pointer-events-none"
              style={{ background: 'radial-gradient(circle, var(--cyan) 0%, transparent 70%)' }} />
            <Canvas camera={{ position: [0, 0, 5.5], fov: 55 }} style={{ background: 'transparent' }} gl={{ alpha: true, antialias: true }}>
              <ambientLight intensity={0.55} />
              <pointLight position={[8, 8, 8]}   intensity={1.2} color="#00F5FF" />
              <pointLight position={[-8, -6, -6]} intensity={0.6} color="#BFFF00" />
              <Suspense fallback={null}>
                <CrystalSphere />
                <Particles />
                <Stars radius={55} depth={55} count={1200} factor={2.2} saturation={0} fade speed={0.8} />
              </Suspense>
            </Canvas>
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }}
      >
        <span className="font-mono text-[0.6rem] tracking-[0.35em] uppercase" style={{ color: 'var(--faint)' }}>Scroll</span>
        <motion.div
          className="w-px h-10 origin-top"
          style={{ background: 'linear-gradient(to bottom, var(--cyan), transparent)' }}
          animate={{ scaleY: [0, 1, 0], opacity: [0, 0.8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  )
}
