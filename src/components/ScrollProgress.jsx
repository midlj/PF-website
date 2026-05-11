import { useScroll, useSpring, motion } from 'framer-motion'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 })

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-50 origin-left"
      style={{
        height: '2px',
        scaleX,
        background: 'linear-gradient(90deg, var(--cyan), var(--lime))',
        boxShadow: '0 0 12px rgba(0,245,255,0.6)',
      }}
    />
  )
}
