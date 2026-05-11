import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -200, y: -200 })
  const [hovering, setHovering] = useState(false)
  const [clicking, setClicking] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY })
      if (!visible) setVisible(true)
    }
    const down = () => setClicking(true)
    const up = () => setClicking(false)
    const over = (e) => {
      if (e.target.closest('a, button, [data-hover]')) setHovering(true)
    }
    const out = (e) => {
      if (e.target.closest('a, button, [data-hover]')) setHovering(false)
    }
    const leave = () => setVisible(false)
    const enter = () => setVisible(true)

    document.addEventListener('mousemove', move)
    document.addEventListener('mousedown', down)
    document.addEventListener('mouseup', up)
    document.addEventListener('mouseover', over)
    document.addEventListener('mouseout', out)
    document.documentElement.addEventListener('mouseleave', leave)
    document.documentElement.addEventListener('mouseenter', enter)

    return () => {
      document.removeEventListener('mousemove', move)
      document.removeEventListener('mousedown', down)
      document.removeEventListener('mouseup', up)
      document.removeEventListener('mouseover', over)
      document.removeEventListener('mouseout', out)
    }
  }, [visible])

  const ringSize = hovering ? 46 : 30

  return (
    <div className="hidden md:block">
      {/* Outer ring — trails slightly behind */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full"
        style={{
          width: ringSize,
          height: ringSize,
          border: `1px solid ${hovering ? 'rgba(191,255,0,0.75)' : 'rgba(0,245,255,0.5)'}`,
          boxShadow: hovering ? '0 0 14px rgba(191,255,0,0.25)' : '0 0 14px rgba(0,245,255,0.2)',
        }}
        animate={{
          x: pos.x - ringSize / 2,
          y: pos.y - ringSize / 2,
          scale: clicking ? 0.75 : 1,
          opacity: visible ? 1 : 0,
        }}
        transition={{ type: 'spring', stiffness: 280, damping: 28, mass: 0.6 }}
      />

      {/* Inner dot — snaps to cursor instantly */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full"
        style={{
          width: 6,
          height: 6,
          background: hovering ? 'var(--lime)' : 'var(--cyan)',
          boxShadow: hovering ? '0 0 10px var(--lime)' : '0 0 10px var(--cyan)',
        }}
        animate={{
          x: pos.x - 3,
          y: pos.y - 3,
          scale: clicking ? 1.8 : 1,
          opacity: visible ? 1 : 0,
        }}
        transition={{ type: 'spring', stiffness: 1200, damping: 60 }}
      />
    </div>
  )
}
